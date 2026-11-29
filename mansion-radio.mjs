// The recording and the answers belong to the authenticated edition. Keep its
// controls, contribution flags and existing notebook positions on resumed games.
export function radioEdition(edition) {
  const level = edition.levels[10];
  if (level?.title !== 'La frecuencia de Ada' || level.room !== 'laboratorio' ||
      !level.contributions?.A?.controlIds.includes('frecuencia') ||
      !level.contributions?.B?.controlIds.includes('division')) return edition;

  const division = level.controls.find(field => field.id === 'division');
  const selected = division?.options?.find(option => option.value === level.solution.division);
  const actual = Number(String(selected?.label ?? level.solution.division).match(/\d+/)?.[0]);
  const frequency = Number(String(level.solution.frecuencia).match(/\d+/)?.[0]);
  if (!Number.isInteger(actual) || actual < 40 || actual > 43 || frequency !== 640 + 10 * (actual - 40)) return edition;

  const table = level.evidence.find(item => item.role === 'A' && item.title === 'Tabla de sintonía');
  const card = level.evidence.find(item => item.role === 'B' && item.title === 'Tarjeta de calibración');
  if (!table || !card) return edition;
  const observed = actual + 1;
  const evidence = level.evidence.map(item => {
    if (item === table) return {...item, image:'/mansion-ada-tabla.webp',
      imageAlt:'Hoja de la emisora con una fila por división y su frecuencia en kilohercios.',
      text:'Registro de la emisora de Ada. División 40 · 640 kHz. División 41 · 650 kHz. División 42 · 660 kHz. División 43 · 670 kHz. Usa la fila de la división que haya confirmado el taller.'};
    if (item === card) return {...item, image:'/mansion-ada-calibracion.webp',
      imageAlt:'Tarjeta de taller con dos agujas y la anotación de que el indicador adelanta una división.',
      text:'«La aguja se quedó torcida durante la tormenta. Siempre marca una división de más. Para hallar la división real, resta una a la lectura del otro puesto». Al pie, Ada dibujó un contacto para ensayarlo con el patrón de taller.'};
    return item;
  });
  evidence.push(
    {role:'A', title:'Cristal de la antena', text:'Al apagarse la emisora quedó una raya en el cristal. Con la lámpara de lado podrás leer dónde estaba la aguja cuando Ada llamó.',
      image:'/mansion-instrument-radio.webp', imageAlt:'Receptor de madera con una escala de cristal sobre el mando.',
      radioTest:{button:'Encender la luz rasante', marks:[40,41,42,43,44], reading:observed,
        result:'La raya del cristal corta la división '+observed+'. Esta es la lectura que necesita el taller de la casa abandonada.'}},
    {role:'B', title:'Contacto de prueba', text:'El botón del taller inyecta una señal de referencia en la división 40. Púlsalo y compara el patrón con la aguja de este receptor.',
      image:'/mansion-instrument-radio.webp', imageAlt:'Receptor de taller con una escala de comprobación.',
      radioTest:{button:'Inyectar el tono patrón', marks:[40,41,42,43,44], reference:40, reading:41,
        result:'El patrón está en 40 y la aguja señala 41. El indicador adelanta una división. Aplica ese desfase a la raya del cristal de la casa habitada.'}}
  );
  const contributions = {
    A:{...level.contributions.A, objective:'Ilumina el cristal de la antena y comunica su marca. Usa la división corregida del taller para sintonizar la emisora.',
      feedback:'Esa frecuencia solo devuelve estática. Localiza en la tabla la fila de la división corregida en el taller.',
      success:'La emisora queda sintonizada. Cuando el otro puesto fije la división, se abrirá el canal de Ada.'},
    B:{...level.contributions.B, objective:'Prueba el contacto patrón. Usa su desfase para corregir la lectura del cristal de la casa habitada.',
      feedback:'La aguja sigue desviada. Compara la señal patrón con lo que marca el receptor y aplica la diferencia a la lectura del otro cristal.',
      success:'La corrección ha quedado fijada. Comunica la división real para que la otra casa encuentre los kHz.'}
  };
  const revised = {...level, evidence, contributions,
    brief:'La voz de Ada asoma entre dos golpes de estática. En la casa habitada queda el rastro de su última llamada. Treinta años después, el taller conserva la prueba que permite corregir aquella lectura.',
    arrival:'La estática da paso a la voz de Ada. Más arriba empieza a correr una cinta de papel. Sigue el cable hasta la cabina de telegrafía.'};
  const levels = [...edition.levels]; levels[10] = revised;
  const hints = [...edition.hints];
  hints[10] = ['En la casa habitada, enciende la luz sobre el cristal. En la abandonada, pulsa el contacto de prueba y observa las dos marcas.',
    'El patrón permite saber cuánto adelanta el indicador. Resta ese desfase a la raya de la antena. Busca la división corregida en la tabla para obtener los kHz.'];
  return {...edition, levels, hints};
}
