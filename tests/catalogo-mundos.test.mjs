import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {test} from 'node:test';
import {createContext,runInContext} from 'node:vm';
import {SEASON_NAMES} from '../progression.mjs';
import {messageTemplate} from '../mail-service.mjs';

async function publicSite(){
  const page=createContext({location:{hash:'#casos'},URLSearchParams});
  page.window=page;
  for(const name of ['salas-mundos-catalogo','retos-temporada','colecciones','valdemar-catalog','mundos-catalogo','valdemar-plano','mundos-vista']){
    runInContext(await readFile(new URL('../web/'+name+'.js',import.meta.url),'utf8'),page);
  }
  return page;
}

test('el plano opcional conserva el lugar y la temporada sin repetir la cabecera',async()=>{
  const page=await publicSite();
  for(const [index,season] of page.Colecciones.seasons.entries()){
    page.location.hash='#tableros?mundo='+season.board+'&vista=plano&lugar=2';
    const html=index?page.Mundos.view(season.board,{},true):page.ValdemarPlano.view({},true);
    assert.doesNotMatch(html,/<h1\b|class="colecciones-nav|Ver todas las temporadas/);
    assert.ok(html.includes('mundo='+season.board+'&vista=plano&lugar=3'));
    assert.ok(html.includes(index?'data-md-selected="'+(index*12+2)+'"':'data-place="2"'));
  }
});

test('la ficha 12 abre su prólogo para visitantes y permite retomar la historia «Once testigos de buena fe»',async()=>{
  const {ValdemarCatalog}=await publicSite();
  const guest=ValdemarCatalog.detail(12);
  const resumed=ValdemarCatalog.detail(12,{availableCases:[12],games:[{id:12,current:2,mode:'duo'}]});
  for(const html of [guest,resumed]){
    assert.match(html,/<h1[^>]*>Once testigos de buena fe<\/h1>/);
    assert.match(html,/<a class="abre-prologo" href="\/pareja\/\?caso=12">Jugar el prólogo gratis<\/a>/);
    assert.match(html,/<details class="vd-modes-help"><summary>Preparar la partida en pareja<\/summary>[\s\S]*?href="\/#perfil"/);
    assert.doesNotMatch(html,/vd-office-slip|Levantar la copia al carbón/);
  }
  assert.match(guest,/class="vd-cta" href="\/suscripcion\/"/);
  assert.match(resumed,/href="\/#valdemar-jugar\?id=12&amp;retomar=1"[^>]*>Continuar<\/a>/);
  assert.doesNotMatch(ValdemarCatalog.detail(11),/abre-prologo" href="\/pareja\/\?caso=12"/);
});

test('las 48 fichas llevan a su propia reliquia y solo anuncian el bloque cuya cuota está programada',async()=>{
  const page=await publicSite(),future=Date.now()+30*86400000;
  const access={availableCases:[],completed:[],seasons:[1,2,3,4].map(number=>({number,completed:2,previousReady:true,availableCases:[]}))};
  for(const [i,season] of page.Colecciones.seasons.entries()){
    const first=i*12+5;
    page.ClubAccess={state:{seasonAccess:access,renewal:{status:'active'},nextRenewalAt:future,
      nextUnlock:{at:future,season:i+1,block:2,caseIds:[first,first+1,first+2,first+3]}}};
    for(let local=1;local<=12;local++){
      page.location.hash='#'+season.board+'?lugar='+local+'&seccion=ficha';
      const html=i?page.Mundos.view(season.board,{seasonAccess:access}):page.ValdemarCatalog.detail(local,{seasonAccess:access});
      assert.ok(html.includes('href="/#'+season.board+'?seccion=sello">Reliquia · '+season.seal+' · 2/12 piezas'));
      assert.equal(html.includes('Próximo pago previsto'),local>=5&&local<=8);
    }
    const atlas=page.Colecciones.boards(access);
    assert.equal((atlas.match(/Próximo pago previsto/g)||[]).length,1);
    page.ClubAccess.state.renewal.status='scheduled';
    assert.equal(page.Colecciones.proximoBloque(first),'');
  }
});

test('la miga de los cuatro mapas vuelve al territorio activo y su nombre se conserva en el selector y el h1',async()=>{
  const page=await publicSite();
  for(const season of page.Colecciones.seasons){
    const route=season.board;
    page.location.hash='#'+route;
    const crumb=page.Colecciones.breadcrumb(route),menu=page.Colecciones.menu(route);
    assert.ok(crumb.includes('href="/#tableros?mundo='+route+'"'));
    assert.ok(crumb.includes(' Mapa de temporadas</a>'));
    assert.ok(!crumb.includes(season.name));
    assert.ok(menu.includes('href="/#'+route+'" aria-current="page"'));
    const map=route==='mapa'?page.ValdemarPlano.view({}):page.Mundos.view(route);
    const heading=map.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
    assert.ok(heading?.includes(season.name));
  }
  assert.equal(page.Colecciones.breadcrumb('casos'),'');
  page.location.hash='#umbravia?lugar=11&seccion=ficha';
  assert.match(page.Colecciones.breadcrumb('umbravia'),/href="\/#casos\?mundo=umbravia&amp;mes=3".*> Juegos<\/a>/);
  page.location.hash='#mundos-jugar?id=35&seccion=reto';
  assert.match(page.Colecciones.breadcrumb('mundos-jugar',35),/href="\/#desafios\?mundo=umbravia".*> Retos extra<\/a>/);
  assert.match(page.Colecciones.breadcrumb('valdemar',6),/href="\/#casos\?mes=2".*> Juegos<\/a>/);
});

test('cada nombre editorial coincide en el catálogo, el mapa, el pase y la invitación al primer caso de su tablero',async()=>{
  const page=await publicSite();
  const names=['El club de las coartadas','La oficina de los martes','La curva de los ausentes','La deuda del monzón'];
  assert.deepEqual(SEASON_NAMES,names);
  for(const [index,season] of page.Colecciones.seasons.entries()){
    const name=names[index];
    assert.equal(season.name,name);
    page.location.hash=page.Colecciones.catalogRoute(season.board).replace(/^\//,'');
    const catalog=page.ValdemarCatalog.list({});
    assert.ok(catalog.includes('<h1>Juegos de misterio</h1>'));
    assert.ok(catalog.includes('aria-label="Meses de '+name+'"'));
    const map=index?page.Mundos.view(season.board):page.ValdemarPlano.view({});
    assert.ok(map.includes(name));
    const mail=messageTemplate('case_invitation',{caseId:index*12+1});
    assert.ok(mail.text.includes(name));
    assert.ok(mail.html.includes(name));
  }
});

test('los doce bloques presentan exactamente los 48 destinos, con sus ilustraciones y sus fichas',async()=>{
  const page=await publicSite(),ids=new Set(),assets=new Set();
  for(const [index,season] of page.Colecciones.seasons.entries()){
    for(const block of [1,2,3]){
      page.location.hash=page.Colecciones.catalogRoute(season.board,block).split('#')[1];
      const html=page.ValdemarCatalog.list({month:block});
      assert.ok(html.includes('data-catalog-world="'+season.board+'"'));
      assert.equal((html.match(/class="vd-card"/g)||[]).length,4);
      assert.equal((html.match(/class="vd-card-action"/g)||[]).length,4);
      assert.equal((html.match(/Los 48 prólogos se juegan gratis en dos pantallas/g)||[]).length,1);
      assert.ok(html.includes('Mes '+(index*3+block)+' de la suscripción'));
      const chooser=html.match(/<details class="catalog-picker">([\s\S]*?)<\/details>/)[1];
      assert.equal((chooser.match(/<a href=/g)||[]).length,12);
      assert.equal((chooser.match(/aria-current="page"/g)||[]).length,1);
      assert.ok(chooser.includes('aria-current="page">Mes '+(index*3+block)+'</a>'));
      assert.doesNotMatch(html,/class="vd-group"|class="vd-card-info"|href="\/#[^"]+-jugar\?id=/);
      for(let pos=1;pos<=4;pos++){
        const local=(block-1)*4+pos,id=index*12+local;
        const game=index?page.Mundos.story(id):page.ValdemarCatalog.get(id);
        const href=index?'/#'+season.board+'?lugar='+local+'&amp;seccion=ficha':page.ValdemarCatalog.path(id);
        assert.ok(html.includes('href="'+href+'"'),href);
        assert.ok(html.includes(game.title),game.title);
        assets.add((game.image||'/escena-'+id+'.jpg').slice(1));
        ids.add(id);
      }
    }
  }
  assert.equal(ids.size,48);
  await Promise.all([...assets].map(file=>access(new URL('../web/'+file,import.meta.url))));
});

test('las 36 fichas enlazan al bloque de origen y conservan los papeles y el acceso del titular',async()=>{
  const page=await publicSite();
  for(const [index,season] of page.Colecciones.seasons.entries()){
    if(!index)continue;
    for(let local=1;local<=12;local++){
      const id=index*12+local,block=Math.ceil(local/4),game=page.Mundos.story(id);
      page.location.hash='#'+season.board+'?lugar='+local+'&seccion=ficha';
      const guest=page.Mundos.view(season.board);
      assert.ok(guest.includes(game.title)&&guest.includes(game.roles[0])&&guest.includes(game.roles[1]));
      assert.ok(guest.includes('<h1 id="md-case-title" tabindex="-1">'+game.title+'</h1>'));
      assert.doesNotMatch(guest,/class="md-map-window"|class="md-directory"/);
      assert.ok(guest.includes('data-md-map-return href="#'+season.board+'?lugar='+local+'"'));
      assert.ok(guest.includes('/#casos?mundo='+season.board+'&amp;mes='+block));
      assert.ok(!guest.includes('href="#mundos-jugar?id='));
      const own=page.Mundos.view(season.board,{seasonAccess:{availableCases:[id],completed:[id]}});
      assert.ok(own.includes('href="#mundos-jugar?id='+id+'">Ver mi desenlace'));
    }
  }
});

test('los expedientes, el plano y el catálogo de Valdemar respetan cada bloque y los accesos antiguos',async()=>{
  const page=await publicSite(),options={canPlay:true,openedMonths:[2],completed:[5]};
  for(let id=1;id<=12;id++){
    page.location.hash='#mapa?lugar='+id;
    const map=page.ValdemarPlano.view(options),detail=page.ValdemarCatalog.detail(id,options);
    assert.ok(map.includes(page.ValdemarCatalog.get(id).title));
    assert.ok(map.includes('data-access="'+(id===5?'done':id>=6&&id<=8?'open':'preview')+'"'));
    const item=page.ValdemarCatalog.get(id);
    assert.ok(detail.includes(item.title)&&detail.includes(item.question)&&detail.includes(item.open),item.title);
    assert.ok(detail.includes('A · '+item.roleA)&&detail.includes('B · '+item.roleB),item.title);
    assert.ok(detail.includes('class="abre-prologo" href="/pareja/?caso='+id+'"'),item.title);
    assert.doesNotMatch(detail,/data-vd-offhook|id="carta-de-ada"/);
    if(id>=5&&id<=8)assert.ok(detail.includes('/#valdemar-jugar?id='+id));
    else assert.ok(!detail.includes('href="/#valdemar-jugar?id='+id+'"'));
  }
  const list=page.ValdemarCatalog.list({...options,month:2});
  assert.match(list,/Pieza recuperada/);
  assert.match(list,/href="\/#valdemar-jugar\?id=5" aria-label="Ver mi desenlace/);
  assert.match(list,/href="\/#valdemar-jugar\?id=6" aria-label="Jugar/);
  assert.ok(page.Colecciones.menu('umbravia').includes('href="/#mapa"'));
});

test('el catálogo diferencia en una misma fila el acceso, la pieza conservada y la vista previa',async()=>{
  const page=await publicSite();
  page.location.hash='#casos?mundo=expedicion';
  const html=page.ValdemarCatalog.list({month:1,seasonAccess:{availableCases:[13,15],completed:[13,14]}});
  assert.match(html,/class="vd-card-action" href="\/#mundos-jugar\?id=13" aria-label="Ver mi desenlace/);
  assert.match(html,/class="vd-card-action" href="\/#mundos-jugar\?id=15" aria-label="Jugar/);
  assert.doesNotMatch(html,/href="\/#mundos-jugar\?id=(14|16)"/);
  assert.equal((html.match(/class="vd-card-info"/g)||[]).length,2);
  assert.ok(html.includes('Mis partidas')&&!html.includes('class="catalog-demo"'));
});

test('los cuatro mapas abren su directorio y las 48 fichas enlazan el reto de la aventura seleccionada',async()=>{
  const page=await publicSite();
  for(const [seasonIndex,season] of page.Colecciones.seasons.entries()){
    page.location.hash='#'+season.board;
    const map=seasonIndex?page.Mundos.view(season.board):page.ValdemarPlano.view({});
    assert.ok(map.includes('class="extra-mapa-link" href="/#desafios?mundo='+season.board+'"'));
    for(let local=1;local<=12;local++){
      const id=12*seasonIndex+local;
      const expected=(href,html)=>{
        const links=html.match(/<a class="extra-ficha-link"[^>]*>/g)||[];
        assert.equal(links.length,id===1?0:1,season.name+' '+local);
        if(links.length)assert.ok(links[0].includes('href="'+href+'"'),links[0]);
      };
      for(const allowed of [false,true]){
        const viewer=seasonIndex?{seasonAccess:{availableCases:allowed?[id]:[]}}:{admin:allowed};
        const target=id===1?'/#desafios?seccion=sala':allowed?
          '/#'+(seasonIndex?'mundos':'valdemar')+'-jugar?id='+id+'&amp;seccion=reto':
          '/#desafios?mundo='+season.board+'&amp;reto='+id;
        page.location.hash='#'+season.board+'?lugar='+local;
        const mapStop=seasonIndex?page.Mundos.view(season.board,viewer):page.ValdemarPlano.view(viewer);
        expected(target,mapStop);
        page.location.hash+='&seccion=ficha';
        const standalone=seasonIndex?page.Mundos.view(season.board,viewer):page.ValdemarCatalog.detail(id,viewer);
        expected(target,standalone);
        for(const [pageHtml,count] of [[mapStop,1],[standalone,local===1?1:0]]){
          const doors=pageHtml.match(/<a class="season-room-door"[^>]*>[\s\S]*?<\/a>/g)||[];
          assert.equal(doors.length,count,season.name+' '+local);
          if(!count)continue;
          const room=page.Colecciones.sala(season.board);
          assert.ok(doors[0].includes('src="'+room.photo+'"'));
          assert.ok(doors[0].includes(room.title));
          assert.ok(doors[0].includes('href="'+(seasonIndex?room.href.replace('&','&amp;'):'/#desafios?seccion=sala')+'"'));
        }
      }
    }
  }
});
