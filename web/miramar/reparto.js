// Cada historia proporciona solo las claves que ya ha presentado en escena.
const cast={
 'ultimo-meridiano':[
  ['explorador','Beltrán','Peñafiel',null,'Explorador desaparecido.'],
  ['cartografo','Darío','Montalbán',null,'Cartógrafo a cargo de la ruta.'],
  ['ingeniera','Jimena','Echevarría',null,'Ingeniera de la expedición.'],
  ['guia','Samir','Haddad',null,'Guía local.'],
  ['arqueologa','Margot','Delacroix',null,'Arqueóloga.'],
  ['magnate','Konrad','Falkenberg',null,'Magnate.']
 ],
 'todas-las-vidas':[
  ['protagonista','Carlota','Montfort',49,'Restauradora de obras de arte.'],
  ['fotografo','Tristan','Delorme',51,'Fotógrafo francés. El gran amor de Carlota.','delorme'],
  ['exmarido','Rodrigo','Peñalver',53,'Exmarido de Carlota.'],
  ['hermana','Colette','Delorme',47,'Hermana de Tristan.','delorme'],
  ['amiga','Bárbara','Junyent',49,'Mejor amiga de Carlota desde la universidad.'],
  ['librero','Gaspard','Bellanger',78,'Propietario de la librería parisina.'],
  ['joven','Manon','',26,'Su identidad sigue siendo un misterio.']
 ],
 'division-cero':[
  ['inspectora','Berta','Zúñiga',null,'Inspectora de Asuntos Internos.'],
  ['director','Baltasar','Urrutia',null,'Director de División Cero.'],
  ['forense','Cayetana','Monfort',null,'Médica forense.'],
  ['audiovisual','Gael','Arcos',null,'Especialista audiovisual.'],
  ['investigador','Leandro','Barragán',null,'Antiguo investigador.'],
  ['desaparecida','Amalia','Cifuentes',null,'Primera desaparecida en 1976.'],
  ['trece','El Trece','',null,'Identidad desconocida.']
 ]
};
export function castFor(world){
 return discoveredCast(world,(cast[world]||[]).map(([id])=>id));
}
export function discoveredCast(world,known=[]){
 const visible=new Set(known);
 return (cast[world]||[]).filter(([id])=>visible.has(id)).map(([id,first,last,age,role])=>({
   id,name:[first,last].filter(Boolean).join(' '),age,role
 }));
}

// Reservas de los guiones anteriores. No se muestran en otras historias.
// Los nombres repetidos en borradores antiguos quedan reservados para evitar nuevos cruces.
const reserved=[
 ['Clara Vera Marcos Gabriel Alicia Elena Beatriz Irene Julián Lucía Alba Isabel Inés Nicolás Ana','Valdés Andrade Montenegro Salvatierra Costa'],
 ['Héctor Sara Álex Leonor Valeria Nora Ingrid Bruno Martín Víctor Rebeca Tomás Óscar Ofelia Augusto Ernesto Lucien','Montes Navarro Santacruz Castell Weiss Salas Alcázar Aranda Soler Ibáñez Llorente Mena Belmonte Ferrer Rivas'],
 ['Adrián','Valcárcel Varela']
];
const normalize=s=>s.trim().toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u0301\u0308]/g,'').normalize('NFC');
export function validateCast(roster=cast){
 const given=new Set(),surnames=new Map();
 for(const [first,last] of reserved){
  first.split(' ').forEach(s=>given.add(normalize(s)));
  last.split(' ').forEach(s=>surnames.set(normalize(s),{}));
 }
 for(const [world,rows] of Object.entries(roster)){
  for(const [,first,last,,,family] of rows){
   const f=normalize(first),l=normalize(last);
   if(given.has(f))throw Error('Nombre repetido en '+world+' · '+first);
   given.add(f);
   if(!l)continue;
   const owner=surnames.get(l);
   if(owner&&(!family||owner.world!==world||owner.family!==family))throw Error('Apellido repetido en '+world+' · '+last);
   surnames.set(l,{world,family});
  }
 }
 return true;
}
