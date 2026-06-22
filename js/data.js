/* ====================================================================
   data.js — Contenido pedagógico de la Cartilla Ambiental
   "¡Venga Mano! Estudie Conmigo" - Colegio Luis Carlos Galán Sarmiento
   ==================================================================== */

const CARTILLA_DATA = {

  modulos: {
    giron: { titulo: "I. Girón", icon: "🏛️" },
    ambiental: { titulo: "II. Proyecto Ambiental", icon: "🌱" },
    riesgos: { titulo: "III. Prevención de Riesgos Físicos", icon: "⚠️" },
    vial: { titulo: "IV. Seguridad Vial", icon: "🚦" },
    saludable: { titulo: "V. Estilos de Vida Saludables", icon: "🥗" },
    emprendimiento: { titulo: "VI. Proyecto de Emprendimiento", icon: "💡" }
  },

  /* ---------------- MÓDULO I: GIRÓN ---------------- */
  giron: {
    intro: `Girón, "Monumento Nacional" del departamento de Santander, nos invita a apreciar su flora y fauna únicas, descubrir las leyendas que han marcado su historia y disfrutar de su deliciosa gastronomía.`,
    historia: {
      fundacion: "15 de enero de 1631",
      fundador: "Francisco Mantilla de los Ríos",
      texto: `A impulso de Don Francisco Mantilla de los Ríos fue fundada la ciudad el 15 de enero de 1631 y erigida por Real Cédula de Felipe IV, siendo presidente del Nuevo Reino de Granada Don Sancho Girón. Posteriormente, a causa de una epidemia y una plaga de langostas, la ciudad fue trasladada de lugar el 30 de diciembre de 1638 al sitio Macaregua, donde hoy se encuentra.`,
      postfundacion: `En la mitad del siglo XVIII se formó la parte central de la localidad, logrando un desarrollo considerable en la agricultura, el comercio y la cultura. El sector histórico está comprendido por 64 hectáreas caracterizadas por una arquitectura colonial del siglo XVII: casas de paredes blancas, puertas y ventanas marrones, balcones amplios, calles empedradas y techos de tejas de barro.`
    },
    guanes: `Los guanes fueron un pueblo indígena que habitaba la región de Girón antes de la llegada de los españoles, considerados los primeros habitantes de esta zona. Eran conocidos por su organización social, su habilidad en la agricultura y su resistencia ante la colonización española. Dejaron un legado cultural significativo, incluyendo arquitectura, arte y tradiciones.`,
    vocabularioGuane: [
      {palabra:"Muy hunza", significado:"Buenos días"},
      {palabra:"Akundun", significado:"Agradecimiento"},
      {palabra:"Ñakuna", significado:"Adiós"},
      {palabra:"Yama", significado:"Agua (río o lago)"},
      {palabra:"Kaká", significado:"Comida o alimentos"},
      {palabra:"Manka", significado:"Tierra o suelo"},
      {palabra:"Yage", significado:"Planta sagrada o bebida ritual"},
      {palabra:"Carigua", significado:"Montaña"}
    ],
    lugaresTuristicos: [
      {nombre:"Basílica Menor de San Juan Bautista", desc:"La iglesia más antigua de Girón, réplica de la Basílica de Santa María Mayor de Roma, ubicada en la plaza principal. En su interior destaca el crucifijo del Señor de los Milagros."},
      {nombre:"Capilla Nuestra Señora de las Nieves", desc:"Arquitectura colonial levantada el 15 de mayo de 1757. Alberga una escultura de la Virgen tallada en madera con rostro de bronce."},
      {nombre:"Parroquia Santa Cruz", desc:"Segunda parroquia en antigüedad del municipio, fundada el 24 de agosto de 1969."},
      {nombre:"Puentes coloniales", desc:"Girón conserva seis puentes coloniales en piedra de lajas: el Puente el Moro, Puente San José y Puente las Nieves, entre otros."},
      {nombre:"La Casona", desc:"Restaurante tradicional junto a la plazuela las Nieves, con ambiente rústico y gastronomía típica santandereana."},
      {nombre:"Parque Peralta", desc:"Conocido como 'el de los enamorados' por su iluminación romántica; allí se construyó el primer caserío de Girón."},
      {nombre:"Parque las Nieves", desc:"Pequeña plaza en damero, sitio predilecto para matrimonios católicos en Santander."},
      {nombre:"Parque Principal", desc:"Sitio del antiguo mercado dominical colonial; allí está ubicada la Basílica Menor."},
      {nombre:"Parque Gallineral", desc:"El parque más extenso de la Villa de los Caballeros, en proceso de recuperación ambiental."},
      {nombre:"El Poblado", desc:"Principal puerta de entrada a Girón, con la 'Puerta Grande' como monumento característico."},
      {nombre:"Cañón de las Iguanas", desc:"Territorio con cascadas y pozos naturales en la vereda Chocoa, ideal para caminatas y deportes extremos."},
      {nombre:"Mansión del Fraile", desc:"Casa colonial con tres patios donde nació Eloy Valenzuela, participante de la Expedición Botánica de José Celestino Mutis."}
    ],
    comidaTipica: [
      {nombre:"Fritanga gironesa", desc:"Combinación de carnes de cerdo (chicharrones, costillas, longaniza, morcilla, chorizo) fritas hasta quedar crujientes y doradas. El Malecón es el sitio más famoso para disfrutarla."},
      {nombre:"Raspados", desc:"Bebida granizada típica con hielo triturado, esencias y frutas, con casi un siglo de tradición en Girón."}
    ],
    leyendas: [
      {titulo:"La Diosa Oro", texto:"Cuenta la leyenda que el Río de Oro debe su nombre a una diosa que vivía en sus aguas. Los guanes la trataban con respeto, pero los conquistadores españoles la lastimaron buscando el oro que guardaba. Con el tiempo, la contaminación y los desechos enfermaron a la diosa, quien tuvo que huir al océano, dejando el río sin agua. Se dice que regresa en forma de lluvia."},
      {titulo:"Los pollitos amarillos", texto:"En los potreros entre Pantano y Cantalta aparece una gallina con pollitos de oro sobre la tumba de un cacique. Para atraparlos hay que realizar un ritual especial que hasta ahora nadie ha logrado completar."},
      {titulo:"Antón García, el Jinete Sin Cabeza", texto:"Cada cuaresma, según la tradición oral de Girón, un jinete sin cabeza recorre las orillas del Río de Oro y las calles del centro histórico, cuidando las reliquias de sus antepasados."},
      {titulo:"Los cotudos", texto:"Historia real sobre los habitantes de Girón que padecían bocio (cotos) por el consumo de sal sin yodo, lo que generaba una inflamación visible en el cuello. La condición desapareció con la llegada de la sal yodada."}
    ],
    rioDeOro: `El Río de Oro atraviesa el área metropolitana de Bucaramanga y fue, en su época, centro de la fiebre del oro y motor del desarrollo regional, incluyendo el cultivo de cacao. Hoy enfrenta una crisis ecológica por contaminación y malas prácticas. Cuidar el río es cuidar la identidad y el futuro de la región.`,
    fauna: [
      {nombre:"Canario coronado", desc:"Ave popular como mascota por su canto y colorido plumaje. Se alimenta de semillas, insectos y frutas."},
      {nombre:"Tortolita rojiza", desc:"Ave pequeña de plumaje rojizo en el cuerpo y gris en las alas. Habita en vegetación baja cerca del agua."},
      {nombre:"Caracol africano", desc:"Especie invasora que llegó a Girón por introducción accidental en el comercio de plantas. Compite con especies nativas y afecta la agricultura."},
      {nombre:"Chulo (zopilote negro)", desc:"Ave carroñera que se alimenta de animales muertos, detectándolos por su agudo sentido del olfato."},
      {nombre:"Gavilán pollero", desc:"Rapaz que se alimenta de insectos, pequeños mamíferos y reptiles, adaptado a zonas urbanas y rurales."},
      {nombre:"Garcita bueyera", desc:"Ave de plumaje blanco que controla plagas agrícolas y ganaderas; indicador de un ecosistema saludable."}
    ],
    quiz: [
      {
        pregunta:"¿En qué fecha fue fundada la ciudad de Girón?",
        opciones:["15 de enero de 1631","30 de diciembre de 1638","24 de agosto de 1969","15 de mayo de 1757"],
        correcta:0
      },
      {
        pregunta:"¿Quién fundó Girón?",
        opciones:["Sancho Girón","Felipe IV","Francisco Mantilla de los Ríos","Eloy Valenzuela"],
        correcta:2
      },
      {
        pregunta:"¿Qué pueblo indígena habitó la región de Girón antes de la colonización?",
        opciones:["Los Muiscas del altiplano","Los Guanes","Los Wayuu","Los Taironas"],
        correcta:1
      },
      {
        pregunta:"¿Qué significa la palabra guane 'Yama'?",
        opciones:["Montaña","Comida","Agua","Tierra"],
        correcta:2
      },
      {
        pregunta:"Según la leyenda, ¿por qué la Diosa Oro tuvo que huir al océano?",
        opciones:["Porque se aburrió de Girón","Porque la contaminación y los desechos la enfermaron","Porque los guanes la expulsaron","Porque construyeron una represa"],
        correcta:1
      },
      {
        pregunta:"¿Cuántos puentes coloniales conserva Girón?",
        opciones:["Tres","Cuatro","Seis","Diez"],
        correcta:2
      }
    ]
  },

  /* ---------------- MÓDULO II: PROYECTO AMBIENTAL ---------------- */
  ambiental: {
    intro: `Este proyecto busca generar conciencia sobre el cuidado del agua, los páramos y los ecosistemas que sostienen la vida en nuestra región, así como fomentar el respeto por las normas ambientales escolares.`,
    cartaDel2070: `Una reflexión ficticia narrada por una persona en el año 2070, donde el agua se ha agotado por la contaminación y el cambio climático no atendido a tiempo. Recuerda cuando de joven podía bañarse largamente, beber toda el agua que quisiera y disfrutar de bosques y ríos limpios. Advierte que, de no actuar ahora, las próximas generaciones podrían vivir una crisis hídrica irreversible: racionamiento extremo de agua, aire contaminado y ecosistemas destruidos.`,
    paramos: {
      texto:`Los páramos son reguladores hídricos fundamentales: almacenan agua de la precipitación y la entregan gradualmente a los ríos durante todo el año. Ciudades como Bogotá, Medellín y Cali dependen de ellos para su abastecimiento en épocas secas. Colombia posee la mayor extensión de páramos del mundo, junto con Ecuador, Venezuela y Costa Rica.`,
      amenazas:`La ganadería extensiva, los cultivos de papa y amapola, y el cambio climático están degradando estos ecosistemas. El 88% de los páramos colombianos no están dentro de áreas protegidas, lo que los deja vulnerables a la minería y otras explotaciones.`,
      datoClave:"El derretimiento de los seis nevados de Colombia (Ruiz, Santa Isabel, Tolima, Huila, Sierra Nevada de El Cocuy y Sierra Nevada de Santa Marta) y la afectación al 75% de los páramos son consecuencias previstas del cambio climático."
    },
    huellaHidrica: {
      texto:`La huella hídrica mide el volumen total de agua dulce usado para producir bienes y servicios. Permite entender cómo el consumo humano impacta los sistemas hídricos a nivel global.`,
      datos:[
        "Producir 1 kilo de carne de res requiere 16.000 litros de agua.",
        "Una taza de café necesita 140 litros de agua para producirse.",
        "La huella hídrica de China es de aproximadamente 700 m³ por persona al año.",
        "Japón tiene una huella hídrica de 1.150 m³ por persona al año, el 65% proveniente del exterior.",
        "La huella hídrica de EE.UU. es de 2.500 m³ por persona al año."
      ]
    },
    comparendoAmbiental: [
      {falta:"Consumir goma de mascar dentro de la institución", sancion:"Recoger al menos 20 residuos del suelo o mobiliarios."},
      {falta:"Dañar los mobiliarios (bancas, muebles)", sancion:"Reparar el daño o compensarlo económicamente."},
      {falta:"Uso inapropiado de recipientes de basura", sancion:"Reponer el recipiente dañado o recoger la basura arrojada fuera."},
      {falta:"Poner en peligro la integridad física (correr de forma peligrosa)", sancion:"Exposición frente al curso sobre los peligros de esa conducta."},
      {falta:"Dificultar las actividades de aseo / Orinar o defecar en lugares no adecuados", sancion:"Limpiar el área afectada y comprar productos de aseo necesarios."},
      {falta:"Rayar paredes", sancion:"Limpiar y repintar las áreas afectadas."},
      {falta:"Desperdicio de energía", sancion:"Exposición sobre ahorro energético ante el curso."},
      {falta:"Desperdicio de agua (dejar llaves abiertas)", sancion:"Trabajo escrito sobre ahorro de agua, leído en clase; reincidencia implica citación a padres."},
      {falta:"Consumo de sustancias prohibidas", sancion:"Remisión a coordinación e inicio de proceso disciplinario (falta gravísima)."},
      {falta:"Lanzar objetos peligrosos (botellas, piedras)", sancion:"Remisión directa a coordinación con citación a padres (falta gravísima)."},
      {falta:"Dañar zonas verdes", sancion:"Reponer y sembrar las plantas deterioradas."},
      {falta:"Arrojar papeles / exceder canecas", sancion:"Recoger el exceso de basura, levantar 25 papeles y pagar multa en caso de reincidencia."},
      {falta:"Matoneo y bullying", sancion:"Ruta de atención galanista con remisión a coordinación y citación a padres."},
      {falta:"Contaminación auditiva", sancion:"Llamado de atención; a la tercera infracción, citación a padres."}
    ],
    quiz: [
      {pregunta:"¿Qué función cumplen los páramos en el ciclo del agua?", opciones:["Generan sequías","Son reguladores hídricos que almacenan y liberan agua","No tienen ninguna función ecológica","Solo producen oxígeno"], correcta:1},
      {pregunta:"¿Qué porcentaje de los páramos colombianos NO está dentro de áreas protegidas?", opciones:["25%","50%","88%","10%"], correcta:2},
      {pregunta:"¿Cuántos litros de agua se requieren para producir un kilo de carne de res?", opciones:["140 litros","1.600 litros","16.000 litros","160 litros"], correcta:2},
      {pregunta:"Según el comparendo ambiental, ¿qué sanción aplica por desperdiciar agua dejando llaves abiertas?", opciones:["Expulsión inmediata","Trabajo escrito sobre ahorro de agua leído en clase","Ninguna sanción","Multa económica únicamente"], correcta:1},
      {pregunta:"¿Cuál es la principal causa de disminución de los páramos según la cartilla?", opciones:["El turismo ecológico","La ganadería extensiva y cultivos de papa o amapola","La reforestación","La fauna silvestre"], correcta:1}
    ]
  },

  /* ---------------- MÓDULO III: PREVENCIÓN DE RIESGOS FÍSICOS ---------------- */
  riesgos: {
    intro:`Este módulo aborda dos grandes riesgos para la salud y seguridad de la comunidad: el dengue transmitido por el mosquito Aedes aegypti y la importancia de la mochila de emergencia ante sismos u otros desastres naturales.`,
    aedes: {
      descripcion:`El Aedes aegypti es el mosquito transmisor del dengue, zika, chikunguña y fiebre amarilla. Es de color gris con bandas blancas en abdomen y patas, tiene hábitos domiciliarios y pica principalmente al amanecer y al atardecer.`,
      ciclo:[
        "Huevos: la hembra los coloca en la pared interna de recipientes con agua limpia y quieta.",
        "Larvas: nacen en 2-3 días y se alimentan de bacterias y materia orgánica en el agua.",
        "Pupas: completan la metamorfosis en 7-10 días.",
        "Adulto: emerge listo para apareirse 24 horas después; el ciclo completo dura unos 15 días (7 con calor)."
      ],
      criaderos:"Tanques sin tapa, tachos, neumáticos, latas, botellas, floreros, bebederos de animales y canaletas obstruidas son criaderos comunes.",
      prevencion:[
        "Evitar recipientes con agua estancada.",
        "Poner boca abajo los recipientes que no se usen.",
        "Tapar los tanques de agua.",
        "Realizar limpieza frecuente en patios.",
        "Destapar los desagües de lluvia de los techos.",
        "Mantener piletas limpias y con cloro.",
        "Usar repelente cada tres horas."
      ],
      sintomas:["Fiebre elevada","Dolor de cabeza y articulaciones","Dolor detrás de los ojos","Náuseas y vómito","Sarpullido o brote en la piel","Cansancio general"],
      tratamiento:[
        "Asistir a un centro de salud para diagnóstico.",
        "Tomar únicamente los medicamentos recetados por el médico.",
        "Evitar picaduras usando repelente.",
        "Usar ropa que cubra la mayor parte de la piel."
      ]
    },
    mochilaEmergencia: [
      "Linterna con pilas (por posibles fallas eléctricas).",
      "Radio sin internet, TV ni redes de telefonía, para mantenerse informado.",
      "Agua envasada, preferiblemente sin gas.",
      "Alimentos no perecederos, livianos y fáciles de abrir.",
      "Ropa abrigadora: cobija, impermeable y zapatos extra.",
      "Encendedor o cerillos.",
      "Silbato para solicitar ayuda si se queda atrapado.",
      "Fotocopias de documentos importantes o copia en USB.",
      "Copia de las llaves de casa.",
      "Medicinas, leche en polvo, pañales si hay bebés o personas con tratamientos médicos."
    ],
    quiz: [
      {pregunta:"¿Qué enfermedades transmite el mosquito Aedes aegypti?", opciones:["Solo el dengue","Dengue, zika, chikunguña y fiebre amarilla","Malaria y tifoidea","Ninguna, es inofensivo"], correcta:1},
      {pregunta:"¿Dónde deposita sus huevos la hembra del Aedes aegypti?", opciones:["En el aire","En la tierra seca","En la pared interna de recipientes con agua limpia y quieta","En las hojas de los árboles"], correcta:2},
      {pregunta:"¿Cuánto dura aproximadamente el ciclo completo del mosquito (huevo a adulto)?", opciones:["1 día","15 días en promedio","6 meses","1 año"], correcta:1},
      {pregunta:"¿Cuál de estos NO es un síntoma típico del dengue?", opciones:["Fiebre elevada","Dolor detrás de los ojos","Crecimiento del cabello","Dolor muscular"], correcta:2},
      {pregunta:"¿Qué elemento es esencial en una mochila de emergencia para mantenerse informado sin depender de redes?", opciones:["Una tablet","Un radio sin internet ni redes de telefonía","Un teléfono inteligente","Una computadora portátil"], correcta:1}
    ]
  },

  /* ---------------- MÓDULO IV: SEGURIDAD VIAL ---------------- */
  vial: {
    intro:`La seguridad vial es responsabilidad de todos. Este módulo aborda comportamientos de riesgo comunes y la importancia de respetar las señales de tránsito para proteger la vida de peatones, ciclistas y conductores.`,
    riesgoColgarse:`Cogerse de la parte trasera de un vehículo en movimiento es extremadamente peligroso: expone a caídas, golpes contra el pavimento y colisiones con otros vehículos. Las lesiones pueden incluir fracturas, traumatismos craneales, lesiones medulares e incluso la muerte. La seguridad siempre debe ser lo primero.`,
    senalesTransito: [
      {tipo:"Preventivas", color:"Amarillas", funcion:"Advierten sobre un peligro o situación especial en la vía más adelante."},
      {tipo:"Reglamentarias", color:"Blancas con borde rojo", funcion:"Indican una restricción, prohibición u obligación que debe respetarse."},
      {tipo:"Informativas", color:"Azules o verdes", funcion:"Brindan información sobre rutas, lugares, servicios y distancias."}
    ],
    preguntasReflexion: [
      "¿Qué medidas crees que se podrían tomar para mejorar la seguridad vial en el colegio?",
      "¿Cómo debes comportarte si vas con un grupo de amigos o familiares mientras caminas?",
      "¿Cómo puedes contribuir a crear un entorno vial más seguro para todos?"
    ],
    quiz: [
      {pregunta:"¿Qué riesgo conlleva colgarse de la parte trasera de un automóvil?", opciones:["Ninguno, es seguro","Fracturas, traumatismos y riesgo de muerte","Solo cansancio","Mareo leve"], correcta:1},
      {pregunta:"¿De qué color son típicamente las señales de tránsito preventivas?", opciones:["Azules","Verdes","Amarillas","Rojas"], correcta:2},
      {pregunta:"¿Qué tipo de señal indica una restricción u obligación?", opciones:["Informativa","Reglamentaria","Preventiva","Decorativa"], correcta:1},
      {pregunta:"Al caminar en grupo por la vía, ¿cuál es el comportamiento más seguro?", opciones:["Caminar distraído mirando el celular","Caminar en orden, atentos al entorno y respetando las señales","Correr entre los carros","Ir todos juntos ocupando toda la calzada sin mirar"], correcta:1}
    ]
  },

  /* ---------------- MÓDULO V: ESTILOS DE VIDA SALUDABLES ---------------- */
  saludable: {
    intro:`Este módulo invita a reflexionar sobre la convivencia sana, el respeto a la diferencia y la prevención de todo tipo de violencia, como bases fundamentales de un estilo de vida saludable integral.`,
    tiposViolencia: [
      {tipo:"Interpersonal", desc:"Uso de fuerza física, verbal o psicológica entre personas: golpes, acoso, hostigamiento, gaslighting, abuso de posición dominante."},
      {tipo:"De Estado", desc:"Ejercida por el Estado en el monopolio de la violencia legítima; puede degenerar en terrorismo de Estado o genocidio."},
      {tipo:"Criminal", desc:"Crimen espontáneo u organizado con causas sociales, económicas o psicológicas: robo, violación, asesinato."},
      {tipo:"Política", desc:"Actos violentos legitimados en nombre de un objetivo político: revolución, resistencia, terrorismo."},
      {tipo:"Simbólica", desc:"Violencia invisible o institucional que favorece el dominio de un grupo sobre otro, según la tesis de Pierre Bourdieu."},
      {tipo:"Económica", desc:"Falta de consentimiento económico que puede anular contratos; reconocida cada vez más por la justicia."},
      {tipo:"Psicológica", desc:"Negligencia, abandono, insultos, humillaciones, marginación, comparaciones destructivas, restricción de la autodeterminación."},
      {tipo:"Natural", desc:"Violencia de las fuerzas de la naturaleza: tempestades, inundaciones, sismos, incendios forestales."},
      {tipo:"Ciberviolencia", desc:"Uso de redes sociales o internet para ridiculizar, divulgar contenido humillante o acosar a otra persona."},
      {tipo:"De género", desc:"Violencia física o psicológica ejercida con base en el sexo o género, afectando identidad y bienestar."},
      {tipo:"Cultural", desc:"Ejercida sobre individuos o colectivos por una cultura ortodoxa que impone su ideología o moral."},
      {tipo:"Religiosa", desc:"Inspirada por creencias exclusivistas contra quienes no comparten la misma fe, por falta de tolerancia social."}
    ],
    violentometro: {
      creador:"Martha Alicia Tronco Rosas, investigadora del Instituto Politécnico Nacional de México.",
      descripcion:"Herramienta gráfica en forma de regla que clasifica las manifestaciones de violencia en la pareja en una escala de colores (niveles de alerta), ayudando a identificar comportamientos violentos que muchas veces pasan desapercibidos.",
      fases:["Acumulación de tensión","Explosión / agresión","Arrepentimiento","Reconciliación"]
    },
    dilemas: [
      {nombre:"Dilema de Tomás", texto:"Tomás tiene prejuicios sobre una familia gitana que podría alquilar el piso de sus padres, basados en estereotipos sin conocerlos realmente.", pregunta:"Si fueras Tomás, ¿cómo solucionarías el asunto del arriendo sin dejarte llevar por prejuicios?"},
      {nombre:"Dilema de Teresa", texto:"Teresa se entera de que un compañero, Andrés, es homosexual, y duda cómo tratarlo a partir de prejuicios sociales sobre la orientación sexual.", pregunta:"¿Qué crees que debe hacer Teresa? ¿Es justificable cambiar el trato hacia un amigo por su orientación sexual?"}
    ],
    quiz: [
      {pregunta:"¿Qué es la ciberviolencia?", opciones:["Un deporte extremo","El uso de redes sociales o internet para ridiculizar o acosar a alguien","Una enfermedad viral","Un tipo de videojuego"], correcta:1},
      {pregunta:"¿Quién diseñó el primer prototipo del Violentómetro?", opciones:["Pierre Bourdieu","Max Weber","Martha Alicia Tronco Rosas","Johan Galtung"], correcta:2},
      {pregunta:"¿Cuál de estas NO es una fase típica del ciclo de violencia según el violentómetro?", opciones:["Acumulación de tensión","Explosión o agresión","Celebración pública","Reconciliación"], correcta:2},
      {pregunta:"La violencia psicológica incluye:", opciones:["Solo golpes físicos","Negligencia, humillaciones y marginación","Únicamente accidentes naturales","Exclusivamente violencia política"], correcta:1},
      {pregunta:"¿A qué tipo de violencia pertenecen los sismos e inundaciones?", opciones:["Violencia natural","Violencia cultural","Violencia económica","Violencia religiosa"], correcta:0}
    ]
  },

  /* ---------------- MÓDULO VI: EMPRENDIMIENTO ---------------- */
  emprendimiento: {
    intro:`El Colegio Luis Carlos Galán Sarmiento se rige por la Ley 1014 de 2006, de Fomento a la Cultura del Emprendimiento, promoviendo la creación de empresas y el desarrollo de competencias empresariales en sus estudiantes.`,
    objetivosLey: [
      "Fomentar la Cultura del Emprendimiento en todos los niveles educativos.",
      "Apoyar la Creación de Empresas, facilitando trámites y mecanismos de apoyo.",
      "Promover la Innovación y la creatividad como base del emprendimiento.",
      "Desarrollar Competencias en gestión empresarial para mejorar productividad y competitividad."
    ],
    feriaEmpresarial:`Entre 2012 y 2015 se realizaron 4 ferias empresariales en la institución, liderada por el rector Orlando Becerra Gamboa y los profesores Orlando Beltrán, Susana Sarmiento y Andrés Emiro Navarro Montes. Se establecieron stands de venta con fichas técnicas que especificaban costos, composición y valor agregado de cada producto.`,
    proyectosDestacados: [
      "Programación robótica","Suavizante de tela","Jabón líquido y crema para manos","Talco para pies","Limpia vidrios",
      "Progreso creativo: lámparas y llaveros","La magia de las flores y los cupcakes","Pizza tropical y pizza la corazonada hawaiana",
      "Manillas hipster","Chocolate dulce tentación","Chocofresh","Chocolates Gran Family","Avena UE","Avena Special Oat"
    ],
    ideasEmprendimientoEscolar: ["Venta de dulces","Productos de aseo para el hogar","Venta de productos artesanales","Reciclaje y gestión de residuos","Tutorías entre estudiantes"],
    quiz: [
      {pregunta:"¿Qué ley colombiana fomenta la cultura del emprendimiento en las instituciones educativas?", opciones:["Ley 100 de 1993","Ley 1014 de 2006","Ley 115 de 1994","Ley 1620 de 2013"], correcta:1},
      {pregunta:"¿Cuántas ferias empresariales se realizaron en el colegio entre 2012 y 2015?", opciones:["2","3","4","6"], correcta:2},
      {pregunta:"¿Cuál de estas NO es una idea de emprendimiento escolar mencionada en la cartilla?", opciones:["Venta de dulces","Reciclaje y gestión de residuos","Tutorías entre estudiantes","Exportación internacional de maquinaria pesada"], correcta:3}
    ]
  }
};
