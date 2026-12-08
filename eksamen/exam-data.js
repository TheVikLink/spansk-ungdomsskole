(function (root) {
  'use strict';

  const EXAM_WORKSHOP_DATA = {
    version: 1,
    accentChars: ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'],
    tracks: {
      '10-trinn': {
        id: '10-trinn',
        label: '10. trinn (muntlig)',
        badge: 'Ungdomsskole LK20',
        title: '10. trinn: Muntlig eksamensverksted',
        subtitle:
          'Komplett forberedelse og sensorsimulering for 10. trinn. Bygg disposisjon, øv på uforberedte oppfølgingsspørsmål og se hvordan du løfter et enkelt svar til et mer utdypet og selvstendig svar.',
        tensesRuleTitle: 'Tidsformer for 10. trinn',
        tensesRuleBody:
          'På ungdomsskolen holder det å mestre presens, presens perfektum (he + participio) for fortid og enkel fremtid (ir a + infinitiv). Gerundium er ikke nødvendig for å levere et godt og selvstendig muntlig svar.',
        tasks: [
          {
            id: 'hverdag-fritid',
            title: 'Hverdagsliv, venner og fritid',
            spanishTitle: 'Mi vida diaria, mis amigos y mi tiempo libre',
            themeBadge: 'Hverdag og fritid',
            prompt:
              'Presenter en vanlig uke i livet ditt, hva du har gjort i det siste på fritiden, og hva du skal gjøre til helgen. Sammenlign kort med ungdomsliv i et spansktalende land.',
            bulletPoints: [
              'Beskriv skoleuka og faste rutiner i presens.',
              'Fortell om hobbyer og interesser med begrunnelse (porque / me gusta).',
              'Bruk presens perfektum om noe du har gjort denne uka eller i det siste.',
              'Bruk enkel fremtid (voy a + infinitiv) om planer for helgen eller ferien.',
              'Ta med ett kulturpoeng om fritid eller møteplasser i Spania eller Latin-Amerika.',
            ],
            prepGuide: [
              'Lag 4 korte stikkordskort i stedet for å skrive et fullt manus du leser opp.',
              'Planlegg minst to setninger i presens perfektum (f.eks. Esta semana he jugado...) og to i enkel fremtid (El sábado voy a...).',
              'Forbered én tydelig mening med begrunnelse (Prefiero... porque... / Creo que...).',
            ],
            allowedTensesNote:
              'Tidsformer du trenger i dette sporet: presens, presens perfektum (he + participio) og enkel fremtid (ir a + infinitiv).',
            phraseBank: [
              {
                group: 'Innledning',
                phrases: [
                  'Hoy voy a hablar sobre mi vida diaria y mi tiempo libre.',
                  'Normalmente, me levanto a las siete y voy al instituto.',
                  'En mi tiempo libre, me gusta mucho...',
                ],
              },
              {
                group: 'Fortid (presens perfektum)',
                phrases: [
                  'Esta semana he entrenado dos veces con mis amigos.',
                  'Últimamente he escuchado mucha música en español.',
                  'Hoy he estudiado español y también he practicado para el examen.',
                ],
              },
              {
                group: 'Fremtid og mening',
                phrases: [
                  'El próximo fin de semana voy a quedar con mis amigos.',
                  'Prefiero hacer deporte porque es divertido y sano.',
                  'En España, los jóvenes suelen reunirse en la plaza por la tarde.',
                ],
              },
              {
                group: 'Bindeord',
                phrases: [
                  'Además, ...',
                  'Sin embargo, ...',
                  'Por ejemplo, ...',
                  'Por eso, ...',
                  'En conclusión, ...',
                ],
              },
            ],
            checklist: [
              'Jeg snakker i minst tre minutter uten å lese direkte fra et langt manus.',
              'Jeg bruker både presens, presens perfektum og enkel fremtid (voy a).',
              'Jeg begrunner meningene mine med «porque» eller «por eso».',
              'Jeg sammenligner kort med ungdomsliv i et spansktalende land.',
              'Jeg bruker minst tre bindeord (además, sin embargo, por ejemplo).',
            ],
            examinerQuestions: [
              {
                es: '¿Qué haces normalmente después del instituto?',
                no: 'Hva gjør du vanligvis etter skolen?',
                tipEs:
                  'Normalmente voy a casa, como algo y hago los deberes. Después entreno al fútbol o quedo con mis amigos.',
                audioSrc: '../audio/eksamen/10-trinn/hverdag-fritid-q1.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/hverdag-fritid-q1.mp3',
              },
              {
                es: '¿Qué has hecho este fin de semana o esta semana en tu tiempo libre?',
                no: 'Hva har du gjort denne helgen eller denne uka på fritiden?',
                tipEs:
                  'Esta semana he visto una serie, he salido con mis amigos y también he practicado guitarra en casa.',
                audioSrc: '../audio/eksamen/10-trinn/hverdag-fritid-q2.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/hverdag-fritid-q2.mp3',
              },
              {
                es: '¿Qué vas a hacer el próximo sábado?',
                no: 'Hva skal du gjøre neste lørdag?',
                tipEs:
                  'El sábado voy a ir al centro con mi familia y por la tarde voy a jugar un partido.',
                audioSrc: '../audio/eksamen/10-trinn/hverdag-fritid-q3.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/hverdag-fritid-q3.mp3',
              },
              {
                es: '¿Prefieres pasar el tiempo libre en casa o fuera con amigos? ¿Por qué?',
                no: 'Foretrekker du å være hjemme eller ute med venner på fritiden? Hvorfor?',
                tipEs:
                  'Prefiero estar fuera con mis amigos porque me gusta hablar, reír y hacer actividades juntos.',
                audioSrc: '../audio/eksamen/10-trinn/hverdag-fritid-q4.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/hverdag-fritid-q4.mp3',
              },
              {
                es: '¿Qué diferencias hay entre el tiempo libre en Noruega y en España?',
                no: 'Hvilke forskjeller er det mellom fritid i Norge og i Spania?',
                tipEs:
                  'En España hace más calor y mucha gente pasa la tarde en la plaza o en una terraza, más tarde que en Noruega.',
                audioSrc: '../audio/eksamen/10-trinn/hverdag-fritid-q5.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/hverdag-fritid-q5.mp3',
              },
            ],
            gradeCompass: {
              questionEs: '¿Qué haces en tu tiempo libre y qué has hecho esta semana?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkelt og forståelig (én tidsform)',
                  spanish:
                    'En mi tiempo libre juego al fútbol y escucho música. También estoy con mis amigos. Es divertido.',
                  norwegianWhy:
                    'Forståelig spansk med riktige presensformer, men veldig korte setninger, ingen bindeord, ingen begrunnelse og ingen variasjon i tidsform.',
                  highlights: ['Kun presens', 'Ingen bindeord', 'Ingen tids- eller kultursammenligning'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Sammenhengende med begrunnelse og én tid ekstra',
                  spanish:
                    'En mi tiempo libre me gusta jugar al fútbol porque es muy divertido. Además, esta semana he entrenado dos veces con mi equipo. El sábado voy a ver una película.',
                  norwegianWhy:
                    'Viser trygg bruk av «porque» og bindeordet «además», og kombinerer presens med presens perfektum og «voy a» i fremtid.',
                  highlights: ['Begrunnelse med porque', 'Presens perfektum (he entrenado)', 'Enkel fremtid (voy a ver)'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Variert, selvstendig og med kulturkobling',
                  spanish:
                    'Normalmente en mi tiempo libre juego al fútbol o toco la guitarra, porque me ayuda a relajarme después del instituto. Esta semana he entrenado bastante con mi equipo para un partido importante. Sin embargo, este fin de semana voy a descansar y salir a cenar con mi familia, algo muy común también entre los jóvenes en España.',
                  norwegianWhy:
                    'Naturlig flyt, varierte bindeord (normalmente, porque, sin embargo), presens, presens perfektum (he entrenado), enkel fremtid (voy a descansar) og kulturkobling.',
                  highlights: ['Presens + perfektum + fremtid', 'Kontrast med sin embargo', 'Kulturkobling til Spania'],
                },
              ],
            },
          },
          {
            id: 'reise-ferie',
            title: 'Reise, ferie og opplevelser',
            spanishTitle: 'Viajes, vacaciones y nuevas experiencias',
            themeBadge: 'Reise og kultur',
            prompt:
              'Snakk om hvordan du liker å reise, et sted du har besøkt, og en reise du skal eller ønsker å ta i den spansktalende verden.',
            bulletPoints: [
              'Fortell hva slags ferier du liker og hvem du reiser sammen med.',
              'Bruk presens perfektum om et sted du har besøkt og hva du har gjort der.',
              'Bruk enkel fremtid (voy a + infinitiv) om en drømmereise eller neste ferie.',
              'Beskriv ett konkret reisemål i Spania eller Latin-Amerika (mat, sted, klima).',
            ],
            prepGuide: [
              'Velg ett konkret spansktalende land eller by (f.eks. Valencia, Barcelona, Cartagena eller Oaxaca) og ha tre fakta klare.',
              'Øv på «he viajado», «he probado», «he visto» og «voy a visitar».',
            ],
            allowedTensesNote:
              'Tidsformer du trenger i dette sporet: presens, presens perfektum (he + participio) og enkel fremtid (ir a + infinitiv).',
            phraseBank: [
              {
                group: 'Preferanser',
                phrases: [
                  'Me encanta viajar porque puedo conocer otras culturas.',
                  'Normalmente viajo en avión o en coche con mi familia.',
                  'Prefiero ir a la playa, pero también me gusta visitar ciudades.',
                ],
              },
              {
                group: 'Hva du har opplevd (presens perfektum)',
                phrases: [
                  'He visitado España una vez y me ha gustado mucho.',
                  'He comido paella y tapas deliciosas.',
                  'He visto museos, playas y calles muy bonitas.',
                ],
              },
              {
                group: 'Fremtidsplaner',
                phrases: [
                  'El próximo verano voy a viajar a Valencia con mi familia.',
                  'Quiero ir a México o a Colombia porque la cultura es fascinante.',
                  'Allí voy a practicar mi español con la gente local.',
                ],
              },
              {
                group: 'Bindeord',
                phrases: ['Primero, ...', 'Después, ...', 'Sin embargo, ...', 'Por eso, ...'],
              },
            ],
            checklist: [
              'Jeg nevner minst ett konkret spansktalende reisemål med detaljer.',
              'Jeg bruker presens perfektum om erfaringer (he visitado / he comido).',
              'Jeg bruker enkel fremtid (voy a) om neste reise.',
              'Jeg bruker relevante reiseord (el aeropuerto, el hotel, el billete, la maleta).',
              'Jeg kan svare på spørsmål om hvorfor jeg vil reise dit.',
            ],
            examinerQuestions: [
              {
                es: '¿Cómo prefieres viajar y con quién?',
                no: 'Hvordan foretrekker du å reise, og med hvem?',
                tipEs:
                  'Prefiero viajar en avión o en tren con mi familia o mis amigos, porque es cómodo y divertido.',
                audioSrc: '../audio/eksamen/10-trinn/reise-ferie-q1.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/reise-ferie-q1.mp3',
              },
              {
                es: '¿Qué lugares has visitado y qué has hecho allí?',
                no: 'Hvilke steder har du besøkt, og hva har du gjort der?',
                tipEs:
                  'He visitado Málaga con mi familia. Allí he nadado en el mar y he probado comida típica.',
                audioSrc: '../audio/eksamen/10-trinn/reise-ferie-q2.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/reise-ferie-q2.mp3',
              },
              {
                es: '¿Adónde vas a viajar en las próximas vacaciones?',
                no: 'Hvor skal du reise i neste ferie?',
                tipEs:
                  'En las próximas vacaciones voy a viajar a la montaña en Noruega, o tal vez voy a ir a España.',
                audioSrc: '../audio/eksamen/10-trinn/reise-ferie-q3.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/reise-ferie-q3.mp3',
              },
              {
                es: '¿Por qué es útil saber español cuando viajas?',
                no: 'Hvorfor er det nyttig å kunne spansk når du reiser?',
                tipEs:
                  'Es muy útil porque mucha gente habla español en el mundo, y puedes pedir comida y hablar con personas locales.',
                audioSrc: '../audio/eksamen/10-trinn/reise-ferie-q4.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/reise-ferie-q4.mp3',
              },
              {
                es: '¿Qué ciudad del mundo hispanohablante quieres conocer? ¿Por qué?',
                no: 'Hvilken by i den spansktalende verden vil du bli kjent med? Hvorfor?',
                tipEs:
                  'Quiero conocer Cartagena en Colombia porque tiene mucha historia, música y playas cerca del mar.',
                audioSrc: '../audio/eksamen/10-trinn/reise-ferie-q5.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/reise-ferie-q5.mp3',
              },
            ],
            gradeCompass: {
              questionEs: '¿Qué país hispanohablante quieres visitar y qué vas a hacer allí?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkelt svar med få detaljer',
                  spanish:
                    'Quiero ir a España. Me gusta la playa y el sol. Como comida buena allí.',
                  norwegianWhy:
                    'Svarer på spørsmålet, men bruker ikke fremtidsform og mangler begrunnelse og konkrete detaljer.',
                  highlights: ['Forstår spørsmålet', 'Mangler voy a + infinitiv', 'Få detaljer'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelig fremtid og enkel begrunnelse',
                  spanish:
                    'Quiero visitar México porque me gusta la comida mexicana y el buen tiempo. Allí voy a visitar el mercado y voy a hablar español.',
                  norwegianWhy:
                    'God begrunnelse med «porque» og riktig bruk av «voy a» for planer.',
                  highlights: ['Begrunnelse med porque', 'Enkel fremtid (voy a visitar)', 'Temaordforråd'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Erfaring, fremtid og kulturell innsikt',
                  spanish:
                    'Ya he visitado España una vez y me ha encantado, pero el próximo año quiero conocer México. Primero voy a visitar un mercado en Oaxaca para probar fruta fresca y platos típicos. Además, voy a practicar español todos los días, porque creo que hablar el idioma hace el viaje mucho más auténtico.',
                  norwegianWhy:
                    'Kombinerer tidligere erfaring (he visitado / me ha encantado) med fremtidsplan (voy a visitar), sekvensord (primero, además) og refleksjon.',
                  highlights: ['Perfektum + fremtid i samme svar', 'Konkret stedsnavn (Oaxaca)', 'Egen refleksjon til slutt'],
                },
              ],
            },
          },
          {
            id: 'kultur-tradisjoner',
            title: 'Kultur, høytider og mattradisjoner',
            spanishTitle: 'Cultura, tradiciones y gastronomía',
            themeBadge: 'Kultur og mat',
            prompt:
              'Presenter en høytid eller mattradisjon i et spansktalende land og sammenlign med Norge. Fortell hva dere pleier å gjøre, hva du har opplevd, og hvordan du skal feire neste gang.',
            bulletPoints: [
              'Forklar én spansk eller latinamerikansk tradisjon (f.eks. Navidad, Día de Reyes, Día de los Muertos eller tapas/paella).',
              'Sammenlign med norske tradisjoner med «en cambio» eller «sin embargo».',
              'Fortell om noe du har feiret eller smakt (presens perfektum).',
              'Si hvordan du skal feire neste høytid (voy a + infinitiv).',
            ],
            prepGuide: [
              'Ha 3–4 kulturord klare på spansk (f.eks. la Nochebuena, el Día de Reyes, los regalos, la cena, las uvas).',
              'Øv på å sammenligne: «En Noruega celebramos... pero en España...».',
            ],
            allowedTensesNote:
              'Tidsformer du trenger i dette sporet: presens, presens perfektum (he + participio) og enkel fremtid (ir a + infinitiv).',
            phraseBank: [
              {
                group: 'Tradisjoner og sammenligning',
                phrases: [
                  'En Noruega celebramos la Nochebuena el veinticuatro de diciembre.',
                  'En cambio, en España muchos niños reciben regalos el Día de Reyes, el seis de enero.',
                  'En Nochevieja, en España comen doce uvas a medianoche.',
                ],
              },
              {
                group: 'Erfaring (presens perfektum)',
                phrases: [
                  'En mi familia siempre hemos comido juntos en Navidad.',
                  'Yo he probado churros con chocolate y me han gustado mucho.',
                ],
              },
              {
                group: 'Fremtid',
                phrases: [
                  'Estas navidades voy a celebrar en casa con mis abuelos.',
                  'Voy a preparar comida española con mi familia.',
                ],
              },
            ],
            checklist: [
              'Jeg beskriver konkrete trekk ved minst én tradisjon i Spania eller Latin-Amerika.',
              'Jeg sammenligner aktivt mellom Norge og et spansktalende land.',
              'Jeg bruker både presens perfektum og enkel fremtid.',
              'Jeg forklarer egne mat- eller feiringspreferanser på spansk.',
            ],
            examinerQuestions: [
              {
                es: '¿Cómo celebra tu familia la Navidad o una fiesta importante?',
                no: 'Hvordan feirer familien din jul eller en viktig høytid?',
                tipEs:
                  'En mi familia celebramos la Nochebuena el veinticuatro de diciembre. Comemos juntos y abrimos los regalos.',
                audioSrc: '../audio/eksamen/10-trinn/kultur-tradisjoner-q1.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/kultur-tradisjoner-q1.mp3',
              },
              {
                es: '¿Qué diferencia hay entre la Navidad en Noruega y en España o Chile?',
                no: 'Hva er forskjellen på julen i Norge og i Spania eller Chile?',
                tipEs:
                  'En Chile es verano en diciembre, y en España muchas familias celebran mucho el Día de Reyes en enero.',
                audioSrc: '../audio/eksamen/10-trinn/kultur-tradisjoner-q2.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/kultur-tradisjoner-q2.mp3',
              },
              {
                es: '¿Qué comida típica has probado o quieres probar?',
                no: 'Hvilken typisk mat har du smakt eller har du lyst til å smake?',
                tipEs:
                  'He probado tacos y paella, pero también quiero probar tortilla española y ceviche.',
                audioSrc: '../audio/eksamen/10-trinn/kultur-tradisjoner-q3.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/kultur-tradisjoner-q3.mp3',
              },
              {
                es: '¿Qué vas a hacer en las próximas fiestas?',
                no: 'Hva skal du gjøre i neste høytid/ferie?',
                tipEs:
                  'Voy a pasar tiempo con mi familia, voy a descansar y voy a comer buena comida.',
                audioSrc: '../audio/eksamen/10-trinn/kultur-tradisjoner-q4.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/kultur-tradisjoner-q4.mp3',
              },
            ],
            gradeCompass: {
              questionEs: '¿En qué se diferencia la Navidad en España y en Noruega?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkelt faktasvar',
                  spanish:
                    'En Noruega es frío y nieva. En España es más calor y comen uvas.',
                  norwegianWhy:
                    'Viser at du kan noe innhold, men enkel grammatikk (litt upresist uttrykk) og få sammenligningsord.',
                  highlights: ['Får frem forskjell', 'Enkelt ordforråd', 'Mangler bindeord'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'God sammenligning med bindeord',
                  spanish:
                    'En Noruega celebramos la Nochebuena el veinticuatro de diciembre. En cambio, en España el Día de Reyes es muy importante el seis de enero.',
                  norwegianWhy:
                    'Korrekt og tydelig sammenligning med «en cambio» og presise datoer.',
                  highlights: ['Sammenligningsord (en cambio)', 'Presise kulturdetaljer', 'God setningsbygning'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Kulturforståelse koblet til egen erfaring og fremtid',
                  spanish:
                    'En Noruega normalmente celebramos con la familia en casa porque hace frío. En cambio, en países como Chile hace calor en diciembre, y en España el Día de Reyes también es una gran fiesta. En mi casa siempre hemos mantenido nuestras tradiciones, pero este diciembre voy a preparar un plato español para probar algo nuevo.',
                  norwegianWhy:
                    'Viser kunnskap om både Spania og Latin-Amerika (Chile), bruker presens, presens perfektum (hemos mantenido) og fremtid (voy a preparar) sømløst.',
                  highlights: ['Både Spania og Chile', 'Perfektum + fremtid', 'Selvstendig refleksjon'],
                },
              ],
            },
          },
          {
            id: 'skole-fremtid',
            title: 'Skole, fag og fremtidsplaner',
            spanishTitle: 'El instituto, las asignaturas y mis planes',
            themeBadge: 'Skole og fremtid',
            prompt:
              'Fortell om skoledagen og favorittfagene dine, hva du har lært på ungdomsskolen, og hvilke planer du har for videregående og fremtiden.',
            bulletPoints: [
              'Beskriv fag du liker og ikke liker, og si hvorfor.',
              'Fortell hva du har lært eller gjort dette skoleåret (presens perfektum).',
              'Fortell hva du skal gjøre etter 10. trinn (videregående, linje, språk).',
              'Bruk nyttige uttrykk for å gi råd eller uttrykke mål (tengo que / quiero / voy a).',
            ],
            prepGuide: [
              'Lær navnene på 4–5 skolefag på spansk (las matemáticas, el inglés, la historia, la educación física, el español).',
              'Øv på å si hva du har jobbet med: «Este año he aprendido mucho...».',
            ],
            allowedTensesNote:
              'Tidsformer du trenger i dette sporet: presens, presens perfektum (he + participio) og enkel fremtid (ir a + infinitiv).',
            phraseBank: [
              {
                group: 'Skole og fag',
                phrases: [
                  'Mi asignatura favorita es la historia porque es muy interesante.',
                  'Las matemáticas son un poco difíciles, pero importantes.',
                  'En clase de español practicamos mucho para el examen oral.',
                ],
              },
              {
                group: 'Hva du har lært',
                phrases: [
                  'Este año he aprendido muchas palabras y verbos en español.',
                  'He trabajado mucho con mis compañeros de clase.',
                ],
              },
              {
                group: 'Fremtid og planer',
                phrases: [
                  'Después del décimo curso, voy a empezar en el bachillerato.',
                  'En el futuro quiero estudiar y tal vez trabajar en otro país.',
                  'Voy a continuar con el español porque abre muchas puertas.',
                ],
              },
            ],
            checklist: [
              'Jeg begrunner hvorfor jeg liker minst to fag.',
              'Jeg bruker presens perfektum om 10. trinn (he aprendido / he trabajado).',
              'Jeg bruker enkel fremtid (voy a) om videregående og planer.',
              'Jeg bruker uttrykk som «quiero», «tengo que» eller «me interesa».',
            ],
            examinerQuestions: [
              {
                es: '¿Cuál es tu asignatura favorita y por qué?',
                no: 'Hva er favorittfaget ditt, og hvorfor?',
                tipEs:
                  'Mi asignatura favorita es el inglés o el español porque me gusta comunicarme con otras personas.',
                audioSrc: '../audio/eksamen/10-trinn/skole-fremtid-q1.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/skole-fremtid-q1.mp3',
              },
              {
                es: '¿Qué has aprendido en clase de español este año?',
                no: 'Hva har du lært i spansktimene i år?',
                tipEs:
                  'Este año he aprendido a hablar sobre mi vida, usar el pretérito perfecto y hablar de planes con ir a.',
                audioSrc: '../audio/eksamen/10-trinn/skole-fremtid-q2.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/skole-fremtid-q2.mp3',
              },
              {
                es: '¿Qué vas a hacer después de terminar el instituto este verano?',
                no: 'Hva skal du gjøre etter at du er ferdig på ungdomsskolen i sommer?',
                tipEs:
                  'Primero voy a descansar en verano y después voy a empezar en un nuevo colegio.',
                audioSrc: '../audio/eksamen/10-trinn/skole-fremtid-q3.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/skole-fremtid-q3.mp3',
              },
              {
                es: '¿Qué profesión te interesa para el futuro?',
                no: 'Hvilket yrke interesserer deg for fremtiden?',
                tipEs:
                  'Me interesa trabajar como médico o profesor, pero todavía no he decidido.',
                audioSrc: '../audio/eksamen/10-trinn/skole-fremtid-q4.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/skole-fremtid-q4.mp3',
              },
            ],
            gradeCompass: {
              questionEs: '¿Qué vas a hacer después de este curso escolar?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Kort svar uten utdyping',
                  spanish:
                    'Voy a ir al nuevo colegio. También voy a tener vacaciones.',
                  norwegianWhy:
                    'Viser at du kan «voy a + infinitiv», men veldig kort og uten begrunnelse.',
                  highlights: ['Riktig voy a', 'Mangler begrunnelse', 'Kort ordforråd'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Klar plan med begrunnelse',
                  spanish:
                    'Después de este curso, primero voy a descansar en verano. En agosto voy a empezar en el bachillerato porque quiero estudiar más idiomas y ciencias.',
                  norwegianWhy:
                    'God tidsrekkefølge (primero, en agosto), riktig fremtid og tydelig begrunnelse.',
                  highlights: ['Tidsuttrykk (primero, en agosto)', 'Begrunnelse med porque', 'Skoleordforråd'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Helhetlig refleksjon over fortid, nåtid og fremtid',
                  spanish:
                    'Este año he trabajado mucho y he aprendido bastante español, aunque a veces ha sido difícil. Por eso, en verano voy a descansar con mi familia y luego voy a empezar en el bachillerato. Además, quiero seguir con español, porque creo que es una gran ventaja para mi futuro.',
                  norwegianWhy:
                    'Kombinerer «he trabajado / ha sido» (perfektum), «aunque» (innrømmelse), «quiero / creo» (presens) og «voy a empezar» (fremtid).',
                  highlights: ['Perfektum + presens + fremtid', 'Avansert bindeord (aunque)', 'Moden begrunnelse'],
                },
              ],
            },
          },
          {
            id: 'familie-hjem',
            title: 'Familie, hjem og hverdagsrutiner',
            spanishTitle: 'Mi familia, mi casa y mis rutinas',
            themeBadge: 'Familie og hjem',
            prompt:
              'Presenter familien din, hvordan dere bor og hvem som gjør hva hjemme. Fortell om en endring eller noe dere har gjort sammen i det siste, og hva dere skal gjøre sammen snart.',
            bulletPoints: [
              'Presenter familiemedlemmer (utseende, personlighet og alder).',
              'Beskriv huset eller rommet ditt og oppgaver hjemme (refleksive verb og husarbeid).',
              'Fortell om noe dere har gjort sammen i familien (presens perfektum).',
              'Fortell om en kommende familieaktivitet (voy a / vamos a).',
            ],
            prepGuide: [
              'Bruk refleksive verb riktig: me despierto, me levanto, me ducho, me acuesto.',
              'Husk forskjellen på «ser» (egenskaper) og «estar» (plassering/humør).',
            ],
            allowedTensesNote:
              'Tidsformer du trenger i dette sporet: presens, presens perfektum (he + participio) og enkel fremtid (ir a + infinitiv).',
            phraseBank: [
              {
                group: 'Familie og beskrivelse',
                phrases: [
                  'En mi familia somos cuatro personas: mis padres, mi hermana y yo.',
                  'Mi hermana es alta, simpática y muy habladora.',
                  'Mi casa está cerca del centro y tiene tres dormitorios.',
                ],
              },
              {
                group: 'Rutiner og husarbeid',
                phrases: [
                  'Por la mañana me levanto temprano y desayuno con mi madre.',
                  'En casa tengo que limpiar mi habitación y lavar los platos.',
                ],
              },
              {
                group: 'Perfektum og fremtid',
                phrases: [
                  'Este domingo hemos comido todos juntos en casa de mi abuela.',
                  'El próximo mes vamos a celebrar el cumpleaños de mi padre.',
                ],
              },
            ],
            checklist: [
              'Jeg bruker både «ser» og «estar» riktig om personer og rom.',
              'Jeg bruker minst to refleksive verb (me levanto / me acuesto) eller husarbeidsuttrykk.',
              'Jeg har med både presens perfektum (hemos...) og enkel fremtid (vamos a...).',
            ],
            examinerQuestions: [
              {
                es: '¿Cómo es tu casa o tu habitación?',
                no: 'Hvordan er huset ditt eller rommet ditt?',
                tipEs:
                  'Mi habitación no es muy grande, pero es cómoda y ordenada. Tiene una cama, un escritorio y una ventana grande.',
                audioSrc: '../audio/eksamen/10-trinn/familie-hjem-q1.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/familie-hjem-q1.mp3',
              },
              {
                es: '¿Qué tareas haces tú en casa?',
                no: 'Hvilke plikter eller husarbeid gjør du hjemme?',
                tipEs:
                  'Normalmente limpio mi cuarto, pongo la mesa y a veces ayudo a hacer la compra.',
                audioSrc: '../audio/eksamen/10-trinn/familie-hjem-q2.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/familie-hjem-q2.mp3',
              },
              {
                es: '¿Qué habéis hecho tú y tu familia recientemente?',
                no: 'Hva har du og familien din gjort nylig?',
                tipEs:
                  'Recientemente hemos cenado juntos y hemos visto una película en el salón.',
                audioSrc: '../audio/eksamen/10-trinn/familie-hjem-q3.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/familie-hjem-q3.mp3',
              },
              {
                es: '¿Vais a hacer algo especial juntos pronto?',
                no: 'Skal dere gjøre noe spesielt sammen snart?',
                tipEs:
                  'Sí, el domingo vamos a visitar a mis abuelos y vamos a comer juntos.',
                audioSrc: '../audio/eksamen/10-trinn/familie-hjem-q4.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/familie-hjem-q4.mp3',
              },
            ],
            gradeCompass: {
              questionEs: '¿Cómo es una mañana normal en tu casa?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkle rutiner uten flyt',
                  spanish:
                    'Yo levanto a las siete. Como pan y voy al colegio.',
                  norwegianWhy:
                    'Glemmer refleksivt pronomen («me levanto») og mangler tidsuttrykk og variasjon.',
                  highlights: ['Forståelig innhold', 'Mangler «me» i refleksive verb', 'Veldig kort'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Riktig refleksivt verb og god rekkefølge',
                  spanish:
                    'Normalmente me despierto a las siete y me levanto rápido. Después desayuno con mi hermano y salimos de casa a las ocho.',
                  norwegianWhy:
                    'Riktige refleksive verb, godt tidsuttrykk (normalmente, después) og naturlig flyt.',
                  highlights: ['me despierto / me levanto', 'God rekkefølge', 'Flere verb'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Rik beskrivelse med flere tidsformer',
                  spanish:
                    'Por la mañana me despierto a las siete, pero a veces estoy muy cansado y me quedo cinco minutos más en la cama. Hoy he preparado el desayuno para toda mi familia, y después desayunamos todos juntos en la cocina. Mañana voy a levantarme más temprano porque tengo un examen.',
                  norwegianWhy:
                    'Viser mestring av refleksive verb, «estar» for tilstand, presens, presens perfektum og fremtid på en helt naturlig måte.',
                  highlights: ['Refleksive verb + estar', 'Presens + perfektum + ir a', 'Levende detaljer'],
                },
              ],
            },
          },
          {
            id: 'mat-helse',
            title: 'Mat, måltider og sunne vaner',
            spanishTitle: 'La comida, las comidas del día y los hábitos sanos',
            themeBadge: 'Mat og helse',
            prompt:
              'Snakk om hva du pleier å spise, hvordan matvaner skiller seg mellom Norge og Spania, hva du har laget eller smakt i det siste, og hvordan du skal ta vare på helsen.',
            bulletPoints: [
              'Beskriv frokost, lunsj og middag på en vanlig dag.',
              'Bruk «gustar» riktig om mat du liker og ikke liker (me gusta / me gustan).',
              'Sammenlign norske og spanske måltidstider og mattradisjoner.',
              'Fortell om noe du har laget/spist (presens perfektum) og en sunn plan (voy a).',
            ],
            prepGuide: [
              'Husk «me gusta + entall» (me gusta el queso) vs. «me gustan + flertall» (me gustan las frutas).',
              'Ta med måltidstider i Spania (la comida rundt kl. 14 som hovedmåltid, la cena rundt kl. 21–22).',
            ],
            allowedTensesNote:
              'Tidsformer du trenger i dette sporet: presens, presens perfektum (he + participio) og enkel fremtid (ir a + infinitiv).',
            phraseBank: [
              {
                group: 'Mat og preferanser',
                phrases: [
                  'Para desayunar, normalmente tomo pan con queso y un vaso de leche.',
                  'Me gustan mucho las frutas y las verduras, pero no me gusta el pescado.',
                  'En España la gente cena mucho más tarde que en Noruega.',
                ],
              },
              {
                group: 'Perfektum og fremtid',
                phrases: [
                  'Esta semana he cocinado pasta y ensalada en casa.',
                  'En el futuro voy a comer más fruta y beber más agua.',
                  'Para tener buena salud, también voy a dormir ocho horas cada noche.',
                ],
              },
            ],
            checklist: [
              'Jeg bruker både «me gusta» og «me gustan» riktig.',
              'Jeg forklarer forskjellen på måltider eller matkultur i Norge og Spania.',
              'Jeg bruker presens perfektum og enkel fremtid i svaret mitt.',
            ],
            examinerQuestions: [
              {
                es: '¿Qué sueles desayunar y cenar?',
                no: 'Hva pleier du å spise til frokost og middag?',
                tipEs:
                  'Para desayunar tomo pan o yogur con fruta. Para cenar como arroz, pollo o pescado con mi familia.',
                audioSrc: '../audio/eksamen/10-trinn/mat-helse-q1.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/mat-helse-q1.mp3',
              },
              {
                es: '¿Qué comidas te gustan más y cuáles no te gustan?',
                no: 'Hvilke retter liker du best, og hvilke liker du ikke?',
                tipEs:
                  'Me encanta la pizza y me gustan mucho las tapas, pero no me gustan las aceitunas.',
                audioSrc: '../audio/eksamen/10-trinn/mat-helse-q2.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/mat-helse-q2.mp3',
              },
              {
                es: '¿Has cocinado algo tú mismo esta semana?',
                no: 'Har du laget mat selv denne uka?',
                tipEs:
                  'Sí, esta semana he preparado una tortilla y una ensalada para mi familia.',
                audioSrc: '../audio/eksamen/10-trinn/mat-helse-q3.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/mat-helse-q3.mp3',
              },
              {
                es: '¿Qué vas a hacer para llevar una vida sana?',
                no: 'Hva skal du gjøre for å leve sunt?',
                tipEs:
                  'Voy a hacer deporte tres veces a la semana, comer verduras y dormir bastante.',
                audioSrc: '../audio/eksamen/10-trinn/mat-helse-q4.mp3',
                expectedAudioPath: 'audio/eksamen/10-trinn/mat-helse-q4.mp3',
              },
            ],
            gradeCompass: {
              questionEs: '¿Qué te gusta comer y qué diferencias hay con España?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkelt svar om egen smak',
                  spanish:
                    'Me gusta la pizza y la fruta. En España comen paella.',
                  norwegianWhy:
                    'Grunnleggende forståelig, men bruker ikke flertall med «me gustan» og utdyper ikke kulturforskjellen.',
                  highlights: ['Riktig me gusta', 'Kort kulturreferanse', 'Mangler sammenligning'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Riktig kongruens og tydelig forskjell',
                  spanish:
                    'Me gustan mucho las tapas y el queso, pero no me gusta la carne. En Noruega cenamos a las cinco, mientras que en España la gente cena mucho más tarde.',
                  norwegianWhy:
                    'Viser både «me gustan» (flertall) og «me gusta» (entall), og sammenligner tydelig med «mientras que».',
                  highlights: ['me gustan vs. me gusta', 'Sammenligning av måltidstider', 'Flytende setning'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Variert, presis og med tidsformskifte',
                  spanish:
                    'Me gustan mucho las verduras frescas y la comida mediterránea. Esta semana he cocinado una paella sencilla con mi padre, porque quiero aprender recetas nuevas. Además, en España las comidas son más sociales y la gente cena mucho más tarde que en Noruega, por ejemplo a las nueve y media. El próximo verano voy a probar tapas auténticas en Valencia.',
                  norwegianWhy:
                    'Presist ordforråd, kulturell refleksjon, presens perfektum (he cocinado), enkel fremtid (voy a probar) og bindeord.',
                  highlights: ['Kulturinnsikt + personlig vinkling', 'Perfektum + fremtid', 'Presist vokabular'],
                },
              ],
            },
          },
        ],
      },
      'vgs-1': {
        id: 'vgs-1',
        label: 'VGS Spansk I',
        badge: 'VGS Nivå I (A1–A2, FSP6219)',
        title: 'VGS Spansk I: Skriftlig og muntlig eksamen (A1–A2)',
        subtitle:
          'Speiler eksamensformatet for Spansk nivå I på videregående (fagkode FSP6219), og treffer motiverte og faglig sterke elever på A1–A2: Del 1 med leseforståelse og språk i kontekst, Del 2 skriveverksted med ordteller (120–180 ord), muntlig eksamensdel og ekstra lytteøving.',
        tensesRuleTitle: 'Nivåmål for Spansk I (A1–A2)',
        tensesRuleBody:
          'På nivå I (A1–A2) bør du beherske presens, presens perfektum, enkel fremtid (ir a + infinitiv), gerundium og begynne å kjenne igjen enkle fortidsfortellinger i preteritum.',
        sets: [
          {
            id: 'vgs1-ungdomsliv',
            title: 'Sett 1: Ungdomsliv i Valencia og Bergen',
            themeBadge: 'Hverdag, skole og vennskap',
            listeningTask: {
              id: 'vgs1-valencia-es-es',
              title: 'Ekstra lytteøving: Spania (es-ES)',
              variantLabel: 'Spania (es-ES)',
              examNote:
                'Sentralgitt skriftlig eksamen etter LK20 har hovedvekt på lesing og skriving, mens muntlig eksamen på nivå I lokalt kan ha en kort lyttedel. Bruk opptaket til underveisvurdering og lytteforståelse.',
              instruction: 'Lytt til lydklippet fra Valencia først, og svar på alle fire spørsmålene før du eventuelt åpner transkripsjonen.',
              audioSrc: '../audio/eksamen/vgs/vgs1-valencia-es-es.mp3',
              expectedAudioPath: 'audio/eksamen/vgs/vgs1-valencia-es-es.mp3',
              transcriptEs:
                '¡Hola! Soy Lucía y te mando este mensaje de voz desde Valencia. Hoy ha sido un viernes muy especial en mi instituto. Normalmente terminamos las clases a las dos y media, comemos en casa y por la tarde vamos a entrenar o a pasear por el barrio. Pero esta mañana hemos tenido una videollamada en español con un grupo de estudiantes de Bergen, en Noruega. Hemos hablado sobre nuestras asignaturas, los horarios de clase y la música que escuchamos todos los días. A mis compañeros les ha sorprendido mucho saber que en Noruega cenáis tan temprano. Ahora estoy descansando en el salón y tomando un zumo de naranja. Mañana por la mañana voy a ir en bicicleta a la playa con mi amiga Carla si hace buen tiempo.',
              questions: [
                {
                  prompt: 'Hva slags melding er dette?',
                  options: [
                    'En talemelding fra Lucía i Valencia.',
                    'En værmelding på spansk radio.',
                    'Et intervju med en lærer i Bergen.',
                    'En reklame for en sykkelbutikk.',
                  ],
                  correctIndex: 0,
                  explanation: 'Hun sier «te mando este mensaje de voz desde Valencia».',
                },
                {
                  prompt: 'Hva overrasket klassekameratene hennes i samtalen med Bergen?',
                  options: [
                    'At norske elever spiser middag så tidlig.',
                    'At det alltid regner om fredagen.',
                    'At alle i Bergen snakker flytende spansk.',
                    'At skolen slutter klokken tolv hver dag.',
                  ],
                  correctIndex: 0,
                  explanation: '«les ha sorprendido mucho saber que en Noruega cenáis tan temprano».',
                },
                {
                  prompt: 'Hva gjør Lucía akkurat nå mens hun snakker?',
                  options: [
                    'Hun slapper av i stuen og drikker appelsinjuice.',
                    'Hun sykler hjem fra trening.',
                    'Hun gjør lekser på biblioteket.',
                    'Hun lager middag til hele familien.',
                  ],
                  correctIndex: 0,
                  explanation: '«Ahora estoy descansando en el salón y tomando un zumo de naranja».',
                },
                {
                  prompt: 'Hva skal hun gjøre i morgen formiddag hvis været er fint?',
                  options: [
                    'Dra til stranden på sykkel med Carla.',
                    'Spille basketballkamp mot en annen skole.',
                    'Ha en ny videosamtale med klassen i Bergen.',
                    'Besøke besteforeldrene utenfor byen.',
                  ],
                  correctIndex: 0,
                  explanation: '«Mañana por la mañana voy a ir en bicicleta a la playa con mi amiga Carla».',
                },
              ],
            },
            readingTask: {
              title: 'Del 1A: Leseforståelse',
              instruction: 'Les teksten nøye og svar på alle fem spørsmålene under.',
              textTitle: 'Un viernes diferente en Valencia',
              text: 'Me llamo Lucía y tengo dieciséis años. Vivo en Valencia con mis padres y mi hermano pequeño, Mateo. Normalmente los viernes termino el instituto a las dos y media, como arroz con pollo en casa y después voy a entrenar baloncesto. Sin embargo, este viernes ha sido diferente. Primero, nuestra profesora de historia ha organizado un intercambio digital con una clase de Bergen, en Noruega. Hemos hablado por videollamada durante cuarenta minutos sobre nuestras ciudades, las asignaturas y la música que escuchamos. Al principio yo estaba un poco nerviosa porque hablo poco inglés, pero los estudiantes noruegos también practican español y han sido muy simpáticos. Después de la llamada, he quedado con mi amiga Carla en la plaza del barrio. Hemos tomado un zumo de naranja y hemos planeado el fin de semana. Mañana vamos a ir en bicicleta a la playa si hace buen tiempo, aunque mi hermano quiere quedarse en casa jugando a videojuegos.',
              questions: [
                {
                  prompt: 'Hva gjør Lucía vanligvis på fredager etter skolen?',
                  options: [
                    'Hun spiser hjemme og drar på basketballtrening.',
                    'Hun tar bussen til stranden med broren Mateo.',
                    'Hun møter Carla på kafé med en gang etter skolen.',
                    'Hun spiller videospill hele ettermiddagen.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'I teksten står det: «como arroz con pollo en casa y después voy a entrenar baloncesto».',
                },
                {
                  prompt: 'Hva var spesielt med denne fredagen?',
                  options: [
                    'Skolen var stengt på grunn av en lokal fest.',
                    'Historielæreren hadde arrangert et digitalt møte med en klasse i Bergen.',
                    'Basketballtreningen ble flyttet til lørdag morgen.',
                    'Familien hennes reiste på besøk til Norge.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«nuestra profesora de historia ha organizado un intercambio digital con una clase de Bergen».',
                },
                {
                  prompt: 'Hvorfor var Lucía litt nervøs i starten av videosamtalen?',
                  options: [
                    'Fordi hun hadde glemt å gjøre leksene.',
                    'Fordi kameraet på datamaskinen ikke virket.',
                    'Fordi hun snakker lite engelsk.',
                    'Fordi hun skulle presentere alene foran hele skolen.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«Al principio yo estaba un poco nerviosa porque hablo poco inglés».',
                },
                {
                  prompt: 'Hva gjorde Lucía og Carla etter samtalen?',
                  options: [
                    'De dro hjem til Mateo for å spille.',
                    'De møttes på torget, drakk appelsinjuice og la helgeplaner.',
                    'De syklet til stranden samme ettermiddag.',
                    'De øvde til en historieprøve.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«he quedado con mi amiga Carla en la plaza del barrio. Hemos tomado un zumo de naranja y hemos planeado el fin de semana».',
                },
                {
                  prompt: 'Hva skal Lucía gjøre i morgen hvis været er fint?',
                  options: [
                    'Hun skal spille basketballkamp.',
                    'Hun skal sykle til stranden.',
                    'Hun skal ha ny videosamtale med klassen i Bergen.',
                    'Hun skal bli hjemme sammen med Mateo.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Mañana vamos a ir en bicicleta a la playa si hace buen tiempo».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk og språk i kontekst',
              instruction: 'Velg formen som passer best i setningen.',
              questions: [
                {
                  prompt: 'Esta semana nosotros ___ hablado con una clase de Noruega.',
                  options: ['hemos', 'habéis', 'han', 'vamos'],
                  correctIndex: 0,
                  explanation: 'Presens perfektum med «nosotros» bruker hjelpeverbet «hemos» + participio.',
                },
                {
                  prompt: 'El próximo sábado Lucía y Carla ___ a ir en bicicleta.',
                  options: ['van', 'va', 'voy', 'son'],
                  correctIndex: 0,
                  explanation: 'Enkel fremtid for flertall (Lucía y Carla = ellas) er «van a + infinitiv».',
                },
                {
                  prompt: 'A Mateo ___ mucho los videojuegos.',
                  options: ['le gustan', 'le gusta', 'les gustan', 'me gusta'],
                  correctIndex: 0,
                  explanation: 'Subjektet «los videojuegos» står i flertall -> «le gustan» (for én person, Mateo).',
                },
                {
                  prompt: 'Valencia ___ en la costa de España, pero la ciudad ___ muy grande.',
                  options: ['está ... es', 'es ... está', 'hay ... es', 'está ... hay'],
                  correctIndex: 0,
                  explanation: 'Plassering bruker «está», mens beskrivelse/egenskap bruker «es».',
                },
                {
                  prompt: '«Aunque» i setningen «aunque mi hermano quiere quedarse en casa» betyr:',
                  options: ['selv om', 'fordi', 'derfor', 'først'],
                  correctIndex: 0,
                  explanation: '«Aunque» betyr «selv om» og skaper en kontrast i setningen.',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Skriftlig produksjon (120–180 ord)',
              prompt:
                'Skriv en e-post eller et blogginnlegg (120–180 ord) til Lucía i Valencia. Presenter deg selv og skolehverdagen din i Norge, fortell om noe du har gjort denne uka, og beskriv planene dine for helgen eller neste ferie.',
              targetMin: 120,
              targetMax: 180,
              outline: [
                '1. Hilsen og kort presentasjon (navn, alder, hvor du bor i Norge).',
                '2. Skoledag og fritid i presens (fag, hobbyer, hva du liker).',
                '3. Noe du har gjort denne uka (presens perfektum).',
                '4. Planer for helgen/ferien (voy a + infinitiv) og vennlig avslutning.',
              ],
              phraseBank: [
                '¡Hola, Lucía! Me llamo...',
                'En Noruega normalmente...',
                'Esta semana he...',
                'Además, me gusta mucho... porque...',
                'El próximo fin de semana voy a...',
                'Sin embargo, ...',
                '¡Un abrazo!',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg har med en tydelig hilsen, svarer Lucía personlig, beskriver skolehverdagen, noe jeg har gjort denne uka, og helgeplaner, innenfor 120–180 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har naturlige avsnitt og bruker bindeord som además, porque og sin embargo.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg varierer ord om skole, fritid og mat uten å gjenta de samme enkle ordene i hver setning.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bøyer verb i presens, presens perfektum og enkel fremtid (ir a + infinitiv) med riktig samsvar.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel',
                  text: 'Hola Lucía. Me llamo Henrik y tengo dieciséis años. Vivo en Bergen. Voy al colegio todos los días. Me gusta el fútbol y la música. Hoy como pan con queso. El sábado voy a jugar al fútbol con mis amigos. Adiós.',
                  comment:
                    'Forståelig, men altfor kort for målområdet, repetitive startord og lite sammenbinding.',
                },
                {
                  grade: 'Utdypet eksempel',
                  text: '¡Hola, Lucía! ¡Qué interesante tu viernes en Valencia! Me llamo Nora, tengo dieciséis años y vivo en Bergen, una ciudad con mucha lluvia pero muy bonita. Normalmente, mis clases empiezan a las ocho y cuarto y terminan a las tres. Mi asignatura favorita es el español porque quiero viajar a España algún día y hablar con la gente local. Esta semana he tenido bastante tarea de matemáticas, pero también he practicado natación dos veces con mis amigas del club. En Noruega cenamos temprano en casa, hacia las cinco, así que me sorprende que vosotros cenéis tan tarde. Además, hoy estoy escuchando música española para practicar antes del examen oral. El próximo fin de semana voy a visitar a mis abuelos en el campo y, si hace buen tiempo, vamos a caminar por la montaña. ¿Qué música escuchas tú normalmente y qué vas a hacer este verano? ¡Un abrazo desde Noruega!',
                  comment:
                    'God sjangerfølelse (svarer direkte på brevet til Lucía), 150 ord (godt over minstekravet på 120), variert ordforråd, tre tidsformer (presens, perfektum, fremtid + gerundium) og spørsmål tilbake.',
                },
              ],
            },
            oralTask: {
              prompt:
                'Sammenlign ungdomsliv i Norge og Spania med utgangspunkt i teksten om Lucía.',
              questions: [
                {
                  es: '¿Qué diferencias notas entre un viernes en Valencia y un viernes en Noruega?',
                  no: 'Hvilke forskjeller legger du merke til mellom en fredag i Valencia og i Norge?',
                  tipEs:
                    'En Valencia terminan el instituto más temprano, comen una comida caliente al mediodía y suelen quedar en la plaza.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué has hecho tú esta semana en el colegio?',
                  no: 'Hva har du gjort denne uka på skolen?',
                  tipEs:
                    'Esta semana he trabajado en grupo, he escrito un texto en español y he leído sobre España.',
                  audioSrc: null,
                },
                {
                  es: '¿Por qué puede ser motivador tener contacto con jóvenes de otro país?',
                  no: 'Hvorfor kan det være motiverende å ha kontakt med ungdommer fra et annet land?',
                  tipEs:
                    'Porque usas el idioma en una situación real y aprendes cómo viven otros jóvenes de tu edad.',
                  audioSrc: null,
                },
              ],
            },
          },
          {
            id: 'vgs1-reise-latinamerika',
            title: 'Sett 2: På reise i Latin-Amerika',
            themeBadge: 'Reise, mat og kultur',
            listeningTask: {
              id: 'vgs1-oaxaca-es-mx',
              title: 'Ekstra lytteøving: Mexico (es-MX)',
              variantLabel: 'Mexico (es-MX)',
              examNote:
                'Sentralgitt skriftlig eksamen etter LK20 har hovedvekt på lesing og skriving, mens muntlig eksamen på nivå I lokalt kan ha en kort lyttedel. Bruk opptaket til underveisvurdering og lytteforståelse.',
              instruction: 'Lytt til reiseoppdateringen fra Oaxaca i Mexico før du sjekker teksten, og svar på spørsmålene.',
              audioSrc: '../audio/eksamen/vgs/vgs1-oaxaca-es-mx.mp3',
              expectedAudioPath: 'audio/eksamen/vgs/vgs1-oaxaca-es-mx.mp3',
              transcriptEs:
                '¡Qué tal! Les hablo desde un mercado muy colorido en Oaxaca, en el sur de México. Esta mañana llegué en autobús después de un viaje largo por las montañas y todo aquí tiene un olor increíble a fruta fresca y maíz. Acabo de probar unos tacos de pollo con salsa de tomate que estaban muy ricos, aunque un poquito picosos. También compré una mochila pequeña hecha a mano para llevar mis cosas. El señor del puesto fue muy amable y habló despacio cuando notó que estoy aprendiendo español. Esta tarde voy a caminar hasta el centro histórico y mañana vamos a visitar las ruinas antiguas de Monte Albán antes de tomar el autobús hacia la costa del Pacífico.',
              questions: [
                {
                  prompt: 'Hvor befinner fortelleren seg når opptaket spilles inn?',
                  options: [
                    'På et fargerikt marked i Oaxaca.',
                    'På flyplassen i Mexico by.',
                    'På stranden ved Stillehavskysten.',
                    'Inne i et museum i Madrid.',
                  ],
                  correctIndex: 0,
                  explanation: '«Les hablo desde un mercado muy colorido en Oaxaca».',
                },
                {
                  prompt: 'Hva kjøpte fortelleren på markedet?',
                  options: [
                    'En liten håndlaget sekk.',
                    'En stor hatt mot solen.',
                    'Ferske tomater til middagen.',
                    'En spansk ordbok.',
                  ],
                  correctIndex: 0,
                  explanation: '«compré una mochila pequeña hecha a mano».',
                },
                {
                  prompt: 'Hvordan reagerte selgeren da han merket at fortelleren øver på spansk?',
                  options: [
                    'Han var vennlig og snakket sakte.',
                    'Han byttet med en gang til engelsk.',
                    'Han ba fortelleren komme tilbake senere.',
                    'Han skrev ned prisen på et papir.',
                  ],
                  correctIndex: 0,
                  explanation: '«El señor del puesto fue muy amable y habló despacio».',
                },
                {
                  prompt: 'Hvordan skal de reise videre til kysten i morgen?',
                  options: [
                    'Med buss etter å ha besøkt Monte Albán.',
                    'Med nattog fra sentrum.',
                    'Med innenriksfly om kvelden.',
                    'På sykkel gjennom fjellene.',
                  ],
                  correctIndex: 0,
                  explanation: '«vamos a visitar las ruinas antiguas de Monte Albán antes de tomar el autobús hacia la costa».',
                },
              ],
            },
            readingTask: {
              title: 'Del 1A: Leseforståelse',
              instruction: 'Les reisebrevet fra Oaxaca i Mexico og svar på spørsmålene.',
              textTitle: 'Tres días en Oaxaca',
              text: 'Hola familia: ¡Por fin hemos llegado a Oaxaca, en el sur de México! El viaje en autobús desde la capital ha sido largo, unas seis horas, pero el paisaje con montañas verdes ha sido espectacular. Nuestro hotel pequeño está muy cerca del centro histórico. Esta mañana hemos caminado por el mercado Benito Juárez. Allí hemos visto frutas tropicales que no existen en Noruega, como mangos muy dulces y guayabas. También he comprado una mochila tejida a mano para mi hermana. Para comer, he probado unos tacos de pollo con salsa de tomate y cilantro; estaban deliciosos, aunque un poco picantes. Por la tarde vamos a visitar las ruinas antiguas de Monte Albán, un lugar muy famoso de la cultura zapoteca. Mañana vamos a participar en una clase de cocina tradicional antes de tomar el autobús hacia la costa. Todavía tengo que practicar más español para hablar rápido en el mercado, pero la gente aquí es muy amable y paciente.',
              questions: [
                {
                  prompt: 'Hvordan reiste skriveren fra hovedstaden til Oaxaca?',
                  options: [
                    'Med buss gjennom grønne fjell.',
                    'Med fly direkte til kysten.',
                    'Med tog gjennom ørkenen.',
                    'Med bil sammen med søsteren.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«El viaje en autobús desde la capital ha sido largo... pero el paisaje con montañas verdes ha sido espectacular».',
                },
                {
                  prompt: 'Hva kjøpte skriveren på markedet?',
                  options: [
                    'En håndvevd sekk til søsteren.',
                    'En tradisjonell kokebok.',
                    'Et kart over Monte Albán.',
                    'Ferske tomater til hotellet.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«he comprado una mochila tejida a mano para mi hermana».',
                },
                {
                  prompt: 'Hvordan var tacoene skriveren smakte?',
                  options: [
                    'Kalde og uten smak.',
                    'Kjempegode, men litt sterke.',
                    'Altfor dyre på markedet.',
                    'Søte fordi de hadde mango.',
                  ],
                  correctIndex: 1,
                  explanation: '«estaban deliciosos, aunque un poco picantes».',
                },
                {
                  prompt: 'Hva skal de gjøre i morgen før de drar til kysten?',
                  options: [
                    'Besøke et kunstmuseum.',
                    'Bli med på et tradisjonelt matlagingskurs.',
                    'Ta bussen tilbake til hovedstaden.',
                    'Handle på et nytt marked.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Mañana vamos a participar en una clase de cocina tradicional antes de tomar el autobús hacia la costa».',
                },
                {
                  prompt: 'Hva sier skriveren om språket og lokalbefolkningen?',
                  options: [
                    'Ingen forstår spansken hen snakker.',
                    'Alle snakker bare engelsk på hotellet.',
                    'Hen må øve mer på å snakke raskt, men folk er vennlige og tålmodige.',
                    'Hen forstår alt uten problemer.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«Todavía tengo que practicar más español para hablar rápido en el mercado, pero la gente aquí es muy amable y paciente».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk og språk i kontekst',
              instruction: 'Velg riktig ord eller verbform.',
              questions: [
                {
                  prompt: 'El hotel ___ cerca del centro histórico.',
                  options: ['está', 'es', 'son', 'hay'],
                  correctIndex: 0,
                  explanation: 'Beliggenhet uttrykkes alltid med «estar» -> «está».',
                },
                {
                  prompt: 'Esta mañana nosotros ___ caminado por el mercado.',
                  options: ['hemos', 'somos', 'vamos', 'estamos'],
                  correctIndex: 0,
                  explanation: 'Presens perfektum av «caminar» for «nosotros» er «hemos caminado».',
                },
                {
                  prompt: 'En el mercado ___ muchas frutas tropicales.',
                  options: ['hay', 'están', 'son', 'tienen'],
                  correctIndex: 0,
                  explanation: '«Det finnes / det er» med ubestemt flertall bruker «hay».',
                },
                {
                  prompt: 'Mañana ___ a visitar las ruinas de Monte Albán.',
                  options: ['vamos', 'hemos', 'estamos', 'tenemos'],
                  correctIndex: 0,
                  explanation: '«Vamos a + infinitiv» uttrykker fremtidsplan for «vi».',
                },
                {
                  prompt: 'Hva betyr «antes de tomar el autobús»?',
                  options: [
                    'før vi tar bussen',
                    'etter at vi har tatt bussen',
                    'mens vi sitter på bussen',
                    'uten å ta bussen',
                  ],
                  correctIndex: 0,
                  explanation: '«Antes de + infinitiv» betyr «før man gjør noe».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Skriftlig produksjon (120–180 ord)',
              prompt:
                'Tenk deg at du er på en tre-dagers tur til en spansktalende by (for eksempel Madrid, Valencia, Oaxaca eller Cartagena). Skriv en reisedagbok på 120–180 ord om hva du har sett og spist, hvordan du bor, og hva du skal gjøre de siste dagene.',
              targetMin: 120,
              targetMax: 180,
              outline: [
                '1. Hvor du er og hvordan reisen har vært.',
                '2. Hva du har sett, gjort og smakt (presens perfektum).',
                '3. Beskriv stedet eller lokalbefolkningen i presens.',
                '4. Hva du skal gjøre i morgen eller før du reiser hjem (voy a + infinitiv).',
              ],
              phraseBank: [
                '¡Hola desde...!',
                'El viaje ha sido...',
                'Nuestro hotel está cerca de...',
                'Hoy he visitado... y he probado...',
                'Sin embargo, ...',
                'Mañana voy a...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg beskriver konkrete steder, mat, opplevelser, bosted og planer for de siste dagene innenfor 120–180 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Reisedagboken har en klar tidsrekkefølge og binder setningene sammen med además og sin embargo.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker varierte reise- og matord og skiller mellom ser, estar og hay i stedsbeskrivelser.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker presens, presens perfektum og enkel fremtid (voy a + infinitiv) uten store bøyningsfeil.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel',
                  text: 'Estoy en Madrid. El hotel es bonito y está en la ciudad. Hoy como paella y veo el Parque del Retiro. Mañana voy al museo. Me gusta mucho España.',
                  comment: 'Altfor kort med gjentakende «es/está» og enkle hovedsetninger. Mangler detaljer, presens perfektum og bindeord.',
                },
                {
                  grade: 'Utdypet eksempel',
                  text: '¡Saludos desde Cartagena en Colombia! El viaje desde Bogotá ha sido un poco largo, pero la ciudad es preciosa y hace mucho calor junto al Caribe. Nuestro hotel pequeño está en el centro antiguo, donde hay casas de colores, balcones con flores y mucha música en las calles. Esta mañana he caminado por la muralla cerca del mar y he probado frutas frescas y jugo de maracuyá en un puesto local. Al principio tenía un poco de miedo de hablar español con desconocidos, pero la gente aquí es muy simpática, habla con calma y me entiende bien. Además, he comprado una pulsera y un regalo pequeño para mi hermana. Sin embargo, también hace falta beber mucha agua por el calor. Mañana voy a visitar una playa famosa cerca de la ciudad y por la tarde vamos a comer pescado fresco con arroz de coco. ¡Es una experiencia inolvidable!',
                  comment: 'God struktur (148 ord), riktige stedsbeskrivelser (es vs. está vs. hay), flere tidsformer, kontraster med «sin embargo» og levende detaljer.',
                },
              ],
            },
            oralTask: {
              prompt:
                'Snakk om hva som gjør det spennende å reise til et spansktalende land utenfor Europa.',
              questions: [
                {
                  es: '¿Qué te llama la atención de la cultura o la comida en México o Colombia?',
                  no: 'Hva vekker oppsikt ved kulturen eller maten i Mexico eller Colombia?',
                  tipEs:
                    'Me llama la atención la variedad de frutas, los mercados coloridos y la historia antigua de países como México.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué cosas importantes hay que llevar en la maleta para un viaje así?',
                  no: 'Hvilke viktige ting må man ta med i kofferten på en slik reise?',
                  tipEs:
                    'Hay que llevar ropa ligera, protector solar, el pasaporte, una botella de agua y zapatos cómodos.',
                  audioSrc: null,
                },
              ],
            },
          },
          {
            id: 'vgs1-miljo-fremtid',
            title: 'Sett 3: Miljø, hverdag og valg for fremtiden',
            themeBadge: 'Miljø og samfunn',
            readingTask: {
              title: 'Del 1A: Leseforståelse',
              instruction: 'Les artikkelen om et skoleprosjekt i Chile og svar på spørsmålene.',
              textTitle: 'Jóvenes que cuidan su ciudad en Valparaíso',
              text: 'En un instituto de Valparaíso, en Chile, un grupo de estudiantes de diecisiete años ha empezado un proyecto para cuidar el medio ambiente en su barrio. Todos los martes por la tarde, los alumnos recogen plástico y papel en las escaleras famosas de la ciudad y separan la basura para reciclar. También han pintado carteles con mensajes claros para los turistas y los vecinos. Sofía, una de las organizadoras, explica: «Muchas personas quieren ayudar, pero no saben dónde poner las botellas o las latas. Por eso hemos hablado con el ayuntamiento para instalar más contenedores verdes y azules». Además, los estudiantes usan la bicicleta o caminan al instituto cuando pueden. El próximo mes van a invitar a otros colegios de la región para hacer una gran jornada de limpieza cerca del puerto.',
              questions: [
                {
                  prompt: 'Hva gjør elevene i Valparaíso hver tirsdag ettermiddag?',
                  options: [
                    'De rydder plast og papir og kildesorterer.',
                    'De selger hjemmelagde plakater til turister.',
                    'De maler husene i nye farger.',
                    'De sykler langs motorveien til Santiago.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«recogen plástico y papel en las escaleras famosas de la ciudad y separan la basura para reciclar».',
                },
                {
                  prompt: 'Hvorfor har elevene snakket med kommunen (el ayuntamiento)?',
                  options: [
                    'For å få gratis sykler til alle på skolen.',
                    'For å få satt ut flere grønne og blå gjenvinningsbeholdere.',
                    'For å få fri fra skolen på tirsdager.',
                    'For å stenge havnen for turister.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«hemos hablado con el ayuntamiento para instalar más contenedores verdes y azules».',
                },
                {
                  prompt: 'Hva skal elevene gjøre neste måned?',
                  options: [
                    'Reise til Norge for å besøke en partnerskole.',
                    'Invitere andre skoler til en stor ryddedag ved havnen.',
                    'Avslutte prosjektet før sommerferien.',
                    'Lage en dokumentarfilm på engelsk.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«El próximo mes van a invitar a otros colegios de la región para hacer una gran jornada de limpieza cerca del puerto».',
                },
                {
                  prompt: 'Hvilken transportmåte velger elevene til skolen når de kan?',
                  options: ['Buss', 'Bil', 'Sykkel eller til fots', 'Tog'],
                  correctIndex: 2,
                  explanation: '«los estudiantes usan la bicicleta o caminan al instituto cuando pueden».',
                },
                {
                  prompt: 'Hva betyr «para cuidar el medio ambiente»?',
                  options: [
                    'for å ta vare på miljøet',
                    'for å tjene penger til klassetur',
                    'for å lære mer om kunst',
                    'for å bygge et nytt skolebygg',
                  ],
                  correctIndex: 0,
                  explanation: '«cuidar el medio ambiente» betyr «å ta vare på miljøet».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk og språk i kontekst',
              instruction: 'Velg riktig alternativ.',
              questions: [
                {
                  prompt: 'Sofía y sus amigos ___ empezado un proyecto muy útil.',
                  options: ['han', 'ha', 'hemos', 'van'],
                  correctIndex: 0,
                  explanation: 'Flertall «Sofía y sus amigos» (= ellos) tar «han» i presens perfektum.',
                },
                {
                  prompt: 'Para ayudar al planeta, tú ___ usar menos plástico.',
                  options: ['puedes', 'puede', 'podemos', 'pueden'],
                  correctIndex: 0,
                  explanation: '«Tú»-formen av stammeendringsverbet «poder» (o->ue) er «puedes».',
                },
                {
                  prompt: 'En el puerto ___ mucha gente los fines de semana.',
                  options: ['hay', 'están', 'tienen', 'son'],
                  correctIndex: 0,
                  explanation: '«Hay mucha gente» betyr «det er mange folk».',
                },
                {
                  prompt: 'El próximo mes el instituto ___ a organizar una jornada de limpieza.',
                  options: ['va', 'van', 'voy', 'ha'],
                  correctIndex: 0,
                  explanation: '«El instituto» er entall -> «va a organizar».',
                },
                {
                  prompt: '«Por eso» brukes for å uttrykke:',
                  options: ['konsekvens / derfor', 'motsetning / men', 'eksempel', 'tidspunkt'],
                  correctIndex: 0,
                  explanation: '«Por eso» betyr «derfor».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Skriftlig produksjon (120–180 ord)',
              prompt:
                'Skriv en kort tekst (120–180 ord) til skoleavisen om miljø og hverdagsvaner. Hva gjør du eller skolen din allerede for miljøet, og hva skal dere gjøre fremover?',
              targetMin: 120,
              targetMax: 180,
              outline: [
                '1. Innledning: Hvorfor miljø er viktig for ungdom i dag.',
                '2. Hva dere allerede gjør i hverdagen (presens og presens perfektum).',
                '3. Ett konkret problem eller forbedringspunkt (sin embargo / por eso).',
                '4. Hva du eller klassen skal gjøre fremover (voy a / vamos a).',
              ],
              phraseBank: [
                'Cuidar el medio ambiente es muy importante porque...',
                'En mi colegio ya hemos...',
                'Normalmente voy al colegio en bicicleta o a pie.',
                'Sin embargo, todavía usamos demasiado plástico.',
                'Por eso, el próximo mes voy a...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg svarer på alle delene av oppgaven om hva jeg og skolen gjør for miljøet og planene videre, innenfor 120–180 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten passer til skoleavisen, har tydelig avsnittsinndeling og bruker bindeord som por eso og sin embargo.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker minst fem tydelige miljø- og hverdagsord på spansk uten unødvendige gjentakelser.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg varierer mellom presens, presens perfektum og enkel fremtid med riktig kjønn og tall på substantiv og adjektiv.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel',
                  text: 'El medio ambiente es importante. Yo reciclo en casa y voy al colegio en bici. No me gusta la basura en la calle. Es malo.',
                  comment: 'Kort, enkelt ordforråd og få sammenbindinger.',
                },
                {
                  grade: 'Utdypet eksempel',
                  text: 'Hoy en día, cuidar el medio ambiente es una responsabilidad de todos los ciudadanos, también de los jóvenes. En mi vida diaria intento tomar buenas decisiones: normalmente voy al instituto en autobús o en bicicleta cuando no llueve, y en casa siempre separamos el plástico, el papel y el vidrio en diferentes contenedores. Además, este año nuestra clase ha participado en una campaña escolar para reducir el uso de bolsas de plástico y ahorrar energía en las aulas. Hemos preparado carteles en español y en noruego para informar a los estudiantes más jóvenes. Sin embargo, todavía veo demasiada basura cerca del centro comercial después del fin de semana. Por eso, el próximo mes vamos a organizar un día de limpieza en el barrio, igual que los estudiantes de Valparaíso. Creo que las acciones pequeñas también cuentan mucho si trabajamos juntos.',
                  comment: 'Solid ordforråd (140 ord), klar oppbygning, sterke bindeord (además, sin embargo, por eso) og god variasjon i tider.',
                },
              ],
            },
            oralTask: {
              prompt: 'Diskuter hva enkeltpersoner og skoler kan gjøre for miljøet.',
              questions: [
                {
                  es: '¿Qué haces tú en tu vida diaria para cuidar el medio ambiente?',
                  no: 'Hva gjør du i hverdagen for å ta vare på miljøet?',
                  tipEs:
                    'Intento reciclar la basura, apagar las luces cuando salgo de la habitación y usar el transporte público.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué proyecto te gustaría hacer en tu colegio?',
                  no: 'Hvilket prosjekt kunne du tenke deg å gjøre på skolen din?',
                  tipEs:
                    'Me gustaría organizar un mercado de ropa usada o poner más papeleras para reciclar en el patio.',
                  audioSrc: null,
                },
              ],
            },
          },
        ],
      },
      'vgs-2': {
        id: 'vgs-2',
        label: 'VGS Spansk II',
        badge: 'VGS Nivå II (A2, FSP6222)',
        title: 'VGS Spansk II: Skriftlig og muntlig eksamen (A2)',
        subtitle:
          'Tilpasset Spansk nivå II på videregående (fagkode FSP6222): Del 1A med autentisk leseforståelse, Del 1B med grammatikk i sammenhengende luketekster (artikler, determinativer, presens, ir a + infinitiv, preteritum indefinido, imperfektum og preposisjoner), Del 2 langsvar (150–200 ord) og muntlig samtale.',
        tensesRuleTitle: 'Nivåmål for Spansk II (A2)',
        tensesRuleBody:
          'På nivå II skal du velge riktig artikkel og determinativ, bruke presens og enkel fremtid (ir a + infinitiv) sikkert, skille mellom preteritum (indefinido) og imperfektum i fortid, og bruke sentrale preposisjoner i sammenhengende tekst.',
        sets: [
          {
            id: 'vgs2-digitale-vaner',
            title: 'Sett 1: Sosiale medier og digitale vaner',
            themeBadge: 'Teknologi og ungdom (A2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (A2)',
              instruction: 'Les kronikken og svar på alle fem spørsmålene.',
              textTitle: '¿Conectados o desconectados?',
              text: 'Cuando yo tenía catorce años, mis amigos y yo pasábamos las tardes hablando en el parque sin mirar el teléfono cada cinco minutos. Sin embargo, el año pasado compré mi primer móvil nuevo y todo cambió rápidamente. Al principio me encantaba compartir fotos y seguir a creadores de varios países, pero pronto noté que perdía demasiado tiempo antes de dormir. Por eso, hace dos meses decidí hacer un experimento: desactivé las notificaciones durante la semana escolar y dejé el teléfono fuera de mi dormitorio por la noche. La primera semana fue difícil, porque sentía que me perdía algo importante. No obstante, después de unos días empecé a dormir mejor y a concentrarme más en clase. Ahora creo que las redes sociales son útiles si las usamos con equilibrio. Creo que los institutos deben ofrecer más espacios para hablar de estos hábitos sin prohibirlo todo.',
              questions: [
                {
                  prompt: 'Hva gjorde fortelleren og vennene før hen fikk ny mobil?',
                  options: [
                    'De pleide å tilbringe ettermiddagene i parken uten å se på telefonen hele tiden.',
                    'De sendte meldinger til hverandre hvert femte minutt.',
                    'De spilte dataspill hjemme hos hverandre.',
                    'De hadde mobilforbud på hele skolen.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Imperfektum «tenía» og «pasábamos» beskriver vanen før: «pasábamos las tardes hablando en el parque sin mirar el teléfono».',
                },
                {
                  prompt: 'Hvilket problem oppdaget fortelleren etter å ha kjøpt ny mobil?',
                  options: [
                    'At telefonen alltid gikk tom for strøm på skolen.',
                    'At hen mistet for mye tid rett før leggetid.',
                    'At vennene sluttet å svare på meldinger.',
                    'At foreldrene tok telefonen hver helg.',
                  ],
                  correctIndex: 1,
                  explanation: '«pronto noté que perdía demasiado tiempo antes de dormir».',
                },
                {
                  prompt: 'Hva gikk eksperimentet for to måneder siden ut på?',
                  options: [
                    'Å slette alle kontoer for alltid.',
                    'Å slå av varsler i skoleuka og la telefonen ligge utenfor soverommet om natta.',
                    'Å bare bruke sosiale medier til skolearbeid.',
                    'Å kjøpe en eldre telefon uten internett.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«desactivé las notificaciones durante la semana escolar y dejé el teléfono fuera de mi dormitorio por la noche».',
                },
                {
                  prompt: 'Hvordan opplevde fortelleren den første uka av eksperimentet?',
                  options: [
                    'Det var lett helt fra første dag.',
                    'Det var vanskelig fordi hen følte at hen gikk glipp av noe viktig.',
                    'Lærerne klaget på at hen ikke var tilgjengelig.',
                    'Hen sov dårligere enn før.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«La primera semana fue difícil, porque sentía que me perdía algo importante».',
                },
                {
                  prompt: 'Hva mener fortelleren at skolene bør gjøre fremover?',
                  options: [
                    'Forby alle telefoner fullstendig.',
                    'Lage egne apper for elevene.',
                    'Skape flere rom for å snakke om digitale vaner uten å forby alt.',
                    'Gi lekser på sosiale medier hver uke.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«Creo que los institutos deben ofrecer más espacios para hablar de estos hábitos sin prohibirlo todo».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              instruction: 'Les den sammenhengende teksten og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Un fin de semana sin móvil',
              clozeText:
                'Cuando yo [[1]] (tener) catorce años, pasaba mucho tiempo en el parque. Sin embargo, el año pasado recibí [[2]] primer teléfono propio. El sábado pasado [[3]] (decidir) hacer [[4]] experimento sencillo en casa: dejé el móvil en la cocina y salí [[5]] mis amigos al cine. Ahora yo [[6]] (leer) más libros antes de dormir y me siento menos cansado. El próximo domingo [[7]] a repetir esta pausa [[8]] descansar mejor antes del lunes.',
              questions: [
                {
                  prompt: '«Cuando yo ___ catorce años, pasaba mucho tiempo...»',
                  options: ['tenía', 'tuve', 'tengo', 'tendré'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Alder og bakgrunnsbeskrivelse i fortid står i imperfektum: «tenía».',
                },
                {
                  prompt: '«...el año pasado recibí ___ primer teléfono propio.» (eiendomsord: min)',
                  options: ['mi', 'mis', 'tu', 'su'],
                  correctIndex: 0,
                  grammarTag: 'Determinativ',
                  explanation: 'For «yo» med entallssubstantiv («primer teléfono») brukes determinativet «mi».',
                },
                {
                  prompt: '«El sábado pasado ___ hacer...» (avsluttet enkelthendelse)',
                  options: ['decidí', 'decidía', 'decido', 'decidiré'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: '«El sábado pasado» markerer et avsluttet tidspunkt i fortid -> preteritum «decidí».',
                },
                {
                  prompt: '«...hacer ___ experimento sencillo en casa...» (ubestemt artikkel)',
                  options: ['un', 'una', 'el', 'unos'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Experimento» er hankjønn entall, og her introduseres det for første gang: ubestemt artikkel «un».',
                },
                {
                  prompt: '«...y salí ___ mis amigos al cine.»',
                  options: ['con', 'por', 'para', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: '«Sammen med» vennene mine uttrykkes med preposisjonen «con».',
                },
                {
                  prompt: '«Ahora yo ___ más libros antes de dormir...»',
                  options: ['leo', 'leí', 'leía', 'leeré'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Ahora» viser til hva som skjer i nåtid -> presens 1. person entall «leo».',
                },
                {
                  prompt: '«El próximo domingo ___ a repetir esta pausa...»',
                  options: ['voy', 'fui', 'iba', 'he'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Nær fremtidsplan for «yo» uttrykkes med «voy a + infinitiv».',
                },
                {
                  prompt: '«...esta pausa ___ descansar mejor antes del lunes.»',
                  options: ['para', 'por', 'de', 'entre'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Formål eller hensikt («for å hvile bedre») bruker «para» + infinitiv.',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Langsvar (150–200 ord)',
              prompt:
                'Skriv et blogginnlegg eller en melding til en spansk venn (150–200 ord) om mobilbruk og sosiale medier i hverdagen. Fortell hvordan du brukte mobilen før, hva du gjør nå, og drøft kort både fordeler og ulemper. På eksamen i Spansk II er dette typisk den lengste skriveoppgaven ved siden av kortere samhandlingsoppgaver.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Åpning: Hilsen eller kort innledning om hvor mye unge bruker mobilen i dag.',
                '2. Tilbakeblikk: Hva du pleide å gjøre før og én konkret ting du gjorde nylig (imperfektum + preteritum).',
                '3. Meninger: Én fordel (por un lado) og én ulempe (por otro lado / sin embargo).',
                '4. Avslutning: Hva du skal gjøre fremover (voy a + infinitiv).',
              ],
              phraseBank: [
                '¡Hola, amigos! Hoy quiero hablar sobre...',
                'Cuando tenía trece años, yo...',
                'El mes pasado decidí...',
                'Por un lado, el móvil es útil porque...',
                'Por otro lado, muchas veces perdemos tiempo.',
                'La próxima semana voy a...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg dekker alle punktene (før, nå, fordel og ulempe) og holder meg innenfor 150–200 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten passer til blogg eller melding, har klare avsnitt og bruker bindeord som por un lado, por otro lado og sin embargo.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker varierte hverdags- og medieord uten å gjenta de samme enkle ordene i hver setning.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg kombinerer presens, enkel fremtid (ir a), preteritum indefinido og imperfektum med riktige artikler og preposisjoner.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Las redes sociales son muy populares hoy. Puedes hablar con amigos y ver vídeos divertidos. Pero muchas veces pierdes tiempo y duermes mal. Antes yo usaba el móvil mucho por la noche. Ahora intento leer más libros.',
                  comment: 'Forståelig budskap, men for kort til å nå målområdet og mangler konkret historie i fortid og fremtidsplan.',
                },
                {
                  grade: 'Utdypet eksempel (full A2-lengde)',
                  text: '¡Hola a todos! Hoy quiero escribir sobre nuestras costumbres con el teléfono móvil. Cuando yo tenía trece años, no usaba redes sociales todos los días y pasaba las tardes jugando al fútbol o hablando con mis amigos en el barrio. Sin embargo, el año pasado descargué varias aplicaciones populares y empecé a mirar la pantalla antes de dormir.\n\nPor un lado, el móvil tiene muchas ventajas importantes. Podemos mandar mensajes rápidos a nuestra familia, escuchar música en español y aprender cosas nuevas con vídeos cortos. Por otro lado, las notificaciones constantes distraen mucho cuando hacemos los deberes. El mes pasado probé algo distinto: apagué las notificaciones durante una semana escolar y dejé el cargador en la cocina. Los primeros días fueron un poco difíciles, pero dormí mucho mejor y me concentré más en clase.\n\nAhora uso el móvil con más calma. La próxima semana voy a proponer a mis amigos una tarde sin pantallas para ir al cine juntos. ¿Y vosotros? ¿Cuántas horas pasáis cada día con el teléfono?',
                  grammarHighlights: [
                    { category: 'Imperfektum', examples: 'tenía, usaba, pasaba' },
                    { category: 'Preteritum (indefinido)', examples: 'descargué, empecé, probé, apagué, dejé, fueron, dormí, concentré' },
                    { category: 'Presens og ir a + infinitiv', examples: 'quiero, tiene, hacemos, uso / voy a proponer' },
                  ],
                  comment:
                    'Full Spansk II-lengde (169 ord): naturlig bloggtone, tydelig kontrast mellom imperfektum (vaner før) og preteritum (konkret prøve), pluss ir a + infinitiv.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om fordeler og ulemper med mobil og sosiale medier på fritiden.',
              questions: [
                {
                  es: '¿Qué ventajas y desventajas ves en el uso diario del móvil?',
                  no: 'Hvilke fordeler og ulemper ser du ved daglig mobilbruk?',
                  tipEs:
                    'La ventaja es que podemos hablar con amigos y practicar español, pero la desventaja es la distracción y dormir menos.',
                  audioSrc: null,
                },
                {
                  es: '¿Cambiaste alguna vez tus hábitos digitales? ¿Qué hiciste?',
                  no: 'Har du noen gang endret egne digitale vaner? Hva gjorde du?',
                  tipEs:
                    'Sí, el mes pasado apagué las notificaciones antes de un examen y estudié mucho mejor.',
                  audioSrc: null,
                },
              ],
            },
          },
          {
            id: 'vgs2-reiseliv-miljo',
            title: 'Sett 2: Reiseliv, hverdag og miljø',
            themeBadge: 'Reise og miljø (A2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (A2)',
              instruction: 'Les reisehistorien fra Andalucía og svar på alle fem spørsmålene.',
              textTitle: 'Un viaje en tren por Andalucía',
              text: 'Cuando era niño, mi familia siempre viajaba en avión a la costa en julio porque nos parecía la opción más rápida. Sin embargo, el verano pasado decidimos probar una ruta distinta por el sur de España. Tomamos el tren desde Madrid hasta Córdoba y después continuamos hacia Granada. En el tren tuvimos tiempo para leer, mirar las montañas por la ventana y hablar con otros pasajeros españoles. En Córdoba caminamos por calles estrechas con flores y comimos salmorejo en una plaza tranquila. Como viajamos en septiembre, la ciudad no estaba llena de turistas y los precios eran más bajos. Ahora creemos que viajar en tren es más cómodo y contamina menos que volar distancias cortas. El próximo verano vamos a visitar Sevilla de la misma manera.',
              questions: [
                {
                  prompt: 'Hvordan pleide familien å reise da fortelleren var barn?',
                  options: [
                    'De pleide alltid å reise med fly til kysten i juli.',
                    'De kjørte bobil gjennom hele Spania hvert år.',
                    'De tok nattog fra Oslo til Madrid.',
                    'De ble alltid hjemme om sommeren.',
                  ],
                  correctIndex: 0,
                  explanation: '«Cuando era niño, mi familia siempre viajaba en avión a la costa en julio».',
                },
                {
                  prompt: 'Hvilken rute tok de i fjor sommer?',
                  options: [
                    'De tok tog fra Madrid til Córdoba og videre til Granada.',
                    'De fløy direkte fra Bergen til Sevilla.',
                    'De leide bil fra Barcelona til Valencia.',
                    'De syklet langs kysten i Andalucía.',
                  ],
                  correctIndex: 0,
                  explanation: '«Tomamos el tren desde Madrid hasta Córdoba y después continuamos hacia Granada».',
                },
                {
                  prompt: 'Hva gjorde de om bord på toget?',
                  options: [
                    'De leste, så på fjellene og snakket med andre spanske passasjerer.',
                    'De sov hele veien uten å se ut.',
                    'De hadde nettmøte med skolen.',
                    'De kjøpte suvenirer av konduktøren.',
                  ],
                  correctIndex: 0,
                  explanation: '«tuvimos tiempo para leer, mirar las montañas por la ventana y hablar con otros pasajeros».',
                },
                {
                  prompt: 'Hvorfor var det roligere og billigere i Córdoba på denne turen?',
                  options: [
                    'Fordi de reiste i september utenom den travleste turistsesongen.',
                    'Fordi det regnet hver eneste dag.',
                    'Fordi alle museene var stengt.',
                    'Fordi de bodde langt utenfor byen.',
                  ],
                  correctIndex: 0,
                  explanation: '«Como viajamos en septiembre, la ciudad no estaba llena de turistas y los precios eran más bajos».',
                },
                {
                  prompt: 'Hva skal familien gjøre neste sommer?',
                  options: [
                    'Besøke Sevilla med tog på samme måte.',
                    'Fly tilbake til den samme stranden som før.',
                    'Reise på vinterferie til Madrid.',
                    'Ta båt til Latin-Amerika.',
                  ],
                  correctIndex: 0,
                  explanation: '«El próximo verano vamos a visitar Sevilla de la misma manera».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              instruction: 'Les den sammenhengende teksten og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Vacaciones más verdes',
              clozeText:
                'Antes, [[1]] vacaciones de verano siempre eran iguales para nosotros: [[2]] (ir) al mismo hotel cerca del aeropuerto. El año pasado [[3]] familia decidió cambiar de plan. Nosotros [[4]] (elegir) viajar [[5]] tren por el norte de España. Hoy [[6]] (preferir) los viajes tranquilos porque conoces mejor [[7]] cultura local. El mes que viene [[8]] a organizar otra ruta parecida hacia Salamanca.',
              questions: [
                {
                  prompt: '«Antes, ___ vacaciones de verano siempre eran iguales...»',
                  options: ['las', 'los', 'la', 'unas'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Vacaciones» brukes i hunkjønn flertall -> bestemt artikkel «las».',
                },
                {
                  prompt: '«...siempre ___ al mismo hotel cerca del aeropuerto.»',
                  options: ['íbamos', 'fuimos', 'vamos', 'iremos'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Gjentatt vane før («Antes, siempre...») bruker imperfektum av «ir»: «íbamos».',
                },
                {
                  prompt: '«El año pasado ___ familia decidió cambiar de plan.» (vår)',
                  options: ['nuestra', 'nuestro', 'nuestras', 'mi'],
                  correctIndex: 0,
                  grammarTag: 'Determinativ',
                  explanation: '«Familia» er hunkjønn entall, så «vår» heter «nuestra».',
                },
                {
                  prompt: '«Nosotros ___ viajar...» (avsluttet valg i fjor)',
                  options: ['elegimos', 'elegíamos', 'elegiremos', 'elegiríamos'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'Konkret handling i fjor -> preteritum «elegimos» (1. person flertall).',
                },
                {
                  prompt: '«...viajar ___ tren por el norte de España.»',
                  options: ['en', 'por', 'con', 'para'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Transportmiddel i spansk bruker preposisjonen «en» («en tren», «en autobús»).',
                },
                {
                  prompt: '«Hoy ___ los viajes tranquilos porque conoces mejor...»',
                  options: ['preferimos', 'preferíamos', 'preferiremos', 'prefirieron'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» viser til nåtid for «nosotros» -> presens «preferimos».',
                },
                {
                  prompt: '«...porque conoces mejor ___ cultura local.»',
                  options: ['la', 'el', 'las', 'un'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Cultura» er hunkjønn entall og tar bestemt artikkel «la».',
                },
                {
                  prompt: '«El mes que viene ___ a organizar otra ruta parecida...»',
                  options: ['vamos', 'fuimos', 'íbamos', 'hemos'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Fremtidsplan for «vi» uttrykkes med «vamos a + infinitiv».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Langsvar (150–200 ord)',
              prompt:
                'Skriv en e-post til en spansk venn eller en kort meningstekst (150–200 ord) om hvordan man kan reise mer miljøvennlig. Fortell om en reise du gjorde tidligere, hvorfor tog eller roligere ferier kan være bedre enn masseturisme, og hva du planlegger neste ferie.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Åpning: Hilsen til vennen din eller innledning om hvor mye vi reiser i dag.',
                '2. Tidligere erfaring: Beskriv kort en reise (imperfektum for bakgrunn + preteritum for det som skjedde).',
                '3. Mening og drøfting: Hvorfor miljøvennlig reise er viktig (en mi opinión, por un lado / por otro lado).',
                '4. Fremtidsplan og avslutning (voy a + infinitiv).',
              ],
              phraseBank: [
                '¡Hola, Pablo! ¿Cómo estás?',
                'Antes, mi familia siempre viajaba...',
                'El verano pasado fuimos en tren a...',
                'En mi opinión, viajar en tren es...',
                'Sin embargo, el avión es más rápido.',
                'El próximo verano voy a...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg forteller om en tidligere reise, deler en mening om miljøvennlig reising og beskriver neste ferie innenfor 150–200 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har god avsnittsinndeling, naturlig åpning/avslutning og tydelige bindeord.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker relevante ord om transport, natur, byer og ferie uten mange gjentakelser.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker presens, ir a + infinitiv, preteritum og imperfektum riktig, samt riktige preposisjoner ved transport (en tren, a España).',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'El verano pasado fui a España con mi familia. Viajamos en avión y estuvimos en un hotel grande. Fue divertido, pero había mucha gente en la playa. Creo que es mejor viajar en tren para cuidar el planeta.',
                  comment: 'Grei start, men for kort og lite utviklet på detaljer og fremtidsplaner.',
                },
                {
                  grade: 'Utdypet eksempel (full A2-lengde)',
                      text: '¡Hola, Pablo! ¿Qué tal estás? Hoy te escribo porque en clase hemos hablado mucho sobre el turismo y el medio ambiente. Cuando era más pequeño, mi familia siempre iba en avión a la costa en julio. Todo era muy rápido, pero las playas estaban demasiado llenas y casi no conocíamos la cultura local.\n\nSin embargo, el verano pasado probamos una idea diferente y viajamos en tren por el sur de Noruega. Al principio pensaba que el viaje iba a ser un poco lento, pero la verdad es que fue muy cómodo. Miramos montañas y lagos preciosos desde la ventana y paramos dos días en un pueblo pequeño cerca del mar. Comimos comida local y hablamos con gente muy simpática.\n\nEn mi opinión, viajar en tren o en autobús contamina mucho menos que tomar el avión para viajes cortos. Por eso, en las próximas vacaciones de verano voy a visitar Valencia en tren desde Madrid. ¿Has viajado alguna vez en tren de larga distancia? ¡Cuéntame pronto!',
                  grammarHighlights: [
                    { category: 'Imperfektum', examples: 'era, iba, estaban, conocíamos, pensaba' },
                    { category: 'Preteritum (indefinido)', examples: 'probamos, viajamos, fue, miramos, paramos, comimos, hablamos' },
                    { category: 'Preposisjoner & ir a + inf.', examples: 'en tren, en julio, cerca del mar / voy a visitar' },
                  ],
                  comment:
                    'Full Spansk II-lengde (165 ord): personlig e-post med sikker veksling mellom imperfektum og preteritum, riktige preposisjoner og tydelig avslutning med ir a + infinitiv.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om hvordan ungdom kan reise på en mer miljøvennlig og spennende måte.',
              questions: [
                {
                  es: '¿Prefieres viajar en tren, en autobús o en avión? ¿Por qué?',
                  no: 'Foretrekker du å reise med tog, buss eller fly? Hvorfor?',
                  tipEs:
                    'Prefiero viajar en tren para distancias cortas porque es cómodo, ves el paisaje y contamina menos.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué hiciste en tus últimas vacaciones de verano?',
                  no: 'Hva gjorde du i din siste sommerferie?',
                  tipEs:
                    'El verano pasado fui a la montaña con mi familia, caminamos mucho y dormimos en una cabaña pequeña.',
                  audioSrc: null,
                },
              ],
            },
          },
          {
            id: 'vgs2-skole-fritid',
            title: 'Sett 3: Skole, fritid og ungdomsvalg',
            themeBadge: 'Skole og fritid (A2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (A2)',
              instruction: 'Les teksten om Lucas som kombinerer videregående med deltidsjobb og svar på spørsmålene.',
              textTitle: '¿Trabajar o descansar después del instituto?',
              text: 'Lucas tiene diecisiete años y estudia segundo de bachillerato en Zaragoza. Cuando empezó el curso anterior, tenía muchas horas libres por la tarde y pasaba bastante tiempo viendo series en casa. Sin embargo, en febrero encontró un trabajo de fin de semana en una librería del barrio. Al principio estaba un poco nervioso porque no sabía cómo organizar el tiempo entre los exámenes y los clientes. Poco a poco aprendió a usar una agenda y ahora trabaja seis horas cada sábado. Con su sueldo ahorra dinero para viajar a Valencia el próximo verano y también ayuda un poco en casa. Lucas cuenta que trabajar le da más confianza y le enseña a hablar con todo tipo de personas, aunque a veces echa de menos dormir hasta tarde los sábados.',
              questions: [
                {
                  prompt: 'Hva pleide Lucas å gjøre om ettermiddagen da han startet forrige skoleår?',
                  options: [
                    'Han hadde mye fritid og så ofte på serier hjemme.',
                    'Han jobbet fulltid på en bokhandel i sentrum.',
                    'Han trente fotball fem ganger i uka.',
                    'Han bodde hos besteforeldrene i Valencia.',
                  ],
                  correctIndex: 0,
                  explanation: '«tenía muchas horas libres por la tarde y pasaba bastante tiempo viendo series en casa».',
                },
                {
                  prompt: 'Hva slags jobb fant Lucas i februar?',
                  options: [
                    'En helgejobb i en bokhandel i nabolaget.',
                    'En sommerjobb på et hotell.',
                    'En jobb som fotballtrener for barn.',
                    'En kveldsjobb på en kafé.',
                  ],
                  correctIndex: 0,
                  explanation: '«en febrero encontró un trabajo de fin de semana en una librería del barrio».',
                },
                {
                  prompt: 'Hvorfor var han litt nervøs i begynnelsen?',
                  options: [
                    'Fordi han ikke visste hvordan han skulle fordele tiden mellom prøver og jobb.',
                    'Fordi sjefen ikke snakket spansk.',
                    'Fordi bokhandelen lå veldig langt unna skolen.',
                    'Fordi han ikke likte å lese bøker.',
                  ],
                  correctIndex: 0,
                  explanation: '«estaba un poco nervioso porque no sabía cómo organizar el tiempo entre los exámenes y los clientes».',
                },
                {
                  prompt: 'Hva sparer Lucas penger til?',
                  options: [
                    'En reise til Valencia neste sommer.',
                    'En ny motorsykkel til skolen.',
                    'En dyr datamaskin til rommet sitt.',
                    'Et språkkurs i England.',
                  ],
                  correctIndex: 0,
                  explanation: '«ahorra dinero para viajar a Valencia el próximo verano».',
                },
                {
                  prompt: 'Hva savner han av og til etter at han begynte å jobbe?',
                  options: [
                    'Å sove lenge på lørdager.',
                    'Å ha mer lekser i matematikk.',
                    'Å slutte tidligere på skolen på mandager.',
                    'Å jobbe også på søndager.',
                  ],
                  correctIndex: 0,
                  explanation: '«aunque a veces echa de menos dormir hasta tarde los sábados».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              instruction: 'Les den sammenhengende teksten og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Mi nuevo horario de la tarde',
              clozeText:
                'El año pasado yo [[1]] (pasar) casi [[2]] los martes viendo la televisión después de clase. Pero en octubre [[3]] (empezar) a entrenar natación [[4]] [[5]] polideportivo del barrio. Al principio el agua estaba fría, pero el entrenador nos [[6]] (explicar) todos los ejercicios aquel primer día. Hoy [[7]] (tener) mucha más energía para estudiar por la noche, y el mes próximo mi equipo [[8]] a participar en un torneo escolar.',
              questions: [
                {
                  prompt: '«El año pasado yo ___ casi... viendo la televisión...» (gjentatt vane i fortid)',
                  options: ['pasaba', 'pasé', 'paso', 'pasaré'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Gjentatt vane over tid i fjor («pleide å tilbringe») står i imperfektum: «pasaba».',
                },
                {
                  prompt: '«...casi ___ los martes viendo la televisión...» (alle)',
                  options: ['todos', 'todo', 'toda', 'mucho'],
                  correctIndex: 0,
                  grammarTag: 'Determinativ',
                  explanation: '«Los martes» er hankjønn flertall, så determinativet blir «todos» («todos los martes»).',
                },
                {
                  prompt: '«Pero en octubre ___ a entrenar natación...» (konkret oppstart)',
                  options: ['empecé', 'empezaba', 'empiezo', 'empezaré'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'En konkret begynnelse på et bestemt tidspunkt («en octubre») -> preteritum «empecé».',
                },
                {
                  prompt: '«...entrenar natación ___ ... polideportivo del barrio.» (i/på)',
                  options: ['en', 'por', 'para', 'entre'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Sted hvor noe skjer («i idrettshallen») uttrykkes med «en».',
                },
                {
                  prompt: '«...en ___ polideportivo del barrio.» (bestemt artikkel)',
                  options: ['el', 'la', 'los', 'las'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Polideportivo» er hankjønn entall -> bestemt artikkel «el».',
                },
                {
                  prompt: '«...pero el entrenador nos ___ todos los ejercicios aquel primer día.»',
                  options: ['explicó', 'explicaba', 'explica', 'explicará'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'Konkret avsluttet handling den første dagen («aquel primer día») bruker preteritum «explicó».',
                },
                {
                  prompt: '«Hoy ___ mucha más energía para estudiar...»',
                  options: ['tengo', 'tuve', 'tenía', 'tendré'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» viser til nåtidstilstanden for «yo» -> presens «tengo».',
                },
                {
                  prompt: '«...el mes próximo mi equipo ___ a participar en un torneo escolar.»',
                  options: ['va', 'van', 'voy', 'fue'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: '«Mi equipo» er 3. person entall -> «va a participar».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Langsvar (150–200 ord)',
              prompt:
                'Skriv en e-post til en spansk venn eller drøft påstanden (150–200 ord): «Es bueno para los jóvenes tener un trabajo de fin de semana durante el instituto.» Fortell hva du selv gjorde på fritiden før, hva du mener om deltidsjobb og skolearbeid, og hvilke planer du har dette halvåret.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Innledning: Presenter påstanden eller svar på spørsmålet til vennen din.',
                '2. Tidligere og nåværende vaner: Hvordan fritiden din var før vs. nå (imperfektum + presens).',
                '3. Drøfting: Fordel (penger, erfaring) og ulempe (tid til lekser og hvile).',
                '4. Fremtidsplan og avslutning (voy a + infinitiv).',
              ],
              phraseBank: [
                'En mi opinión, trabajar los fines de semana...',
                'Cuando estaba en noveno curso, yo...',
                'El año pasado empecé a...',
                'Por un lado, ganas dinero y experiencia.',
                'Por otro lado, necesitas tiempo para estudiar.',
                'Este semestre voy a...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg tar stilling til påstanden, sammenligner med egne vaner og forteller om planer dette halvåret innenfor 150–200 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har tydelig oppbygning med innledning, fordeler/ulemper og avslutning bundet sammen med bindeord.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker presise ord om skole, arbeid, tid og fritid.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker presens, enkel fremtid (ir a), preteritum og imperfektum riktig uten å blande kjønn og tall.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'Trabajar el fin de semana es bueno porque ganas dinero. Pero es difícil cuando tienes muchos deberes. Yo juego al fútbol los martes y estudio mucho en casa. El sábado descanso con mi familia.',
                  comment: 'Kort og enkelt, men mangler fortidsformene, drøftende bindeord og utdyping av fremtidsplaner.',
                },
                {
                  grade: 'Utdypet eksempel (full A2-lengde)',
                  text: '¡Hola, Carmen! Gracias por tu mensaje. En mi opinión, trabajar algunas horas el fin de semana es positivo para los jóvenes, pero depende mucho de cuánto tiempo necesitas para el instituto.\n\nCuando yo estaba en noveno curso, tenía casi todas las tardes libres y pasaba mucho tiempo jugando a videojuegos con mis amigos. Sin embargo, el otoño pasado empecé a ayudar en una cafetería pequeña los sábados por la mañana. El primer día estuve bastante nervioso porque tenía que hablar con muchos clientes nuevos, pero mis compañeros fueron muy amables.\n\nPor un lado, un trabajo de fin de semana te enseña a ser puntual, a hablar con gente diferente y a ahorrar dinero propio. Por otro lado, si trabajas demasiadas horas, te cansas mucho y no tienes energía para los deberes o para dormir bien. Para mí, seis horas a la semana es un buen equilibrio. Este semestre voy a ahorrar parte de mi sueldo para viajar a España en julio con dos amigos del colegio. ¿Tú trabajas o haces algún deporte en tu tiempo libre?',
                  grammarHighlights: [
                    { category: 'Imperfektum', examples: 'estaba, tenía, pasaba' },
                    { category: 'Preteritum (indefinido)', examples: 'empecé, estuve, fueron' },
                    { category: 'Presens & ir a + infinitiv', examples: 'depende, enseña, trabajas, tienes / voy a ahorrar' },
                  ],
                  comment:
                    'Full Spansk II-lengde (176 ord): naturlig e-post med balansert synspunkt, klar veksling mellom imperfektum og preteritum og tydelig fremtidsplan med ir a + infinitiv.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om balansen mellom skolearbeid, fritidsaktiviteter og eventuell deltidsjobb.',
              questions: [
                {
                  es: '¿Cómo organizas tu tiempo entre el instituto y tu tiempo libre?',
                  no: 'Hvordan fordeler du tiden din mellom skolen og fritiden?',
                  tipEs:
                    'Intento hacer los deberes por la tarde para tener el fin de semana libre con mis amigos y mi familia.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué prefieres hacer después de clase: deporte, música o descansar? ¿Por qué?',
                  no: 'Hva foretrekker du å gjøre etter skolen: idrett, musikk eller å hvile? Hvorfor?',
                  tipEs:
                    'Prefiero hacer deporte porque me da más energía y me ayuda a desconectar de las pantallas.',
                  audioSrc: null,
                },
              ],
            },
          },
        ],
      },
      'vgs-3': {
        id: 'vgs-3',
        label: 'VGS Spansk III',
        badge: 'VGS Nivå III (B1–B2, PSP5830)',
        title: 'VGS Spansk III: Eksamenstrener (B1–B2)',
        subtitle:
          'For programfaget Spansk nivå III (fagkode PSP5830): autentiske lesetekster, sammenhengende luketekster med artikler, preposisjoner, presens, begge preteritumsformene, pluskvamperfektum, kondisjonalis, futurum og konjunktiv i nåtid, samt Del 2 (220–320 ord) med e-post, blogginnlegg, sitatrefleksjon og drøftende tekst.',
        tensesRuleTitle: 'Nivåmål for Spansk III (B1–B2)',
        tensesRuleBody:
          'På nivå III forventes selvstendighet, nyansering og presis grammatikk: sammenhengende bruk av preteritum (indefinido), imperfektum og pluskvamperfektum (había + participio), kondisjonalis og futurum, samt konjunktiv i nåtid (presente de subjuntivo).',
        sets: [
          {
            id: 'vgs3-identitet-medier',
            title: 'Sett 1: Sosiale medier, identitet og samfunnsdebatt',
            themeBadge: 'Teknologi og ungdom (B1–B2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (B1–B2)',
              instruction: 'Les kronikken og svar på alle fem spørsmålene.',
              textTitle: 'El escaparate digital: identidad y debate en las redes',
              text: 'Durante años, los adultos solían advertir a los adolescentes de que internet nos alejaría del mundo real, pero la realidad actual resulta bastante más compleja. Antes de que los vídeos cortos dominaran cada plataforma, las redes sociales funcionaban sobre todo como diarios sencillos donde compartíamos fotografías con amigos cercanos. Sin embargo, cuando los algoritmos empezaron a premiar las opiniones extremas y las imágenes editadas, muchos jóvenes comenzaron a sentir una presión constante por construir una identidad perfecta en línea.\n\nNo obstante, el debate público tampoco debería reducirse a prohibiciones simplistas. En un estudio reciente publicado en Madrid, varios institutos organizaron talleres donde el alumnado analizó cómo la publicidad encubierta y la comparación estética influyen en su autoestima. Una participante comentó que nunca antes había reflexionado sobre cuánto tiempo dedicaba a observar vidas ajenas sin cuestionar su autenticidad. Si los centros educativos ofrecieran una alfabetización digital crítica desde los primeros cursos, los jóvenes tendrían más herramientas para distinguir entre la conexión genuina y el ruido comercial. Ojalá el diálogo entre familias, docentes y estudiantes sustituya pronto al miedo.',
              questions: [
                {
                  prompt: 'Hvordan fungerte sosiale medier før korte videoer tok over plattformene, ifølge teksten?',
                  options: [
                    'Som enkle dagbøker der man delte bilder med nære venner.',
                    'Som rene nyhetskanaler styrt av skolene.',
                    'Som anonyme forum der ingen delte personlige bilder.',
                    'Som markedsplasser for reklamebyråer fra første dag.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«las redes sociales funcionaban sobre todo como diarios sencillos donde compartíamos fotografías con amigos cercanos».',
                },
                {
                  prompt: 'Hva skjedde da algoritmene begynte å belønne sterke meninger og redigerte bilder?',
                  options: [
                    'Mange ungdommer sluttet helt å bruke internett.',
                    'Mange unge kjente på et stadig press om å skape en perfekt digital identitet.',
                    'Voksne begynte å dele flere bilder enn ungdommer.',
                    'Reklamen forsvant fra de største plattformene.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«cuando los algoritmos empezaron a premiar las opiniones extremas y las imágenes editadas, muchos jóvenes comenzaron a sentir una presión constante por construir una identidad perfecta en línea».',
                },
                {
                  prompt: 'Hva arbeidet elevene med i verkstedene ved flere skoler i Madrid?',
                  options: [
                    'De lærte å redigere bilder for å få flere følgere.',
                    'De undersøkte hvordan skjult reklame og sammenligning av utseende påvirker selvfølelsen.',
                    'De lagde nye regler for å forby alle smarttelefoner.',
                    'De skrev søknader til teknologiselskaper i Spania.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«el alumnado analizó cómo la publicidad encubierta y la comparación estética influyen en su autoestima».',
                },
                {
                  prompt: 'Hva innså en av deltakerne gjennom verkstedet?',
                  options: [
                    'At hun aldri tidligere hadde tenkt over hvor mye tid hun brukte på å følge andres liv uten å stille spørsmål ved om det var ekte.',
                    'At sosiale medier bare har fordeler for tenåringer.',
                    'At foreldrene brukte mer tid på skjerm enn elevene.',
                    'At korte videoer er den beste kilden til skolefaglig kunnskap.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«nunca antes había reflexionado sobre cuánto tiempo dedicaba a observar vidas ajenas sin cuestionar su autenticidad».',
                },
                {
                  prompt: 'Hva håper og mener artikkelen at skoler bør satse på fremover?',
                  options: [
                    'Totalforbud mot sosiale medier frem til fylte atten år.',
                    'Mer teknisk opplæring i markedsføring og algoritmer.',
                    'Kritisk digital dannelse og åpen dialog mellom familier, lærere og elever i stedet for frykt.',
                    'At elevene selv finansierer forskning på skjermbruk.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«alfabetización digital crítica» og «Ojalá el diálogo entre familias, docentes y estudiantes sustituya pronto al miedo».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              instruction: 'Les den sammenhengende teksten og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Un descanso digital necesario',
              clozeText:
                'Antes de empezar [[1]] bachillerato, yo nunca [[2]] pasado un fin de semana entero sin mirar el teléfono. Sin embargo, el otoño pasado [[3]] (tomar) la decisión de apagar las notificaciones durante siete días. Al principio me [[4]] (sentir) un poco inquieta, pero al tercer día descubrí que tenía tiempo [[5]] leer y salir a caminar con mi hermana. Hoy [[6]] (pensar) que el equilibrio digital [[7]] (ser) un tema clave en los próximos años. Ojalá los centros educativos también [[8]] (organizar) debates abiertos sobre estos hábitos.',
              questions: [
                {
                  prompt: '«Antes de empezar ___ bachillerato...»',
                  options: ['el', 'la', 'los', 'un'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Bachillerato» er hankjønn entall og tar bestemt artikkel «el».',
                },
                {
                  prompt: '«...yo nunca ___ pasado un fin de semana entero...»',
                  options: ['había', 'he', 'hube', 'habría'],
                  correctIndex: 0,
                  grammarTag: 'Pluskvamperfektum',
                  explanation: 'Før-fortid («hadde aldri tilbrakt» før videregående startet) uttrykkes med pluscuamperfecto: «había pasado».',
                },
                {
                  prompt: '«...el otoño pasado ___ la decisión de apagar...»',
                  options: ['tomé', 'tomaba', 'tomo', 'tomaría'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: '«El otoño pasado» markerer en avsluttet enkelthendelse i fortid -> preteritum «tomé».',
                },
                {
                  prompt: '«Al principio me ___ un poco inquieta...» (følelse/tilstand)',
                  options: ['sentía', 'sentí', 'siento', 'sentiré'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Følelse og bakgrunnstilstand i starten («følte meg») står i imperfektum: «sentía».',
                },
                {
                  prompt: '«...tenía tiempo ___ leer y salir a caminar...»',
                  options: ['para', 'por', 'hacia', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Hensikt og formål («tid til å lese») bruker preposisjonen «para» + infinitiv.',
                },
                {
                  prompt: '«Hoy ___ que el equilibrio digital...»',
                  options: ['pienso', 'pensé', 'pensaba', 'piense'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: 'Nåtidssignal «Hoy» og meningsytring med indikativ -> presens «pienso».',
                },
                {
                  prompt: '«...el equilibrio digital ___ un tema clave en los próximos años.»',
                  options: ['será', 'era', 'fue', 'sea'],
                  correctIndex: 0,
                  grammarTag: 'Futurum (futuro simple)',
                  explanation: 'Fremtidsvurdering («vil bli» i årene som kommer) bruker futuro simple: «será».',
                },
                {
                  prompt: '«Ojalá los centros educativos también ___ debates abiertos...»',
                  options: ['organicen', 'organizan', 'organizaron', 'organizarán'],
                  correctIndex: 0,
                  grammarTag: 'Konjunktiv i nåtid (subjuntivo)',
                  explanation: 'Etter ønskeuttrykket «Ojalá» brukes presente de subjuntivo. Husk rettskrivingen z -> c før e: «organicen».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Drøftende tekst eller elevkronikk (220–320 ord)',
              prompt:
                'Skriv en drøftende tekst eller elevkronikk (220–320 ord) om sosiale medier blant ungdom. Beskriv hvordan vaner har endret seg over tid, drøft både muligheter og utfordringer, og begrunn hva skoler og unge bør gjøre fremover.',
              targetMin: 220,
              targetMax: 320,
              outline: [
                '1. Innledning: Fang leseren med en observasjon eller et spørsmål om digital kultur.',
                '2. Tilbakeblikk: Sammenlign tidligere vaner med senere endringer (imperfektum, preteritum og gjerne pluskvamperfektum).',
                '3. Drøfting: Fordeler (por un lado) mot ulemper (por otro lado / sin embargo).',
                '4. Avslutning: Eget standpunkt og fremtidsønske (es fundamental que + subjuntivo / condicional).',
              ],
              phraseBank: [
                'Por un lado, ... / Por otro lado, ...',
                'No obstante, ...',
                'Antes de esa experiencia, nunca había pensado que...',
                'El año pasado decidí cambiar mis hábitos porque...',
                'Es fundamental que los jóvenes aprendan a...',
                'En mi opinión, sería recomendable que...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg dekker alle delene av oppgaven (tilbakeblikk, fordeler, ulemper og egne råd) innenfor 220–320 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har tydelig kronikk-/drøftingsoppbygning med avsnitt og nyanserte bindeord (no obstante, por un lado, en definitiva).',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker presist samfunns- og medievokabular og varierer setningsåpninger.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg kombinerer presens, preteritum, imperfektum og pluskvamperfektum riktig, og bruker subjuntivo etter uttrykk som es fundamental que / espero que.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Las redes sociales son muy populares hoy. Por un lado puedes hablar con amigos. Por otro lado pierdes mucho tiempo y duermes mal. Antes yo usaba el móvil mucho, pero ahora intento usarlo menos. Creo que es importante tener reglas.',
                  comment: 'Klar mening og riktig bruk av «por un lado / por otro lado», men for kort og lite språklig bredde for nivå III.',
                },
                {
                  grade: 'Utdypet eksempel (full lengde)',
                  text: 'Hoy en día resulta casi imposible imaginar la adolescencia sin redes sociales, pero nuestra relación con estas plataformas cambia rápidamente con la edad. Cuando yo tenía trece años, apenas usaba aplicaciones para comunicarme y pasaba casi todas las tardes entrenando o charlando con mis amigos en el barrio sin mirar la pantalla. Antes de empezar el bachillerato, nunca había imaginado que perdería tanto tiempo libre frente al teléfono. Sin embargo, cuando cambié de colegio, descargué varias redes populares para no sentirme excluido y pronto noté lo rápido que desaparecían las horas.\n\nPor un lado, las redes sociales ofrecen ventajas reales: nos permiten mantener el contacto con amigos que viven lejos, descubrir música de otros países y practicar español de forma auténtica mediante vídeos breves y podcasts. Por otro lado, la presión constante por mostrar una vida perfecta, la comparación física y las notificaciones nocturnas pueden afectar gravemente el descanso, la autoestima y la concentración escolar. Muchas veces abrimos una aplicación por costumbre, sin buscar nada concreto.\n\nPor eso, el otoño pasado tomé una decisión práctica: desactivé todas las notificaciones durante la semana y dejé el teléfono fuera del dormitorio antes de dormir. Aunque los primeros tres días me costó bastante acostumbrarme y sentía cierta inquietud, después de una semana dormí mucho mejor y recuperé tiempo para leer y estudiar con calma. En el futuro, espero que tanto los colegios como las familias fomenten una educación digital realista y abierta, en lugar de recurrir únicamente a prohibiciones totales.',
                  grammarHighlights: [
                    { category: 'Imperfektum & Pluskvamperfektum', examples: 'tenía, usaba, pasaba, sentía / había imaginado' },
                    { category: 'Preteritum', examples: 'cambié, descargué, noté, tomé, desactivé, dejé, dormí' },
                    { category: 'Kondisjonalis & Subjuntivo', examples: 'perdería / espero que ... fomenten' },
                  ],
                  comment:
                    'Full eksamenslengde (247 ord): sømløst samspill mellom imperfektum, pluskvamperfektum og preteritum, tydelig todelt drøfting, kondisjonalis og subjuntivo i avslutningen.',
                },
              ],
            },
            listeningTask: {
              id: 'vgs2-medier-es-es',
              title: 'Ekstra lytteøving: Spania (es-ES)',
              variantLabel: 'Spania (es-ES)',
              examNote:
                'Lytteforståelse brukes ikke på muntlig eksamen eller sentralgitt skriftlig eksamen for VGS II og III etter LK20, men øvingen gir god trening i autentisk spansk til underveisvurdering.',
              instruction: 'Lytt til refleksjonen om digitale vaner før du ser transkripsjonen, og svar på alle fem spørsmålene.',
              audioSrc: '../audio/eksamen/vgs/vgs2-medier-es-es.mp3',
              expectedAudioPath: 'audio/eksamen/vgs/vgs2-medier-es-es.mp3',
              transcriptEs:
                'Cuando yo tenía catorce años, mis amigos y yo pasábamos casi todas las tardes hablando en la plaza del barrio sin mirar el teléfono móvil. Sin embargo, cuando empecé el bachillerato, me descargué varias redes sociales y al principio me encantaba seguir a creadores de distintos países y compartir fotografías de mis viajes. El problema llegó unos meses después, cuando noté que perdía demasiado tiempo antes de dormir y me costaba concentrarme en clase al día siguiente. Por eso, en octubre decidí hacer una prueba sencilla durante cuatro semanas: desactivé todas las notificaciones entre semana y dejé el cargador en el salón para no llevar el móvil al dormitorio. Los primeros días fueron incómodos porque sentía que me perdía algo importante. No obstante, pronto dormí mucho mejor y volví a leer novelas antes de acostarme. Ahora sigo usando redes sociales, pero creo que es fundamental que los institutos hablen de equilibrio digital en lugar de prohibirlo todo sin escuchar a los jóvenes.',
              questions: [
                {
                  prompt: 'Hva gjorde fortelleren og vennene da hen var fjorten år?',
                  options: [
                    'De møttes på torget om ettermiddagene uten å se på mobilen.',
                    'De laget felles videoer til sosiale medier.',
                    'De hadde mobilforbud hjemme hos foreldrene.',
                    'De chattet sammen hele natten.',
                  ],
                  correctIndex: 0,
                  explanation: '«pasábamos casi todas las tardes hablando en la plaza del barrio sin mirar el teléfono móvil».',
                },
                {
                  prompt: 'Hvilken ulempe oppdaget fortelleren noen måneder etter at hen begynte på videregående?',
                  options: [
                    'Hen brukte for mye tid før leggetid og fikk dårligere konsentrasjon.',
                    'Mobilen ble ødelagt på skolen.',
                    'Vennene sluttet å svare på meldinger.',
                    'Foreldrene nektet å betale mobilregningen.',
                  ],
                  correctIndex: 0,
                  explanation: '«noté que perdía demasiado tiempo antes de dormir y me costaba concentrarme en clase».',
                },
                {
                  prompt: 'Hva gjorde fortelleren med laderen i oktober-eksperimentet?',
                  options: [
                    'La den i stuen for å ikke ta mobilen inn på soverommet.',
                    'Kastet den gamle laderen for å bruke mobilen mindre.',
                    'Ga den til foreldrene i fire måneder.',
                    'Brukte den bare i klasserommet.',
                  ],
                  correctIndex: 0,
                  explanation: '«dejé el cargador en el salón para no llevar el móvil al dormitorio».',
                },
                {
                  prompt: 'Hva begynte fortelleren å gjøre igjen etter noen dager uten varsler?',
                  options: [
                    'Lese romaner før hen la seg.',
                    'Spille dataspill hver kveld.',
                    'Trene på treningsstudio tidlig om morgenen.',
                    'Skrive blogg sammen med klassen.',
                  ],
                  correctIndex: 0,
                  explanation: '«pronto dormí mucho mejor y volví a leer novelas antes de acostarme».',
                },
                {
                  prompt: 'Hva mener fortelleren at skolene bør gjøre?',
                  options: [
                    'Snakke om digital balanse i stedet for å forby alt uten å lytte til ungdom.',
                    'Innføre totalforbud mot smarttelefoner på hele skolen.',
                    'Dele ut nye apper for å følge med på skjermtiden.',
                    'Droppe lekser som krever internett.',
                  ],
                  correctIndex: 0,
                  explanation: '«es fundamental que los institutos hablen de equilibrio digital en lugar de prohibirlo todo sin escuchar a los jóvenes».',
                },
              ],
            },
            oralTask: {
              prompt: 'Drøft hvilken rolle sosiale medier bør ha i skolen og på fritiden.',
              questions: [
                {
                  es: '¿Qué ventajas y desventajas ves en el uso diario del móvil?',
                  no: 'Hvilke fordeler og ulemper ser du ved daglig mobilbruk?',
                  tipEs:
                    'La ventaja principal es el acceso rápido a información y contacto, pero la desventaja es la distracción y la pérdida de sueño.',
                  audioSrc: null,
                },
                {
                  es: '¿Cambiaste alguna vez tus propios hábitos digitales? ¿Qué pasó?',
                  no: 'Har du noen gang endret egne digitale vaner? Hva skjedde?',
                  tipEs:
                    'Sí, el mes pasado desactivé las notificaciones antes de un examen y me concentré mucho mejor.',
                  audioSrc: null,
                },
              ],
            },
          },
          {
            id: 'vgs3-baerekraft-turisme',
            title: 'Sett 2: Bærekraftig turisme og samfunnsansvar',
            themeBadge: 'Reiseliv og samfunn (B1–B2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (B1–B2)',
              instruction: 'Les artikkelen om turisme i Barcelona og Costa Rica og svar på spørsmålene.',
              textTitle: 'El desafío del turismo sostenible',
              text: 'Durante décadas, millones de viajeros han elegido España y América Latina por su clima, su historia y su gastronomía. En ciudades como Barcelona, el turismo trajo empleo e ingresos importantes, pero también provocó problemas graves: los alquileres subieron mucho y muchos vecinos tuvieron que mudarse del centro. El verano pasado, las autoridades locales anunciaron nuevas normas para limitar los apartamentos turísticos. Al mismo tiempo, otros destinos buscan un modelo distinto. En Costa Rica, por ejemplo, el ecoturismo se ha convertido en una prioridad nacional. Allí, los visitantes suelen alojarse en pequeños hoteles ecológicos y pagan entradas que financian la protección de los bosques tropicales. Los expertos señalan que el futuro del turismo dependerá de decisiones responsables: viajar fuera de temporada, respetar a la población local y elegir transportes menos contaminantes siempre que sea posible.',
              questions: [
                {
                  prompt: 'Hvilket problem skapte masseturismen i byer som Barcelona?',
                  options: [
                    'Husleiene steg kraftig og mange innbyggere måtte flytte fra sentrum.',
                    'Alle restauranter i sentrum måtte stenge om vinteren.',
                    'Det ble for få arbeidsplasser i hotellbransjen.',
                    'Byen mistet alle sine historiske bygninger.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«los alquileres subieron mucho y muchos vecinos tuvieron que mudarse del centro».',
                },
                {
                  prompt: 'Hva gjorde myndighetene i Barcelona i fjor sommer?',
                  options: [
                    'De forbød alle flyreiser til byen.',
                    'De innførte nye regler for å begrense turistleiligheter.',
                    'De bygde ti nye store hoteller ved stranden.',
                    'De gjorde all kollektivtransport gratis for turister.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«las autoridades locales anunciaron nuevas normas para limitar los apartamentos turísticos».',
                },
                {
                  prompt: 'Hvordan brukes inngangspengene fra økoturisme i Costa Rica?',
                  options: [
                    'Til å finansiere vern av de tropiske skogene.',
                    'Til å bygge større flyplasser.',
                    'Til å subsidiere bensinpriser.',
                    'Til reklamekampanjer i Europa.',
                  ],
                  correctIndex: 0,
                  explanation: '«pagan entradas que financian la protección de los bosques tropicales».',
                },
                {
                  prompt: 'Hvilke råd gir ekspertene for fremtidens turisme?',
                  options: [
                    'Å bare reise til store hovedsteder i juli.',
                    'Å reise utenom høysesong, respektere lokalbefolkningen og velge mer miljøvennlig transport.',
                    'Å unngå å snakke med lokalbefolkningen.',
                    'Å bo på store luksushoteller med all inclusive.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«viajar fuera de temporada, respetar a la población local y elegir transportes menos contaminantes».',
                },
                {
                  prompt: 'Hva betyr «el ecoturismo se ha convertido en una prioridad nacional»?',
                  options: [
                    'Økoturisme har blitt en nasjonal prioritet.',
                    'Økoturisme er blitt forbudt i hele landet.',
                    'Økoturisme finnes bare på én øy.',
                    'Økoturisme har mistet støtte fra myndighetene.',
                  ],
                  correctIndex: 0,
                  explanation: '«convertirse en» betyr «å bli til / utvikle seg til».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              instruction: 'Les den sammenhengende teksten og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Un viaje distinto a Costa Rica',
              clozeText:
                'Hace unos años, mi familia siempre [[1]] (viajar) a destinos muy masificados en julio. Sin embargo, antes de cumplir diecisiete años, yo nunca [[2]] visto un proyecto real de ecoturismo. El verano pasado nosotros [[3]] (decidir) ir a Costa Rica fuera de temporada. Allí aprendimos mucho sobre [[4]] conservación del bosque tropical y colaboramos [[5]] una cooperativa local. Hoy muchas regiones [[6]] (buscar) un equilibrio entre la economía y la naturaleza. Si pudiera elegir mi próximo destino sin límites, yo [[7]] (preferir) viajar en tren a un pueblo tranquilo. Por eso es necesario que los viajeros [[8]] (elegir) opciones responsables.',
              questions: [
                {
                  prompt: '«Hace unos años, mi familia siempre ___ a destinos...»',
                  options: ['viajaba', 'viajó', 'viaja', 'viajaría'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Gjentatt vane i fortid («pleide alltid å reise») står i imperfektum: «viajaba».',
                },
                {
                  prompt: '«...antes de cumplir diecisiete años, yo nunca ___ visto...»',
                  options: ['había', 'he', 'hube', 'habré'],
                  correctIndex: 0,
                  grammarTag: 'Pluskvamperfektum',
                  explanation: 'Erfaring før et annet tidspunkt i fortid («hadde aldri sett») krever pluscuamperfecto: «había visto».',
                },
                {
                  prompt: '«El verano pasado nosotros ___ ir a Costa Rica...»',
                  options: ['decidimos', 'decidíamos', 'decidiremos', 'decidamos'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: '«El verano pasado» er avsluttet fortid -> preteritum «decidimos».',
                },
                {
                  prompt: '«Allí aprendimos mucho sobre ___ conservación del bosque tropical...»',
                  options: ['la', 'el', 'las', 'los'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Conservación» er hunkjønn entall og tar bestemt artikkel «la».',
                },
                {
                  prompt: '«...y colaboramos ___ una cooperativa local.»',
                  options: ['con', 'por', 'para', 'entre'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: '«Colaborar con» betyr «å samarbeide med».',
                },
                {
                  prompt: '«Hoy muchas regiones ___ un equilibrio entre la economía y la naturaleza.»',
                  options: ['buscan', 'buscaron', 'buscaban', 'busquen'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» viser til nåtid med indikativ i 3. person flertall -> «buscan».',
                },
                {
                  prompt: '«Si pudiera elegir mi próximo destino sin límites, yo ___ viajar en tren...»',
                  options: ['preferiría', 'preferí', 'prefería', 'prefiera'],
                  correctIndex: 0,
                  grammarTag: 'Kondisjonalis',
                  explanation: 'Hypotetisk situasjon («ville jeg foretrekke») etter «Si pudiera...» bruker condicional simple: «preferiría».',
                },
                {
                  prompt: '«Por eso es necesario que los viajeros ___ opciones responsables.»',
                  options: ['elijan', 'eligen', 'eligieron', 'elegirán'],
                  correctIndex: 0,
                  grammarTag: 'Konjunktiv i nåtid (subjuntivo)',
                  explanation: '«Es necesario que» utløser presente de subjuntivo; g blir til j foran a: «elijan».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Refleksjon over sitat eller drøfting (220–320 ord)',
              prompt:
                'Reflekter over dette sitatet på spansk (220–320 ord): «Viajar nos abre la mente, pero el turismo masivo puede destruir lo que venimos a buscar.» Drøft utsagnet med konkrete eksempler fra Spania eller Latin-Amerika og forklar hvordan vi kan reise mer ansvarlig.',
              targetMin: 220,
              targetMax: 320,
              outline: [
                '1. Innledning: Presenter sitatet og forklar hva du mener det betyr i dag.',
                '2. Utfordringer: Hva masseturisme har ført til i byer som Barcelona eller kystområder.',
                '3. Løsninger og nyanser: Økoturisme (f.eks. Costa Rica), sesong og tog.',
                '4. Konklusjon: Egen refleksjon og råd for fremtiden (condicional / subjuntivo).',
              ],
              phraseBank: [
                'La cita plantea una cuestión muy actual porque...',
                'A lo largo de los últimos años...',
                'Por un lado, el turismo genera empleo; por otro lado, ...',
                'Antes de leer sobre esto, no había pensado en...',
                'Sin embargo, existen alternativas como...',
                'Es necesario que viajemos de manera más responsable.',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg kommenterer selve sitatet direkte, bruker konkrete eksempler fra Spania eller Latin-Amerika og drøfter ansvarlig reising innenfor 220–320 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har en tydelig refleksjonsstruktur med innledning, balansert hoveddel, konklusjon og varierte bindeord.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker presist ordforråd om reiseliv, miljø og lokalsamfunn uten å gjenta de samme enkle frasene.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg kontrollerer fortidsformer (indefinido, imperfektum og pluskvamperfektum), kondisjonalis og konjunktiv i nåtid.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'Muchas personas viajan a España porque hay sol y playa. El turismo da trabajo pero también crea problemas con precios altos. Es mejor viajar en tren y respetar a las personas que viven allí.',
                  comment: 'Tydelig poeng, men mangler kobling til sitatet, dybde, eksempler og avanserte bindeord.',
                },
                {
                  grade: 'Utdypet eksempel (full lengde)',
                  text: 'La cita sobre el turismo masivo refleja una paradoja muy actual: el turismo internacional aporta enormes beneficios económicos a países como España y Costa Rica, pero también plantea retos serios para el medio ambiente y las comunidades locales. Cuando era más joven, mi familia también viajaba en avión casi todos los veranos a zonas muy concurridas, porque antes nadie había cuestionado tanto ese modelo y nos parecía lo más cómodo.\n\nEn ciudades históricas como Barcelona, sin embargo, el aumento descontrolado de visitantes encareció la vivienda, llenó las calles principales y dificultó la vida cotidiana de muchos residentes. El año pasado, el ayuntamiento aprobó nuevas medidas para limitar los pisos turísticos y proteger los barrios tradicionales. Al mismo tiempo, países como Costa Rica muestran que existe una alternativa viable: allí el ecoturismo financia directamente la conservación de los bosques tropicales y genera ingresos estables para pequeños negocios familiares.\n\nNo obstante, el cambio no depende solo de los gobiernos, sino también de nuestras decisiones individuales. Por un lado, viajar nos abre la mente y crea empleo; por otro lado, debemos evitar la saturación de los mismos lugares en julio y agosto. Si pudiera planificar mi próximo viaje con total libertad, elegiría destinos menos masificados, viajaría en tren siempre que fuera posible y permanecería más días en cada lugar. En definitiva, es necesario que viajemos de manera más consciente para que las generaciones futuras también puedan disfrutar del mundo.',
                  grammarHighlights: [
                    { category: 'Imperfektum & Pluskvamperfektum', examples: 'era, viajaba, parecía / había cuestionado' },
                    { category: 'Preteritum', examples: 'encareció, llenó, dificultó, aprobó' },
                    { category: 'Condicional & Subjuntivo', examples: 'elegiría, viajaría / es necesario que viajemos, puedan' },
                  ],
                  comment:
                    'Full eksamenslengde (236 ord): direkte kobling til sitatet, presist samfunnsvokabular og sikker kontroll på imperfektum, pluskvamperfektum, preteritum, kondisjonalis og subjuntivo.',
                },
              ],
            },
            listeningTask: {
              id: 'vgs2-turisme-es-co',
              title: 'Ekstra lytteøving: Colombia (es-CO)',
              variantLabel: 'Colombia (es-CO)',
              examNote:
                'Lytteforståelse brukes ikke på muntlig eksamen eller sentralgitt skriftlig eksamen for VGS II og III etter LK20, men øvingen gir god trening i autentisk spansk til underveisvurdering.',
              instruction: 'Lytt til intervjuet fra Colombia om økoturisme før du åpner transkripsjonen, og svar på de fem spørsmålene.',
              audioSrc: '../audio/eksamen/vgs/vgs2-turisme-es-co.mp3',
              expectedAudioPath: 'audio/eksamen/vgs/vgs2-turisme-es-co.mp3',
              transcriptEs:
                'Bienvenidos al programa sobre turismo sostenible en América Latina. Hoy nos conectamos con Camila, que trabaja como guía en una reserva natural cerca de la costa caribeña de Colombia. Camila cuenta que hace diez años casi todos los visitantes llegaban en grandes grupos y se quedaban solamente unas horas en la playa. Con el paso del tiempo, la comunidad local notó que ese modelo dejaba demasiada basura y pocos beneficios para las familias del pueblo. Por eso, en 2022 varias cooperativas crearon rutas guiadas por el bosque y pequeños alojamientos familiares construidos con materiales locales. Ahora los viajeros aprenden sobre aves, prueban comida tradicional y pagan una entrada que financia directamente la conservación del parque. Camila espera que cada vez más turistas prefieran viajar sin prisa y respetar los ritmos de la naturaleza.',
              questions: [
                {
                  prompt: 'Hva jobber Camila som i Colombia?',
                  options: [
                    'Guide i et naturreservat nær den karibiske kysten.',
                    'Direktør på et stort luksushotell i Bogotá.',
                    'Journalist i et nasjonalt reiseprogram.',
                    'Sjåfør for internasjonale busselskaper.',
                  ],
                  correctIndex: 0,
                  explanation: '«trabaja como guía en una reserva natural cerca de la costa caribeña de Colombia».',
                },
                {
                  prompt: 'Hvilket problem oppdaget lokalsamfunnet med turismen for ti år siden?',
                  options: [
                    'Den etterlot for mye søppel og ga lite inntekt til lokale familier.',
                    'Ingen turister fant veien til strendene.',
                    'Det regnet for mye i hele regionen.',
                    'Flybillettene ble for billige for lokalbefolkningen.',
                  ],
                  correctIndex: 0,
                  explanation: '«ese modelo dejaba demasiada basura y pocos beneficios para las familias del pueblo».',
                },
                {
                  prompt: 'Hva ble opprettet i 2022 av lokale kooperativer?',
                  options: [
                    'Guidede skogsturer og små familieovernattinger.',
                    'En ny motorvei langs kysten.',
                    'Et kjøpesenter med internasjonale kjeder.',
                    'Et forbud mot all turisme i hele området.',
                  ],
                  correctIndex: 0,
                  explanation: '«crearon rutas guiadas por el bosque y pequeños alojamientos familiares».',
                },
                {
                  prompt: 'Hva brukes inngangsbilletten fra de besøkende til?',
                  options: [
                    'Den finansierer vern av naturparken.',
                    'Den går til å bygge større parkeringsplasser.',
                    'Den betaler for reklame i Europa.',
                    'Den dekker flyreisen for guidene.',
                  ],
                  correctIndex: 0,
                  explanation: '«pagan una entrada que financia directamente la conservación del parque».',
                },
                {
                  prompt: 'Hva håper Camila at flere turister vil velge fremover?',
                  options: [
                    'Å reise uten hastverk og respektere naturens rytme.',
                    'Å besøke flest mulig byer på én uke.',
                    'Å bare reise i høysesongen.',
                    'Å unngå kontakt med lokale familier.',
                  ],
                  correctIndex: 0,
                  explanation: '«espera que cada vez más turistas prefieran viajar sin prisa y respetar los ritmos de la naturaleza».',
                },
              ],
            },
            oralTask: {
              prompt: 'Drøft fordeler og ulemper ved turisme i en spansktalende by eller region.',
              questions: [
                {
                  es: '¿Crees que el turismo es positivo o negativo para ciudades como Barcelona?',
                  no: 'Tror du turismen er positiv eller negativ for byer som Barcelona?',
                  tipEs:
                    'Es tanto positivo como negativo: crea trabajo e intercambio cultural, pero cuando es excesivo sube los precios y reduce la calidad de vida.',
                  audioSrc: null,
                },
                {
                  es: '¿Cómo cambiarías tú la forma de viajar en los próximos años?',
                  no: 'Hvordan ville du endret måten å reise på i årene som kommer?',
                  tipEs:
                    'Intentaría quedarme más tiempo en un solo lugar, viajar fuera de temporada y apoyar negocios locales.',
                  audioSrc: null,
                },
              ],
            },
          },
          {
            id: 'vgs3-utdanning-arbeid',
            title: 'Sett 3: Utdanning, arbeidsliv og kulturmøter',
            themeBadge: 'Fremtid og arbeidsliv (B1–B2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (B1–B2)',
              instruction: 'Les intervjuet med Mateo som tok et utvekslingsopphold på tre måneder i Madrid og svar på spørsmålene.',
              textTitle: 'Un trimestre que me cambió la perspectiva',
              text: 'Cuando Mateo terminó el segundo año de bachillerato en Oslo, decidió solicitar una beca para estudiar un trimestre en Madrid. «Al principio pensé que entendería casi todo porque había estudiado español durante cuatro años, pero la primera semana la gente hablaba tan rápido que me costaba seguir las conversaciones», cuenta entre risas. Afortunadamente, vivía con una familia anfitriona que cenaba junta cada noche y le ayudaba con las expresiones cotidianas. Además, empezó a colaborar como voluntario en un centro juvenil del barrio dos tardes por semana. Allí conoció a jóvenes de España, Colombia y Argentina, y descubrió cuántas variedades distintas tiene el español. Hoy Mateo estudia comercio internacional y asegura que aquella experiencia le dio mucha más seguridad. «Si alguien duda sobre estudiar fuera, le diría que se atreva: cometer errores al principio es completamente normal y es la mejor forma de aprender».',
              questions: [
                {
                  prompt: 'Hva overrasket Mateo den første uka i Madrid?',
                  options: [
                    'At folk snakket så fort at det var vanskelig å følge samtalene.',
                    'At skolen bare hadde undervisning på engelsk.',
                    'At han ikke likte maten hos vertsfamilien.',
                    'At det ikke var noen andre ungdommer i nabolaget.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«la primera semana la gente hablaba tan rápido que me costaba seguir las conversaciones».',
                },
                {
                  prompt: 'Hvordan hjalp vertsfamilien ham?',
                  options: [
                    'De betalte flybilletten hans.',
                    'De spiste middag sammen hver kveld og hjalp ham med hverdagsuttrykk.',
                    'De skaffet ham en betalt jobb på universitetet.',
                    'De kjørte ham til skolen hver morgen.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«vivía con una familia anfitriona que cenaba junta cada noche y le ayudaba con las expresiones cotidianas».',
                },
                {
                  prompt: 'Hva gjorde Mateo på ungdomssenteret to ettermiddager i uka?',
                  options: [
                    'Han jobbet som frivillig.',
                    'Han underviste i norsk.',
                    'Han trente fotball med skolen.',
                    'Han tok private spansktimer.',
                  ],
                  correctIndex: 0,
                  explanation: '«empezó a colaborar como voluntario en un centro juvenil del barrio».',
                },
                {
                  prompt: 'Hva oppdaget Mateo gjennom de andre ungdommene der?',
                  options: [
                    'At spansk har mange ulike varianter på tvers av land.',
                    'At alle i Madrid kommer fra Argentina.',
                    'At spansk grammatikk er lik i alle land uten forskjeller.',
                    'At ingen bruker muntlige uttrykk.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«descubrió cuántas variedades distintas tiene el español».',
                },
                {
                  prompt: 'Hvilket råd gir Mateo til andre som vurderer å studere i utlandet?',
                  options: [
                    'Å vente til man ikke gjør noen språkfeil.',
                    'Å tørre å prøve, fordi feil i starten er helt normalt og den beste måten å lære på.',
                    'Å bare reise sammen med norske venner.',
                    'Å velge et engelskspråklig land i stedet.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«le diría que se atreva: cometer errores al principio es completamente normal y es la mejor forma de aprender».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              instruction: 'Les den sammenhengende teksten og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'La primera entrevista en Madrid',
              clozeText:
                'Antes de viajar a España, Sofía nunca [[1]] vivido fuera de su ciudad natal. Cuando [[2]] (llegar) a Madrid en septiembre, todavía [[3]] (tener) dudas sobre su nivel oral. Sin embargo, cada tarde practicaba [[4]] sus compañeros de piso en [[5]] cocina compartida. Hoy Sofía [[6]] (trabajar) como becaria en una empresa cultural y asegura que en el futuro [[7]] (seguir) usando el español cada día. Ojalá más estudiantes [[8]] (atreverse) a solicitar una estancia en el extranjero.',
              questions: [
                {
                  prompt: '«Antes de viajar a España, Sofía nunca ___ vivido fuera...»',
                  options: ['había', 'ha', 'hubo', 'habría'],
                  correctIndex: 0,
                  grammarTag: 'Pluskvamperfektum',
                  explanation: 'Handlingen før reisen til Spania uttrykkes med pluscuamperfecto: «había vivido».',
                },
                {
                  prompt: '«Cuando ___ a Madrid en septiembre...»',
                  options: ['llegó', 'llegaba', 'llega', 'llegará'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'Avgrenset ankomst på et bestemt tidspunkt i fortid -> preteritum «llegó».',
                },
                {
                  prompt: '«...todavía ___ dudas sobre su nivel oral.»',
                  options: ['tenía', 'tuvo', 'tiene', 'tenga'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Vedvarende tilstand («hadde fortsatt tvil») i fortid står i imperfektum: «tenía».',
                },
                {
                  prompt: '«...practicaba ___ sus compañeros de piso...»',
                  options: ['con', 'por', 'para', 'sobre'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: '«Sammen med» samboerne sine krever preposisjonen «con».',
                },
                {
                  prompt: '«...en ___ cocina compartida.»',
                  options: ['la', 'el', 'las', 'un'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Cocina» er hunkjønn entall og tar bestemt artikkel «la».',
                },
                {
                  prompt: '«Hoy Sofía ___ como becaria en una empresa cultural...»',
                  options: ['trabaja', 'trabajó', 'trabajaba', 'trabaje'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» viser til nåtid med indikativ -> presens «trabaja».',
                },
                {
                  prompt: '«...asegura que en el futuro ___ usando el español...»',
                  options: ['seguirá', 'seguía', 'siguió', 'siga'],
                  correctIndex: 0,
                  grammarTag: 'Futurum (futuro simple)',
                  explanation: 'Fremtidsutsagn («vil fortsette») etter «en el futuro» bruker futuro simple: «seguirá».',
                },
                {
                  prompt: '«Ojalá más estudiantes ___ a solicitar una estancia...»',
                  options: ['se atrevan', 'se atreven', 'se atrevieron', 'se atreverán'],
                  correctIndex: 0,
                  grammarTag: 'Konjunktiv i nåtid (subjuntivo)',
                  explanation: 'Etter «Ojalá» kreves presente de subjuntivo av «atreverse» (3. person flertall): «se atrevan».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Formell eller uformell e-post / blogginnlegg (220–320 ord)',
              prompt:
                'Velg én av sjangrene (220–320 ord): (A) Skriv en formell søknads-e-post om et utvekslingsopphold eller en sommerjobb i et spansktalende land, eller (B) skriv et uformelt blogginnlegg til norske elever om hvorfor språkutveksling er verdt å prøve. Beskriv erfaringene dine så langt, tidligere utfordringer og hva du ønsker for fremtiden.',
              targetMin: 220,
              targetMax: 320,
              outline: [
                '1. Åpning tilpasset valgt sjanger (formell: Estimados responsables: / uformell blogg: ¡Hola a todos!).',
                '2. Bakgrunn og språkerfaring så langt (preteritum, imperfektum og pluskvamperfektum).',
                '3. Motivasjon og forventninger til kulturmøtet (condicional / fremtid).',
                '4. Konklusjon og avslutning med riktig tiltaleform.',
              ],
              phraseBank: [
                'Estimados responsables: / Me dirijo a ustedes para...',
                'Antes de participar en ese proyecto, nunca había...',
                'El año pasado trabajé como voluntario en...',
                'Me gustaría mejorar mi español porque...',
                'Estoy convencida de que esta experiencia supondrá...',
                'Agradezco de antemano su atención. Atentamente,',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg svarer på alle punktene om erfaring, utfordringer og fremtidsplaner, og treffer mållengden på 220–320 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Tone, hilsen og avslutning passer konsekvent til sjangeren (enten formell e-post eller uformelt blogginnlegg).',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker dekkende ordforråd om utdanning, arbeid og kulturmøter uten å blande stilnivå.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker preteritum, imperfektum, pluskvamperfektum, futurum/kondisjonalis og subjuntivo med god presisjon.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'Hola, me llamo Sara y quiero trabajar en Valencia este verano. Estudio español en el colegio y soy simpática. Me gusta hablar con la gente. Espero recibir una respuesta.',
                  comment: 'For uformell til å være formell søknad og altfor kort, men viser grunnleggende setningsstruktur.',
                },
                {
                  grade: 'Utdypet eksempel (full lengde)',
                  text: 'Estimados responsables del programa:\n\nMe llamo Sara Solberg, tengo diecisiete años y actualmente curso el segundo año de bachillerato en Trondheim. Me dirijo a ustedes porque me gustaría solicitar una plaza en su programa de intercambio juvenil en Valencia durante el próximo trimestre de otoño.\n\nLlevo casi cinco años estudiando español en el colegio y siempre he disfrutado aprendiendo sobre la historia y la vida cotidiana del mundo hispanohablante. Antes del verano pasado, nunca había trabajado en un entorno internacional, pero participé como voluntaria en un campamento deportivo cerca de mi ciudad. Allí organicé actividades para niños y aprendí a colaborar con personas de distintas culturas. Al principio me ponía un poco nerviosa cuando tenía que resolver problemas en otro idioma, pero poco a poco gané confianza y descubrí que escuchar con atención es tan importante como hablar rápido.\n\nAunque sé que los primeros días en España supondrán un reto lingüístico, estoy convencida de que convivir con una familia anfitriona me permitirá mejorar mi fluidez oral de una manera que ningún libro puede sustituir. Además, en el futuro quiero estudiar relaciones internacionales y trabajar con proyectos educativos entre Europa y América Latina, por lo que esta estancia sería una base excelente para mi formación. Por mi parte, puedo aportar entusiasmo, puntualidad y ganas de compartir costumbres noruegas con mis compañeros de clase. Espero que consideren positivamente mi solicitud.\n\nAgradezco de antemano su tiempo y atención.\nAtentamente,\nSara Solberg',
                  grammarHighlights: [
                    { category: 'Imperfektum & Pluskvamperfektum', examples: 'ponía, tenía / había trabajado' },
                    { category: 'Preteritum', examples: 'participé, organicé, aprendí, gané, descubrí' },
                    { category: 'Condicional / Futuro / Subjuntivo', examples: 'me gustaría, sería / supondrán, permitirá / consideren' },
                  ],
                  comment:
                    'Full eksamenslengde (238 ord): overbevisende formell e-post, naturlig samspill mellom pluskvamperfektum, preteritum og imperfektum, pluss futuro, condicional og subjuntivo.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om verdien av å lære fremmedspråk og internasjonal erfaring.',
              questions: [
                {
                  es: '¿Por qué es importante aprender otros idiomas además del inglés?',
                  no: 'Hvorfor er det viktig å lære andre språk i tillegg til engelsk?',
                  tipEs:
                    'Porque te permite conectar directamente con millones de personas, entender otra cultura desde dentro y destacarte en el mundo laboral.',
                  audioSrc: null,
                },
                {
                  es: '¿Te gustaría hacer un intercambio en un país hispanohablante? ¿Por qué?',
                  no: 'Kunne du tenke deg å dra på utveksling i et spansktalende land? Hvorfor?',
                  tipEs:
                    'Sí, me encantaría, porque practicaría el idioma todos los días en situaciones reales y ganaría más independencia.',
                  audioSrc: null,
                },
              ],
            },
          },
        ],
      },
    },
    tenseTrainer: {
      title: 'Hurtigtrener for utvidede tider',
      subtitle:
        'Velg trinnet som passer klassen din. Gerundium passer fint allerede fra 9. og 10. trinn, preteritum (indefinido) og imperfektum passer i VGS I og II, og pluskvamperfektum og konjunktiv i nåtid (subjuntivo) hører hjemme i VGS Spansk III.',
      categories: [
        {
          id: 'gerundio',
          title: 'Gerundium (pågående nå)',
          gradeBadge: '9.–10. trinn og VGS',
          summary:
            'Estar + -ando (-ar-verb) eller -iendo (-er/-ir-verb). Brukes om det som skjer akkurat nå.',
          rule: 'Husk formene av estar (estoy, estás, está, estamos, estáis, están) + gerundium (hablando, comiendo, viviendo, leyendo, durmiendo).',
          items: [
            {
              prompt: 'Ahora mismo yo ___ (practicar) español para el examen.',
              options: ['estoy practicando', 'he practicado', 'practico a', 'estoy practicado'],
              correctIndex: 0,
              explanation: '«Akkurat nå» (ahora mismo) bruker estar + -ando: «estoy practicando».',
            },
            {
              prompt: 'Mi hermana ___ (comer) una manzana en la cocina.',
              options: ['está comiendo', 'está comando', 'es comiendo', 'ha comiendo'],
              correctIndex: 0,
              explanation: '-er-verb får endelsen -iendo: «está comiendo».',
            },
            {
              prompt: 'Nosotros ___ (escribir) las respuestas en el cuaderno.',
              options: ['estamos escribiendo', 'estamos escribiendo a', 'hemos escribiendo', 'somos escribiendo'],
              correctIndex: 0,
              explanation: '«Nosotros» bruker «estamos» + -iendo: «estamos escribiendo».',
            },
            {
              prompt: '¿Qué ___ (hacer) tú en este momento?',
              options: ['estás haciendo', 'estás hacendo', 'eres haciendo', 'vas haciendo'],
              correctIndex: 0,
              explanation: 'Hacer får vanlig -iendo-endelse: «estás haciendo».',
            },
            {
              prompt: 'Los chicos ___ (leer) un libro sobre México.',
              options: ['están leyendo', 'están leiendo', 'están leando', 'son leyendo'],
              correctIndex: 0,
              explanation: 'Når stammen slutter på vokal (le-er), blir -iendo til -yendo: «están leyendo».',
            },
            {
              prompt: 'El perro ___ (dormir) debajo de la mesa.',
              options: ['está durmiendo', 'está dormiendo', 'está dormando', 'es durmiendo'],
              correctIndex: 0,
              explanation: 'Dormir får stammevokal-endring o -> u i gerundium: «está durmiendo».',
            },
          ],
        },
        {
          id: 'indefinido',
          title: 'Preteritum (indefinido)',
          gradeBadge: 'VGS I/II og sterke elever',
          summary:
            'Brukes om avsluttede hendelser i fortid (ayer, el año pasado, en 2024, el lunes).',
          rule: 'Regelrette -ar-endelser: -é, -aste, -ó, -amos, -asteis, -aron. Regelrette -er/-ir-endelser: -í, -iste, -ió, -imos, -isteis, -ieron. Viktige uregelmessige: fui/fuiste/fue (ir/ser), tuve, hice.',
          items: [
            {
              prompt: 'Ayer yo ___ (hablar) con mi profesora de español.',
              options: ['hablé', 'hablaba', 'hablo', 'he hablado'],
              correctIndex: 0,
              explanation: '«Ayer» markerer avsluttet fortid -> 1. person entall av -ar-verb: «hablé».',
            },
            {
              prompt: 'El verano pasado mi familia y yo ___ (viajar) a Valencia.',
              options: ['viajamos', 'viajábamos', 'viajaremos', 'viajaron'],
              correctIndex: 0,
              explanation: 'For -ar-verb er «nosotros»-formen i preteritum «viajamos».',
            },
            {
              prompt: '¿Qué ___ (comer) tú anoche en el restaurante?',
              options: ['comiste', 'comías', 'comes', 'comió'],
              correctIndex: 0,
              explanation: '«Tú»-formen av -er/-ir-verb i preteritum slutter på -iste: «comiste».',
            },
            {
              prompt: 'El lunes pasado mis amigos ___ (ir) al cine sin mí.',
              options: ['fueron', 'iban', 'van', 'fuimos'],
              correctIndex: 0,
              explanation: 'Uregelmessig preteritum av «ir» i 3. person flertall er «fueron».',
            },
            {
              prompt: 'La semana pasada Lucía ___ (escribir) un correo muy largo.',
              options: ['escribió', 'escribía', 'escribe', 'escribí'],
              correctIndex: 0,
              explanation: '3. person entall av -ir-verb i preteritum slutter på -ió: «escribió».',
            },
            {
              prompt: 'Ayer por la tarde yo ___ (hacer) todos mis deberes rápido.',
              options: ['hice', 'hacía', 'hizo', 'haré'],
              correctIndex: 0,
              explanation: 'Uregelmessig preteritum av «hacer» i 1. person entall er «hice».',
            },
          ],
        },
        {
          id: 'imperfecto',
          title: 'Imperfektum (imperfecto)',
          gradeBadge: 'VGS II og sterke elever',
          summary:
            'Brukes om vaner, alder, vær og beskrivelser i fortid (cuando era niño, siempre, todos los días).',
          rule: '-ar-verb: -aba, -abas, -aba, -ábamos, -abais, -aban. -er/-ir-verb: -ía, -ías, -ía, -íamos, -íais, -ían. Bare tre uregelmessige: era (ser), iba (ir), veía (ver).',
          items: [
            {
              prompt: 'Cuando yo ___ (ser) niño, jugaba mucho en el jardín.',
              options: ['era', 'fui', 'soy', 'seré'],
              correctIndex: 0,
              explanation: 'Bakgrunnsbeskrivelse i barndommen bruker imperfektum av «ser»: «era».',
            },
            {
              prompt: 'Todos los veranos nosotros ___ (ir) a la casa de mis abuelos.',
              options: ['íbamos', 'fuimos', 'vamos', 'iremos'],
              correctIndex: 0,
              explanation: 'Gjentatt vane («hver sommer») bruker imperfektum av «ir»: «íbamos».',
            },
            {
              prompt: 'Antes, mi hermano ___ (tener) el pelo muy largo.',
              options: ['tenía', 'tuvo', 'tiene', 'tendrá'],
              correctIndex: 0,
              explanation: 'Beskrivelse av hvordan noe pleide å være -> imperfektum: «tenía».',
            },
            {
              prompt: 'En aquella ciudad las calles ___ (estar) siempre llenas de gente.',
              options: ['estaban', 'estuvieron', 'están', 'estarán'],
              correctIndex: 0,
              explanation: 'Beskrivelse i fortid uten sluttpunkt -> imperfektum: «estaban».',
            },
            {
              prompt: 'Cuando vivía en Madrid, siempre ___ (tomar, yo) café con leche.',
              options: ['tomaba', 'tomé', 'tomo', 'tomaré'],
              correctIndex: 0,
              explanation: '«Siempre» + vane i fortid -> imperfektum: «tomaba».',
            },
            {
              prompt: 'A los diez años mis amigos y yo ___ (leer) muchos cómics.',
              options: ['leíamos', 'leímos', 'leemos', 'leeremos'],
              correctIndex: 0,
              explanation: '-er-verb i imperfektum for «nosotros» får -íamos: «leíamos».',
            },
          ],
        },
        {
          id: 'kontrast',
          title: 'Preteritum vs. Imperfektum i samme tekst',
          gradeBadge: 'VGS II og sterke elever',
          summary:
            'Kombiner bakgrunn/pågående handling (imperfektum) med hendelsen som brøt inn eller førte historien videre (preteritum).',
          rule: 'Tenk filmmetafor: imperfektum = kulissene og det som pågikk i bakgrunnen; preteritum = kameraet som klipper til selve handlingen.',
          items: [
            {
              prompt: 'Cuando ___ (salir, yo) de casa, ___ (hacer) mucho frío.',
              options: ['salí ... hacía', 'salía ... hizo', 'salgo ... hace', 'salí ... hizo'],
              correctIndex: 0,
              explanation: 'Handlingen «gikk ut» = preteritum (salí); været i bakgrunnen = imperfektum (hacía).',
            },
            {
              prompt: 'Mientras nosotros ___ (cenar), ___ (llegar) mi tío de visita.',
              options: ['cenábamos ... llegó', 'cenamos ... llegaba', 'cenamos ... llegó', 'cenábamos ... llegaba'],
              correctIndex: 0,
              explanation: 'Pågående handling («mens vi spiste middag») = cenábamos; plutselig hendelse = llegó.',
            },
            {
              prompt: 'Cuando ___ (entrar, yo) en la cafetería, todos ___ (estar) muy cansados.',
              options: ['entré ... estaban', 'entraba ... estuvieron', 'entro ... están', 'entré ... estuvieron'],
              correctIndex: 0,
              explanation: 'Handlingen «gikk inn» = entré (preteritum); tilstanden i rommet i bakgrunnen = estaban (imperfektum).',
            },
            {
              prompt: 'Cuando Mateo ___ (vivir) en Oslo, ___ (decidir) ir a Madrid.',
              options: ['vivía ... decidió', 'vivió ... decidía', 'vive ... decide', 'vivía ... decidía'],
              correctIndex: 0,
              explanation: 'Bakgrunnsperiode (bodde i Oslo) = vivía; beslutning = decidió.',
            },
            {
              prompt: 'De repente ___ (empezar) a llover mientras ___ (caminar, nosotros) por el parque.',
              options: ['empezó ... caminábamos', 'empezaba ... caminamos', 'empieza ... caminamos', 'empezó ... caminamos'],
              correctIndex: 0,
              explanation: '«De repente» (plutselig) utløser preteritum (empezó); pågående tur = caminábamos.',
            },
            {
              prompt: 'No ___ (ir, yo) al partido porque ___ (estar) enfermo.',
              options: ['fui ... estaba', 'iba ... estuve', 'voy ... estoy', 'fui ... estuve'],
              correctIndex: 0,
              explanation: 'Enkelthendelsen (dro ikke) = fui; tilstanden/årsaken i bakgrunnen = estaba.',
            },
          ],
        },
        {
          id: 'pluskvamperfektum-subjuntivo',
          title: 'Pluskvamperfektum (pluscuamperfecto) og konjunktiv i nåtid (subjuntivo)',
          gradeBadge: 'VGS Spansk III (B1–B2)',
          summary:
            'Pluskvamperfektum (había + participio) beskriver noe som allerede hadde skjedd før en annen fortidshandling. Konjunktiv i nåtid (presente de subjuntivo) brukes etter uttrykk for ønske, vurdering eller tvil.',
          rule: 'Pluskvamperfektum: había, habías, había, habíamos, habíais, habían + -ado/-ido (og uregelmessige: visto, hecho, escrito, abierto). Konjunktiv i nåtid: -ar-verb får -e-endelser (hable, hables...), -er/-ir-verb får -a-endelser (coma, viva, tenga, sea, vaya).',
          items: [
            {
              prompt: 'Cuando llegué a la estación, el tren ya ___ (salir).',
              options: ['había salido', 'ha salido', 'salió', 'salía'],
              correctIndex: 0,
              explanation: 'Toget hadde allerede kjørt før jeg kom til stasjonen -> pluscuamperfecto «había salido».',
            },
            {
              prompt: 'Antes de aquel viaje, nosotros nunca ___ (visitar) América Latina.',
              options: ['habíamos visitado', 'hemos visitado', 'visitamos', 'visitábamos'],
              correctIndex: 0,
              explanation: 'Erfaring (eller mangel på erfaring) før en bestemt reise i fortid -> «habíamos visitado».',
            },
            {
              prompt: 'Sofía se alegró porque ya ___ (terminar) todo el proyecto.',
              options: ['había terminado', 'ha terminado', 'terminará', 'termine'],
              correctIndex: 0,
              explanation: 'Prosjektet var allerede ferdig da hun ble glad -> «había terminado».',
            },
            {
              prompt: 'Al abrir el cuaderno, noté que no ___ (escribir, yo) mi nombre.',
              options: ['había escrito', 'había escribido', 'he escrito', 'escribía'],
              correctIndex: 0,
              explanation: 'Uregelmessig partisipp av «escribir» er «escrito» -> «había escrito».',
            },
            {
              prompt: 'Espero que tú ___ (tener) un buen viaje a Valencia.',
              options: ['tengas', 'tienes', 'tendrás', 'tenías'],
              correctIndex: 0,
              explanation: 'Etter ønskeuttrykket «Espero que» brukes presente de subjuntivo: «tengas».',
            },
            {
              prompt: 'Es importante que los jóvenes ___ (cuidar) el medio ambiente.',
              options: ['cuiden', 'cuidan', 'cuidaron', 'cuidarán'],
              correctIndex: 0,
              explanation: 'Vurderingsuttrykket «Es importante que» utløser konjunktiv. -ar-verbet «cuidar» får -en for «ellos»: «cuiden».',
            },
            {
              prompt: 'Ojalá nosotros ___ (poder) participar en el intercambio el próximo año.',
              options: ['podamos', 'podemos', 'pudimos', 'podremos'],
              correctIndex: 0,
              explanation: '«Ojalá» krever konjunktiv. «Nosotros»-formen av «poder» i subjuntivo er «podamos» (uten o->ue).',
            },
            {
              prompt: 'Dudo que el problema ___ (ser) tan sencillo como parece.',
              options: ['sea', 'es', 'fue', 'será'],
              correctIndex: 0,
              explanation: 'Tvil («Dudo que») utløser presente de subjuntivo; av «ser» er 3. person entall «sea».',
            },
          ],
        },
      ],
    },
  };

  root.EXAM_WORKSHOP_DATA = EXAM_WORKSHOP_DATA;
  if (typeof module === 'object' && module.exports) {
    module.exports = EXAM_WORKSHOP_DATA;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
