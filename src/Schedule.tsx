import React from 'react';
import { Scale, PenTool, GraduationCap, Baby, School, Layers } from 'lucide-react';

export default function Schedule() {
  return (
    <div className="cronograma-container">
      {/* COVER */}
      <div className="cover">
        <div className="cover-logo">
          <img src="https://i.ibb.co/Xrjrrhb8/IARG-LOGO.png" alt="IAR Gestión" className="h-16 sm:h-20 object-contain" />
        </div>
        <div className="cover-badge">Concurso Público de Oposición</div>
        <h1>Cronograma CPO 2026</h1>
        <h2>Nivel 1 · Mayo – Junio 2026</h2>
        <div className="cover-meta">
          <div className="cover-stat"><div className="val">16</div><div className="lbl">Clases totales</div></div>
          <div className="cover-stat"><div className="val">3</div><div className="lbl">Módulos</div></div>
          <div className="cover-stat">
            <div className="flex gap-2 items-center mb-1 mt-1">
               <span className="bg-indigo-600 text-white text-sm sm:text-base font-bold w-10 h-10 flex justify-center items-center rounded-lg shadow-sm">Lun</span>
               <span className="bg-indigo-600 text-white text-sm sm:text-base font-bold w-10 h-10 flex justify-center items-center rounded-lg shadow-sm">Mié</span>
               <span className="bg-indigo-600 text-white text-sm sm:text-base font-bold w-10 h-10 flex justify-center items-center rounded-lg shadow-sm">Vie</span>
            </div>
            <div className="lbl">Días de clases</div>
          </div>
        </div>
        <div className="cover-desc">
          Este cronograma presenta el programa completo del Curso para Concurso Público de Oposición 2026, Nivel 1. El curso abarca 16 clases distribuidas en tres módulos principales: Marco Legal y Normativo, Formación Instrumental y Formación Específica, cubriendo aspectos fundamentales de la educación paraguaya. <strong style={{color: 'var(--mod1)'}}>Nota:</strong> El viernes 15 de mayo (Día de la Madre) no se dicta clase; la sesión se traslada al lunes 18 de mayo.
        </div>
      </div>

      {/* MÓDULO I */}
      <div className="mod-header mod1">
        <div className="mod-icon"><Scale /></div>
        <div>
          <div className="mod-title">Módulo I: Marco Legal y Normativo</div>
          <div className="mod-sub">Clases 1–6 &nbsp;·&nbsp; Fundamentos legales y normativos del sistema educativo</div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod1c">01</div>
          <div className="class-info">
            <div className="class-title">Introducción al Curso</div>
            <div className="class-date mod1d">📅 Lunes, 4 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item">
            <div className="item-num mod1n">1</div>
            <div className="item-text">Introducción al curso – Informaciones generales sobre el curso</div>
          </div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod1c">02</div>
          <div className="class-info">
            <div className="class-title">Constitución y Códigos Fundamentales</div>
            <div className="class-date mod1d">📅 Miércoles, 6 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod1n">1</div><div className="item-text">Constitución Nacional del Paraguay de 1992. Capítulo IV: de los derechos de la familia. Capítulo V: de los pueblos indígenas. Capítulo VII: de la educación y la cultura. Capítulo VIII: del trabajo. 20 de junio de 1992.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">2</div><div className="item-text">Ley N° 1680 de 2001. Código de la niñez y la adolescencia. 30 de mayo de 2001.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">3</div><div className="item-text">Ley N° 6083 de 2018. Por la cual modifica los artículos 29, 41, 92, 93, 94, 95, 96, 158, 159, 165, 167 y 175 de la Ley N° 1680/01 Código de la niñez y la adolescencia. 30 de mayo de 2018.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">4</div><div className="item-text">Ley N° 1264 de 1998. General de educación. 26 de mayo de 1998.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">5</div><div className="item-text">Ley N° 1725 de 2001. Estatuto del educador. 13 de septiembre de 2001.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod1c">03</div>
          <div className="class-info">
            <div className="class-title">Leyes de Educación Inclusiva y Diversidad</div>
            <div className="class-date mod1d">📅 Viernes, 8 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod1n">1</div><div className="item-text">Ley N° 5749 de 2017. Que establece la Carta Orgánica del Ministerio de Educación y Ciencias. 24 de enero de 2017.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">2</div><div className="item-text">Ley N° 3231 de 2007. Educación escolar indígena. 29 de junio de 2007.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">3</div><div className="item-text">Ley N° 4251 de 2010. De lenguas. 29 de diciembre de 2010.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">4</div><div className="item-text">Ley N° 5136 de 2013. Educación inclusiva. 23 de diciembre de 2013.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">5</div><div className="item-text">Decreto N° 2837 de 2014. Por el cual se reglamenta la Ley de educación inclusiva. 22 de diciembre de 2014.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">6</div><div className="item-text">Resolución N° 17267 de 2018. Ministerio de Educación y Ciencias. Por la cual se aprueban los lineamientos para un sistema educativo inclusivo en el Paraguay, en instituciones educativas de gestión oficial, privada subvencionada y privada de este Ministerio. 16 de mayo de 2018.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod1c">04</div>
          <div className="class-info">
            <div className="class-title">Gestión Escolar y Protección</div>
            <div className="class-date mod1d">📅 Lunes, 11 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod1n">1</div><div className="item-text">Ley N° 6999 de 2022. Que incorpora la educación cooperativa a la malla curricular de la educación pública y privada desde el primer grado de la educación escolar básica hasta el tercer curso de la educación media.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">2</div><div className="item-text">MEC. (2020). Informe nacional de resultados SNEPE 2018.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">3</div><div className="item-text">MEC-JICA. (2016). Manual de orientación para el fortalecimiento de la gestión escolar.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">4</div><div className="item-text">MEC. (2015). Técnicas activas del aprendizaje.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">5</div><div className="item-text">Resolución N° 376 de 2025. Ministerio de Educación y Ciencias. Por la cual se aprueba el documento orientaciones técnicas para la atención de alumnos con necesidades educativas específicas de apoyo educativo y se establece su aplicación obligatoria en instituciones educativas de los diferentes niveles y modalidades de gestión oficial, privada y privada subvencionada de los distintos niveles y modalidades educativas de todo el país, versión 1.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">6</div><div className="item-text">Resolución N° 784 de 2024. Ministerio de Educación y Ciencias. Por la cual se establecen medidas cautelares de protección aplicables ante denuncias de supuestos hechos punibles contra niños, niñas y adolescentes escolarizados, atribuidos a directores, docentes o funcionarios de instituciones educativas oficiales, privadas y privadas subvencionadas del ministerio de educación y ciencias, y se deroga la resolución ministerial N° 711 de fecha 27 de julio de 2022. 17 de mayo de 2024.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod1c">05</div>
          <div className="class-info">
            <div className="class-title">Protocolos y Programas Educativos</div>
            <div className="class-date mod1d">📅 Miércoles, 13 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod1n">1</div><div className="item-text">Resolución N° 684 de 2024. Ministerio de Educación y Ciencias. Por la cual se aprueba el protocolo ante la presencia y/o uso de sustancias psicoactivas, en instituciones educativas de todos los niveles y modalidades del sistema educativo nacional – versión 1/2024. 29 de abril de 2024.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">2</div><div className="item-text">Resolución N° 913 de 2023. Ministerio de Educación y Ciencias. Por la cual se aprueba el código de ética del Ministerio de Educación y Ciencias – Versión 6. 29 de diciembre de 2023.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">3</div><div className="item-text">Resolución N° 825 de 2023. Ministerio de Educación y Ciencias. Por la cual se aprueba el programa de mejoramiento de la educación paraguaya 2023-2028 "Ñamombarete Tekombo'e". 28 de diciembre de 2023.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">4</div><div className="item-text">Resolución N° 563 de 2023. Ministerio de Educación y Ciencias. Por la cual se establecen los documentos administrativos y técnicos pedagógicos de tenencia obligatoria en las instituciones educativas de gestión oficial, privada y privada subvencionada de los niveles y modalidades del sistema educativo.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">5</div><div className="item-text">Resolución N° 288 de 2023. Ministerio de Educación y Ciencias. Por la cual se aprueba la guía de actuación en el ámbito educativo ante la detección de acoso o abuso sexual en la niñez y adolescencia – Versión 2/2023. 22 de febrero de 2023.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">6</div><div className="item-text">Resolución N° 203 de 2023. Ministerio de Educación y Ciencias. Por la cual se aprueba el protocolo de atención a situaciones de maltrato en el ámbito educativo del Ministerio de Educación y Ciencias, versión 1/2023. 10 de febrero de 2023.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod1c">06</div>
          <div className="class-info">
            <div className="class-title">Seguridad y Atención Educativa</div>
            <div className="class-date mod1d">📅 Lunes, 18 de Mayo &nbsp;<span style={{fontSize:'11px', opacity:.7}}>(Postergada · Día de la Madre)</span></div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod1n">1</div><div className="item-text">Resolución N° 183 de 2023. Ministerio de Educación y Ciencias. Por la cual se aprueba el protocolo de seguridad para instituciones educativas seguras a nivel país de gestión oficial, privada y privado-subvencionada del país, versión 2, del Ministerio de Educación y Ciencias. 7 de febrero de 2023.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">2</div><div className="item-text">Resolución N° 713 de 2022. Ministerio de Educación y Ciencias. Por la cual se aprueba el formato para la elaboración del plan de mejora institucional – versión 1, del Ministerio de Educación y Ciencias. 27 de julio de 2022.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">3</div><div className="item-text">Resolución N° 22715 de 2018. Ministerio de Educación y Ciencias. Por la cual se aprueba el reglamento para la implementación del servicio de atención educativa compensatoria (SAEC) en los espacios educativos de hospitales, centros abiertos, centros comunitarios, hogares y albergues de gestión pública, privada y privada subvencionada. 7 de junio de 2018.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">4</div><div className="item-text">Resolución N° 1848 de 2015. Ministerio de Educación y Ciencias. Por la cual se aprueba el protocolo para la atención pedagógica a estudiantes en situación de riesgo, de instituciones educativas de los niveles de educación inicial, escolar básica, media y permanente. 27 de julio de 2015.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">5</div><div className="item-text">Resolución N° 8353 de 2012. Ministerio de Educación y Ciencias. Protocolo de atención para los casos de violencia y acoso escolar en las instituciones educativas dependientes del Ministerio de Educación y Ciencias. 2 de mayo de 2012.</div></div>
          <div className="cpo-item"><div className="item-num mod1n">6</div><div className="item-text">MEC. (2012) Anexo de la N° 8353 de 2012. Aprender sin miedo.</div></div>
        </div>
      </div>

      {/* MÓDULO II */}
      <div className="mod-header mod2" style={{ breakBefore: 'page' }}>
        <div className="mod-icon"><PenTool /></div>
        <div>
          <div className="mod-title">Módulo II: Formación Instrumental</div>
          <div className="mod-sub">Clase 7 &nbsp;·&nbsp; Herramientas y competencias para la enseñanza</div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod2c">07</div>
          <div className="class-info">
            <div className="class-title">Lectura, Escritura y Tecnología Educativa</div>
            <div className="class-date mod2d">📅 Miércoles, 20 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod2n">1</div><div className="item-text">MEC (2023). Ñe'ēry. Programa de lectura, escritura y oralidad.</div></div>
          <div className="cpo-item"><div className="item-num mod2n">2</div><div className="item-text">MEC. (2022). El estudio ERCE 2019 y los niveles de aprendizaje en Lectura.</div></div>
          <div className="cpo-item"><div className="item-num mod2n">3</div><div className="item-text">MEC. (2019). Competencias lectoras y hábitos de lectura en Paraguay.</div></div>
          <div className="cpo-item"><div className="item-num mod2n">4</div><div className="item-text">MEC. (2018). Usos educativos de las redes sociales.</div></div>
          <div className="cpo-item"><div className="item-num mod2n">5</div><div className="item-text">MEC. (2016). Especialización en aprendizajes basados en redes y liderazgo pedagógico. Módulo II Tecnologías de la información y la comunicación aplicadas a la educación.</div></div>
        </div>
      </div>

      {/* MÓDULO III */}
      <div className="mod-header mod3">
        <div className="mod-icon"><GraduationCap /></div>
        <div>
          <div className="mod-title">Módulo III: Formación Específica</div>
          <div className="mod-sub">Clases 8–16 &nbsp;·&nbsp; Programas y metodologías por nivel educativo</div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod3c">08</div>
          <div className="class-info">
            <div className="class-title">Educación Inicial – Parte I</div>
            <div className="class-date mod3d">📅 Viernes, 22 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="section-label mod3s"><Baby /> Educación Inicial</div>
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">MEC. (2019). Maestra mochilera/facilitador comunitario. Guía de implementación.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">MEC (2016). Colorín colorado… esta historia se ha iniciado. Desarrollo del lenguaje de 0 a 3 años.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">MEC (2016). Colorín colorado… esta historia continúa. Desarrollo del lenguaje II de 3 a 6 años.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">MEC. (2007). Programa educativo maternal.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">5</div><div className="item-text">MEC (2006). En cada rincón yo aprendo. Guía para el uso de rincones pedagógicos en el aula.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">6</div><div className="item-text">MEC. (2005). Marco curricular de la educación inicial.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod3c">09</div>
          <div className="class-info">
            <div className="class-title">Educación Inicial – Parte II</div>
            <div className="class-date mod3d">📅 Lunes, 25 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">MEC. (2004). Guía de planificación de la educación inicial.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">MEC. (2004). Programa para jardín de infantes y preescolar.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">MEC. (2004). Evaluación del proceso de aprendizaje.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">Resolución N° 1238 de 2023. Ministerio de Educación y Ciencias. Por la cual se aprueba el reglamento de la educación inicial, versión 1. 11 de agosto de 2023.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">5</div><div className="item-text">Resolución DGEIyEB N° 1525 de 2014. Dirección General de Educación Inicial y Escolar Básica. Ministerio de Educación y Ciencias. Por la cual se establecen criterios para la promoción de estudiantes del nivel de educación inicial y educación escolar básica.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod3c">10</div>
          <div className="class-info">
            <div className="class-title">1° y 2° Ciclos EEB – Parte I</div>
            <div className="class-date mod3d">📅 Miércoles, 27 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="section-label mod3s"><School /> 1° y 2° Ciclos de Educación Escolar Básica</div>
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">MEC. (2024). Orientaciones prácticas para la implementación del programa Ñe'ēry. 1° y 2° ciclos de EEB.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">MEC. (2024). Programa de formación de docentes en servicio, de los 1° y 2° ciclos de la educación escolar básica, en estrategias de enseñanza de lectura y escritura. Cambio de paradigmas en la pedagogía de la lengua: módulos 1 al 3.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">MEC. (2023). Libros de textos digitales accesibles con enfoque en diseño universal para el aprendizaje. Comunicación 1° y 2° grados de la educación escolar básica.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">MEC. (2022). Reporte de resultado nacional. ERCE 2019. Paraguay.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">5</div><div className="item-text">MEC. (2022). Estudio sobre habilidades socioemocionales del ERCE 2019. Paraguay.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod3c">11</div>
          <div className="class-info">
            <div className="class-title">1° y 2° Ciclos EEB – Parte II</div>
            <div className="class-date mod3d">📅 Viernes, 29 de Mayo</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">MEC. (2022). Guía didáctica del docente de 4° al 6° grado de la EEB, castellano y matemática.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">MEC. (2022). Guía didáctica del docente de 1° al 3° grado de la EEB, comunicación y matemática.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">MEC. (2021). Guía del elaborador, educación escolar básica 1° y 2° ciclos.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">MEC. (2016). Enseñanza de las lenguas castellana y guaraní en el primer ciclo de la EEB.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">5</div><div className="item-text">MEC. (2015). Sistema de evaluación y promoción. Educación básica bilingüe para personas jóvenes y adultas.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod3c">12</div>
          <div className="class-info">
            <div className="class-title">1° y 2° Ciclos EEB – Parte III</div>
            <div className="class-date mod3d">📅 Lunes, 1 de Junio</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">Resolución DGEIyEB N° 1525 de 2014. Dirección General de Educación Inicial y Escolar Básica. Ministerio de Educación y Ciencias. Por la cual se establecen criterios para la promoción de estudiantes del nivel de educación inicial y educación escolar básica.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">MEC. (2011). Fascículo de evaluación, primer y segundo ciclos de educación escolar básica.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">MEC. (2011). Diseño curricular. Educación básica bilingüe para personas jóvenes y adultas.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">MEC. (2008). Programas de estudios 1° al 6° grado de la educación escolar básica.</div></div>
        </div>
      </div>

      <div className="class-card" style={{ breakBefore: 'page' }}>
        <div className="class-head">
          <div className="class-num mod3c">13</div>
          <div className="class-info">
            <div className="class-title">3° Ciclo EEB y Educación Media – Parte I</div>
            <div className="class-date mod3d">📅 Miércoles, 3 de Junio</div>
          </div>
        </div>
        <div className="items-list">
          <div className="section-label mod3s"><Layers /> 3° Ciclo de Educación Escolar Básica y Educación Media</div>
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">MEC. (2023). Resultados del Paraguay en PISA 2022. Paraguay en PISA 2022. Principales hallazgos.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">Resolución N° 2450 de 2017. Ministerio de Educación y Ciencias. Por la cual se aprueba la implementación de la modalidad denominada educación básica abierta (EBA), en el tercer ciclo de la educación escolar básica.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">Resolución DGTCEEByEM N° 1256 de 2025. Dirección General de Tercer Ciclo de la Educación Escolar Básica y de la Educación Media. Ministerio de Educación y Ciencias. Por la cual se aprueba la propuesta del plan curricular diferenciado con la modalidad educación básica abierta (EBA), para ser implementado en el 7°, 8°, 9° grados del tercer ciclo de la educación escolar básica.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">MEC. (2017). Diseño curricular para la educación básica abierta (EBA).</div></div>
          <div className="cpo-item"><div className="item-num mod3n">5</div><div className="item-text">Resolución N° 5088 de 2024. Ministerio de Educación y Ciencias. Por la cual se actualiza el procedimiento para la conformación del cuadro de honor de estudiantes del tercer ciclo de la educación escolar básica y de los bachilleratos científico y técnico de la educación media, en instituciones educativas de gestión oficial, privada y privada subvencionada de todo el país.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod3c">14</div>
          <div className="class-info">
            <div className="class-title">3° Ciclo EEB y Educación Media – Parte II</div>
            <div className="class-date mod3d">📅 Viernes, 5 de Junio</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">Resolución DGTCEEByEM N° 4119/24. Dirección General de Tercer Ciclo de la Educación Escolar Básica y de la Educación Media. Ministerio de Educación y Ciencias. Por la cual se reglamentan los procedimientos para la organización e implementación de proyectos de visitas técnico-pedagógicas y de excursiones escolares de estudiantes de instituciones educativas del tercer ciclo de la educación escolar básica y de la educación media de gestión oficial, privada y privada subvencionada.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">Decreto N° 915 de 2023. Por el cual se aprueba el plan de acción contra el abuso de drogas SUMAR, 2023 al 2026. SUMAR plan de acción contra el abuso de drogas. Material educativo para el docente. Tercer ciclo de la educación escolar básica.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">Resolución N° 706 de 2023. Ministerio de Educación y Ciencias. Guía de implementación de los bachilleratos técnicos.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">Resolución DGTCEEByEM N° 257 de 2023. Dirección General del Tercer Ciclo de la Educación Escolar Básica y Educación Media. Ministerio de Educación y Ciencias. Por la cual se modifica parcialmente la Resolución N° 03/2009 por la cual se aprueba el documento de valoración de los aprendizajes para la promoción de estudiantes de la educación media y la Resolución N° 101/2014 por la cual se aprueba el documento de criterios de promoción para los/las estudiantes del bachillerato científico de la educación media. 17 de mayo de 2023.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod3c">15</div>
          <div className="class-info">
            <div className="class-title">3° Ciclo EEB y Educación Media – Parte III</div>
            <div className="class-date mod3d">📅 Lunes, 8 de Junio</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">MEC. (2021). Guía del elaborador. 3° ciclo, Educación Escolar Básica.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">MEC. (2021). Guía del elaborador, educación media.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">Resolución N° 2141 de 2016. Ministerio de Educación y Ciencias. Por la cual se incorpora la disciplina educación para la seguridad vial, en el plan común de todas las especialidades del bachillerato técnico, impartidas en las instituciones educativas de gestión oficial, privada y privada subvencionada del país. 15 de febrero de 2016.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">MEC. (2014). Programas de estudios. 7° al 9° grado del tercer ciclo de EEB: perfil del egresado, principios curriculares, componente fundamental, educación bilingüe, componente local, adecuación curricular.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">5</div><div className="item-text">MEC. (2014) Programas de estudios. 1° al 3° curso, educación media. Plan común: objetivos generales, perfil del egresado, competencias generales, desarrollo de capacidades, uso de las lenguas oficiales como lenguas de enseñanza, adecuación curricular, componentes curriculares, metas de aprendizajes.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">6</div><div className="item-text">Resolución DGTCEEByEM N° 101 de 2014. Dirección General de Media. Ministerio de Educación y Ciencias. Por la cual se aprueba el documento criterios de promoción para los estudiantes del bachillerato científico de la educación media. 20 de mayo de 2014.</div></div>
        </div>
      </div>

      <div className="class-card">
        <div className="class-head">
          <div className="class-num mod3c">16</div>
          <div className="class-info">
            <div className="class-title">3° Ciclo EEB y Educación Media – Parte IV</div>
            <div className="class-date mod3d">📅 Miércoles, 10 de Junio</div>
          </div>
        </div>
        <div className="items-list">
          <div className="cpo-item"><div className="item-num mod3n">1</div><div className="item-text">Resolución MEC N° 1525 de 2014. Dirección General de Educación Inicial y Escolar Básica. Ministerio de Educación y Ciencias. Por la cual se establecen criterios para la promoción de estudiantes del nivel de educación inicial y educación escolar básica. 19 de mayo de 2014.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">2</div><div className="item-text">MEC. (2012). Sistema de evaluación y promoción. Educación media para personas jóvenes y adultas. MEC. (2011). Fascículo de evaluación, tercer ciclo de educación escolar básica.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">3</div><div className="item-text">MEC. (2011). Diseño Curricular, educación media para personas jóvenes y adultas.</div></div>
          <div className="cpo-item"><div className="item-num mod3n">4</div><div className="item-text">MEC. (2007). Diseño curricular para la educación media abierta (EMA).</div></div>
          <div className="cpo-item"><div className="item-num mod3n">5</div><div className="item-text">MEC. (2007). Currículo y transversales.</div></div>
        </div>
      </div>

      <div className="footer">
        <div><strong>Cronograma CPO 2026 – Nivel 1</strong> &nbsp;·&nbsp; Ministerio de Educación y Ciencias del Paraguay</div>
        <div>Mayo – Junio 2026 &nbsp;·&nbsp; IAR &amp; gestione</div>
      </div>
    </div>
  );
}
