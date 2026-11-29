export const mansionArcadeCatalog = [
  ['archivo', 'El archivo cifrado', 'Averigua en qué escondite dejó la archivera la lista de aquella noche.'],
  ['relojero', 'El relojero de Valdemar', 'Ajusta la marcha del reloj con las mediciones de la otra casa.'],
  ['museo', 'El museo de las sombras', 'Sigue el rastro de la pieza que falta en la vitrina.'],
  ['cartas', 'Las cartas de Ada', 'Restaura la correspondencia y descubre qué pasó con la copia de la fotografía.'],
  ['jardin', 'El jardín olvidado', 'Reconstruye cómo repartió Ada el agua durante la tormenta.'],
  ['espejo', 'El espejo imposible', 'Mide el desplazamiento del reflejo y dirige la luz hasta su destino.']
].map(([id,title,description]) => Object.freeze({id,title,description,prize:0}));
