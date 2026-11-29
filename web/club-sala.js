(() => {
  'use strict';
  window.ClubDeJuegos = window.ArchivoObjetos.registerDesk(11,{
    prefix:'club', bag:'Cartera del club', route:'Recorrido por el club',
    opening:'La vitrina de la final', objectsTitle:'Objetos del club',
    phases:[
      {action:'Orientar la fotografía', sign:'↻'},
      {action:'Reconstruir las retiradas', sign:'♞'},
      {action:'Ensayar el tanteo', sign:'±'},
      {action:'Leer el tablero desde la grada', sign:'▦'},
      {action:'Completar el acta', sign:'✎'}
    ],
    objects:['mesa','neg','peon','onda','tiras','marca','reglas','valores',
      'variantes','papeletas','descanso','cora','copias','editor','talon']
  });
})();
