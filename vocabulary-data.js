export const wordTypes = {
    n: 'Sustantivo', v: 'Verbo', a: 'Adjetivo', e: 'Expresión', p: 'Phrasal verb'
};

const groups = {
    'Vida cotidiana': {
        n: 'alarm clock|despertador; appointment|cita; commute|desplazamiento diario; chore|tarea doméstica; errand|recado; queue|cola; schedule|horario; routine|rutina; neighbourhood|barrio; step|paso; habit|hábito; spare time|tiempo libre; wallet|cartera; keyring|llavero; handbag|bolso; pocket|bolsillo; rubbish bin|cubo de basura; pavement|acera; curb|bordillo; receipt|recibo; bottle|botella',
        v: 'rush|darse prisa; tidy|ordenar; borrow|pedir prestado; lend|prestar; carry|llevar; remind|recordar a alguien',
        a: 'early|temprano; busy|ocupado; nearby|cercano',
        p: 'wake up|despertarse; get up|levantarse; run out of|quedarse sin; put away|guardar; drop off|dejar a alguien o algo en un lugar'
    },
    'Tecnología': {
        n: 'screen|pantalla; keyboard|teclado; charger|cargador; power bank|batería portátil; headset|auriculares con micrófono; keyboard shortcut|atajo de teclado; touchscreen|pantalla táctil; router|rúter; file|archivo; folder|carpeta; browser|navegador; search engine|buscador; spreadsheet|hoja de cálculo; attachment|archivo adjunto; inbox|bandeja de entrada; backup|copia de seguridad; password manager|gestor de contraseñas; fingerprint|huella dactilar; storage|almacenamiento; update|actualización; bug|error de software; bandwidth|ancho de banda; cloud computing|computación en la nube; encryption|cifrado; data breach|filtración de datos; software|programas informáticos; hardware|componentes físicos; webcam|cámara web',
        v: 'upload|subir un archivo; download|descargar; install|instalar; reboot|reiniciar; sync|sincronizar; mute|silenciar; troubleshoot|diagnosticar y resolver problemas; scroll|desplazarse por la pantalla',
        a: 'wireless|inalámbrico; encrypted|cifrado; outdated|desactualizado; user-friendly|fácil de usar',
        p: 'log in|iniciar sesión; log out|cerrar sesión; back up|hacer una copia de seguridad; plug in|enchufar; switch off|apagar'
    },
    'Casa y muebles': {
        n: 'ceiling|techo interior; roof|tejado; corridor|pasillo; hallway|recibidor; stairway|escalera; doorstep|umbral de la puerta; lock|cerradura; bedside table|mesita de noche; wardrobe|armario; drawer|cajón; bookshelf|estantería; cushion|cojín; curtain|cortina; blind|persiana o estor; rug|alfombra; tap|grifo; sink|fregadero; washing machine|lavadora; dishwasher|lavavajillas; fridge|nevera; oven|horno; kettle|hervidor; cutlery|cubiertos; socket|enchufe de pared; tenant|inquilino; landlord|propietario que alquila; deposit|fianza; lease|contrato de alquiler',
        v: 'sweep|barrer; mop|fregar el suelo; fold|doblar',
        a: 'spacious|espacioso; furnished|amueblado; draughty|con corrientes de aire'
    },
    'Comida y cocina': {
        n: 'recipe|receta de cocina; ingredient|ingrediente; loaf|barra o pieza de pan; slice|rebanada; dough|masa; flour|harina; yeast|levadura; lentil|lenteja; chickpea|garbanzo; aubergine|berenjena; courgette|calabacín; cucumber|pepino; pepper|pimiento; garlic|ajo; broth|caldo; side dish|guarnición; dessert|postre; snack|tentempié; leftovers|sobras; frying pan|sartén; saucepan|cazo; chopping board|tabla de cortar; whisk|varillas para batir; teaspoon|cucharadita; apron|delantal',
        v: 'chop|picar; peel|pelar; simmer|cocer a fuego lento; bake|hornear; stir|remover; grate|rallar; pour|verter; season|sazonar',
        a: 'ripe|maduro; bland|soso; soggy|reblandecido o empapado; crunchy|crujiente'
    },
    'Viajes y transporte': {
        n: 'boarding pass|tarjeta de embarque; hand luggage|equipaje de mano; luggage allowance|límite de equipaje; departure lounge|sala de embarque; gate|puerta de embarque; layover|escala; customs|aduana; border|frontera; fare|tarifa de transporte; platform|andén; carriage|vagón; return ticket|billete de ida y vuelta; timetable|horario de transporte; delay|retraso; cancellation|cancelación; luggage rack|portaequipajes; aisle|pasillo entre asientos; crossing|cruce; roundabout|rotonda; traffic jam|atasco; detour|desvío; travel insurance|seguro de viaje; guesthouse|pensión; itinerary|itinerario',
        v: 'board|embarcar; depart|salir; overtake|adelantar; commute|desplazarse habitualmente entre casa y trabajo',
        p: 'check in|facturar o registrarse; set off|ponerse en camino; get on|subir a un vehículo; get off|bajarse de un vehículo; pick up|recoger'
    },
    'Salud y bienestar': {
        n: 'headache|dolor de cabeza; sore throat|dolor de garganta; rash|sarpullido; bruise|moratón; sprain|esguince; fracture|fractura; cough|tos; fever|fiebre; runny nose|goteo nasal; check-up|revisión médica; prescription|receta médica; painkiller|analgésico; bandage|venda; plaster|tirita; waiting room|sala de espera; treatment|tratamiento; recovery|recuperación; symptom|síntoma; side effect|efecto secundario; outbreak|brote; vaccine|vacuna; wellbeing|bienestar; sleep deprivation|falta de sueño; blood pressure|presión arterial',
        v: 'recover|recuperarse; ache|doler; sneeze|estornudar; faint|desmayarse; prescribe|recetar',
        a: 'dizzy|mareado; swollen|hinchado; contagious|contagioso',
        p: 'pass out|perder el conocimiento; cut down on|reducir el consumo de'
    },
    'Trabajo y negocios': {
        n: 'vacancy|vacante; applicant|candidato; cover letter|carta de presentación; payslip|nómina; shift|turno; workload|carga de trabajo; deadline|fecha límite; manager|responsable o gerente; colleague|compañero de trabajo; supplier|proveedor; stakeholder|parte interesada; turnover|facturación o rotación, según el contexto; profit|beneficio; revenue|ingresos; budget|presupuesto; invoice|factura; feedback|comentarios; performance review|evaluación del desempeño; milestone|hito; procurement|adquisición de bienes o servicios; redundancy|despido por supresión del puesto; notice period|plazo de preaviso; internship|periodo de prácticas; tenure|permanencia en el puesto',
        v: 'hire|contratar; resign|dimitir; negotiate|negociar; outsource|externalizar; delegate|delegar; streamline|agilizar',
        a: 'overdue|fuera de plazo; self-employed|autónomo',
        p: 'follow up|hacer seguimiento; take over|hacerse cargo'
    },
    'Educación': {
        n: 'classmate|compañero de clase; term|trimestre o periodo académico; syllabus|programa de una asignatura; curriculum|plan de estudios; tuition fees|tasas de matrícula; scholarship|beca; degree|título universitario; lecture|clase magistral; assignment|tarea académica; worksheet|ficha de ejercicios; textbook|libro de texto; handbook|manual; grade|nota; term paper|trabajo de final de curso; revision|repaso de estudio; assessment|evaluación; essay|ensayo; dissertation|trabajo de investigación extenso; citation|cita bibliográfica; attendance|asistencia; peer review|revisión entre pares; learning outcome|resultado de aprendizaje; gap year|año sabático',
        v: 'enrol|matricularse; revise|repasar; resit|volver a presentarse a un examen; submit|entregar; graduate|graduarse; proofread|revisar un texto en busca de errores',
        a: 'compulsory|obligatorio; optional|optativo',
        p: 'hand in|entregar; look up|buscar en una fuente; catch up|ponerse al día'
    },
    'Naturaleza y clima': {
        n: 'drought|sequía; flood|inundación; heatwave|ola de calor; frost|helada; drizzle|llovizna; thunder|trueno; lightning|relámpago; breeze|brisa; forecast|pronóstico; shelter|refugio; woodland|zona boscosa; wetland|humedal; coastline|litoral; valley|valle; cliff|acantilado; wildlife|fauna silvestre; habitat|hábitat; nest|nido; meadow|prado; tide|marea; current|corriente; stream|arroyo; watershed|cuenca hidrográfica; wildfire|incendio forestal; greenhouse gas|gas de efecto invernadero; landfill|vertedero',
        v: 'thaw|deshelarse; bloom|florecer; pollinate|polinizar; migrate|migrar; conserve|conservar; replenish|reponer',
        a: 'overcast|cubierto de nubes; humid|húmedo; endangered|en peligro de extinción'
    },
    'Ropa y compras': {
        n: 'sleeve|manga; collar|cuello de una prenda; cuff|puño de una manga; zip|cremallera; buckle|hebilla; sole|suela; shoelace|cordón de zapato; sock|calcetín; trousers|pantalones; trainers|zapatillas deportivas; raincoat|chubasquero; scarf|bufanda; gloves|guantes; bracelet|pulsera; earring|pendiente; dressing room|probador; price tag|etiqueta de precio; bargain|ganga; refund|reembolso; voucher|vale; checkout|caja de pago; discount|descuento; stock|existencias; warranty|garantía',
        v: 'fit|quedar bien de talla; suit|sentar bien; exchange|cambiar; refund|reembolsar',
        a: 'striped|de rayas; loose|holgado; tight|ajustado; second-hand|de segunda mano',
        p: 'try on|probarse ropa; sell out|agotarse'
    },
    'Personas y relaciones': {
        n: 'sibling|hermano o hermana; grandchild|nieto o nieta; niece|sobrina; nephew|sobrino; stepfather|padrastro; foster family|familia de acogida; relative|familiar; acquaintance|conocido; teammate|compañero de equipo; flatmate|compañero de piso; neighbour|vecino; friendship|amistad; argument|discusión; apology|disculpa; trust|confianza; misunderstanding|malentendido; boundary|límite personal; commitment|compromiso; upbringing|crianza; support network|red de apoyo',
        v: 'compliment|hacer un cumplido; apologise|disculparse; forgive|perdonar; encourage|animar',
        a: 'thoughtful|considerado; reliable|de fiar; shy|tímido; outspoken|que habla sin tapujos; stubborn|terco',
        p: 'get along with|llevarse bien con; fall out with|enemistarse con; make up|hacer las paces; look after|cuidar'
    },
    'Deporte y ocio': {
        n: 'pitch|campo de juego; court|pista o cancha; lane|carril; goalkeeper|portero; referee|árbitro; fixture|partido programado; score|marcador; draw|empate; trophy|trofeo; helmet|casco; racket|raqueta; swimming goggles|gafas de natación; locker|taquilla; membership|afiliación o abono; endurance|resistencia; warm-up|calentamiento; stretching|estiramiento; workout|sesión de ejercicio; hiking trail|sendero; campsite|zona de acampada; fishing rod|caña de pescar; board game|juego de mesa; jigsaw puzzle|rompecabezas',
        v: 'compete|competir; score|marcar o anotar; stretch|estirar; sprint|correr a toda velocidad',
        a: 'competitive|competitivo; unbeaten|invicto',
        p: 'warm up|calentar; work out|hacer ejercicio; cool down|hacer la vuelta a la calma'
    },
    'Arte y medios': {
        n: 'headline|titular; footage|material audiovisual grabado; trailer|avance de una película; soundtrack|banda sonora; screenplay|guion cinematográfico; cast|reparto; venue|recinto del evento; audience|público; rehearsal|ensayo; exhibition|exposición; frame|marco; canvas|lienzo; brushstroke|pincelada; sculpture|escultura; curator|comisario de exposiciones; playwright|dramaturgo; plot|trama; narrator|narrador; cliffhanger|final en suspenso; editorial|artículo editorial; broadcaster|emisora; news outlet|medio de comunicación; column|columna de opinión; subtitle|subtítulo; rumour|rumor',
        v: 'broadcast|emitir; record|grabar; perform|actuar o interpretar; portray|representar; edit|editar',
        a: 'gripping|apasionante; misleading|engañoso; biased|sesgado'
    },
    'Dinero y servicios': {
        n: 'cash|efectivo; change|cambio o suelto; debit card|tarjeta de débito; cash machine|cajero automático; bank transfer|transferencia bancaria; balance|saldo; interest rate|tipo de interés; savings|ahorros; loan|préstamo; mortgage|hipoteca; late fee|recargo por demora; overdraft|descubierto bancario; instalment|cuota; exchange rate|tipo de cambio; subsidy|subvención; tax|impuesto; fine|multa; income|renta o ingresos; expenditure|gasto; pension|pensión; bill|factura o cuenta; insurance claim|reclamación al seguro; subscription|suscripción; surcharge|recargo',
        v: 'withdraw|retirar dinero; deposit|ingresar dinero; afford|poder permitirse; repay|devolver un préstamo; charge|cobrar',
        a: 'affordable|asequible; refundable|reembolsable',
        p: 'pay off|liquidar una deuda; save up|ahorrar para algo'
    },
    'Ciencia y sociedad': {
        n: 'evidence|pruebas; claim|afirmación; sample|muestra; finding|hallazgo; survey|encuesta; trial|ensayo o prueba; estimate|estimación; assumption|suposición; outcome|resultado; constraint|restricción; incentive|incentivo; policy|política o directriz; turnout|participación electoral; ballot|papeleta; census|censo; citizenship|ciudadanía; inequality|desigualdad; welfare|bienestar social; livelihood|medio de subsistencia; workforce|población activa o plantilla; oversight|supervisión; accountability|rendición de cuentas; cutoff|umbral o punto de corte; trade-off|equilibrio entre ventajas y costes',
        v: 'measure|medir; infer|inferir; corroborate|corroborar; dispute|poner en duda; implement|aplicar; withstand|resistir',
        a: 'plausible|verosímil; robust|sólido; inconclusive|no concluyente; widespread|generalizado'
    },
    'Campo y herramientas': {
        n: 'spade|pala de cavar; rake|rastrillo; wheelbarrow|carretilla; watering can|regadera; hedge|seto; lawn|césped; shed|cobertizo; seedling|plántula; compost|compost; manure|estiércol; crop|cultivo; harvest|cosecha; livestock|ganado; orchard|huerto de frutales; fence|valla; drill|taladro; screwdriver|destornillador; spanner|llave de tuercas; pliers|alicates; nail|clavo; screw|tornillo; hinge|bisagra; toolbox|caja de herramientas; sandpaper|lija',
        v: 'sow|sembrar; prune|podar; mow|cortar el césped; tighten|apretar; loosen|aflojar; assemble|montar',
        a: 'blunt|sin filo; sturdy|resistente'
    },
    'Comunicación y expresiones': {
        n: 'small talk|conversación informal; remark|comentario; slip of the tongue|lapsus al hablar; understatement|forma de restar importancia; emphasis|énfasis; nuance|matiz; request|petición; reply|respuesta',
        v: 'interrupt|interrumpir; clarify|aclarar; emphasise|destacar; acknowledge|reconocer; hesitate|dudar; imply|dar a entender; paraphrase|parafrasear; persuade|persuadir',
        a: 'ambiguous|ambiguo; straightforward|directo o sencillo; concise|conciso',
        e: 'on the other hand|por otro lado; in the meantime|mientras tanto; as far as I know|que yo sepa; by all means|por supuesto; on second thought|pensándolo mejor; for the time being|por ahora; in a nutshell|en pocas palabras; on the whole|en general; to some extent|hasta cierto punto; sooner or later|tarde o temprano; out of the blue|de la nada', 
        p: 'bring up|sacar un tema; point out|señalar; get across|transmitir una idea; figure out|averiguar o entender; clear up|aclarar'
    },
    'Emociones y estados': {
        n: 'relief|alivio; grief|dolor por una pérdida; guilt|culpa; pride|orgullo; embarrassment|vergüenza; resentment|resentimiento; awe|asombro reverencial; determination|determinación; boredom|aburrimiento; excitement|entusiasmo; disappointment|decepción; homesickness|añoranza del hogar',
        v: 'regret|lamentar; worry|preocuparse; dread|temer mucho; cherish|atesorar o apreciar profundamente; yearn|anhelar; calm|calmar',
        a: 'moved|conmovido; annoyed|molesto; overwhelmed|abrumado; grateful|agradecido; restless|inquieto; reluctant|reacio; puzzled|desconcertado; relieved|aliviado; uneasy|intranquilo; hopeful|esperanzado; frustrated|frustrado; moody|de humor cambiante',
        p: 'cheer up|animarse; calm down|tranquilizarse; bottle up|reprimir lo que se siente'
    }
};

export const vocabularyCategories = Object.keys(groups);
export const vocabularyEntries = Object.entries(groups).flatMap(([category, types]) =>
    Object.entries(types).flatMap(([type, entries]) =>
        entries.split(';').map(pair => {
            const [english, spanish] = pair.split('|').map(value => value.trim());
            return { english, spanish, category, type };
        })
    )
);
