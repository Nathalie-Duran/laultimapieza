(() => {
  'use strict';
  window.ArchivoObjetos.registerDesk(12,{
    prefix:'oficina', bag:'Maletín de rectificaciones', route:'Recorrido por la oficina',
    opening:'El encargo de rectificación', objectsTitle:'Fuentes de esta sala',
    openingPhoto:'/oficina-objeto-archivo.webp',
    phases:[
      {action:'Calibrar los tres relojes',sign:'◷'},
      {action:'Trazar el recorrido',sign:'⇄'},
      {action:'Sincronizar la cinta',sign:'≋'},
      {action:'Ordenar los contactos',sign:'▦'},
      {action:'Preparar la rectificación',sign:'✎'}
    ],
    objects:[
      'senal','pasajeros','matriz','circuito','trafico','sello','oido','marcas','central',
      'cortes','libreta','vecina','pliego','acta','archivo'
    ]
  });
})();
