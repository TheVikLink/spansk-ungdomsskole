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
        conversationStrategies: {
          title: 'Samtalestrategier til muntlig eksamen',
          subtitle:
            'I LK20 vurderes evnen til å holde samtalen i gang på spansk, også når du glemmer et ord eller trenger tid til å tenke. Klikk på en frase for å legge den inn i stikkordarket ditt, og øv på typiske eksamenssituasjoner under.',
          lk20Note:
            'Tips til muntlig eksamen: Det er helt normalt å glemme et ord eller ikke få med seg et spørsmål med en gang. Når du ber om gjentakelse eller forklarer deg rundt ordet på spansk i stedet for å bytte til norsk, viser du trygg muntlig kommunikasjon.',
          categories: [
            {
              id: 'tenketid',
              title: 'Kjøp deg tenketid',
              when: 'Når du trenger to sekunder for å tenke ut svaret uten å bli helt stille.',
              phrases: [
                { es: 'Un momento, por favor.', no: 'Et øyeblikk, vær så snill.' },
                { es: 'Es una buena pregunta.', no: 'Det er et godt spørsmål.' },
                { es: 'A ver, creo que...', no: 'La meg se, jeg tror at...' },
                { es: 'Pues, en mi opinión...', no: 'Vel, etter min mening...' },
              ],
            },
            {
              id: 'gjentakelse',
              title: 'Be om gjentakelse eller forklaring',
              when: 'Når sensor snakker fort eller bruker et ord du ikke kjenner.',
              phrases: [
                { es: 'Perdón, ¿puedes repetir la pregunta?', no: 'Unnskyld, kan du gjenta spørsmålet?' },
                { es: '¿Puedes hablar un poco más despacio, por favor?', no: 'Kan du snakke litt saktere, vær så snill?' },
                { es: 'No entiendo esa palabra. ¿Qué significa?', no: 'Jeg forstår ikke det ordet. Hva betyr det?' },
                { es: '¿Quieres decir...?', no: 'Mener du...?' },
              ],
            },
            {
              id: 'omskriving',
              title: 'Forklar deg rundt et ord (omskriving)',
              when: 'Når du glemmer et ord, og beskriver det med enkle spanske ord i stedet.',
              phrases: [
                { es: 'No recuerdo la palabra, pero es una cosa que...', no: 'Jeg husker ikke ordet, men det er en ting som...' },
                { es: 'Es un lugar donde...', no: 'Det er et sted der...' },
                { es: 'Es una persona que...', no: 'Det er en person som...' },
                { es: 'Es parecido a...', no: 'Det ligner på...' },
              ],
            },
            {
              id: 'reaksjon',
              title: 'Reager og hold samtalen i gang',
              when: 'For å vise aktiv lytting, gi eksempler og bygge ut svaret selvstendig.',
              phrases: [
                { es: 'Sí, claro. Por ejemplo, ...', no: 'Ja, selvfølgelig. For eksempel, ...' },
                { es: 'No estoy seguro, pero creo que...', no: 'Jeg er ikke sikker, men jeg tror at...' },
                { es: 'Además, puedo añadir que...', no: 'I tillegg kan jeg legge til at...' },
                { es: 'En resumen, pienso que...', no: 'Kort sagt synes jeg at...' },
              ],
            },
          ],
          scenarios: [
            {
              situation: 'Sensor stiller et oppfølgingsspørsmål ganske raskt, og du får ikke med deg alt.',
              options: [
                'Perdón, ¿puedes repetir la pregunta un poco más despacio, por favor?',
                'No sé nada. Siguiente pregunta.',
                '¿Podemos hablar en noruego, por favor?',
              ],
              correctIndex: 0,
              strategyTag: 'Be om gjentakelse',
              explanation:
                'Å be høflig om gjentakelse og lavere tempo på spansk holder samtalen på målspråket og viser trygg kommunikasjon.',
            },
            {
              situation: 'Du vil snakke om «bibliotek», men glemmer plutselig ordet «biblioteca». Hva sier du på spansk?',
              options: [
                'Es un lugar grande donde hay muchos libros y donde la gente lee.',
                'No recuerdo la palabra, así que termino aquí.',
                'Es una comida muy buena de España.',
              ],
              correctIndex: 0,
              strategyTag: 'Omskriving',
              explanation:
                'Med «Es un lugar donde...» forklarer du begrepet rundt ordet du mangler, slik at sensor forstår deg helt uten norsk.',
            },
            {
              situation: 'Sensor spør om noe uventet, og du trenger noen sekunder til å samle tankene.',
              options: [
                'Es una buena pregunta. A ver, creo que...',
                'No tengo tiempo para responder.',
                'Sí, adiós.',
              ],
              correctIndex: 0,
              strategyTag: 'Kjøp deg tenketid',
              explanation:
                '«Es una buena pregunta. A ver, creo que...» høres naturlig ut på spansk og gir deg tid til å velge riktige verb og bindeord.',
            },
            {
              situation: 'Sensor bruker ordet «costumbre» i spørsmålet sitt, og du er usikker på hva det betyr.',
              options: [
                'Perdón, no entiendo la palabra «costumbre». ¿Qué significa?',
                'Sí, me gusta mucho el fútbol.',
                'No quiero responder hoy.',
              ],
              correctIndex: 0,
              strategyTag: 'Be om forklaring',
              explanation:
                'Det er mye bedre å spørre «¿Qué significa?» på spansk enn å gjette vilt og svare på noe helt annet.',
            },
            {
              situation: 'Du har glemt ordet «trener» (entrenador), men vil fortelle om personen som leder fotballtreningen din.',
              options: [
                'No recuerdo la palabra, pero es la persona que organiza el entrenamiento de fútbol.',
                'Es un edificio cerca de mi casa.',
                'No tengo palabras para esto.',
              ],
              correctIndex: 0,
              strategyTag: 'Omskriving',
              explanation:
                '«Es la persona que...» gjør at du kan beskrive yrker og roller tydelig med enkle ord i presens.',
            },
            {
              situation: 'Du har svart kort «Sí, me gusta mucho España», og vil utvide svaret selv før sensor må dra det ut av deg.',
              options: [
                'Sí, claro. Por ejemplo, me gustan la comida y el clima, y además quiero practicar más español.',
                'Sí. Nada más.',
                'No, gracias.',
              ],
              correctIndex: 0,
              strategyTag: 'Hold samtalen i gang',
              explanation:
                'Ved å legge til «Por ejemplo, ...» og «además...» bygger du ut svaret selvstendig og viser både ordforråd og sammenheng.',
            },
          ],
        },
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
              title: 'Del 1B: Språk i sammenhengende tekst (A1–A2)',
              examNote:
                'Om Udir-eksamen (FSP6219): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (skriftlig produksjon vurdert av sensor). Denne luketeksten trener språksikkerheten i sammenheng som hjelper deg i både lesing og skriving.',
              instruction: 'Les den sammenhengende teksten om en skoleuke i Valencia og velg ordet eller verbformen som passer best i hver luke.',
              clozeTitle: 'Mi semana en el instituto',
              clozeText:
                'Valencia [[1]] (estar/ser) en la costa este de España y es una ciudad muy animada. Esta semana nosotros [[2]] (haber) hablado por videollamada con una clase de Bergen, en Noruega. A mi hermano Mateo [[3]] (gustar) mucho los videojuegos, [[4]] yo prefiero salir con mis amigas después de clase. Ahora mismo estoy descansando en el salón [[5]] mi amiga Carla. El próximo sábado nosotras [[6]] (ir) a ir en bicicleta hasta la playa si hace buen tiempo.',
              questions: [
                {
                  prompt: '«Valencia ___ en la costa este de España...» (beliggenhet)',
                  options: ['está', 'es', 'son', 'hay'],
                  correctIndex: 0,
                  grammarTag: 'Ser og estar',
                  explanation: 'Geografisk beliggenhet («ligger på kysten») uttrykkes alltid med «estar» -> «está».',
                },
                {
                  prompt: '«Esta semana nosotros ___ hablado por videollamada...»',
                  options: ['hemos', 'habéis', 'han', 'vamos'],
                  correctIndex: 0,
                  grammarTag: 'Presens perfektum',
                  explanation: 'Presens perfektum med «nosotros» bruker hjelpeverbet «hemos» + participio («hemos hablado»).',
                },
                {
                  prompt: '«A mi hermano Mateo ___ mucho los videojuegos...»',
                  options: ['le gustan', 'le gusta', 'les gustan', 'me gusta'],
                  correctIndex: 0,
                  grammarTag: 'Gustar',
                  explanation: 'Subjektet «los videojuegos» står i flertall -> «le gustan» (for én person, Mateo).',
                },
                {
                  prompt: '«...mucho los videojuegos, ___ yo prefiero salir con mis amigas...» (motsetning)',
                  options: ['pero', 'porque', 'cuando', 'por eso'],
                  correctIndex: 0,
                  grammarTag: 'Bindeord',
                  explanation: 'Her er det en tydelig kontrast mellom Mateo og fortelleren -> «pero» (men).',
                },
                {
                  prompt: '«Ahora mismo estoy descansando en el salón ___ mi amiga Carla.» (sammen med)',
                  options: ['con', 'para', 'entre', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: '«Sammen med» en person uttrykkes med preposisjonen «con».',
                },
                {
                  prompt: '«El próximo sábado nosotras ___ a ir en bicicleta hasta la playa...»',
                  options: ['vamos', 'van', 'voy', 'somos'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Fremtidsplan for «nosotras» («vi») er «vamos a + infinitiv».',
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
            gradeCompass: {
              questionEs: '¿Cómo es un viernes típico para ti y qué has hecho esta semana?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Kort, forståelig nåtid uten utdyping',
                  spanish:
                    'El viernes voy al instituto y después como en casa. Me gusta la música y el deporte. El sábado veo a mis amigos.',
                  norwegianWhy:
                    'Forståelig, men bare enkle hovedsetninger i presens uten å svare på hva som har skjedd denne uka eller binde tankene sammen.',
                  highlights: ['Enkel presens', 'Mangler presens perfektum', 'Få bindeord'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelig hverdag med tidsformskifte og bindeord',
                  spanish:
                    'Normalmente los viernes termino las clases a las tres y entreno natación con mis amigas. Esta semana he tenido bastante tarea de matemáticas, pero también he escuchado música española para practicar. En Noruega cenamos más temprano que en Valencia.',
                  norwegianWhy:
                    'Kombinerer presens og presens perfektum (he tenido, he escuchado), bruker bindeord (pero, también) og sammenligner kort med Valencia.',
                  highlights: ['Presens + perfektum', 'Bindeord og kontrast', 'Kulturpoeng om måltider'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Levende A1–A2-svar med tre tider og personlig vinkling',
                  spanish:
                    'Normalmente los viernes termino el instituto a las tres, descanso un poco en casa y después entreno natación con mi club. Sin embargo, esta semana ha sido especial porque hemos tenido una videollamada en español con estudiantes de Valencia y he aprendido muchas palabras nuevas. Además, hoy estoy preparando mi presentación oral para la próxima semana. Mañana voy a caminar por la montaña con mis abuelos si hace buen tiempo, porque me encanta pasar tiempo en la naturaleza.',
                  norwegianWhy:
                    'Viser trygg A1–A2-kontroll med presens, presens perfektum, gerundium (estoy preparando) og enkel fremtid (voy a caminar), bundet sammen med sin embargo og además.',
                  highlights: ['Fire tider/uttrykk på nivå I', 'Naturlige bindeord', 'Konkrete detaljer og begrunnelse'],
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
              title: 'Del 1B: Språk i sammenhengende tekst (A1–A2)',
              examNote:
                'Om Udir-eksamen (FSP6219): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (skriftlig produksjon vurdert av sensor). Denne luketeksten trener språksikkerheten i sammenheng som hjelper deg i både lesing og skriving.',
              instruction: 'Les reisedagboken fra Oaxaca og velg ordet eller verbformen som passer best i hver luke.',
              clozeTitle: 'Dos días en Oaxaca',
              clozeText:
                'Nuestro hotel pequeño [[1]] (estar/ser) muy cerca del centro histórico de Oaxaca. Esta mañana nosotros [[2]] (haber) caminado por el mercado local y hemos probado chocolate caliente. En el mercado [[3]] (haber/estar) muchas frutas tropicales y artesanías de colores. También he comprado [[4]] mochila pequeña para llevar mi agua y mi cuaderno. Mañana por la mañana [[5]] (ir) a visitar las ruinas antiguas de Monte Albán [[6]] tomar el autobús hacia la costa del Pacífico.',
              questions: [
                {
                  prompt: '«Nuestro hotel pequeño ___ muy cerca del centro histórico...» (beliggenhet)',
                  options: ['está', 'es', 'son', 'hay'],
                  correctIndex: 0,
                  grammarTag: 'Ser og estar',
                  explanation: 'Plassering og beliggenhet («ligger rett ved») uttrykkes alltid med «estar» -> «está».',
                },
                {
                  prompt: '«Esta mañana nosotros ___ caminado por el mercado local...»',
                  options: ['hemos', 'somos', 'vamos', 'estamos'],
                  correctIndex: 0,
                  grammarTag: 'Presens perfektum',
                  explanation: 'Presens perfektum for «nosotros» dannes med «hemos» + participio («hemos caminado»).',
                },
                {
                  prompt: '«En el mercado ___ muchas frutas tropicales...» (det finnes)',
                  options: ['hay', 'están', 'son', 'tienen'],
                  correctIndex: 0,
                  grammarTag: 'Hay, ser og estar',
                  explanation: '«Det finnes / det er» foran ubestemt flertall («muchas frutas») bruker alltid «hay».',
                },
                {
                  prompt: '«También he comprado ___ mochila pequeña...» (ubestemt artikkel)',
                  options: ['una', 'un', 'unos', 'el'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Mochila» er hunkjønn entall og nevnes for første gang -> ubestemt artikkel «una».',
                },
                {
                  prompt: '«Mañana por la mañana ___ a visitar las ruinas antiguas...» (vi skal)',
                  options: ['vamos', 'hemos', 'estamos', 'tenemos'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: '«Vamos a + infinitiv» uttrykker en planlagt handling i nær fremtid for «vi».',
                },
                {
                  prompt: '«...visitar las ruinas antiguas de Monte Albán ___ tomar el autobús...» (før vi tar)',
                  options: ['antes de', 'porque', 'aunque', 'pero'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjonsuttrykk',
                  explanation: '«Antes de + infinitiv» betyr «før man gjør noe» («antes de tomar el autobús»).',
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
            gradeCompass: {
              questionEs: '¿Cómo es un viaje ideal para ti y qué quieres ver en América Latina?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkle ønsker uten konkrete detaljer',
                  spanish:
                    'Quiero viajar a México. Hace calor y la comida es buena. Voy a ver la playa y comprar regalos.',
                  norwegianWhy:
                    'Kort og lett å forstå, men lite konkret om kultur, steder eller erfaringer, og mangler overganger.',
                  highlights: ['Enkel presens og ir a', 'Lite spesifikt ordforråd', 'Ingen sammenbinding'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Riktig ser/estar/hay og tydelige reiseplaner',
                  spanish:
                    'Un viaje ideal para mí es visitar una ciudad histórica como Oaxaca o Cartagena. Me gusta caminar por el centro donde hay mercados coloridos y comida tradicional. Este año he aprendido sobre México en clase, así que quiero probar tacos auténticos y practicar español con la gente local.',
                  norwegianWhy:
                    'Skiller tydelig mellom es og hay, knytter sammen tidligere læring (he aprendido) med konkrete planer og bruker así que.',
                  highlights: ['Sikker ser og hay', 'Perfektum + begrunnelse', 'Konkrete kulturdetaljer'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Variert og personlig A1–A2-refleksjon med tre tider',
                  spanish:
                    'Para mí, un viaje ideal combina cultura, naturaleza y buena comida. Me interesa mucho Oaxaca, que está en el sur de México, porque hay mercados tradicionales, música en las calles y ruinas antiguas muy cerca de la ciudad. Este semestre he visto un documental sobre la cocina mexicana y he aprendido varias frases útiles para pedir comida. Sin embargo, también es importante viajar con calma y respetar las costumbres locales. Algún día voy a recorrer la región en autobús y hablar español todos los días.',
                  norwegianWhy:
                    'Presis bruk av está vs. hay vs. es, presens perfektum (he visto, he aprendido), kontrast med sin embargo og tydelig fremtidsplan (voy a recorrer).',
                  highlights: ['Ser, estar og hay i samspill', 'Perfektum + enkel fremtid', 'Kontrast og refleksjon'],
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
              title: 'Del 1B: Språk i sammenhengende tekst (A1–A2)',
              examNote:
                'Om Udir-eksamen (FSP6219): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (skriftlig produksjon vurdert av sensor). Denne luketeksten trener språksikkerheten i sammenheng som hjelper deg i både lesing og skriving.',
              instruction: 'Les teksten om miljøprosjektet i Valparaíso og velg ordet eller verbformen som passer best i hver luke.',
              clozeTitle: 'Un proyecto verde en Valparaíso',
              clozeText:
                'En un instituto de Valparaíso, Sofía y sus compañeros [[1]] (haber) empezado un proyecto muy útil para cuidar el barrio. En el puerto [[2]] (haber/estar) mucha gente los fines de semana y a veces queda plástico en las escaleras. [[3]], los estudiantes recogen la basura cada martes y separan el papel y el vidrio. Para ayudar al planeta, tú también [[4]] (poder) llevar una botella reutilizable [[5]] caminar al colegio cuando hace buen tiempo. El próximo mes el instituto [[6]] (ir) a organizar una gran jornada de limpieza.',
              questions: [
                {
                  prompt: '«Sofía y sus compañeros ___ empezado un proyecto muy útil...»',
                  options: ['han', 'ha', 'hemos', 'van'],
                  correctIndex: 0,
                  grammarTag: 'Presens perfektum',
                  explanation: 'Flertallssubjektet «Sofía y sus compañeros» (= ellos) tar «han» i presens perfektum.',
                },
                {
                  prompt: '«En el puerto ___ mucha gente los fines de semana...» (det er / finnes)',
                  options: ['hay', 'están', 'tienen', 'son'],
                  correctIndex: 0,
                  grammarTag: 'Hay, ser og estar',
                  explanation: '«Hay mucha gente» betyr «det er mange folk».',
                },
                {
                  prompt: '«___, los estudiantes recogen la basura cada martes...» (Derfor)',
                  options: ['Por eso', 'Aunque', 'Pero', 'Antes'],
                  correctIndex: 0,
                  grammarTag: 'Bindeord',
                  explanation: '«Por eso» betyr «derfor» og viser en tydelig konsekvens av at det ligger plast igjen.',
                },
                {
                  prompt: '«Para ayudar al planeta, tú también ___ llevar una botella reutilizable...»',
                  options: ['puedes', 'puede', 'podemos', 'pueden'],
                  correctIndex: 0,
                  grammarTag: 'Presens (stammeendring)',
                  explanation: '«Tú»-formen av stammeendringsverbet «poder» (o -> ue) er «puedes».',
                },
                {
                  prompt: '«...llevar una botella reutilizable ___ caminar al colegio...» (og)',
                  options: ['y', 'pero', 'porque', 'sin'],
                  correctIndex: 0,
                  grammarTag: 'Bindeord',
                  explanation: 'Her knyttes to gode miljøvaner sammen -> bindeordet «y» (og).',
                },
                {
                  prompt: '«El próximo mes el instituto ___ a organizar una gran jornada de limpieza.»',
                  options: ['va', 'van', 'voy', 'ha'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: '«El instituto» er 3. person entall -> «va a organizar».',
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
            gradeCompass: {
              questionEs: '¿Qué haces en tu vida diaria para cuidar el medio ambiente?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Kort svar uten begrunnelse eller tidsformskifte',
                  spanish:
                    'Reciclo en casa y voy al colegio en bicicleta. No me gusta la basura en la calle.',
                  norwegianWhy:
                    'Tydelig hovedpoeng, men kort og uten forklaring på hvorfor eller hva du eller skolen skal gjøre fremover.',
                  highlights: ['Enkel presens', 'Ingen bindeord', 'Mangler plan fremover'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Konkrete vaner med begrunnelse og skoleeksempel',
                  spanish:
                    'En casa siempre separamos el plástico, el papel y el vidrio porque queremos cuidar la naturaleza. Además, normalmente voy al instituto en autobús o a pie. Este año nuestra clase ha hablado sobre el plástico en el mar y por eso llevo mi propia botella de agua.',
                  norwegianWhy:
                    'Kombinerer vaner i presens med presens perfektum (ha hablado), bruker porque, además og por eso og gir konkrete eksempler.',
                  highlights: ['Presens + perfektum', 'Årsak og konsekvens (porque / por eso)', 'Variert miljøordforråd'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Nyansert A1–A2-svar med kontrast og konkret fremtidsplan',
                  spanish:
                    'Para mí, cuidar el medio ambiente empieza con decisiones pequeñas cada día. Normalmente camino al instituto, apago las luces cuando salgo de mi habitación y compro ropa de segunda mano cuando puedo. Además, este mes hemos participado en una campaña escolar para reducir el uso de plástico en la cafetería. Sin embargo, todavía hay demasiada basura en los parques después del fin de semana. Por eso, el próximo mes vamos a organizar una jornada de limpieza en el barrio con otras clases.',
                  norwegianWhy:
                    'God struktur fra hverdagsvaner til utfordring og konkret løsning, med riktig hay, perfektum (hemos participado), sin embargo, por eso og enkel fremtid (vamos a organizar).',
                  highlights: ['Tre tider + hay', 'Problem og konkret løsning', 'Sterke bindeord og flyt'],
                },
              ],
            },
          },
          {
            id: 'vgs1-mat-helse',
            title: 'Sett 4: Matkultur, helse og aktive vaner',
            themeBadge: 'Mat, helse og fritid',
            readingTask: {
              title: 'Del 1A: Leseforståelse',
              instruction: 'Les teksten om Pablo i Sevilla og svar på alle fem spørsmålene under.',
              textTitle: 'Comer bien y moverse en Sevilla',
              text: 'Me llamo Pablo, tengo dieciséis años y vivo en Sevilla con mi madre y mi abuelo. En nuestra casa la comida es un momento muy importante del día. Normalmente desayuno tostadas con aceite de oliva y tomate antes de ir al instituto, y a las dos y media comemos juntos en la cocina. Dos veces por semana voy con mi abuelo al mercado del barrio para comprar fruta fresca, verduras y pescado. Esta semana hemos cocinado una tortilla de patatas y una ensalada grande, porque queremos comer de forma más saludable. Además, los lunes, miércoles y viernes salgo a correr junto al río Guadalquivir o juego al fútbol con mis compañeros de clase. Ahora estoy buscando recetas fáciles y sanas en internet, porque el próximo jueves nuestro instituto va a celebrar un día de la salud y cada grupo va a preparar un desayuno especial.',
              questions: [
                {
                  prompt: 'Hva spiser Pablo vanligvis til frokost før han går på skolen?',
                  options: [
                    'Ristet brød med olivenolje og tomat.',
                    'Yoghurt med sjokolade og kjeks.',
                    'Spansk potetomelett med ost.',
                    'Varm suppe og appelsinjuice.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'I teksten står det: «Normalmente desayuno tostadas con aceite de oliva y tomate antes de ir al instituto».',
                },
                {
                  prompt: 'Hvem går Pablo på nabolagsmarkedet sammen med to ganger i uka?',
                  options: [
                    'Søsteren sin.',
                    'Bestefaren sin.',
                    'Fotballtreneren sin.',
                    'Klassekameratene sine.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Dos veces por semana voy con mi abuelo al mercado del barrio para comprar fruta fresca, verduras y pescado».',
                },
                {
                  prompt: 'Hva har Pablo og bestefaren laget hjemme denne uka?',
                  options: [
                    'Paella med sjømat og brød.',
                    'Spansk potetomelett og en stor salat.',
                    'Kyllingtacos med sterk saus.',
                    'Hjemmelaget pizza og is.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Esta semana hemos cocinado una tortilla de patatas y una ensalada grande».',
                },
                {
                  prompt: 'Hvordan holder Pablo seg aktiv på mandager, onsdager og fredager?',
                  options: [
                    'Han sykler til stranden med moren.',
                    'Han svømmer i idrettshallen før skolen.',
                    'Han løper langs elven Guadalquivir eller spiller fotball med klassekamerater.',
                    'Han trener tennis på helsestudio.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«los lunes, miércoles y viernes salgo a correr junto al río Guadalquivir o juego al fútbol con mis compañeros de clase».',
                },
                {
                  prompt: 'Hvorfor leter Pablo etter sunne og enkle oppskrifter akkurat nå?',
                  options: [
                    'Fordi han skal åpne en liten kafé i helgen.',
                    'Fordi skolen skal ha en helsedag neste torsdag der hver gruppe lager en spesiell frokost.',
                    'Fordi bestefaren har bursdag i morgen.',
                    'Fordi han må skrive en rapport om norsk mat.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«el próximo jueves nuestro instituto va a celebrar un día de la salud y cada grupo va a preparar un desayuno especial».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Språk i sammenhengende tekst (A1–A2)',
              examNote:
                'Om Udir-eksamen (FSP6219): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (skriftlig produksjon vurdert av sensor). Denne luketeksten trener språksikkerheten i sammenheng som hjelper deg i både lesing og skriving.',
              instruction: 'Les teksten om en lørdag på markedet i Sevilla og velg ordet eller verbformen som passer best i hver luke.',
              clozeTitle: 'Un sábado en el mercado del barrio',
              clozeText:
                'El mercado de mi barrio [[1]] (estar/ser) a cinco minutos de nuestra casa y tiene mucho ambiente los sábados. A mi abuelo y a mí nos [[2]] (gustar) mucho las naranjas dulces de Andalucía. Hoy nosotros [[3]] (haber) comprado tomates, huevos y fresas [[4]] preparar una comida sana en casa. Ahora mismo yo estoy [[5]] (cortar) las verduras en la cocina mientras escucho música. Mañana por la mañana mi clase [[6]] (ir) a organizar un partido de fútbol en el parque.',
              questions: [
                {
                  prompt: '«El mercado de mi barrio ___ a cinco minutos de nuestra casa...» (beliggenhet)',
                  options: ['está', 'es', 'son', 'hay'],
                  correctIndex: 0,
                  grammarTag: 'Ser og estar',
                  explanation: 'Avstand og beliggenhet («ligger fem minutter unna») uttrykkes alltid med «estar» -> «está».',
                },
                {
                  prompt: '«A mi abuelo y a mí nos ___ mucho las naranjas dulces...»',
                  options: ['gustan', 'gusta', 'gustamos', 'gusto'],
                  correctIndex: 0,
                  grammarTag: 'Gustar',
                  explanation: 'Subjektet «las naranjas dulces» står i flertall -> verbet må stå i flertall: «gustan».',
                },
                {
                  prompt: '«Hoy nosotros ___ comprado tomates, huevos y fresas...»',
                  options: ['hemos', 'han', 'ha', 'vamos'],
                  correctIndex: 0,
                  grammarTag: 'Presens perfektum',
                  explanation: 'Presens perfektum med «nosotros» bruker hjelpeverbet «hemos» + participio («hemos comprado»).',
                },
                {
                  prompt: '«...tomates, huevos y fresas ___ preparar una comida sana en casa.» (for å)',
                  options: ['para', 'por', 'con', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Hensikt eller formål («for å lage sunn mat») uttrykkes med «para» + infinitiv.',
                },
                {
                  prompt: '«Ahora mismo yo estoy ___ las verduras en la cocina...» (akkurat nå)',
                  options: ['cortando', 'cortado', 'cortar', 'corto'],
                  correctIndex: 0,
                  grammarTag: 'Gerundium (estar + -ando/-iendo)',
                  explanation: 'Pågående handling akkurat nå dannes med «estar» + gerundium (-ando for -ar-verb): «estoy cortando».',
                },
                {
                  prompt: '«Mañana por la mañana mi clase ___ a organizar un partido de fútbol...»',
                  options: ['va', 'van', 'voy', 'vamos'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: '«Mi clase» er 3. person entall -> «va a organizar».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Skriftlig produksjon (120–180 ord)',
              prompt:
                'Skriv en e-post eller en kort artikkel (120–180 ord) til Pablo i Sevilla om matvaner, trening og helse i hverdagen din i Norge. Fortell hva du vanligvis spiser og gjør for å holde deg aktiv, hva du har laget eller spist denne uka, og hva du skal prøve til helgen eller neste uke.',
              targetMin: 120,
              targetMax: 180,
              outline: [
                '1. Hilsen til Pablo og kort sammenligning med norsk måltidsrytme.',
                '2. Hva du vanligvis spiser og gjør av aktivitet i uka (presens).',
                '3. Et måltid du har laget eller spist denne uka (presens perfektum).',
                '4. Hva du skal lage eller prøve til helgen (voy a + infinitiv) og spørsmål tilbake.',
              ],
              phraseBank: [
                '¡Hola, Pablo! Me ha gustado mucho leer sobre...',
                'En Noruega normalmente desayunamos...',
                'Para estar activo, juego al... / salgo a correr...',
                'Esta semana he cocinado... con mi familia.',
                'Sin embargo, a veces es difícil...',
                'Ahora estoy buscando una receta de...',
                'El próximo sábado voy a preparar...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg svarer Pablo om matvaner, trening, noe jeg har spist/laget denne uka og planer til helgen innenfor 120–180 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har god flyt, tydelige overganger og bruker bindeord som porque, además og sin embargo.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker varierte ord om mat, råvarer, måltider og fysisk aktivitet uten ensformige gjentakelser.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bøyer verb riktig i presens, presens perfektum, gerundium og enkel fremtid (ir a + infinitiv).',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel',
                  text: 'Hola Pablo. En Noruega como pan y fruta en el colegio. Me gusta el fútbol y corro los lunes. Hoy como sopa en casa. El sábado voy a cocinar pizza. Adiós.',
                  comment:
                    'Forståelig, men altfor kort (31 ord), få mat- og helsedetaljer og mangler presens perfektum og bindeord.',
                },
                {
                  grade: 'Utdypet eksempel',
                  text: '¡Hola, Pablo! Me ha gustado mucho leer sobre tus costumbres en Sevilla. En Noruega mi rutina de comida es un poco diferente porque comemos el almuerzo frío en el instituto, casi siempre pan con queso, verduras y una manzana. Sin embargo, en casa intentamos cenar comida variada y saludable todos los días. Me encantan el salmón al horno, las sopas calientes y las ensaladas con aguacate. Además, para estar activo durante la semana, juego al balonmano los martes y los jueves con mi club y salgo a caminar por el bosque los domingos. Esta semana he cocinado pasta con salsa de tomate casera para toda mi familia y hemos comido sin mirar las pantallas. Ahora estoy leyendo recetas españolas fáciles en internet. El próximo sábado voy a comprar huevos y patatas para preparar mi primera tortilla española. ¿Qué plato tradicional me recomiendas probar primero? ¡Un saludo!',
                  comment:
                    'Treffer hele oppgaven (146 ord): naturlig svar til Pablo, tydelig kulturpoeng om matpakke og middag, og sikker variasjon mellom presens, perfektum, gerundium og enkel fremtid.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om matkultur, måltidsrytme og hvordan ungdom kan holde seg aktive i en travel skoleuke.',
              questions: [
                {
                  es: '¿Qué diferencias hay entre las comidas en España y en Noruega?',
                  no: 'Hvilke forskjeller er det mellom måltidene i Spania og i Norge?',
                  tipEs:
                    'En España comen una comida caliente al mediodía y cenan tarde, mientras que en Noruega llevamos pan al colegio y cenamos sobre las cinco.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué haces tú durante la semana para tener energía y cuidar tu salud?',
                  no: 'Hva gjør du i løpet av uka for å ha energi og ta vare på helsen din?',
                  tipEs:
                    'Intento dormir bien, beber mucha agua, comer fruta todos los días y entrenar dos o tres veces por semana.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué plato español o latinoamericano te gustaría aprender a cocinar?',
                  no: 'Hvilken spansk eller latinamerikansk rett kunne du tenke deg å lære å lage?',
                  tipEs:
                    'Me gustaría aprender a cocinar una tortilla de patatas o unos tacos caseros con verduras frescas.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Cómo son tus hábitos de comida y deporte durante la semana?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Korte hovedsetninger i presens uten utdyping',
                  spanish:
                    'Desayuno pan y leche. En el colegio como fruta. Los martes juego al fútbol con mis amigos.',
                  norwegianWhy:
                    'Lett å forstå, men svært kort og uten bindeord, konkrete eksempler fra denne uka eller planer fremover.',
                  highlights: ['Enkel presens', 'Mangler bindeord', 'Ingen tidsformsvariasjon'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelige hverdagsrutiner med begrunnelse og presens perfektum',
                  spanish:
                    'Normalmente desayuno avena con fruta y llevo pan con queso al instituto porque necesito energía para estudiar. Además, entreno balonmano dos veces por semana. Esta semana he cocinado una sopa de verduras con mi madre y ha quedado muy rica.',
                  norwegianWhy:
                    'Kombinerer presens og presens perfektum (he cocinado, ha quedado), gir konkrete detaljer og binder sammen med porque og además.',
                  highlights: ['Presens + perfektum', 'Begrunnelse med porque', 'Konkret mat- og treningsordforråd'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Variert A1–A2-svar med fire uttrykksformer og refleksjon',
                  spanish:
                    'Intento cuidar mi salud con hábitos sencillos cada día. Por la mañana siempre desayuno tostadas o yogur con fruta, y en casa cenamos pescado, pasta o ensaladas variadas. Además, entreno balonmano los martes y los jueves porque el deporte me ayuda a desconectar de los deberes. Esta semana he preparado una tortilla de patatas con mi hermano y ahora estoy buscando recetas nuevas y sanas. Sin embargo, a veces duermo demasiado poco antes de los exámenes. Por eso, la próxima semana voy a acostarme más temprano y caminar más al aire libre.',
                  norwegianWhy:
                    'Viser høy A1–A2-sikkerhet med presens, presens perfektum, gerundium (estoy buscando) og enkel fremtid (voy a acostarme), pluss tydelig kontrast med sin embargo og por eso.',
                  highlights: ['Fire tider/uttrykk på nivå I', 'Kontrast + konkret løsning', 'God flyt og variert ordforråd'],
                },
              ],
            },
          },
          {
            id: 'vgs1-musikk-kultur',
            title: 'Sett 5: Musikk, film og spansktalende kultur',
            themeBadge: 'Kultur, musikk og fritid',
            readingTask: {
              title: 'Del 1A: Leseforståelse',
              instruction: 'Les teksten om Valentina i Buenos Aires og svar på alle fem spørsmålene under.',
              textTitle: 'Música y cine en el barrio de Palermo',
              text: 'Hola, soy Valentina y vivo en Palermo, un barrio muy cultural de Buenos Aires, en Argentina. En mi tiempo libre me encanta la música y toco la guitarra acústica en un centro cultural para jóvenes cerca de mi casa. Todas las semanas ensayo dos horas con tres amigos y cantamos canciones de rock argentino y de pop latino. Además, los domingos por la tarde solemos ver películas en español o series de distintos países de América Latina. Esta semana hemos ido a un concierto gratuito al aire libre en un parque del barrio y he descubierto un grupo nuevo de Colombia que me gusta muchísimo. Ahora estoy aprendiendo una canción en español para tocar con mi grupo. El próximo viernes vamos a participar en el festival escolar de música, y mi familia va a venir a escucharnos desde la primera fila.',
              questions: [
                {
                  prompt: 'Hvor øver Valentina på gitar hver uke?',
                  options: [
                    'På et kultursenter for ungdom i nærheten av der hun bor.',
                    'I et musikkstudio i sentrum av Madrid.',
                    'Bare alene på rommet sitt hjemme.',
                    'På et bibliotek i nabolaget.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«toco la guitarra acústica en un centro cultural para jóvenes cerca de mi casa».',
                },
                {
                  prompt: 'Hva slags musikk synger Valentina og vennene hennes når de øver?',
                  options: [
                    'Klassisk opera og kor.',
                    'Argentinsk rock og latinsk pop.',
                    'Bare engelske sanger fra radioen.',
                    'Tradisjonell norsk folkemusikk.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«cantamos canciones de rock argentino y de pop latino».',
                },
                {
                  prompt: 'Hva pleier de å gjøre på søndag ettermiddag?',
                  options: [
                    'Dra på fotballkamp i Palermo.',
                    'Skrive egne teaterstykker på skolen.',
                    'Se spanskspråklige filmer eller serier fra ulike latinamerikanske land.',
                    'Besøke et kunstmuseum sammen med familien.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«los domingos por la tarde solemos ver películas en español o series de distintos países de América Latina».',
                },
                {
                  prompt: 'Hva opplevde Valentina på gratiskonserten i parken denne uka?',
                  options: [
                    'Hun vant en ny akustisk gitar.',
                    'Hun oppdaget en ny musikkgruppe fra Colombia som hun liker veldig godt.',
                    'Konserten ble avlyst på grunn av regn.',
                    'Hun spilte alene på hovedscenen.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«he descubierto un grupo nuevo de Colombia que me gusta muchísimo».',
                },
                {
                  prompt: 'Hva skal skje neste fredag?',
                  options: [
                    'Gruppen hennes skal delta på skolens musikkfestival, og familien skal komme for å høre på.',
                    'Valentina skal reise til Colombia med familien.',
                    'Kultursenteret skal stenge for sommeren.',
                    'De skal ha en stor prøve i historie.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«El próximo viernes vamos a participar en el festival escolar de música, y mi familia va a venir a escucharnos desde la primera fila».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Språk i sammenhengende tekst (A1–A2)',
              examNote:
                'Om Udir-eksamen (FSP6219): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (skriftlig produksjon vurdert av sensor). Denne luketeksten trener språksikkerheten i sammenheng som hjelper deg i både lesing og skriving.',
              instruction: 'Les teksten om musikk og film i fritiden og velg ordet eller verbformen som passer best i hver luke.',
              clozeTitle: 'Nuestra tarde de música y películas',
              clozeText:
                'En mi clase muchos estudiantes [[1]] (querer) escuchar música en español para entender mejor el idioma. Esta semana yo [[2]] (haber) visto una película argentina muy interesante con subtítulos en español. A mis amigos les [[3]] (gustar) mucho las canciones rápidas, [[4]] yo prefiero la música tranquila con guitarra acústica. Ahora tenemos [[5]] guitarra vieja en casa y practicamos casi todos los días. El sábado por la noche nosotros [[6]] (ir) a ver un concierto en el centro cultural.',
              questions: [
                {
                  prompt: '«En mi clase muchos estudiantes ___ escuchar música en español...»',
                  options: ['quieren', 'quiero', 'quiere', 'queremos'],
                  correctIndex: 0,
                  grammarTag: 'Presens (stammeendring)',
                  explanation: '«Muchos estudiantes» er 3. person flertall av stammeendringsverbet «querer» (e -> ie) -> «quieren».',
                },
                {
                  prompt: '«Esta semana yo ___ visto una película argentina muy interesante...»',
                  options: ['he', 'ha', 'hemos', 'voy'],
                  correctIndex: 0,
                  grammarTag: 'Presens perfektum',
                  explanation: 'Presens perfektum med «yo» bruker hjelpeverbet «he» + uregelrett participio «visto».',
                },
                {
                  prompt: '«A mis amigos les ___ mucho las canciones rápidas...»',
                  options: ['gustan', 'gusta', 'gustamos', 'gustas'],
                  correctIndex: 0,
                  grammarTag: 'Gustar',
                  explanation: '«Las canciones rápidas» står i flertall -> verbet bøyes i flertall: «gustan».',
                },
                {
                  prompt: '«...las canciones rápidas, ___ yo prefiero la música tranquila...» (motsetning)',
                  options: ['pero', 'porque', 'por eso', 'además'],
                  correctIndex: 0,
                  grammarTag: 'Bindeord',
                  explanation: 'Her settes to musikkpreferanser opp mot hverandre -> bindeordet «pero» (men).',
                },
                {
                  prompt: '«Ahora tenemos ___ guitarra vieja en casa...» (ubestemt artikkel)',
                  options: ['una', 'un', 'unos', 'el'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Guitarra» er hunkjønn entall og nevnes for første gang -> «una».',
                },
                {
                  prompt: '«El sábado por la noche nosotros ___ a ver un concierto...»',
                  options: ['vamos', 'van', 'va', 'hemos'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Planlagt handling for «nosotros» i nær fremtid bruker «vamos a + infinitiv».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Skriftlig produksjon (120–180 ord)',
              prompt:
                'Skriv et blogginnlegg eller en melding (120–180 ord) til Valentina i Buenos Aires om musikk, film eller serier i fritiden din. Fortell hva du liker å høre på eller se på i hverdagen, beskriv én film, konsert eller sang du har opplevd nylig, og fortell hva du skal se eller høre på snart.',
              targetMin: 120,
              targetMax: 180,
              outline: [
                '1. Hilsen til Valentina og kort innledning om musikk og film i fritiden din.',
                '2. Hva du pleier å høre på eller se på, og hvorfor (presens + gustar).',
                '3. Én konkret film, serie eller sang du har opplevd nylig (presens perfektum).',
                '4. En plan for helgen eller ferien (voy a / vamos a + infinitiv) og spørsmål tilbake.',
              ],
              phraseBank: [
                '¡Hola, Valentina! Qué genial tu vida musical en...',
                'Normalmente escucho música cuando...',
                'Me gustan... porque las canciones ayudan a...',
                'Esta semana he visto una película de...',
                'Sin embargo, todavía necesito...',
                'El próximo fin de semana voy a...',
                '¿Qué canciones recomiendas para practicar español?',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg svarer på alle delene (musikk/film i hverdagen, nylig opplevelse og konkret plan) innenfor 120–180 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har naturlig tone, tydelig rekkefølge og bruker bindeord som porque, además og sin embargo.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker varierte ord om musikk, sjangre, filmer og språklæring uten unødvendige gjentakelser.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker gustar i entall og flertall, presens, presens perfektum og enkel fremtid riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel',
                  text: 'Hola Valentina. Me gusta la música pop y veo series en casa. Escucho canciones en el autobús. El sábado voy al cine con mi amigo. Es divertido. Adiós.',
                  comment:
                    'Forståelig, men altfor kort (28 ord), lite kulturordforråd og mangler presens perfektum og begrunnelser.',
                },
                {
                  grade: 'Utdypet eksempel',
                  text: '¡Hola, Valentina! Qué genial tu vida musical en Buenos Aires. En mi tiempo libre la música y el cine también son muy importantes para mí. Normalmente escucho música cuando voy al instituto en autobús y también cuando ordeno mi habitación por la tarde. Me gustan el pop internacional y algunas bandas de rock en español, porque las canciones ayudan a recordar palabras nuevas y a mejorar la pronunciación. Además, los viernes por la noche veo películas o series con mi hermana en el sofá. Esta semana he visto una película muy divertida de España con subtítulos en español y he escuchado dos canciones nuevas de artistas argentinos. Sin embargo, todavía necesito escuchar despacio para entender todas las frases. El próximo fin de semana voy a ir a un concierto local con mis amigos y después vamos a cenar pizza en el centro. ¿Qué canciones argentinas escuchas cuando estudias? ¡Un abrazo desde Noruega!',
                  comment:
                    'God lengde og flyt (152 ord): personlig svar med tydelig kultur- og språklæringspoeng, sikker bruk av gustar i flertall, presens perfektum (he visto, he escuchado), bindeord og enkel fremtid.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om hvordan musikk, serier og film kan brukes både til underholdning og til å lære spansk.',
              questions: [
                {
                  es: '¿Qué tipo de música o películas te gustan más y cuándo las disfrutas?',
                  no: 'Hva slags musikk eller filmer liker du best, og når nyter du dem?',
                  tipEs:
                    'Me gustan la música pop y las películas de aventura. Normalmente escucho música en el autobús y veo películas los viernes por la noche.',
                  audioSrc: null,
                },
                {
                  es: '¿Cómo puede ayudarte una canción o una serie en español a aprender el idioma?',
                  no: 'Hvordan kan en spansk sang eller serie hjelpe deg med å lære språket?',
                  tipEs:
                    'Porque escuchas la pronunciación real, aprendes expresiones cotidianas y recuerdas las palabras más fácil con música o subtítulos.',
                  audioSrc: null,
                },
                {
                  es: '¿Has escuchado alguna canción o visto alguna serie del mundo hispanohablante?',
                  no: 'Har du hørt en sang eller sett en serie fra den spansktalende verden?',
                  tipEs:
                    'Sí, esta semana he escuchado varias canciones en español y he visto un episodio de una serie española con subtítulos.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Qué papel tienen la música y las películas en tu tiempo libre?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkle setninger uten begrunnelse eller kulturkobling',
                  spanish:
                    'Me gusta mucho la música pop. Escucho música todos los días. También veo películas en casa los sábados.',
                  norwegianWhy:
                    'Forståelig i presens, men svarer bare overfladisk uten å begrunne hvorfor, gi et nylig eksempel eller knytte til spansk.',
                  highlights: ['Enkel presens', 'Mangler begrunnelse', 'Ingen tidsformsvariasjon'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Begrunnede valg med både presens og presens perfektum',
                  spanish:
                    'La música es muy importante en mi día a día porque me da energía en el camino al instituto. Además, me gustan las series en español porque aprendo vocabulario nuevo. Esta semana he visto una película española con subtítulos y he entendido casi toda la historia.',
                  norwegianWhy:
                    'Bruker porque og además naturlig, har riktig gustar i flertall (me gustan las series) og legger til en konkret erfaring i presens perfektum.',
                  highlights: ['Presens + perfektum', 'Riktig gustar (flertall)', 'Tydelig kobling til språklæring'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Selvstendig A1–A2-svar med kontrast, tre tider og kulturinteresse',
                  spanish:
                    'Para mí, la música y el cine son una parte esencial de mi tiempo libre. Normalmente escucho pop y rock cuando camino al instituto o estudio en casa, y los fines de semana veo películas con mis amigos. Esta semana he descubierto un grupo de Colombia y he visto una película argentina muy interesante con subtítulos en español. Sin embargo, a veces hablan bastante rápido y tengo que escuchar dos veces. Por eso, este mes voy a crear una lista de canciones en español para practicar todos los días y entender cada vez mejor.',
                  norwegianWhy:
                    'Viser bred A1–A2-kontroll med presens, presens perfektum (he descubierto, he visto), bindeord som sin embargo og por eso, og konkret fremtidsplan (voy a crear).',
                  highlights: ['Tre tider i god balanse', 'Konkrete kulturreferanser', 'Problem + egen læringsplan'],
                },
              ],
            },
          },
          {
            id: 'vgs1-familie-tradisjoner',
            title: 'Sett 6: Familie, høytider og lokale tradisjoner',
            themeBadge: 'Familie, feiringer og tradisjoner',
            readingTask: {
              title: 'Del 1A: Leseforståelse',
              instruction: 'Les brevet fra Mateo i Cusco i Peru og svar på alle fem spørsmålene under.',
              textTitle: 'Una fiesta familiar en Cusco',
              text: 'Hola desde Cusco, en las montañas de Perú: Este fin de semana es muy especial para mi familia porque celebramos el cumpleaños número setenta de mi abuela Rosa. Han venido mis tíos y mis primos desde Lima, y toda la casa está llena de música, flores y risas. En Cusco las fiestas familiares siempre duran muchas horas y la comida ocupa un lugar central. Esta mañana mi padre y mis tías han preparado empanadas caseras, sopa de quinoa y chicha morada, una bebida tradicional de maíz morado muy típica de Perú. Ahora mismo mis primos y yo estamos decorando el patio con luces y fotografías antiguas de la abuela. A ella le encanta ver fotos de toda la familia reunida. Mañana domingo vamos a dar un paseo tranquilo por el Valle Sagrado para disfrutar del paisaje andino, porque el lunes mis primos vuelven en avión a la capital.',
              questions: [
                {
                  prompt: 'Hvorfor er denne helgen ekstra spesiell for familien til Mateo?',
                  options: [
                    'Fordi de feirer nasjonaldagen på hovedtorget.',
                    'Fordi bestemoren Rosa fyller sytti år.',
                    'Fordi Mateo flytter til Lima for å studere.',
                    'Fordi de har åpnet en ny restaurant i Cusco.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«celebramos el cumpleaños número setenta de mi abuela Rosa».',
                },
                {
                  prompt: 'Hvor har onklene, tantene og søskenbarna reist fra?',
                  options: [
                    'Fra Lima.',
                    'Fra Valencia.',
                    'Fra Buenos Aires.',
                    'Fra Valparaíso.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«Han venido mis tíos y mis primos desde Lima».',
                },
                {
                  prompt: 'Hva er «chicha morada», ifølge teksten?',
                  options: [
                    'En varm suppe med kylling og ris.',
                    'En tradisjonell peruansk kake med frukt.',
                    'En tradisjonell peruansk drikk laget av lilla mais.',
                    'En lokal dans som familien danser om kvelden.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«chicha morada, una bebida tradicional de maíz morado muy típica de Perú».',
                },
                {
                  prompt: 'Hva holder Mateo og søskenbarna på med akkurat nå?',
                  options: [
                    'De lager quinoasuppe på kjøkkenet.',
                    'De henter bestemor på flyplassen.',
                    'De kjøper blomster på markedet.',
                    'De pynter gårdsplassen med lys og gamle bilder av bestemoren.',
                  ],
                  correctIndex: 3,
                  explanation:
                    '«Ahora mismo mis primos y yo estamos decorando el patio con luces y fotografías antiguas de la abuela».',
                },
                {
                  prompt: 'Hva skal familien gjøre på søndag?',
                  options: [
                    'Ta en rolig tur i Den hellige dalen (el Valle Sagrado).',
                    'Fly sammen tilbake til Lima.',
                    'Se på film hele dagen inne i stuen.',
                    'Invitere hele skolen til en ny fest.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«Mañana domingo vamos a dar un paseo tranquilo por el Valle Sagrado para disfrutar del paisaje andino».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Språk i sammenhengende tekst (A1–A2)',
              examNote:
                'Om Udir-eksamen (FSP6219): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (skriftlig produksjon vurdert av sensor). Denne luketeksten trener språksikkerheten i sammenheng som hjelper deg i både lesing og skriving.',
              instruction: 'Les teksten om forberedelsene til familiefeiringen og velg ordet eller verbformen som passer best i hver luke.',
              clozeTitle: 'Preparando una celebración en familia',
              clozeText:
                'Hoy [[1]] (haber/estar) mucha gente en la casa de mis abuelos porque celebramos una fiesta tradicional. [[2]] (nuestro) familia viene de varias ciudades y siempre trae platos típicos para compartir. Esta tarde mi hermana y yo estamos [[3]] (poner) la mesa grande en el jardín con flores frescas. Además, mi padre [[4]] (haber) cocinado un pastel de chocolate [[5]] todos los invitados. Mañana por la mañana nosotros [[6]] (ir) a caminar por las montañas cerca de Cusco.',
              questions: [
                {
                  prompt: '«Hoy ___ mucha gente en la casa de mis abuelos...» (det er / finnes)',
                  options: ['hay', 'están', 'son', 'tienen'],
                  correctIndex: 0,
                  grammarTag: 'Hay, ser og estar',
                  explanation: '«Det er mye folk» uten bestemt artikkel uttrykkes med «hay»: «Hay mucha gente».',
                },
                {
                  prompt: '«___ familia viene de varias ciudades...» (vår)',
                  options: ['Nuestra', 'Nuestro', 'Nuestras', 'Nuestros'],
                  correctIndex: 0,
                  grammarTag: 'Eiendomsord',
                  explanation: '«Familia» er hunkjønn entall -> eiendomsordet får hunkjønnsform: «Nuestra».',
                },
                {
                  prompt: '«Esta tarde mi hermana y yo estamos ___ la mesa grande...» (akkurat nå)',
                  options: ['poniendo', 'puesto', 'poner', 'ponemos'],
                  correctIndex: 0,
                  grammarTag: 'Gerundium (estar + -ando/-iendo)',
                  explanation: 'Gerundium av -er-verbet «poner» er «poniendo» («estamos poniendo la mesa»).',
                },
                {
                  prompt: '«Además, mi padre ___ cocinado un pastel de chocolate...»',
                  options: ['ha', 'han', 'he', 'va'],
                  correctIndex: 0,
                  grammarTag: 'Presens perfektum',
                  explanation: '«Mi padre» er 3. person entall -> hjelpeverbet i presens perfektum blir «ha» («ha cocinado»).',
                },
                {
                  prompt: '«...un pastel de chocolate ___ todos los invitados.» (til / for)',
                  options: ['para', 'por', 'entre', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Mottaker («til alle gjestene») uttrykkes alltid med «para».',
                },
                {
                  prompt: '«Mañana por la mañana nosotros ___ a caminar por las montañas...»',
                  options: ['vamos', 'van', 'voy', 'hemos'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Fremtidsplan for «nosotros» («vi skal gå») uttrykkes med «vamos a + infinitiv».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Skriftlig produksjon (120–180 ord)',
              prompt:
                'Skriv en tekst eller e-post (120–180 ord) til Mateo i Cusco om en viktig feiring eller tradisjon i familien din eller i Norge (for eksempel 17. mai, jul eller en stor bursdag). Beskriv hvordan dere vanligvis feirer, fortell om en feiring du har vært med på i år, og skriv hva du skal gjøre neste høytid eller familiefeiring.',
              targetMin: 120,
              targetMax: 180,
              outline: [
                '1. Hilsen til Mateo og kort presentasjon av en viktig norsk eller familiær feiring.',
                '2. Hvordan dere vanligvis feirer (klær, mat, aktiviteter i presens).',
                '3. En konkret feiring du har vært med på i år (presens perfektum).',
                '4. En plan for neste familiefeiring (voy a / vamos a + infinitiv) og spørsmål tilbake.',
              ],
              phraseBank: [
                '¡Hola, Mateo! Qué bonita la fiesta de tu abuela en Cusco.',
                'Mi fiesta favorita del año es...',
                'Ese día siempre llevamos... y comemos...',
                'En casa de mis abuelos hay...',
                'Este año he participado en...',
                'Además, hemos preparado... y hemos sacado fotos.',
                'El próximo mes vamos a celebrar...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg beskriver en norsk eller familiær tradisjon, en feiring i år og en plan for neste feiring innenfor 120–180 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har vennlig brevform, tydelig sammenheng og bindeord som además, porque og donde.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker varierte ord om familie, mat, klær og tradisjoner uten unødvendige gjentakelser.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker presens, presens perfektum, gerundium, hay og enkel fremtid (ir a + infinitiv) riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel',
                  text: 'Hola Mateo. En Noruega celebramos la Navidad en diciembre. Comemos comida buena con la familia y abrimos regalos. En mayo celebramos el día nacional. Es muy bonito. Adiós.',
                  comment:
                    'Forståelig, men altfor kort (28 ord), lite detaljert om tradisjoner og mangler presens perfektum og fremtidsplan.',
                },
                {
                  grade: 'Utdypet eksempel',
                  text: '¡Hola, Mateo! Qué bonita la fiesta de cumpleaños de tu abuela en Cusco. En Noruega también tenemos celebraciones muy importantes con la familia y los amigos. Mi fiesta favorita del año es el diecisiete de mayo, el Día Nacional de Noruega. Ese día llevamos ropa tradicional o elegante, caminamos en el desfile por la mañana y comemos muchos helados y salchichas con nuestros amigos. Además, en diciembre siempre celebramos la Navidad en casa de mis abuelos, donde hay velas, música tranquila y comida típica noruega. Este año he participado en el cumpleaños de mi prima mayor: hemos preparado una tarta de fresas, hemos sacado muchas fotos y hemos jugado a juegos de mesa toda la tarde. Ahora estoy buscando un regalo pequeño para el cumpleaños de mi padre. El próximo mes vamos a cenar todos juntos en un restaurante cerca del puerto para celebrarlo. ¿Cuál es tu fiesta favorita en Perú? ¡Un saludo!',
                  comment:
                    'Solid svar (153 ord): levende beskrivelse av norske tradisjoner som 17. mai og jul, sikker bruk av hay, presens perfektum, gerundium og enkel fremtid, med personlig spørsmål tilbake.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om tradisjoner, familiefeiringer og hva som skaper fellesskap mellom generasjoner.',
              questions: [
                {
                  es: '¿Cuál es tu fiesta o tradición favorita en Noruega y cómo la celebras?',
                  no: 'Hva er din favorittfeiring eller tradisjon i Norge, og hvordan feirer du den?',
                  tipEs:
                    'Mi fiesta favorita es el diecisiete de mayo porque salimos con amigos, vemos el desfile, llevamos ropa bonita y comemos helados.',
                  audioSrc: null,
                },
                {
                  es: '¿Por qué es importante pasar tiempo con los abuelos y el resto de la familia?',
                  no: 'Hvorfor er det viktig å tilbringe tid med besteforeldre og resten av familien?',
                  tipEs:
                    'Porque aprendemos historias de su vida, compartimos tradiciones y disfrutamos de momentos tranquilos juntos.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué comida o bebida típica hay en una celebración familiar en tu casa?',
                  no: 'Hvilken typisk mat eller drikke er det i en familiefeiring hjemme hos deg?',
                  tipEs:
                    'Normalmente hay tarta casera, fruta fresca, café para los adultos y una cena especial que preparamos entre todos.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Cómo celebras las fiestas importantes con tu familia o amigos?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkle setninger i presens uten konkrete detaljer',
                  spanish:
                    'Celebro las fiestas en casa con mi familia. Comemos buena comida y hablamos mucho. Me gusta la Navidad.',
                  norwegianWhy:
                    'Forståelig, men svært kort og generelt, uten konkrete tradisjoner, nylig feiring eller plan fremover.',
                  highlights: ['Enkel presens', 'Få detaljer', 'Ingen bindeord eller fremtidsplan'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelig beskrivelse med norsk tradisjon og presens perfektum',
                  spanish:
                    'En mi familia las fiestas siempre son momentos alegres con mucha comida y música. Por ejemplo, el diecisiete de mayo caminamos en el desfile y comemos helados con amigos. Este año hemos celebrado el cumpleaños de mi abuelo en el jardín y hemos sacado muchas fotos juntos.',
                  norwegianWhy:
                    'Gir konkrete detaljer fra 17. mai og familiefeiring, bruker por ejemplo og kombinerer presens med presens perfektum (hemos celebrado, hemos sacado).',
                  highlights: ['Konkret norsk tradisjon', 'Presens + perfektum', 'Naturlige detaljer'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Rikt A1–A2-svar med sammenligning, fire uttrykksformer og varme',
                  spanish:
                    'Para mí, las fiestas familiares son muy importantes porque nos reúnen a varias generaciones alrededor de la mesa. En Noruega, durante la Navidad siempre vamos a casa de mis abuelos, donde hay velas, canciones y comida tradicional. Además, este año he participado en el cumpleaños de mi prima y hemos preparado una tarta casera entre todos. Ahora estoy buscando un regalo especial para mi padre, porque el próximo mes vamos a celebrar su cumpleaños en un restaurante cerca del mar. Aunque las tradiciones cambian según el país, creo que estar juntos es lo más importante.',
                  norwegianWhy:
                    'Kombinerer presens, hay, presens perfektum, gerundium (estoy buscando) og enkel fremtid (vamos a celebrar), bundet sammen med porque, además og aunque.',
                  highlights: ['Fire tider/uttrykk + hay', 'Sterke bindeord (aunque / además)', 'Reflektert avslutning'],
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
          'Tilpasset Spansk nivå II på videregående (fagkode FSP6222): Del 1A med autentisk leseforståelse, Del 1B med grammatikk i sammenhengende luketekster (artikler, preposisjoner, presens, ir a + infinitiv, preteritum, imperfektum, enkel kondisjonalis, objektspronomen og nøytralt lo), Del 2A kortsvarsmelding (60–100 ord), Del 2B langsvar (150–200 ord) og muntlig samtale.',
        tensesRuleTitle: 'Nivåmål for Spansk II (A2)',
        tensesRuleBody:
          'På nivå II skal du velge riktig artikkel og determinativ, bruke presens, enkel fremtid (ir a + infinitiv), preteritum (indefinido), imperfektum og enkel kondisjonalis (condicional simple, f.eks. me gustaría, sería, viajaría), samt direkte og indirekte objektspronomen (te escribo, te recomiendo, gracias por escribirme), nøytralt lo (lo mejor, lo peor, lo más importante, lo bueno es) og enkle faste meldingsfraser (Espero que estés bien).',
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
              examNote:
                'Om Udir-eksamen (FSP6222): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse i kontekst, bl.a. flervalg og utfylling) og Del 2 (sensorvurdert skriving med kortsvar og langsvar). Denne sammenhengende luketeksten trener språklig presisjon på A2-nivå uten isolert pugg.',
              instruction: 'Les den sammenhengende teksten og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Un fin de semana sin móvil',
              clozeText:
                'Cuando yo [[1]] (tener) catorce años, pasaba mucho tiempo en el parque sin teléfono. El sábado pasado [[2]] (decidir) hacer [[3]] experimento sencillo en casa: dejé el móvil en la cocina y salí [[4]] mis amigos al cine. [[5]] mejor de aquella tarde fue poder hablar sin interrupciones. Ahora yo [[6]] (leer) más libros antes de dormir y a ti [[7]] recomiendo probar lo mismo antes de un examen. El próximo domingo [[8]] a repetir esta pausa [[9]] descansar bien. También me [[10]] (gustar) organizar un día sin pantallas con toda la clase.',
              questions: [
                {
                  prompt: '«Cuando yo ___ catorce años, pasaba mucho tiempo...»',
                  options: ['tenía', 'tuve', 'tengo', 'tendría'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Alder og bakgrunnsbeskrivelse i fortid står i imperfektum: «tenía».',
                },
                {
                  prompt: '«El sábado pasado ___ hacer...» (avsluttet enkelthendelse)',
                  options: ['decidí', 'decidía', 'decido', 'decidiría'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: '«El sábado pasado» markerer et avsluttet tidspunkt i fortid -> preteritum «decidí».',
                },
                {
                  prompt: '«...hacer ___ experimento sencillo en casa...» (ubestemt artikkel)',
                  options: ['un', 'una', 'el', 'unos'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Experimento» er hankjønn entall og introduseres for første gang -> «un».',
                },
                {
                  prompt: '«...y salí ___ mis amigos al cine.»',
                  options: ['con', 'por', 'para', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: '«Sammen med» vennene mine uttrykkes med preposisjonen «con».',
                },
                {
                  prompt: '«___ mejor de aquella tarde fue poder hablar sin interrupciones.» (det beste)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: 'Foran adjektiv som beskriver noe generelt («det beste») brukes nøytralt «lo»: «Lo mejor».',
                },
                {
                  prompt: '«Ahora yo ___ más libros antes de dormir...»',
                  options: ['leo', 'leí', 'leía', 'leería'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Ahora» viser til hva som skjer i nåtid -> presens 1. person entall «leo».',
                },
                {
                  prompt: '«...y a ti ___ recomiendo probar lo mismo...» (deg, indirekte objekt)',
                  options: ['te', 'ti', 'lo', 'le'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: '«Jeg anbefaler deg» bruker indirekte objektspronomen foran det bøyde verbet: «te recomiendo».',
                },
                {
                  prompt: '«El próximo domingo ___ a repetir esta pausa...»',
                  options: ['voy', 'fui', 'iba', 'he'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Nær fremtidsplan for «yo» uttrykkes med «voy a + infinitiv».',
                },
                {
                  prompt: '«...esta pausa ___ descansar bien.»',
                  options: ['para', 'por', 'de', 'entre'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Formål eller hensikt («for å hvile godt») bruker «para» + infinitiv.',
                },
                {
                  prompt: '«También me ___ organizar un día sin pantallas...» (jeg ville likt)',
                  options: ['gustaría', 'gustó', 'gustaba', 'gustaron'],
                  correctIndex: 0,
                  grammarTag: 'Kondisjonalis',
                  explanation: 'Høflig ønske eller hypotetisk idé («jeg ville likt») bruker condicional simple: «me gustaría».',
                },
              ],
            },
            shortWritingTask: {
              title: 'Del 2A: Kortsvarsoppgave – Melding til en spansk venn (60–100 ord)',
              examNote:
                'På skriftlig eksamen i Spansk II er melding eller svar til en venn typisk en kortsvarsoppgave (samhandling), mens lengre tekster kommer i Del 2B.',
              prompt:
                'Din spanske venn Mateo sendte deg en melding og spurte hvordan du unngår å bli distrahert av mobilen før prøver. Skriv et vennlig svar (60–100 ord): takk for meldingen, fortell ett konkret råd som virket for deg forrige uke, si hva som er det beste med mobilpauser, og hva du ville gjort eller skal gjøre før neste prøve.',
              targetMin: 60,
              targetMax: 100,
              outline: [
                '1. Vennlig åpning med fast meldingsfrase (¡Hola, Mateo! Gracias por escribirme. Espero que estés bien.).',
                '2. Kort råd med objektspronomen (te escribo / te recomiendo) og ett eksempel i fortid (preteritum).',
                '3. Vurdering med nøytralt lo (lo mejor / lo más importante / lo bueno es).',
                '4. Avslutning med ønske eller plan (me gustaría / voy a + infinitiv) og hilsen.',
              ],
              phraseBank: [
                '¡Hola, Mateo! Gracias por escribirme.',
                'Espero que estés bien.',
                'Te escribo para contarte qué hago antes de un examen.',
                'Te recomiendo dejar el móvil en otra habitación.',
                'Lo mejor es que duermes y te concentras mucho más.',
                'La semana pasada lo probé y funcionó muy bien.',
                'Me gustaría estudiar sin distracciones esta semana.',
                'Un abrazo,',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg svarer direkte på Mateos spørsmål med et konkret råd og holder meg innenfor 60–100 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Meldingen har naturlig åpning og avslutning og føles som et ekte svar til en venn.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker faste meldingsfraser (Gracias por escribirme, Espero que estés bien) og nøytralt lo (lo mejor, lo más importante).',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker objektspronomen (te recomiendo, lo probé), preteritum og enkel fremtid eller kondisjonalis riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Hola Mateo, gracias por tu mensaje. Yo también uso mucho el móvil. Antes de un examen pongo el móvil en mi mochila. Es bueno para estudiar. Adiós.',
                  comment: 'Forståelig svar, men for kort (27 ord) og mangler konkrete råd med objektspronomen, nøytralt lo og fortid/kondisjonalis.',
                },
                {
                  grade: 'Utdypet eksempel (full A2 kortsvarslengde)',
                  text: '¡Hola, Mateo! Gracias por escribirme. Espero que estés bien. Te escribo rápido porque yo tenía el mismo problema hace poco. La semana pasada apagué las notificaciones y dejé el teléfono en la cocina mientras estudiaba. Te recomiendo probarlo, porque lo mejor es que terminas los deberes mucho antes. Para mí, lo más importante es descansar bien por la noche. Antes del próximo examen voy a hacer lo mismo y me gustaría leer menos mensajes tarde. ¡Mucho ánimo! Un abrazo, Nora',
                  grammarHighlights: [
                    { category: 'Objektspronomen & meldingsfraser', examples: 'escribirme, te escribo, te recomiendo probarlo / Espero que estés bien' },
                    { category: 'Nøytralt lo', examples: 'lo mejor, lo más importante' },
                    { category: 'Preteritum, ir a & kondisjonalis', examples: 'apagué, dejé / voy a hacer / me gustaría' },
                  ],
                  comment:
                    'Full kortsvarslengde (80 ord): personlig og naturlig melding som svarer på alt, med objektspronomen, nøytralt lo, preteritum, ir a + infinitiv og enkel kondisjonalis.',
                },
              ],
            },
            writingTask: {
              title: 'Del 2B: Langsvar (150–200 ord)',
              prompt:
                'Skriv et blogginnlegg eller en kort meningstekst (150–200 ord) om mobilbruk og sosiale medier i hverdagen. Fortell hvordan du brukte mobilen før, hva du gjorde i en konkret situasjon nylig, drøft kort fordeler og ulemper (gjerne med nøytralt lo), og fortell hva du skal gjøre eller ville gjort for å få en bedre digital balanse.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Åpning: Innledning om hvor mye unge bruker mobilen i dag.',
                '2. Tilbakeblikk: Hva du pleide å gjøre før (imperfektum) og én konkret opplevelse nylig (preteritum).',
                '3. Meninger: Fordeler og ulemper med nøytralt lo (lo bueno es / lo peor es) og bindeord (por un lado / por otro lado).',
                '4. Avslutning: Konkret plan (voy a + infinitiv) og et ønske eller råd i kondisjonalis (me gustaría / sería bueno).',
              ],
              phraseBank: [
                '¡Hola, amigos! Hoy quiero hablar sobre...',
                'Cuando tenía trece años, yo...',
                'El mes pasado decidí...',
                'Lo bueno es que el móvil nos ayuda a...',
                'Lo peor es que muchas veces perdemos tiempo.',
                'Por un lado, ... / Por otro lado, ...',
                'La próxima semana voy a...',
                'En mi opinión, sería mejor...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg dekker alle punktene (før, nå, fordel/ulempe og fremtidsplan) og holder meg innenfor 150–200 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har klare avsnitt, god bloggtone og bindeord som por un lado, por otro lado og sin embargo.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker varierte hverdags- og medieord, inkludert nøytralt lo (lo bueno, lo peor, lo más importante).',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg kombinerer presens, ir a + infinitiv, preteritum, imperfektum, enkel kondisjonalis og objektspronomen på en sikker måte.',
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
                  text: '¡Hola a todos! Hoy quiero escribir sobre nuestras costumbres con el teléfono móvil. Cuando yo tenía trece años, no usaba redes sociales todos los días y pasaba las tardes jugando al fútbol o hablando con mis amigos en el barrio. Sin embargo, el año pasado descargué varias aplicaciones populares y empecé a mirar la pantalla antes de dormir.\n\nPor un lado, lo bueno es que el móvil tiene muchas ventajas prácticas: podemos mandar mensajes rápidos a nuestra familia, escuchar música en español y aprender cosas nuevas. Por otro lado, lo peor es que las notificaciones constantes nos distraen mucho cuando hacemos los deberes. El mes pasado probé algo distinto: apagué las notificaciones durante una semana y dejé el cargador en la cocina. Los primeros días fueron difíciles, pero dormí mejor y me concentré más en clase.\n\nAhora uso el móvil con más calma. La próxima semana voy a proponer a mis amigos una tarde sin pantallas, porque en mi opinión sería genial pasar más tiempo juntos sin mirar el teléfono. ¿Y vosotros? ¿Cómo lo hacéis?',
                  grammarHighlights: [
                    { category: 'Imperfektum & Preteritum', examples: 'tenía, usaba, pasaba / descargué, empecé, probé, apagué, dejé, dormí' },
                    { category: 'Nøytralt lo & Objektspronomen', examples: 'lo bueno es, lo peor es / nos distraen, lo hacéis' },
                    { category: 'Ir a + inf. & Kondisjonalis', examples: 'voy a proponer / sería genial' },
                  ],
                  comment:
                    'Full Spansk II-lengde (175 ord): naturlig bloggtone, tydelig kontrast mellom imperfektum og preteritum, nøytralt lo, objektspronomen, ir a + infinitiv og enkel kondisjonalis.',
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
                    'Lo bueno es que podemos hablar con amigos y practicar español, pero lo peor es la distracción y dormir menos.',
                  audioSrc: null,
                },
                {
                  es: '¿Cambiaste alguna vez tus hábitos digitales? ¿Qué hiciste?',
                  no: 'Har du noen gang endret egne digitale vaner? Hva gjorde du?',
                  tipEs:
                    'Sí, el mes pasado apagué las notificaciones antes de un examen y estudié mucho mejor. Te recomiendo probarlo.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Qué ventajas y desventajas tiene el móvil en la vida de los jóvenes?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Kort mening i presens uten erfaring eller nyansering',
                  spanish:
                    'El móvil es bueno para hablar con amigos y escuchar música. Pero a veces es malo porque pierdes tiempo.',
                  norwegianWhy:
                    'Greit hovedpoeng, men svært generelt. Mangler både fortidserfaring, nøytralt lo og konkret fremtidsplan.',
                  highlights: ['Kun presens', 'Enkle adjektiver (bueno / malo)', 'Mangler personlig eksempel'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelig tosidig vurdering med nøytralt lo og preteritum',
                  spanish:
                    'Por un lado, lo bueno es que el móvil nos ayuda a comunicarnos rápido y practicar español. Por otro lado, lo peor es que las notificaciones nos distraen mucho antes de dormir. La semana pasada apagué las notificaciones durante tres días y me concentré mucho mejor en clase.',
                  norwegianWhy:
                    'Bruker por un lado / por otro lado, nøytralt lo (lo bueno, lo peor), objektspronomen (nos ayuda, nos distraen) og en konkret erfaring i preteritum (apagué, me concentré).',
                  highlights: ['Nøytralt lo + bindeord', 'Objektspronomen i kontekst', 'Konkret eksempel i preteritum'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Sikker A2-bredde med fortidskontrast, kondisjonalis og råd',
                  spanish:
                    'Cuando tenía trece años, pasaba las tardes en el parque sin mirar ninguna pantalla, pero el año pasado empecé a usar varias redes sociales cada noche. Por un lado, lo bueno es que podemos hablar con amigos de otros países y aprender cosas nuevas. Sin embargo, lo más importante es mantener el equilibrio: el mes pasado dejé el cargador en la cocina y dormí muchísimo mejor. Te recomiendo probarlo antes de tu próximo examen. La próxima semana voy a proponer una tarde sin pantallas, porque en mi opinión sería genial pasar más tiempo juntos.',
                  norwegianWhy:
                    'Treffer hele A2-spekteret på Spansk II: imperfektum vs. preteritum (tenía/pasaba vs. empecé/dejé/dormí), nøytralt lo, objektspronomen (te recomiendo probarlo), ir a + infinitiv og enkel kondisjonalis (sería genial).',
                  highlights: ['Imperfektum vs. preteritum', 'Nøytralt lo + objektspronomen', 'Ir a + enkel kondisjonalis'],
                },
              ],
            },
          },
          {
            id: 'vgs2-reiseliv-miljo',
            title: 'Sett 2: Å reise mer miljøvennlig og bærekraft',
            themeBadge: 'Reise og bærekraft (A2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (A2)',
              instruction: 'Les reisehistorien fra Andalucía om miljøvennlig reising og svar på alle fem spørsmålene.',
              textTitle: 'Un viaje sostenible en tren por Andalucía',
              text: 'Cuando era niño, mi familia siempre viajaba en avión a la costa en julio porque nos parecía la opción más rápida. Sin embargo, el verano pasado decidimos probar una ruta distinta y más ecológica por el sur de España. Tomamos el tren desde Madrid hasta Córdoba y después continuamos hacia Granada. En el tren tuvimos tiempo para leer, mirar las montañas por la ventana y hablar con otros pasajeros españoles. Lo mejor del viaje fue llegar directamente al centro de cada ciudad sin largas colas en el aeropuerto. En Córdoba caminamos por calles estrechas con flores, compramos fruta en un mercado local y comimos salmorejo en una plaza tranquila. Como viajamos en septiembre, la ciudad no estaba llena de turistas y los precios eran más bajos. Ahora creemos que viajar en tren es más cómodo y contamina menos que volar distancias cortas. El próximo verano vamos a visitar Sevilla de la misma manera, y me gustaría pasar también unos días en un pueblo pequeño de la sierra.',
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
                  prompt: 'Hva syntes fortelleren var det beste med togreisen?',
                  options: [
                    'Å komme rett til sentrum av hver by uten lange flyplasskøer.',
                    'At togbillettene alltid var helt gratis for barn.',
                    'At toget kjørte raskere enn et fly.',
                    'At de slapp å gå ut av toget i Córdoba.',
                  ],
                  correctIndex: 0,
                  explanation: '«Lo mejor del viaje fue llegar directamente al centro de cada ciudad sin largas colas en el aeropuerto».',
                },
                {
                  prompt: 'Hva gjorde de på toget og i Córdoba?',
                  options: [
                    'De leste, så på fjellene, gikk i trange gater og handlet på et lokalt marked.',
                    'De sov hele veien og spiste bare på et stort flyplasshotell.',
                    'De hadde nettmøte med skolen hver ettermiddag.',
                    'De leide bil for å kjøre raskest mulig til stranden.',
                  ],
                  correctIndex: 0,
                  explanation: 'De leste, så på fjellene, snakket med passasjerer, gikk i gater med blomster og kjøpte frukt på et lokalt marked.',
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
                  prompt: 'Hva skal familien gjøre neste sommer, og hva ønsker fortelleren i tillegg?',
                  options: [
                    'Besøke Sevilla med tog, og fortelleren kunne også tenke seg noen dager i en liten fjellandsby.',
                    'Fly tilbake til den samme stranden som før.',
                    'Reise på vinterferie til Madrid alene.',
                    'Ta cruiseskip langs hele kysten.',
                  ],
                  correctIndex: 0,
                  explanation: '«vamos a visitar Sevilla de la misma manera, y me gustaría pasar también unos días en un pueblo pequeño de la sierra».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              examNote:
                'Om Udir-eksamen (FSP6222): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse i kontekst, bl.a. flervalg og utfylling) og Del 2 (sensorvurdert skriving med kortsvar og langsvar). Denne sammenhengende luketeksten trener språklig presisjon på A2-nivå uten isolert pugg.',
              instruction: 'Les den sammenhengende teksten om bærekraftig ferie og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Vacaciones más sostenibles',
              clozeText:
                'Antes, [[1]] vacaciones de verano siempre eran iguales para nosotros: [[2]] (ir) al mismo hotel cerca del aeropuerto. El año pasado [[3]] familia decidió cambiar de plan. Nosotros [[4]] (elegir) viajar [[5]] tren por el norte de España. [[6]] bueno es que conoces pueblos pequeños y contaminas mucho menos. Si buscas una ruta tranquila, yo [[7]] recomiendo visitar Asturias en septiembre. El mes que viene [[8]] a organizar otra ruta ecológica hacia Salamanca, y a mí también me [[9]] (gustar) alquilar una bicicleta para explorar [[10]] naturaleza local.',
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
                  options: ['íbamos', 'fuimos', 'vamos', 'iríamos'],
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
                  prompt: '«___ bueno es que conoces pueblos pequeños...» (det gode er at)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: '«Det gode er at...» uttrykkes med nøytralt «lo» + hankjønn entall adjektiv: «Lo bueno es que».',
                },
                {
                  prompt: '«...yo ___ recomiendo visitar Asturias en septiembre.» (deg, indirekte objekt)',
                  options: ['te', 'ti', 'lo', 'la'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: '«Jeg anbefaler deg» bruker indirekte objektspronomen «te» foran det bøyde verbet: «te recomiendo».',
                },
                {
                  prompt: '«El mes que viene ___ a organizar otra ruta ecológica...»',
                  options: ['vamos', 'fuimos', 'íbamos', 'hemos'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Fremtidsplan for «vi» uttrykkes med «vamos a + infinitiv».',
                },
                {
                  prompt: '«...a mí también me ___ alquilar una bicicleta...» (jeg ville likt)',
                  options: ['gustaría', 'gustó', 'gustaba', 'gustaron'],
                  correctIndex: 0,
                  grammarTag: 'Kondisjonalis',
                  explanation: 'Et ønske om hva man gjerne ville gjort uttrykkes med condicional simple: «me gustaría».',
                },
                {
                  prompt: '«...para explorar ___ naturaleza local.»',
                  options: ['la', 'el', 'las', 'un'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Naturaleza» er hunkjønn entall og tar bestemt artikkel «la».',
                },
              ],
            },
            shortWritingTask: {
              title: 'Del 2A: Kortsvarsoppgave – Melding om miljøvennlig reise (60–100 ord)',
              examNote:
                'Passer rett inn i temaet miljøvennlig reising og bærekraft (f.eks. Encuentros 2): øv på en kort, naturlig svarmelding med objektspronomen, nøytralt lo og kondisjonalis.',
              prompt:
                'Din spanske venninne Lucía skal besøke Norge i sommer og sendte deg en melding fordi hun vil reise mer miljøvennlig. Skriv en svarmelding (60–100 ord): takk for meldingen og hils hyggelig, anbefal konkret transport eller et sted å besøke, si hva som er det beste eller viktigste med å reise bærekraftig, og fortell hva dere skal gjøre eller hva du ville likt å vise henne.',
              targetMin: 60,
              targetMax: 100,
              outline: [
                '1. Åpning med fast meldingsfrase (¡Hola, Lucía! Gracias por escribirme. Espero que estés bien.).',
                '2. Anbefaling med objektspronomen (te escribo / te recomiendo viajar en tren / visitarlo).',
                '3. Bærekraftspoeng med nøytralt lo (lo mejor / lo bueno es / lo más importante).',
                '4. Plan eller ønske (voy a / me gustaría enseñarte...) og vennlig hilsen.',
              ],
              phraseBank: [
                '¡Hola, Lucía! Gracias por escribirme.',
                'Espero que estés bien.',
                'Te escribo porque me alegra mucho tu visita.',
                'Te recomiendo viajar en tren por Noruega.',
                'Lo mejor es el paisaje y que contamina mucho menos.',
                'Lo más importante es respetar la naturaleza.',
                'Me gustaría enseñarte mi ciudad y un fiordo cercano.',
                '¡Nos vemos pronto! Un abrazo,',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg svarer Lucía med minst ett konkret miljøvennlig reiseråd og en plan for besøket innenfor 60–100 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Meldingen har varm, personlig åpning og avslutning som passer mellom venner.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker faste meldingsfraser (Gracias por escribirme, Espero que estés bien), reiseord og nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker objektspronomen (te recomiendo, enseñarte), enkel kondisjonalis (me gustaría) og ir a + infinitiv riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Hola Lucía, qué bien que vienes a Noruega. Puedes tomar el tren en Bergen. El tren es bueno para el medio ambiente. Vamos a caminar mucho. Hasta pronto.',
                  comment: 'Hyggelig tone, men for kort (28 ord) og mangler objektspronomen, nøytralt lo og kondisjonalis.',
                },
                {
                  grade: 'Utdypet eksempel (full A2 kortsvarslengde)',
                  text: '¡Hola, Lucía! Gracias por escribirme. Espero que estés bien. ¡Qué alegría saber que vienes a Noruega este verano! Te escribo para darte unas ideas ecológicas. Te recomiendo viajar en tren desde Oslo hasta Bergen: el año pasado lo hice con mi familia y fue increíble. Lo mejor es que ves montañas y fiordos preciosos sin contaminar tanto como el avión. Para mí, lo más importante es disfrutar sin prisa. Cuando llegues, vamos a ir en bicicleta al puerto y me gustaría enseñarte mi café favorito. ¡Un abrazo fuerte! Sara',
                  grammarHighlights: [
                    { category: 'Objektspronomen & meldingsfraser', examples: 'escribirme, te escribo, darte, te recomiendo, lo hice, enseñarte / Espero que estés bien' },
                    { category: 'Nøytralt lo', examples: 'Lo mejor, lo más importante' },
                    { category: 'Preteritum, ir a & kondisjonalis', examples: 'hice, fue / vamos a ir / me gustaría' },
                  ],
                  comment:
                    'Full kortsvarslengde (89 ord): treffer alt i oppgaven med objektspronomen (både foran verb og på infinitiv), nøytralt lo, preteritum, ir a og enkel kondisjonalis.',
                },
              ],
            },
            writingTask: {
              title: 'Del 2B: Langsvar (150–200 ord)',
              prompt:
                'Skriv et blogginnlegg eller en meningstekst (150–200 ord) om hvordan ungdom og familier kan reise mer miljøvennlig og bærekraftig. Fortell om en reise du gjorde tidligere, vurder hva som er det beste og det mest utfordrende med å reise grønnere, og beskriv hva du skal gjøre eller ville valgt på din neste ferie.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Åpning: Innledning om hvorfor miljøvennlig reising er et viktig tema i dag.',
                '2. Tidligere erfaring: Beskriv kort hvordan dere reiste før (imperfektum) og én konkret tur (preteritum).',
                '3. Mening og drøfting: Bruk nøytralt lo (lo mejor / lo bueno es / lo peor) og bindeord (por un lado / por otro lado).',
                '4. Fremtidsplan og ønske: Kombiner ir a + infinitiv og enkel kondisjonalis (voy a / me gustaría / elegiría).',
              ],
              phraseBank: [
                'Hoy en día muchas personas buscan viajar de forma más sostenible.',
                'Antes, mi familia siempre viajaba...',
                'El verano pasado fuimos en tren a...',
                'Lo bueno es que viajar en tren contamina menos.',
                'Lo más importante es apoyar a los negocios locales.',
                'Sin embargo, el avión es más rápido para distancias largas.',
                'El próximo verano voy a...',
                'En mi opinión, viajaría en tren por...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg forteller om en tidligere reise, drøfter bærekraftig reising og beskriver neste ferie innenfor 150–200 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har god avsnittsinndeling, naturlig åpning/avslutning og tydelige bindeord.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker relevante ord om bærekraft, transport, natur og lokal kultur, samt nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker presens, ir a + infinitiv, preteritum, imperfektum, enkel kondisjonalis og objektspronomen riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'El verano pasado fui a España con mi familia. Viajamos en avión y estuvimos en un hotel grande. Fue divertido, pero había mucha gente en la playa. Creo que es mejor viajar en tren para cuidar el planeta.',
                  comment: 'Grei start, men for kort og lite utviklet på detaljer, bærekraftsråd og fremtidsplaner.',
                },
                {
                  grade: 'Utdypet eksempel (full A2-lengde)',
                  text: 'Hoy en día cada vez más jóvenes piensan en cómo viajar de una manera más sostenible. Cuando era más pequeño, mi familia siempre iba en avión a la costa en julio. Todo era muy rápido, pero las playas estaban demasiado llenas y casi no conocíamos la cultura local.\n\nSin embargo, el verano pasado probamos una idea diferente y viajamos en tren por el sur de Noruega. Al principio pensaba que el viaje iba a ser lento, pero la verdad es que fue muy cómodo. Miramos montañas y lagos preciosos desde la ventana, comimos productos locales y paramos dos días en un pueblo pequeño junto al mar.\n\nPor un lado, lo bueno es que viajar en tren o en autobús contamina mucho menos y te permite disfrutar del camino. Por otro lado, lo peor es que a veces cuesta más dinero o requiere más tiempo. Aun así, lo más importante es tomar decisiones responsables. El próximo verano voy a visitar Valencia en tren desde Madrid, y también me gustaría alojarme en un hostal ecológico. ¿Tú qué elegirías?',
                  grammarHighlights: [
                    { category: 'Imperfektum & Preteritum', examples: 'era, iba, estaban, conocíamos, pensaba / probamos, viajamos, fue, miramos, comimos, paramos' },
                    { category: 'Nøytralt lo & Objektspronomen', examples: 'lo bueno es, lo peor es, lo más importante / te permite' },
                    { category: 'Ir a + inf. & Kondisjonalis', examples: 'voy a visitar / me gustaría, elegirías' },
                  ],
                  comment:
                    'Full Spansk II-lengde (176 ord): moden A2-tekst om bærekraftig reise med sikker veksling mellom imperfektum og preteritum, nøytralt lo, ir a + infinitiv og enkel kondisjonalis.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om hvordan ungdom kan reise på en mer miljøvennlig og bærekraftig måte.',
              questions: [
                {
                  es: '¿Prefieres viajar en tren, en autobús o en avión? ¿Por qué?',
                  no: 'Foretrekker du å reise med tog, buss eller fly? Hvorfor?',
                  tipEs:
                    'Prefiero viajar en tren para distancias cortas porque lo bueno es que ves el paisaje y contamina menos.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué hiciste en tus últimas vacaciones y qué te gustaría hacer el próximo verano?',
                  no: 'Hva gjorde du i din siste ferie, og hva ville du likt å gjøre neste sommer?',
                  tipEs:
                    'El verano pasado fui a la montaña con mi familia y caminamos mucho. El próximo verano voy a viajar en tren y me gustaría conocer un pueblo nuevo.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Cómo podemos viajar de una manera más sostenible?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkelt poeng uten fortidserfaring eller nyansering',
                  spanish:
                    'Podemos viajar en tren y en autobús. El avión contamina mucho. A mí me gusta la naturaleza y las ciudades pequeñas.',
                  norwegianWhy:
                    'Forståelig, men mangler sammenligning med tidligere reisevaner, konkrete begrunnelser og variasjon i tidsformer.',
                  highlights: ['Enkel presens', 'Ingen fortidskontrast', 'Få bindeord'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Kontrast mellom før og nå med nøytralt lo',
                  spanish:
                    'Antes mi familia siempre viajaba en avión a la costa en julio, pero el verano pasado fuimos en tren por el sur de Noruega. Lo bueno es que el tren contamina menos y ves paisajes muy bonitos desde la ventana. Sin embargo, a veces cuesta más dinero que volar.',
                  norwegianWhy:
                    'Viser klar kontrast mellom imperfektum (viajaba) og preteritum (fuimos), bruker nøytralt lo (Lo bueno es que) og veier inn en ulempe med sin embargo.',
                  highlights: ['Imperfektum + preteritum', 'Nøytralt lo', 'Fordel og ulempe'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Helhetlig A2-svar med konkrete råd, objektspronomen og kondisjonalis',
                  spanish:
                    'Cuando era niño, siempre íbamos al mismo hotel en julio y las playas estaban llenas de turistas. Sin embargo, el verano pasado probamos una ruta en tren y paramos en pueblos pequeños donde comimos productos locales. Por un lado, lo mejor es que disfrutas del camino y apoyas a la gente del lugar; por otro lado, lo peor es que el viaje dura un poco más. Si buscas una experiencia tranquila, te recomiendo visitar Asturias en septiembre. El próximo verano voy a viajar en tren a Valencia y me gustaría alquilar una bicicleta para explorar la costa.',
                  norwegianWhy:
                    'Kombinerer imperfektum og preteritum naturlig, løfter vurderingen med lo mejor / lo peor, bruker objektspronomen (te recomiendo) og avslutter med ir a + infinitiv og enkel kondisjonalis (me gustaría).',
                  highlights: ['Sikker fortidskontrast', 'Objektspronomen + nøytralt lo', 'Plan (voy a) + ønske (me gustaría)'],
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
              examNote:
                'Om Udir-eksamen (FSP6222): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse i kontekst, bl.a. flervalg og utfylling) og Del 2 (sensorvurdert skriving med kortsvar og langsvar). Denne sammenhengende luketeksten trener språklig presisjon på A2-nivå uten isolert pugg.',
              instruction: 'Les den sammenhengende teksten og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Mi nuevo horario de la tarde',
              clozeText:
                'El año pasado yo [[1]] (pasar) casi [[2]] los martes viendo la televisión después de clase. Pero en octubre [[3]] (empezar) a entrenar natación [[4]] el polideportivo del barrio. El entrenador [[5]] explicó todos los ejercicios aquel primer día y nos ayudó muchísimo. Hoy [[6]] (tener) mucha más energía para estudiar por la noche: [[7]] más importante para mí es organizar bien la semana. El mes próximo mi equipo [[8]] a participar en un torneo escolar, y a mí me [[9]] (encantar) ganar [[10]] primera medalla.',
              questions: [
                {
                  prompt: '«El año pasado yo ___ casi... viendo la televisión...» (gjentatt vane i fortid)',
                  options: ['pasaba', 'pasé', 'paso', 'pasaría'],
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
                  options: ['empecé', 'empezaba', 'empiezo', 'empezaría'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'En konkret begynnelse på et bestemt tidspunkt («en octubre») -> preteritum «empecé».',
                },
                {
                  prompt: '«...entrenar natación ___ el polideportivo del barrio.» (i/på)',
                  options: ['en', 'por', 'para', 'entre'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Sted hvor noe skjer («i idrettshallen») uttrykkes med «en».',
                },
                {
                  prompt: '«El entrenador ___ explicó todos los ejercicios aquel primer día...» (oss, indirekte objekt)',
                  options: ['nos', 'los', 'les', 'me'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: '«Treneren forklarte oss» (sammen med «y nos ayudó») krever indirekte objektspronomen «nos».',
                },
                {
                  prompt: '«Hoy ___ mucha más energía para estudiar...»',
                  options: ['tengo', 'tuve', 'tenía', 'tendría'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» viser til nåtidstilstanden for «yo» -> presens «tengo».',
                },
                {
                  prompt: '«___ más importante para mí es organizar bien la semana.» (det viktigste)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: '«Det viktigste» uttrykkes med nøytralt «lo» foran superlativ/adjektiv: «Lo más importante».',
                },
                {
                  prompt: '«El mes próximo mi equipo ___ a participar en un torneo escolar...»',
                  options: ['va', 'van', 'voy', 'fue'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: '«Mi equipo» er 3. person entall -> «va a participar».',
                },
                {
                  prompt: '«...y a mí me ___ ganar...» (jeg ville elsket)',
                  options: ['encantaría', 'encantó', 'encantaba', 'encantaron'],
                  correctIndex: 0,
                  grammarTag: 'Kondisjonalis',
                  explanation: 'Et sterkt ønske eller drøm («jeg ville elsket») uttrykkes med condicional simple: «me encantaría».',
                },
                {
                  prompt: '«...ganar ___ primera medalla.» (min)',
                  options: ['mi', 'mis', 'tu', 'su'],
                  correctIndex: 0,
                  grammarTag: 'Determinativ',
                  explanation: '«Primera medalla» er entall og eieren er «yo» («a mí») -> eiendomsordet «mi».',
                },
              ],
            },
            shortWritingTask: {
              title: 'Del 2A: Kortsvarsoppgave – Melding om helgejobb og fritid (60–100 ord)',
              examNote:
                'Kort samhandlingsoppgave (melding til en venn) som typisk inngår sammen med langsvaret på eksamen i Spansk II.',
              prompt:
                'Din spanske venn Diego skrev til deg og spurte om han bør ta en helgejobb på kafé mens han går på videregående. Skriv en svarmelding (60–100 ord): takk for meldingen og hils, gi ett konkret råd med begrunnelse, nevn hva som er det beste eller vanskeligste med å jobbe ved siden av skolen, og fortell hva du selv ville gjort eller skal gjøre dette halvåret.',
              targetMin: 60,
              targetMax: 100,
              outline: [
                '1. Åpning med fast meldingsfrase (¡Hola, Diego! Gracias por escribirme. Espero que estés bien.).',
                '2. Råd med objektspronomen (te escribo / te recomiendo probarlo) og kort erfaring.',
                '3. Vurdering med nøytralt lo (lo mejor / lo peor / lo más importante).',
                '4. Hva du ville gjort eller skal gjøre (yo trabajaría / voy a + infinitiv) og hilsen.',
              ],
              phraseBank: [
                '¡Hola, Diego! Gracias por escribirme.',
                'Espero que estés bien.',
                'Te escribo para darte mi opinión sobre el trabajo.',
                'Te recomiendo trabajar solo unas horas el sábado.',
                'Lo bueno es que ganas tu propio dinero.',
                'Lo más importante es tener tiempo para estudiar.',
                'En tu lugar, yo probaría un mes primero.',
                'Un abrazo,',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg gir Diego et tydelig og begrunnet råd om helgejobb innenfor 60–100 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Meldingen har naturlig hilsen, god flyt og personlig avslutning.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker meldingsfraser (Gracias por escribirme, Espero que estés bien) og nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker objektspronomen (te recomiendo, darte), fortid og enkel kondisjonalis eller ir a riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Hola Diego. Trabajar el sábado es bueno porque tienes dinero. Pero tienes que estudiar mucho para el instituto. Yo creo que puedes probar. Saludos.',
                  comment: 'For kort (24 ord) og mangler personlig meldingsåpning, objektspronomen, nøytralt lo og kondisjonalis.',
                },
                {
                  grade: 'Utdypet eksempel (full A2 kortsvarslengde)',
                  text: '¡Hola, Diego! Gracias por escribirme. Espero que estés bien. Te escribo porque el otoño pasado empecé a trabajar los sábados en una cafetería y me gustó mucho. Te recomiendo aceptar el trabajo si son pocas horas. Lo bueno es que ahorras dinero y conoces a gente nueva, aunque lo peor es levantarse temprano el fin de semana. En tu lugar, yo probaría un par de meses para ver cómo te sientes. Este semestre voy a seguir trabajando solo cinco horas a la semana. ¡Mucha suerte! Un abrazo, Emil',
                  grammarHighlights: [
                    { category: 'Objektspronomen & meldingsfraser', examples: 'escribirme, te escribo, me gustó, te recomiendo / Espero que estés bien' },
                    { category: 'Nøytralt lo', examples: 'Lo bueno es, lo peor es' },
                    { category: 'Preteritum, kondisjonalis & ir a', examples: 'empecé, gustó / probaría / voy a seguir' },
                  ],
                  comment:
                    'Full kortsvarslengde (88 ord): naturlig vennetone med konkrete råd, objektspronomen, nøytralt lo, preteritum, kondisjonalis og ir a + infinitiv.',
                },
              ],
            },
            writingTask: {
              title: 'Del 2B: Langsvar (150–200 ord)',
              prompt:
                'Drøft påstanden i en kort meningstekst eller et blogginnlegg (150–200 ord): «Es bueno para los jóvenes tener un trabajo de fin de semana durante el instituto.» Fortell hva du selv pleide å gjøre på fritiden før, beskriv én konkret erfaring fra jobb, trening eller frivillig arbeid, vurder både fordeler og ulemper (gjerne med nøytralt lo), og fortell om planene dine dette halvåret.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Innledning: Presenter påstanden og si kort hva du mener.',
                '2. Tidligere og nåværende vaner: Hvordan fritiden din var før (imperfektum) og én konkret erfaring (preteritum).',
                '3. Drøfting: Fordel og ulempe med nøytralt lo (lo mejor / lo peor / lo más importante).',
                '4. Fremtidsplan og avslutning: Kombiner ir a + infinitiv og enkel kondisjonalis (voy a / me gustaría / sería).',
              ],
              phraseBank: [
                'En mi opinión, trabajar los fines de semana...',
                'Cuando estaba en noveno curso, yo...',
                'El año pasado empecé a...',
                'Lo mejor es que ganas experiencia y dinero propio.',
                'Lo peor es que a veces te falta tiempo para descansar.',
                'Por un lado, ... / Por otro lado, ...',
                'Este semestre voy a...',
                'Me gustaría encontrar un buen equilibrio.',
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
                  detail: 'Jeg bruker presise ord om skole, arbeid, tid og fritid, inkludert nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker presens, enkel fremtid (ir a), preteritum, imperfektum, enkel kondisjonalis og objektspronomen riktig.',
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
                  text: 'En mi opinión, tener un trabajo de fin de semana durante el instituto es una buena idea, pero depende mucho de cuántas horas trabajas y de cómo organizas tus estudios.\n\nCuando yo estaba en noveno curso, tenía casi todas las tardes libres y pasaba mucho tiempo jugando a videojuegos con mis amigos. Sin embargo, el otoño pasado empecé a ayudar en una cafetería pequeña los sábados por la mañana. El primer día estuve bastante nervioso porque tenía que hablar con muchos clientes nuevos, pero mis compañeros me ayudaron mucho y fueron muy amables.\n\nPor un lado, lo mejor de trabajar es que te enseña a ser puntual, a comunicarte con gente diferente y a ahorrar dinero propio. Por otro lado, lo peor es que te cansas más y tienes menos tiempo para los deberes o para dormir bien. Para mí, lo más importante es mantener el equilibrio. Este semestre voy a ahorrar parte de mi sueldo para viajar a España en julio, y también me gustaría seguir entrenando dos días a la semana.',
                  grammarHighlights: [
                    { category: 'Imperfektum & Preteritum', examples: 'estaba, tenía, pasaba / empecé, estuve, ayudaron, fueron' },
                    { category: 'Nøytralt lo & Objektspronomen', examples: 'lo mejor, lo peor, lo más importante / me ayudaron, te enseña' },
                    { category: 'Ir a + inf. & Kondisjonalis', examples: 'voy a ahorrar / me gustaría seguir' },
                  ],
                  comment:
                    'Full Spansk II-lengde (173 ord): balansert meningstekst med sikker veksling mellom imperfektum og preteritum, nøytralt lo, objektspronomen, ir a + infinitiv og enkel kondisjonalis.',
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
                    'Lo más importante para mí es hacer los deberes por la tarde para tener el fin de semana libre con mis amigos y mi familia.',
                  audioSrc: null,
                },
                {
                  es: '¿Te gustaría tener un trabajo de fin de semana? ¿Por qué?',
                  no: 'Kunne du tenke deg å ha en helgejobb? Hvorfor?',
                  tipEs:
                    'Sí, me gustaría trabajar unas horas el sábado porque lo bueno es que ganas experiencia y ahorras dinero para viajar.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Es buena idea tener un trabajo de fin de semana durante el instituto?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Kort standpunkt uten drøfting eller tidsformskifte',
                  spanish:
                    'Sí, es una buena idea porque ganas dinero. Pero los exámenes son difíciles y necesitas descansar.',
                  norwegianWhy:
                    'Tydelig mening, men veldig kort og uten konkret fortidserfaring, nøytralt lo eller egen plan.',
                  highlights: ['Kort ja-svar', 'Kun presens', 'Mangler konkret eksempel'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Fordeler og ulemper med nøytralt lo og egen erfaring',
                  spanish:
                    'En mi opinión, depende de cuántas horas trabajas. Por un lado, lo bueno es que ahorras tu propio dinero y conoces a gente nueva. Por otro lado, lo peor es que tienes menos tiempo para los deberes. El otoño pasado empecé a ayudar en una cafetería y aprendí a organizar mejor mi semana.',
                  norwegianWhy:
                    'Nyanserer svaret med depende de, por un lado / por otro lado og nøytralt lo, og støtter poenget med preteritum (empecé, aprendí).',
                  highlights: ['Nyansert standpunkt', 'Nøytralt lo (lo bueno / lo peor)', 'Preteritum som bevis'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Modent A2-svar med imperfektum, preteritum, råd og kondisjonalis',
                  spanish:
                    'Cuando yo estaba en noveno curso, tenía todas las tardes libres y pasaba mucho tiempo viendo series. Sin embargo, el otoño pasado encontré un trabajo los sábados en una cafetería pequeña. El primer día estuve bastante nervioso, pero mis compañeros me ayudaron muchísimo. Por un lado, lo mejor es que ganas independencia; por otro lado, lo más importante es no descuidar los estudios. En tu lugar, yo probaría un par de meses con pocas horas. Este semestre voy a ahorrar parte de mi sueldo y me gustaría viajar a España en julio.',
                  norwegianWhy:
                    'Viser trygg A2-mestring: imperfektum (estaba, tenía, pasaba) mot preteritum (encontré, estuve, me ayudaron), objektspronomen, nøytralt lo, enkel kondisjonalis (probaría, me gustaría) og ir a + infinitiv.',
                  highlights: ['Imperfektum + preteritum', 'Objektspronomen + nøytralt lo', 'Råd i kondisjonalis + fremtidsplan'],
                },
              ],
            },
          },
          {
            id: 'vgs2-helse-matkultur',
            title: 'Sett 4: Matkultur, helse og gode vaner',
            themeBadge: 'Helse og livsstil (A2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (A2)',
              instruction: 'Les teksten om Elena i Bilbao som endret mat- og søvnvanene sine, og svar på alle fem spørsmålene.',
              textTitle: 'Cambiar de ritmo en Bilbao',
              text: 'Cuando Elena empezaba primero de bachillerato en Bilbao, casi nunca desayunaba bien antes de salir de casa. Por la mañana siempre tenía prisa, bebía solo un café rápido y compraba bollería industrial en el recreo. Además, se acostaba muy tarde mirando vídeos y al día siguiente se sentía cansada en todas las clases. Sin embargo, el otoño pasado su tía la invitó a un curso sencillo de cocina casera en el mercado de la Ribera. Allí Elena aprendió a preparar platos rápidos con verduras de temporada, legumbres y pescado fresco. Desde aquella semana cambió su rutina: empezó a llevar fruta y un bocadillo casero al instituto y dejó de usar pantallas media hora antes de dormir. Lo mejor del cambio fue notar que tenía más energía para entrenar natación por la tarde y concentrarse mejor antes de los exámenes. Ahora Elena cocina dos noches por semana para su familia. El próximo mes va a compartir sus recetas fáciles en la revista escolar, y le gustaría organizar un taller de cocina para otros jóvenes del barrio.',
              questions: [
                {
                  prompt: 'Hvordan var Elenas morgenvaner da hun startet på videregående?',
                  options: [
                    'Hun hadde det travelt, spiste nesten aldri skikkelig frokost og kjøpte bakervarer i friminuttet.',
                    'Hun laget alltid varm suppe og fersk frukt før skolen.',
                    'Hun trente svømming hver morgen før første time.',
                    'Hun spiste alltid frokost sammen med tanten sin på markedet.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Imperfektum beskriver vanene før: «casi nunca desayunaba bien... siempre tenía prisa, bebía solo un café rápido y compraba bollería industrial en el recreo».',
                },
                {
                  prompt: 'Hva fikk Elena til å endre vanene sine forrige høst?',
                  options: [
                    'Læreren hennes forbød kaffe på skolen.',
                    'Tanten inviterte henne på et enkelt matlagingskurs på La Ribera-markedet.',
                    'Hun begynte å jobbe på en restaurant i sentrum.',
                    'Familien flyttet til en gård utenfor Bilbao.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«el otoño pasado su tía la invitó a un curso sencillo de cocina casera en el mercado de la Ribera».',
                },
                {
                  prompt: 'Hvilken forandring gjorde Elena om kvelden etter kurset?',
                  options: [
                    'Hun sluttet å spise middag hjemme.',
                    'Hun la fra seg skjermer en halvtime før hun skulle sove.',
                    'Hun begynte å gjøre lekser sent om natta.',
                    'Hun trente svømming rett før leggetid.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«dejó de usar pantallas media hora antes de dormir».',
                },
                {
                  prompt: 'Hva syntes Elena var det beste med den nye rutinen?',
                  options: [
                    'At hun slapp å gå i kantinen i friminuttet.',
                    'At hun fikk mer energi til svømmetrening og klarte å konsentrere seg bedre før prøver.',
                    'At hun brukte mindre tid på å lese til eksamen.',
                    'At hun vant en kokkekonkurranse i Bilbao.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Lo mejor del cambio fue notar que tenía más energía para entrenar natación por la tarde y concentrarse mejor antes de los exámenes».',
                },
                {
                  prompt: 'Hva skal Elena gjøre neste måned, og hva kunne hun tenke seg i tillegg?',
                  options: [
                    'Dele enkle oppskrifter i skoleavisen, og hun kunne tenke seg å lage et matverksted for ungdom i nabolaget.',
                    'Reise på matkurs i Frankrike med klassen.',
                    'Åpne en egen bokhandel ved markedet.',
                    'Slutte med svømming for å lage mat hver dag.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«va a compartir sus recetas fáciles en la revista escolar, y le gustaría organizar un taller de cocina para otros jóvenes del barrio».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              examNote:
                'Om Udir-eksamen (FSP6222): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse i kontekst, bl.a. flervalg og utfylling) og Del 2 (sensorvurdert skriving med kortsvar og langsvar). Denne sammenhengende luketeksten trener språklig presisjon på A2-nivå uten isolert pugg.',
              instruction: 'Les den sammenhengende teksten om å lage mat hjemme og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Cocinar en casa cada semana',
              clozeText:
                'Cuando yo [[1]] (estar) en décimo curso, siempre comía comida rápida después de clase. El otoño pasado [[2]] (decidir) aprender a cocinar con mi madre [[3]] los domingos por la tarde. Al principio me parecía difícil, pero ella [[4]] ayudó paso a paso con recetas sencillas. [[5]] bueno es que ahora gasto menos dinero y como mucho más sano. Ahora yo [[6]] (preparar) [[7]] ensalada fresca casi todos los días [[8]] llevar al instituto. La próxima semana [[9]] a probar una receta nueva de sopa, y también me [[10]] (encantar) hacer un curso de cocina mediterránea.',
              questions: [
                {
                  prompt: '«Cuando yo ___ en décimo curso, siempre comía comida rápida...» (bakgrunn i fortid)',
                  options: ['estaba', 'estuve', 'estoy', 'estaría'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Bakgrunnstilstand i fortid («da jeg gikk i tiende») står i imperfektum: «estaba».',
                },
                {
                  prompt: '«El otoño pasado ___ aprender a cocinar con mi madre...» (avsluttet avgjørelse)',
                  options: ['decidí', 'decidía', 'decido', 'decidiría'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: '«El otoño pasado» angir et avsluttet tidspunkt i fortid -> preteritum «decidí».',
                },
                {
                  prompt: '«...cocinar con mi madre ___ los domingos por la tarde.» (alle)',
                  options: ['todos', 'todo', 'toda', 'todas'],
                  correctIndex: 0,
                  grammarTag: 'Determinativ',
                  explanation: '«Los domingos» er hankjønn flertall, så determinativet blir «todos» («todos los domingos»).',
                },
                {
                  prompt: '«...pero ella ___ ayudó paso a paso con recetas sencillas.» (meg)',
                  options: ['me', 'mi', 'te', 'lo'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: '«Hun hjalp meg» bruker objektspronomenet «me» foran det bøyde verbet: «me ayudó».',
                },
                {
                  prompt: '«___ bueno es que ahora gasto menos dinero...» (det gode er at)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: '«Det gode er at» uttrykkes alltid med nøytralt «lo» + hankjønn entall adjektiv: «Lo bueno es que».',
                },
                {
                  prompt: '«Ahora yo ___ ... ensalada fresca casi todos los días...» (nåtid)',
                  options: ['preparo', 'preparé', 'preparaba', 'prepararía'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Ahora» og nåværende vane for «yo» bruker presens 1. person entall: «preparo».',
                },
                {
                  prompt: '«...preparo ___ ensalada fresca casi todos los días...» (ubestemt artikkel)',
                  options: ['una', 'un', 'unos', 'el'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Ensalada» er hunkjønn entall og nevnes ubestemt -> «una».',
                },
                {
                  prompt: '«...ensalada fresca casi todos los días ___ llevar al instituto.» (for å)',
                  options: ['para', 'por', 'con', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Hensikt («for å ta med på skolen») uttrykkes med «para» + infinitiv.',
                },
                {
                  prompt: '«La próxima semana ___ a probar una receta nueva de sopa...» (jeg skal)',
                  options: ['voy', 'fui', 'iba', 'he'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Plan i nær fremtid for «yo» uttrykkes med «voy a + infinitiv».',
                },
                {
                  prompt: '«...y también me ___ hacer un curso de cocina mediterránea.» (jeg ville elsket)',
                  options: ['encantaría', 'encantó', 'encantaba', 'encanta'],
                  correctIndex: 0,
                  grammarTag: 'Kondisjonalis',
                  explanation: 'Et fremtidsønske («jeg ville elsket å ta et kurs») uttrykkes med condicional simple: «me encantaría».',
                },
              ],
            },
            shortWritingTask: {
              title: 'Del 2A: Kortsvarsoppgave – Melding om matvaner og energi før eksamen (60–100 ord)',
              examNote:
                'På skriftlig eksamen i Spansk II er svarmelding til en venn en typisk kortsvarsoppgave (samhandling) der du kombinerer faste meldingsfraser, objektspronomen, nøytralt lo og kondisjonalis.',
              prompt:
                'Din spanske venninne Sofía sendte deg en melding fordi hun føler seg sliten i travle prøveuker og spør om enkle tips til mat og energi. Skriv en vennlig svarmelding (60–100 ord): takk for meldingen og hils, fortell om én enkel endring som virket for deg, si hva som er det beste eller viktigste med gode vaner, og fortell hva du skal gjøre eller ville likt å gjøre denne uka.',
              targetMin: 60,
              targetMax: 100,
              outline: [
                '1. Åpning med fast meldingsfrase (¡Hola, Sofía! Gracias por escribirme. Espero que estés bien.).',
                '2. Kort råd med objektspronomen (te escribo / te recomiendo probarlo) og egen erfaring i fortid.',
                '3. Vurdering med nøytralt lo (lo mejor / lo más importante).',
                '4. Plan eller ønske (voy a / me gustaría + infinitiv) og varm avslutning.',
              ],
              phraseBank: [
                '¡Hola, Sofía! Gracias por escribirme.',
                'Espero que estés bien.',
                'Te escribo rápido porque yo también estaba cansada.',
                'Te recomiendo preparar el desayuno la noche anterior.',
                'Lo mejor es que tienes más energía toda la mañana.',
                'Para mí, lo más importante es dormir ocho horas.',
                'Esta semana voy a cocinar...',
                'Me gustaría salir a correr contigo algún día.',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg svarer Sofía med konkrete tips om mat og energi og holder meg innenfor 60–100 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Meldingen har varm, personlig åpning og avslutning som passer naturlig mellom venner.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker faste meldingsfraser (Gracias por escribirme, Espero que estés bien), mat- og helseord og nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker objektspronomen (te recomiendo probarlo), preteritum, imperfektum og enkel fremtid eller kondisjonalis riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Hola Sofía, gracias por tu mensaje. Para tener energía es bueno comer fruta y dormir mucho. Yo desayuno pan todos los días y entreno fútbol. Mucha suerte en los exámenes. Adiós.',
                  comment: 'Forståelig svar, men for kort (31 ord) og mangler objektspronomen, nøytralt lo, fortid og kondisjonalis.',
                },
                {
                  grade: 'Utdypet eksempel (full A2 kortsvarslengde)',
                  text: '¡Hola, Sofía! Gracias por escribirme. Espero que estés bien. Te escribo rápido porque hace unos meses yo también estaba muy cansada antes de los exámenes. El otoño pasado empecé a preparar el desayuno la noche anterior y a llevar fruta al instituto. Te recomiendo probarlo, porque lo mejor es que tienes más energía toda la mañana. Para mí, lo más importante es dormir al menos ocho horas. Esta semana voy a cocinar una sopa fácil de verduras y me gustaría salir a correr dos tardes contigo algún día. ¡Mucho ánimo! Un abrazo, Ingrid',
                  grammarHighlights: [
                    { category: 'Objektspronomen & meldingsfraser', examples: 'escribirme, te escribo, te recomiendo probarlo / Espero que estés bien' },
                    { category: 'Nøytralt lo', examples: 'lo mejor, lo más importante' },
                    { category: 'Imperfektum, preteritum, ir a & kondisjonalis', examples: 'estaba / empecé / voy a cocinar / me gustaría' },
                  ],
                  comment:
                    'Full kortsvarslengde (93 ord): naturlig svarmelding med alle oppgavepunkter, objektspronomen, nøytralt lo, fortidskontrast, ir a + infinitiv og enkel kondisjonalis.',
                },
              ],
            },
            writingTask: {
              title: 'Del 2B: Langsvar (150–200 ord)',
              prompt:
                'Skriv et blogginnlegg eller en kort meningstekst (150–200 ord) om matvaner, søvn og en aktiv livsstil blant ungdom. Fortell hvordan vanene dine var før, beskriv én konkret forandring du gjorde nylig, vurder hva som er det beste og det mest krevende med sunne vaner (gjerne med nøytralt lo), og fortell hva du skal gjøre eller ville likt å se på skolen din.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Innledning: Hvorfor mat, søvn og aktivitet er et aktuelt tema for elever.',
                '2. Tilbakeblikk: Hva du pleide å spise/gjøre før (imperfektum) og én konkret endring (preteritum).',
                '3. Vurdering: Fordeler og utfordringer med nøytralt lo (lo bueno / lo peor / lo más importante) og bindeord.',
                '4. Fremtidsplan og forslag: Kombiner ir a + infinitiv og enkel kondisjonalis (voy a / sería genial).',
              ],
              phraseBank: [
                'Hoy en día muchos estudiantes duermen poco y comen con prisa.',
                'Cuando yo estaba en décimo curso, casi nunca...',
                'Sin embargo, el otoño pasado decidí cambiar...',
                'Al principio me costó..., pero enseguida...',
                'Por un lado, lo bueno de cuidar la alimentación es que...',
                'Por otro lado, lo peor es que a veces cuesta organizarse.',
                'Este mes voy a probar nuevas recetas rápidas.',
                'En mi opinión, sería genial ofrecer...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg dekker tidligere vaner, én konkret endring, vurdering og fremtidsplan innenfor 150–200 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har tre ryddige avsnitt og binder sammen ideene med sin embargo, además, por un lado og por otro lado.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker varierte ord om kosthold, søvn, energi og trening, inkludert nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker imperfektum mot preteritum, objektspronomen, ir a + infinitiv og enkel kondisjonalis på sikker A2-måte.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'Es muy importante comer sano y hacer deporte todos los días. Antes yo comía muchos dulces y dormía poco. Ahora como más fruta y camino al instituto. El deporte es bueno para estudiar mejor.',
                  comment: 'Tydelig budskap, men for kort (34 ord) og mangler konkret historie i preteritum, nøytralt lo og fremtidsplan.',
                },
                {
                  grade: 'Utdypet eksempel (full A2-lengde)',
                  text: 'Hoy en día muchos estudiantes duermen poco y comen con prisa durante las semanas de exámenes. Cuando yo estaba en décimo curso, casi nunca desayunaba bien y compraba galletas o refrescos en los recreos. Además, pasaba muchas tardes sentado frente a la pantalla y me sentía sin energía.\n\nSin embargo, el otoño pasado decidí cambiar mis hábitos. Empecé a cocinar cenas sencillas con mi padre los domingos y llevé fruta fresca y un bocadillo casero al instituto cada mañana. También salí a correr dos veces por semana con un amigo. Al principio me costó levantarme diez minutos antes, pero enseguida dormí mucho mejor y me concentré más en clase.\n\nPor un lado, lo bueno de cuidar la alimentación y el descanso es que te ayuda a pensar con claridad y a estar de mejor humor. Por otro lado, lo peor es que a veces cuesta organizarse cuando hay muchos deberes. Para mí, lo más importante es buscar rutinas realistas. Este mes voy a probar nuevas recetas rápidas, y en mi opinión sería genial ofrecer más fruta fresca en la cafetería escolar.',
                  grammarHighlights: [
                    { category: 'Imperfektum & Preteritum', examples: 'estaba, desayunaba, compraba, pasaba / decidí, empecé, llevé, salí, dormí, me concentré' },
                    { category: 'Nøytralt lo & Objektspronomen', examples: 'lo bueno, lo peor, lo más importante / me costó, te ayuda' },
                    { category: 'Ir a + inf. & Kondisjonalis', examples: 'voy a probar / sería genial' },
                  ],
                  comment:
                    'Full Spansk II-lengde (181 ord): klar avsnittsstruktur, tydelig kontrast mellom imperfektum og preteritum, nøytralt lo, objektspronomen, ir a + infinitiv og enkel kondisjonalis.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om kosthold, søvn og hvordan ungdom kan ta vare på helsen i travle skoleuker.',
              questions: [
                {
                  es: '¿Cambiaste alguna costumbre de comida o sueño en los últimos años? ¿Cómo fue?',
                  no: 'Har du endret noen mat- eller søvnvaner de siste årene? Hvordan gikk det?',
                  tipEs:
                    'Sí, antes me acostaba muy tarde y desayunaba poco, pero el año pasado empecé a dormir más y noté mucha diferencia en clase.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué es lo más difícil de mantener una vida saludable durante el bachillerato?',
                  no: 'Hva er det vanskeligste med å holde på en sunn livsstil på videregående?',
                  tipEs:
                    'Lo más difícil es encontrar tiempo para cocinar y entrenar cuando tienes varios exámenes la misma semana.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué cambios pequeños te gustaría ver en tu instituto para mejorar la salud de los alumnos?',
                  no: 'Hvilke små endringer ville du likt å se på skolen din for å bedre elevenes helse?',
                  tipEs:
                    'Me gustaría ver más opciones sanas y económicas en la cafetería, y sería genial tener pausas activas en el patio.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Cómo pueden los jóvenes llevar una vida más saludable durante el curso escolar?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Korte råd i presens uten erfaring eller nyansering',
                  spanish:
                    'Los jóvenes deben comer fruta y verduras. También es bueno dormir ocho horas y hacer deporte todas las semanas.',
                  norwegianWhy:
                    'Enkelt og forståelig hovedpoeng, men mangler egen erfaring i fortid, nøytralt lo og konkret plan eller forslag i kondisjonalis.',
                  highlights: ['Kun presens', 'Ingen egen erfaring', 'Lite variasjon i bindeord'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelig kontrast mellom før og nå med nøytralt lo',
                  spanish:
                    'Antes yo casi nunca desayunaba bien y me sentía muy cansado en clase. Sin embargo, el otoño pasado empecé a llevar fruta al instituto y a cocinar cenas fáciles en casa. Lo bueno es que tienes más energía, aunque lo peor es que necesitas planificar un poco la semana.',
                  norwegianWhy:
                    'Skiller tydelig mellom imperfektum (desayunaba, me sentía) og preteritum (empecé), og bruker nøytralt lo (Lo bueno / lo peor) med kontrast.',
                  highlights: ['Imperfektum + preteritum', 'Nøytralt lo i vurdering', 'Konkrete hverdagsdetaljer'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Modent A2-svar med fortidskontrast, objektspronomen, plan og kondisjonalis',
                  spanish:
                    'Cuando estaba en décimo curso, compraba comida rápida en los recreos y dormía demasiado poco. Sin embargo, el año pasado decidí cambiar de rutina: empecé a cocinar con mi familia los domingos y salí a correr dos veces por semana. Por un lado, lo mejor es que el deporte te ayuda a desconectar y a dormir mejor; por otro lado, lo más importante es no buscar la perfección. Si tienes semanas muy ocupadas, te recomiendo preparar el desayuno la noche anterior. Este mes voy a probar nuevas recetas saludables, y en mi opinión sería genial tener fruta gratuita en todos los institutos.',
                  norwegianWhy:
                    'Dekker hele A2-bredden i Spansk II: imperfektum mot preteritum, nøytralt lo, objektspronomen (te ayuda, te recomiendo), ir a + infinitiv og enkel kondisjonalis (sería genial).',
                  highlights: ['Imperfektum vs. preteritum', 'Objektspronomen + nøytralt lo', 'Plan (voy a) + forslag (sería)'],
                },
              ],
            },
          },
          {
            id: 'vgs2-utveksling-sprak',
            title: 'Sett 5: Utveksling, språk og kulturmøter',
            themeBadge: 'Språk og kultur (A2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (A2)',
              instruction: 'Les teksten om Henrik fra Trondheim som bodde én måned hos en vertsfamilie i Costa Rica, og svar på alle fem spørsmålene.',
              textTitle: 'Un mes con una familia en Costa Rica',
              text: 'Antes del verano pasado, Henrik estudiaba español en Trondheim y siempre le daba un poco de vergüenza hablar en voz alta en clase. Pensaba que cometía demasiados errores y prefería leer en silencio. Sin embargo, en julio viajó durante cuatro semanas a Alajuela, una ciudad tranquila cerca de San José, en Costa Rica, para vivir con una familia anfitriona. Los primeros días le resultaron intensos porque todos hablaban muy rápido en la mesa. Aun así, su familia costarricense lo recibió con muchísimo cariño y siempre le explicaba las palabras nuevas con paciencia. Cada mañana Henrik tomaba el autobús al colegio local, y por la tarde probaba frutas tropicales, jugaba al fútbol en la plaza y aprendía expresiones típicas como «pura vida». El último fin de semana visitaron un bosque nuboso y vieron tucanes y monos en libertad. Lo mejor de la experiencia fue perder el miedo a equivocarse. Ahora Henrik habla con mucha más seguridad, el próximo mes va a escribir una carta larga a su familia en Costa Rica y le gustaría volver algún día después del bachillerato.',
              questions: [
                {
                  prompt: 'Hvordan følte Henrik det å snakke spansk i timen før sommeren i fjor?',
                  options: [
                    'Han var litt sjenert for å snakke høyt fordi han trodde han gjorde for mange feil.',
                    'Han snakket alltid høyest i hele klassen.',
                    'Han hadde bodd i Costa Rica tidligere og kunne alt fra før.',
                    'Han likte best å holde foredrag uten å lese først.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«siempre le daba un poco de vergüenza hablar en voz alta en clase. Pensaba que cometía demasiados errores».',
                },
                {
                  prompt: 'Hvor bodde Henrik i fire uker i juli?',
                  options: [
                    'På et stort hotell ved stranden i Spania.',
                    'Hos en vertsfamilie i Alajuela, nær San José i Costa Rica.',
                    'På en internatskole i Mexico by.',
                    'Hos besteforeldrene sine i Trondheim.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«viajó durante cuatro semanas a Alajuela, una ciudad tranquila cerca de San José, en Costa Rica, para vivir con una familia anfitriona».',
                },
                {
                  prompt: 'Hvorfor var de første dagene litt krevende for ham, og hvordan hjalp familien?',
                  options: [
                    'Alle snakket veldig fort ved middagsbordet, men familien forklarte tålmodig nye ord.',
                    'Ingen i familien ville snakke spansk med ham.',
                    'Han fant ikke fram til bussen om morgenen.',
                    'Han likte ikke frukten de serverte.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«Los primeros días le resultaron intensos porque todos hablaban muy rápido... siempre le explicaba las palabras nuevas con paciencia».',
                },
                {
                  prompt: 'Hva opplevde de den siste helgen av oppholdet?',
                  options: [
                    'De spilte en stor fotballturnering i San José.',
                    'De besøkte en tåkeskog og så tukaner og aper i frihet.',
                    'De reiste på språkkurs i Panama.',
                    'De hadde avskjedsfest på skolen i Trondheim.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«El último fin de semana visitaron un bosque nuboso y vieron tucanes y monos en libertad».',
                },
                {
                  prompt: 'Hva mener Henrik var det beste med hele oppholdet?',
                  options: [
                    'Å få fri fra skolen i en hel måned.',
                    'Å miste frykten for å gjøre feil når han snakker spansk.',
                    'Å kjøpe suvenirer til hele klassen.',
                    'Å lære engelsk sammen med vertsfamilien.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Lo mejor de la experiencia fue perder el miedo a equivocarse».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              examNote:
                'Om Udir-eksamen (FSP6222): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse i kontekst, bl.a. flervalg og utfylling) og Del 2 (sensorvurdert skriving med kortsvar og langsvar). Denne sammenhengende luketeksten trener språklig presisjon på A2-nivå uten isolert pugg.',
              instruction: 'Les teksten om den første uka hos en vertsfamilie i Costa Rica og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Mi primera semana en una familia anfitriona',
              clozeText:
                'Antes de viajar a Costa Rica, yo [[1]] (tener) un poco de miedo de hablar español todo el día. Sin embargo, el primer lunes [[2]] (conocer) a [[3]] familia anfitriona en el aeropuerto y todos fueron muy simpáticos. Ellos [[4]] invitaron a cenar gallo pinto [[5]] su terraza con vistas a las montañas. [[6]] más difícil al principio fue entender cuando hablaban rápido, pero hoy [[7]] (entender) casi todo sin problemas. El sábado que viene [[8]] a visitar [[9]] parque nacional famoso con mis nuevos amigos, y en el futuro me [[10]] (gustar) estudiar un semestre completo en América Latina.',
              questions: [
                {
                  prompt: '«Antes de viajar a Costa Rica, yo ___ un poco de miedo...» (tilstand før reisen)',
                  options: ['tenía', 'tuve', 'tengo', 'tendría'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'En følelse eller bakgrunnstilstand før reisen startet står i imperfektum: «tenía».',
                },
                {
                  prompt: '«Sin embargo, el primer lunes ___ a... en el aeropuerto...» (konkret møte)',
                  options: ['conocí', 'conocía', 'conozco', 'conocería'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'Første gang man møtte noen på et bestemt tidspunkt («el primer lunes») -> preteritum «conocí».',
                },
                {
                  prompt: '«...conocí a ___ familia anfitriona en el aeropuerto...» (min)',
                  options: ['mi', 'mis', 'tu', 'su'],
                  correctIndex: 0,
                  grammarTag: 'Determinativ',
                  explanation: '«Familia anfitriona» er entall og tilhører «yo» -> eiendomsordet «mi».',
                },
                {
                  prompt: '«Ellos ___ invitaron a cenar gallo pinto...» (meg)',
                  options: ['me', 'mi', 'te', 'le'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: '«De inviterte meg» bruker direkte objektspronomen «me» foran det bøyde verbet: «me invitaron».',
                },
                {
                  prompt: '«...cenar gallo pinto ___ su terraza con vistas a las montañas.» (på)',
                  options: ['en', 'por', 'para', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Sted hvor handlingen foregår («på terrassen deres») uttrykkes med «en».',
                },
                {
                  prompt: '«___ más difícil al principio fue entender cuando hablaban rápido...» (det vanskeligste)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: '«Det vanskeligste» uttrykkes med nøytralt «lo» + superlativ: «Lo más difícil».',
                },
                {
                  prompt: '«...pero hoy ___ casi todo sin problemas.» (nåtid)',
                  options: ['entiendo', 'entendí', 'entendía', 'entendería'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» markerer nåtid for «yo» av stammeendringsverbet «entender» (e -> ie): «entiendo».',
                },
                {
                  prompt: '«El sábado que viene ___ a visitar... con mis nuevos amigos...» (jeg skal)',
                  options: ['voy', 'fui', 'iba', 'he'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: 'Plan i nær fremtid for «yo» uttrykkes med «voy a + infinitiv».',
                },
                {
                  prompt: '«...visitar ___ parque nacional famoso con mis nuevos amigos...» (ubestemt artikkel)',
                  options: ['un', 'una', 'el', 'unos'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Parque» er hankjønn entall og introduseres for første gang -> «un».',
                },
                {
                  prompt: '«...y en el futuro me ___ estudiar un semestre completo en América Latina.» (jeg ville likt)',
                  options: ['gustaría', 'gustó', 'gustaba', 'gusta'],
                  correctIndex: 0,
                  grammarTag: 'Kondisjonalis',
                  explanation: 'Et fremtidsønske («jeg ville likt») uttrykkes med condicional simple: «me gustaría».',
                },
              ],
            },
            shortWritingTask: {
              title: 'Del 2A: Kortsvarsoppgave – Melding om utveksling og språkreise (60–100 ord)',
              examNote:
                'Kort samhandlingsoppgave (melding til en venn) der du deler råd og erfaring om språkreise eller utveksling på A2-nivå.',
              prompt:
                'Din spanske venn Carlos vurderer å dra på et tre ukers språkopphold i utlandet, men er litt nervøs for å bo hos en vertsfamilie. Skriv en oppmuntrende svarmelding (60–100 ord): takk for meldingen og hils, fortell kort om en egen språkerfaring eller gi ett konkret råd, bruk nøytralt lo om hva som er best eller mest utfordrende, og fortell hva du ville gjort i hans sted eller skal gjøre selv.',
              targetMin: 60,
              targetMax: 100,
              outline: [
                '1. Åpning med fast meldingsfrase (¡Hola, Carlos! Gracias por escribirme. Espero que estés bien.).',
                '2. Kort erfaring i fortid + konkret råd med objektspronomen (te escribo / te recomiendo / me ayudaron).',
                '3. Vurdering med nøytralt lo (lo mejor / lo más difícil).',
                '4. Hva du ville gjort eller planlegger (en tu lugar, yo llevaría... / voy a...) og hilsen.',
              ],
              phraseBank: [
                '¡Hola, Carlos! Gracias por escribirme.',
                'Espero que estés bien.',
                'Te escribo porque el verano pasado...',
                'Te recomiendo aceptar la oportunidad sin dudarlo.',
                'Lo mejor es que pierdes el miedo a hablar.',
                'Lo más difícil es entender rápido los primeros días.',
                'En tu lugar, yo llevaría un cuaderno para palabras nuevas.',
                '¡Un abrazo fuerte!',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg oppmuntrer Carlos med konkret råd, vurdering og egen plan/anbefaling innenfor 60–100 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Meldingen har varm, personlig åpning og avslutning og føles autentisk mellom venner.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker faste meldingsfraser (Gracias por escribirme, Espero que estés bien), språkuttrykk og nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker objektspronomen, preteritum, imperfektum, enkel kondisjonalis og ir a + infinitiv riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Hola Carlos. Hacer un intercambio es muy bueno para practicar idiomas. Puedes conocer nuevos amigos y ver lugares bonitos. Yo quiero viajar a España también. Hasta pronto.',
                  comment: 'Hyggelig, men for kort (27 ord) og mangler meldingsåpning, objektspronomen, nøytralt lo, fortid og kondisjonalis.',
                },
                {
                  grade: 'Utdypet eksempel (full A2 kortsvarslengde)',
                  text: '¡Hola, Carlos! Gracias por escribirme. Espero que estés bien. Te escribo porque el verano pasado pasé tres semanas en España con una familia anfitriona y la experiencia me encantó. Al principio estaba un poco nervioso, pero ellos me ayudaron muchísimo. Te recomiendo aceptar la oportunidad sin dudarlo. Lo mejor es que pierdes el miedo a hablar, aunque lo más difícil es entender rápido los primeros días. En tu lugar, yo llevaría un cuaderno para anotar palabras nuevas. Este año voy a volver a visitarlos. ¡Un abrazo fuerte! Lukas',
                  grammarHighlights: [
                    { category: 'Objektspronomen & meldingsfraser', examples: 'escribirme, te escribo, me encantó, me ayudaron, te recomiendo, visitarlos / Espero que estés bien' },
                    { category: 'Nøytralt lo', examples: 'Lo mejor, lo más difícil' },
                    { category: 'Preteritum, imperfektum, kondisjonalis & ir a', examples: 'pasé, encantó / estaba / llevaría / voy a volver' },
                  ],
                  comment:
                    'Full kortsvarslengde (88 ord): personlig og konkret svarmelding med objektspronomen, nøytralt lo, fortidskontrast, enkel kondisjonalis og ir a + infinitiv.',
                },
              ],
            },
            writingTask: {
              title: 'Del 2B: Langsvar (150–200 ord)',
              prompt:
                'Skriv et blogginnlegg eller en meningstekst (150–200 ord) om å lære språk gjennom reise, utveksling eller kulturmøter. Fortell hvordan du pleide å øve på språk før, beskriv én konkret opplevelse der du brukte spansk eller besøkte et nytt sted, vurder fordeler og utfordringer (gjerne med nøytralt lo), og fortell hvor du skal eller ville likt å reise i fremtiden.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Innledning: Forskjellen på å lære språk i klasserommet og å bruke det i virkeligheten.',
                '2. Erfaring før og nå: Hvordan du øvde før (imperfektum) og én konkret opplevelse (preteritum).',
                '3. Vurdering: Fordeler og utfordringer med nøytralt lo (lo mejor / lo peor / lo más importante) og bindeord.',
                '4. Fremtidsplan og drøm: Kombiner ir a + infinitiv og enkel kondisjonalis (voy a / me gustaría).',
              ],
              phraseBank: [
                'Aprender un idioma en clase es una buena base, pero...',
                'Cuando yo era más joven, siempre me daba miedo...',
                'Sin embargo, el verano pasado participé en...',
                'Los primeros días me parecieron..., pero pronto...',
                'Por un lado, lo mejor de un intercambio es que...',
                'Por otro lado, lo peor es que echas de menos...',
                'Para mí, lo más importante es atreverse a hablar.',
                'El próximo año voy a ahorrar para... y me gustaría...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg dekker språkvaner før, én konkret opplevelse, fordeler/utfordringer og fremtidsplan innenfor 150–200 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har god avsnittsdeling og binder sammen ideer med sin embargo, aun así, por un lado og por otro lado.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker variert ordforråd om språk, kultur, utveksling og opplevelser, inkludert nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg kombinerer imperfektum, preteritum, objektspronomen, ir a + infinitiv og enkel kondisjonalis presist på A2-nivå.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'Aprender un idioma en otro país es muy interesante. Antes yo solo estudiaba español en los libros del colegio. El verano pasado viajé a España y hablé con la gente. Me gustó mucho y quiero volver.',
                  comment: 'Forståelig start, men for kort (36 ord) og mangler konkrete kulturdetaljer, nøytralt lo og nyansert vurdering.',
                },
                {
                  grade: 'Utdypet eksempel (full A2-lengde)',
                  text: 'Aprender un idioma en clase es una buena base, pero usarlo en un país donde todos hablan español transforma completamente la experiencia. Cuando yo era más joven, solo estudiaba listas de vocabulario y siempre me daba miedo cometer errores delante de mis compañeros. Por eso hablaba muy poco en las clases.\n\nSin embargo, el verano pasado participé en un curso de tres semanas en Salamanca y viví con una familia local. Los primeros días me parecieron agotadores porque escuchaba español desde la mañana hasta la noche. Aun así, la familia me trató con mucha paciencia y en la segunda semana ya entendía casi todas las conversaciones en la cena.\n\nPor un lado, lo mejor de un intercambio es que conoces las costumbres reales, pruebas la comida típica y ganas mucha seguridad al hablar. Por otro lado, lo peor es que al principio echas de menos tu casa y a tus amigos. Para mí, lo más importante es atreverse a hablar sin miedo a los errores. El próximo año voy a ahorrar para viajar a Costa Rica, y en el futuro me gustaría estudiar un semestre en el extranjero.',
                  grammarHighlights: [
                    { category: 'Imperfektum & Preteritum', examples: 'era, estudiaba, daba, hablaba, escuchaba, entendía / participé, viví, parecieron, trató' },
                    { category: 'Nøytralt lo & Objektspronomen', examples: 'lo mejor, lo peor, lo más importante / me daba, me parecieron, me trató' },
                    { category: 'Ir a + inf. & Kondisjonalis', examples: 'voy a ahorrar / me gustaría estudiar' },
                  ],
                  comment:
                    'Full Spansk II-lengde (188 ord): moden og sammenhengende A2-tekst med presis veksling mellom imperfektum og preteritum, nøytralt lo, objektspronomen, ir a + infinitiv og enkel kondisjonalis.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om fordeler og utfordringer ved utveksling, språkreiser og kulturmøter.',
              questions: [
                {
                  es: '¿Por qué puede ser diferente aprender español en un país hispanohablante que solo en clase?',
                  no: 'Hvorfor kan det være annerledes å lære spansk i et spansktalende land enn bare i klasserommet?',
                  tipEs:
                    'Porque escuchas el idioma todo el día en situaciones reales, conoces costumbres locales y pierdes el miedo a hablar.',
                  audioSrc: null,
                },
                {
                  es: '¿A qué país de España o América Latina te gustaría viajar de intercambio y por qué?',
                  no: 'Til hvilket land i Spania eller Latin-Amerika ville du likt å reise på utveksling, og hvorfor?',
                  tipEs:
                    'Me gustaría ir a Costa Rica o a España porque lo mejor sería practicar español cada día y conocer una cultura y naturaleza diferentes.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué consejo darías a un amigo que tiene miedo de equivocarse cuando habla español?',
                  no: 'Hvilket råd ville du gitt til en venn som er redd for å gjøre feil når hen snakker spansk?',
                  tipEs:
                    'Le recomendaría hablar sin miedo, porque cometer errores es normal y la gente local siempre valora el esfuerzo.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Por qué merece la pena vivir un tiempo en un país hispanohablante?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Kort svar i presens uten konkret erfaring eller nyansering',
                  spanish:
                    'Es bueno vivir en España porque practicas español todos los días y haces amigos nuevos. También la comida es muy rica.',
                  norwegianWhy:
                    'Greit hovedpoeng, men kort og uten fortidserfaring, motforestilling, nøytralt lo eller kondisjonalis.',
                  highlights: ['Kun presens', 'Ingen konkret erfaring', 'Ingen motforestilling'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Fordeler og utfordringer med nøytralt lo og egen erfaring',
                  spanish:
                    'Por un lado, lo mejor de vivir en un país hispanohablante es que usas el idioma en situaciones reales y conoces la cultura desde dentro. Por otro lado, lo más difícil al principio es entender a la gente cuando habla rápido. El verano pasado hablé español durante un viaje y gané mucha confianza.',
                  norwegianWhy:
                    'Veier fordeler mot utfordringer med por un lado / por otro lado og nøytralt lo, og støtter svaret med preteritum (hablé, gané).',
                  highlights: ['Tosidig vurdering', 'Nøytralt lo (lo mejor / lo más difícil)', 'Konkret erfaring i preteritum'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Helhetlig A2-svar med fortidskontrast, objektspronomen og fremtidsønske',
                  spanish:
                    'Cuando empecé a estudiar español, siempre me daba vergüenza hablar en voz alta porque pensaba demasiado en los errores. Sin embargo, el verano pasado pasé tres semanas en Salamanca con una familia anfitriona y ellos me ayudaron muchísimo. Por un lado, lo mejor de la experiencia fue perder el miedo y aprender expresiones cotidianas; por otro lado, lo peor fue echar de menos a mi familia la primera semana. Si un amigo duda, yo le recomendaría aceptar la oportunidad. El próximo año voy a ahorrar dinero, y me gustaría estudiar un semestre en Costa Rica.',
                  norwegianWhy:
                    'Kombinerer imperfektum (daba, pensaba) og preteritum (empecé, pasé, me ayudaron, fue), objektspronomen (me ayudaron, le recomendaría), nøytralt lo, enkel kondisjonalis (recomendaría, me gustaría) og ir a + infinitiv.',
                  highlights: ['Imperfektum vs. preteritum', 'Objektspronomen + nøytralt lo', 'Kondisjonalis + ir a'],
                },
              ],
            },
          },
          {
            id: 'vgs2-kultur-frivillighet',
            title: 'Sett 6: Frivillighet, nærmiljø og kulturtilbud',
            themeBadge: 'Samfunn og lokalliv (A2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (A2)',
              instruction: 'Les teksten om Camila og ungdomshuset i Montevideo i Uruguay, og svar på alle fem spørsmålene.',
              textTitle: 'Un centro juvenil en Montevideo',
              text: 'Hace dos años, en el barrio de Camila en Montevideo había muy pocas actividades gratuitas para los adolescentes después del instituto. Muchos jóvenes se quedaban en casa porque los clubes privados eran caros y el centro de la ciudad quedaba lejos. Sin embargo, el invierno pasado varios vecinos, profesores y estudiantes limpiaron una antigua casa municipal y abrieron un centro juvenil abierto para todos. Desde el primer mes, el lugar tuvo muchísimo éxito: organizaron talleres de guitarra, ayuda gratuita con los deberes y tardes de cine en español. Camila decidió participar como voluntaria dos tardes por semana para ayudar a los niños más pequeños con la lectura. Además, un sábado al mes el grupo recoge residuos en la playa de la Rambla. Lo más bonito para Camila es ver cómo personas de distintas edades colaboran juntas. El próximo mes van a abrir una pequeña biblioteca de intercambio, y a Camila le gustaría crear también un club de teatro para el barrio.',
              questions: [
                {
                  prompt: 'Hvorfor ble mange ungdommer i nabolaget til Camila hjemme etter skolen for to år siden?',
                  options: [
                    'Fordi det var få gratis aktiviteter, private klubber var dyre og sentrum lå langt unna.',
                    'Fordi skoledagen varte helt til sent på kvelden.',
                    'Fordi det regnet hver eneste ettermiddag i Montevideo.',
                    'Fordi foreldrene ikke tillot fritidsaktiviteter.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«había muy pocas actividades gratuitas... los clubes privados eran caros y el centro de la ciudad quedaba lejos».',
                },
                {
                  prompt: 'Hvordan oppsto ungdomssenteret i nabolaget forrige vinter?',
                  options: [
                    'En stor bedrift bygget et nytt kjøpesenter ved stranden.',
                    'Naboer, lærere og elever ryddet et gammelt kommunalt hus og åpnet det for alle.',
                    'Camila arvet et gammelt hus fra besteforeldrene.',
                    'En gruppe turister betalte for en privat musikkskole.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«varios vecinos, profesores y estudiantes limpiaron una antigua casa municipal y abrieron un centro juvenil abierto para todos».',
                },
                {
                  prompt: 'Hva gjør Camila som frivillig to ettermiddager i uka?',
                  options: [
                    'Hun underviser voksne i engelsk.',
                    'Hun selger kinobilletter i inngangen.',
                    'Hun hjelper yngre barn med lesing.',
                    'Hun trener et lokalt fotballag.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«Camila decidió participar como voluntaria dos tardes por semana para ayudar a los niños más pequeños con la lectura».',
                },
                {
                  prompt: 'Hva gjør gruppen én lørdag i måneden?',
                  options: [
                    'De rydder søppel på stranden langs la Rambla.',
                    'De reiser på dagstur til Argentina.',
                    'De maler nye plakater for kinoen.',
                    'De holder loppemarked i skolegården.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«un sábado al mes el grupo recoge residuos en la playa de la Rambla».',
                },
                {
                  prompt: 'Hvilken ny plan har senteret neste måned, og hva drømmer Camila om å starte?',
                  options: [
                    'De skal åpne et lite byttebibliotek, og Camila kunne tenke seg å lage en teaterklubb for nabolaget.',
                    'De skal stenge huset for å bygge en idrettshall.',
                    'De skal begynne å ta betalt for leksehjelpen.',
                    'Camila skal flytte til sentrum for å studere musikk.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«El próximo mes van a abrir una pequeña biblioteca de intercambio, y a Camila le gustaría crear también un club de teatro para el barrio».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst',
              examNote:
                'Om Udir-eksamen (FSP6222): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse i kontekst, bl.a. flervalg og utfylling) og Del 2 (sensorvurdert skriving med kortsvar og langsvar). Denne sammenhengende luketeksten trener språklig presisjon på A2-nivå uten isolert pugg.',
              instruction: 'Les teksten om frivillig arbeid i nabolaget og velg riktig ord eller verbform for hver luke.',
              clozeTitle: 'Ayudar en el barrio los sábados',
              clozeText:
                'Antes, en [[1]] barrio no [[2]] (haber) actividades gratuitas para los jóvenes y muchos se quedaban en casa por la tarde. Pero en septiembre yo [[3]] (participar) por primera vez [[4]] un proyecto del centro cultural. Aquel sábado la coordinadora [[5]] dio la bienvenida a mi amiga Paula y a mí y nos mostró [[6]] biblioteca local. [[7]] mejor del voluntariado es que ayudas a tu comunidad y conoces gente nueva. Ahora yo [[8]] (ayudar) los jueves con los deberes. El mes próximo nuestro grupo [[9]] a organizar una tarde de cine, y en mi opinión [[10]] (ser) genial crear también un club de música.',
              questions: [
                {
                  prompt: '«Antes, en ___ barrio no... actividades gratuitas...» (vårt)',
                  options: ['nuestro', 'nuestra', 'nuestros', 'nuestras'],
                  correctIndex: 0,
                  grammarTag: 'Determinativ',
                  explanation: '«Barrio» er hankjønn entall, så «vårt» heter «nuestro».',
                },
                {
                  prompt: '«...en nuestro barrio no ___ actividades gratuitas para los jóvenes...» (det fantes)',
                  options: ['había', 'hay', 'hubo', 'habría'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Bakgrunnsbeskrivelse i fortid («det fantes ikke») bruker imperfektum av «haber»: «había».',
                },
                {
                  prompt: '«Pero en septiembre yo ___ por primera vez...» (konkret hendelse)',
                  options: ['participé', 'participaba', 'participo', 'participaría'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'En konkret engangshendelse på et bestemt tidspunkt («en septiembre, por primera vez») -> preteritum «participé».',
                },
                {
                  prompt: '«...participé por primera vez ___ un proyecto del centro cultural.» (i)',
                  options: ['en', 'por', 'para', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Verbet «participar» kombineres med preposisjonen «en» («participar en un proyecto»).',
                },
                {
                  prompt: '«Aquel sábado la coordinadora ___ dio la bienvenida a mi amiga Paula y a mí...» (oss)',
                  options: ['nos', 'les', 'los', 'me'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: '«A mi amiga Paula y a mí» tilsvarer «oss» -> indirekte objektspronomen «nos» («nos dio la bienvenida»).',
                },
                {
                  prompt: '«...y nos mostró ___ biblioteca local.» (bestemt artikkel)',
                  options: ['la', 'el', 'las', 'un'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Biblioteca» er hunkjønn entall -> bestemt artikkel «la».',
                },
                {
                  prompt: '«___ mejor del voluntariado es que ayudas a tu comunidad...» (det beste)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: '«Det beste ved noe» uttrykkes med nøytralt «lo»: «Lo mejor».',
                },
                {
                  prompt: '«Ahora yo ___ los jueves con los deberes.» (nåtid)',
                  options: ['ayudo', 'ayudé', 'ayudaba', 'ayudaría'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Ahora» + fast vane på torsdager bruker presens 1. person entall: «ayudo».',
                },
                {
                  prompt: '«El mes próximo nuestro grupo ___ a organizar una tarde de cine...»',
                  options: ['va', 'van', 'voy', 'fue'],
                  correctIndex: 0,
                  grammarTag: 'Enkel fremtid (ir a + infinitiv)',
                  explanation: '«Nuestro grupo» er 3. person entall -> «va a organizar».',
                },
                {
                  prompt: '«...y en mi opinión ___ genial crear también un club de música.» (det ville vært)',
                  options: ['sería', 'fue', 'era', 'es'],
                  correctIndex: 0,
                  grammarTag: 'Kondisjonalis',
                  explanation: 'Forslag eller ønsket idé («det ville vært flott») uttrykkes med condicional simple: «sería».',
                },
              ],
            },
            shortWritingTask: {
              title: 'Del 2A: Kortsvarsoppgave – Melding om frivillig dugnad i nærmiljøet (60–100 ord)',
              examNote:
                'Kort samhandlingsoppgave (svarmelding til en venn) der du takker ja til en dugnad eller frivillig aktivitet og bruker objektspronomen, nøytralt lo og kondisjonalis.',
              prompt:
                'Din spanske venninne Paula inviterte deg med på en frivillig ryddedag eller kulturkveld i nabolaget på lørdag og spurte om du vil bli med. Skriv en hyggelig svarmelding (60–100 ord): takk for meldingen og hils, nevn en kort erfaring med å hjelpe til tidligere, si hva som er det beste eller viktigste med frivillig arbeid, og fortell hva du skal ta med eller ville likt å bidra med.',
              targetMin: 60,
              targetMax: 100,
              outline: [
                '1. Åpning med fast meldingsfrase (¡Hola, Paula! Gracias por escribirme. Espero que estés bien.).',
                '2. Respons på invitasjonen med egen erfaring i fortid og objektspronomen (te escribo / te recomiendo / me gustó).',
                '3. Vurdering med nøytralt lo (lo mejor / lo más importante).',
                '4. Konkret plan (voy a llevar...) og ønske i kondisjonalis (me encantaría...) + hilsen.',
              ],
              phraseBank: [
                '¡Hola, Paula! Gracias por escribirme.',
                'Espero que estés bien.',
                'Te escribo porque tu idea me parece fantástica.',
                'El mes pasado ayudé en... y me gustó muchísimo.',
                'Te recomiendo invitar también a nuestra clase.',
                'Lo mejor es hacer algo útil juntos.',
                'El sábado voy a llevar agua y guantes.',
                'Me encantaría colaborar en el próximo taller.',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg svarer Paula positivt med erfaring, begrunnelse og konkret bidrag på lørdag innenfor 60–100 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Meldingen har hyggelig åpning, naturlig flyt og personlig hilsen til slutt.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker faste meldingsfraser (Gracias por escribirme, Espero que estés bien), nærmiljøord og nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker objektspronomen, preteritum, enkel fremtid (ir a) og enkel kondisjonalis riktig.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Hola Paula, muchas gracias por la invitación. Ayudar en el barrio es una idea muy buena. El sábado tengo tiempo libre y puedo ir contigo. Nos vemos allí. Saludos.',
                  comment: 'Hyggelig tone, men for kort (29 ord) og mangler fortidserfaring, objektspronomen, nøytralt lo og kondisjonalis.',
                },
                {
                  grade: 'Utdypet eksempel (full A2 kortsvarslengde)',
                  text: '¡Hola, Paula! Gracias por escribirme. Espero que estés bien. Te escribo porque tu idea de organizar una jornada de voluntariado en el barrio me parece fantástica. El mes pasado ayudé en una limpieza de la playa y me gustó muchísimo. Te recomiendo invitar también a nuestra clase, porque lo mejor es hacer algo útil juntos y conocer gente nueva. Para mí, lo más importante es que todos participan sin pagar nada. El sábado voy a llevar agua y guantes, y me encantaría colaborar en el próximo taller cultural. ¡Un abrazo! Maja',
                  grammarHighlights: [
                    { category: 'Objektspronomen & meldingsfraser', examples: 'escribirme, te escribo, me parece, me gustó, te recomiendo / Espero que estés bien' },
                    { category: 'Nøytralt lo', examples: 'lo mejor, lo más importante' },
                    { category: 'Preteritum, ir a & kondisjonalis', examples: 'ayudé, gustó / voy a llevar / me encantaría' },
                  ],
                  comment:
                    'Full kortsvarslengde (91 ord): engasjert vennetone med egen erfaring i fortid, objektspronomen, nøytralt lo, ir a + infinitiv og enkel kondisjonalis.',
                },
              ],
            },
            writingTask: {
              title: 'Del 2B: Langsvar (150–200 ord)',
              prompt:
                'Drøft påstanden i en kort meningstekst eller et blogginnlegg (150–200 ord): «Los jóvenes necesitan más actividades gratuitas y espacios para ayudar en el barrio.» Fortell hvordan tilbudet for ungdom var der du bodde før, beskriv én konkret erfaring fra frivillig arbeid eller et lokalt arrangement, vurder fordeler og utfordringer (gjerne med nøytralt lo), og skriv hva du skal gjøre eller ville ønsket deg i nærmiljøet ditt.',
              targetMin: 150,
              targetMax: 200,
              outline: [
                '1. Innledning: Presenter påstanden og si kort hvorfor gratis møteplasser og frivillighet betyr noe.',
                '2. Før og konkret erfaring: Beskriv lokalmiljøet før (imperfektum) og én opplevelse (preteritum).',
                '3. Vurdering: Fordeler og utfordringer med nøytralt lo (lo bueno / lo peor / lo más importante) og bindeord.',
                '4. Fremtidsplan og idé: Kombiner ir a + infinitiv og enkel kondisjonalis (voy a / me gustaría).',
              ],
              phraseBank: [
                'En mi opinión, tener espacios gratuitos en el barrio es fundamental.',
                'Cuando yo iba a noveno curso, en mi zona había pocas actividades...',
                'Sin embargo, el otoño pasado el instituto abrió...',
                'El primer sábado fui como voluntaria para ayudar a...',
                'Por un lado, lo bueno del voluntariado es que...',
                'Por otro lado, lo peor es que a veces cuesta encontrar tiempo.',
                'Este mes voy a colaborar dos jueves en...',
                'Me gustaría proponer también un club gratuito de...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg drøfter påstanden med beskrivelse av før, én konkret erfaring, fordeler/utfordringer og fremtidsplan innenfor 150–200 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har tre tydelige avsnitt med klare overganger som sin embargo, por un lado, por otro lado og aun así.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker varierte ord om frivillighet, kulturtilbud, nabolag og fellesskap, inkludert nøytralt lo.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker imperfektum mot preteritum, objektspronomen, ir a + infinitiv og enkel kondisjonalis korrekt på A2-nivå.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'Los jóvenes necesitan más actividades gratis en su barrio. Antes no había un club juvenil cerca de mi casa y muchos chicos se aburrían. Ahora podemos jugar al fútbol y estudiar en la biblioteca. Es muy importante.',
                  comment: 'Tydelig poeng, men for kort (37 ord) og mangler konkret erfaring i preteritum, nøytralt lo og fremtidsforslag.',
                },
                {
                  grade: 'Utdypet eksempel (full A2-lengde)',
                  text: 'En mi opinión, tener espacios gratuitos y proyectos de voluntariado en el barrio es fundamental para los jóvenes. Cuando yo iba a noveno curso, en mi zona había pocas actividades abiertas por la tarde y casi todos los clubes deportivos costaban bastante dinero. Por eso muchos compañeros se quedaban solos en casa mirando el móvil.\n\nSin embargo, el otoño pasado el instituto y el ayuntamiento abrieron una sala juvenil en la biblioteca local. El primer sábado fui como voluntaria para ayudar a organizar un torneo de ajedrez y una tarde de música. Al principio estaba un poco nerviosa porque no conocía a mucha gente, pero los organizadores me recibieron con una sonrisa y pasamos una tarde estupenda.\n\nPor un lado, lo bueno del voluntariado es que te da experiencia práctica, te acerca a tus vecinos y mejora el ambiente del barrio. Por otro lado, lo peor es que a veces cuesta encontrar tiempo entre los exámenes. Aun así, lo más importante es participar cuando puedes. Este mes voy a colaborar dos jueves en la biblioteca, y me gustaría proponer también un club gratuito de cine en español.',
                  grammarHighlights: [
                    { category: 'Imperfektum & Preteritum', examples: 'iba, había, costaban, se quedaban, estaba, conocía / abrieron, fui, me recibieron, pasamos' },
                    { category: 'Nøytralt lo & Objektspronomen', examples: 'lo bueno, lo peor, lo más importante / me recibieron, te da, te acerca' },
                    { category: 'Ir a + inf. & Kondisjonalis', examples: 'voy a colaborar / me gustaría proponer' },
                  ],
                  comment:
                    'Full Spansk II-lengde (187 ord): tydelig og velstrukturert A2-drøfting med sikker veksling mellom imperfektum og preteritum, objektspronomen, nøytralt lo, ir a + infinitiv og enkel kondisjonalis.',
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om frivillig arbeid, kulturtilbud og hvordan unge kan bidra i sitt eget nærmiljø.',
              questions: [
                {
                  es: '¿Qué actividades gratuitas existen para los jóvenes en tu ciudad o barrio?',
                  no: 'Hvilke gratis aktiviteter finnes for ungdom i byen eller nabolaget ditt?',
                  tipEs:
                    'En mi ciudad hay una biblioteca abierta por la tarde, campos de fútbol públicos y a veces conciertos gratuitos en el centro cultural.',
                  audioSrc: null,
                },
                {
                  es: '¿Alguna vez ayudaste como voluntario en un evento, un club o en el colegio? ¿Qué hiciste?',
                  no: 'Har du noen gang hjulpet til som frivillig på et arrangement, i en klubb eller på skolen? Hva gjorde du?',
                  tipEs:
                    'Sí, el año pasado ayudé a organizar un torneo escolar de fútbol y vendí café para el club. Fue mucho trabajo, pero lo pasamos genial.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué proyecto o espacio gratuito te gustaría crear para los adolescentes de tu zona?',
                  no: 'Hvilket prosjekt eller gratis tilbud ville du likt å lage for ungdom i ditt område?',
                  tipEs:
                    'Me gustaría crear un club de música y cine para compartir instrumentos, ver películas y ayudarnos con los deberes.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Por qué es importante el voluntariado y tener actividades gratuitas para los jóvenes?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkelt poeng i presens uten erfaring eller drøfting',
                  spanish:
                    'Es importante porque los jóvenes necesitan hacer amigos y no quedarse solos en casa. Además, no todos tienen mucho dinero.',
                  norwegianWhy:
                    'Klart poeng, men kort og uten konkret fortidserfaring, tosidig vurdering med nøytralt lo eller eget forslag i kondisjonalis.',
                  highlights: ['Kun presens', 'Mangler konkret eksempel', 'Ingen fremtidsplan eller kondisjonalis'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelig tosidig vurdering med nøytralt lo og egen erfaring',
                  spanish:
                    'Por un lado, lo bueno de las actividades gratuitas es que todos pueden participar sin importar cuánto dinero tienen. Por otro lado, a veces faltan voluntarios para organizarlas. El otoño pasado ayudé en un taller de la biblioteca y conocí a muchos vecinos simpáticos.',
                  norwegianWhy:
                    'Bruker por un lado / por otro lado og nøytralt lo (lo bueno), og støtter svaret med en konkret erfaring i preteritum (ayudé, conocí).',
                  highlights: ['Nøytralt lo + tosidig syn', 'Preteritum som eksempel', 'Relevante nærmiljøord'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Rikt A2-svar med imperfektum, preteritum, objektspronomen og kondisjonalis',
                  spanish:
                    'Cuando yo iba a noveno curso, había pocas actividades gratuitas en mi barrio y muchos jóvenes pasaban las tardes solos frente al móvil. Sin embargo, el año pasado el ayuntamiento abrió un centro juvenil y yo fui como voluntaria un sábado. Los organizadores me recibieron muy bien y ayudamos a preparar un torneo de música y juegos. Por un lado, lo mejor del voluntariado es que te da experiencia y mejora el barrio; por otro lado, lo peor es que cuesta encontrar tiempo antes de los exámenes. Este mes voy a colaborar dos tardes en la biblioteca, y me gustaría proponer también un club gratuito de cine en español.',
                  norwegianWhy:
                    'Kombinerer imperfektum (iba, había, pasaban) og preteritum (abrió, fui, me recibieron, ayudamos), nøytralt lo, objektspronomen (me recibieron, te da), ir a + infinitiv og enkel kondisjonalis (me gustaría).',
                  highlights: ['Imperfektum vs. preteritum', 'Objektspronomen + nøytralt lo', 'Plan (voy a) + ønske (me gustaría)'],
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
          'For programfaget Spansk nivå III (fagkode PSP5830): lengre autentiske lesetekster (265–330 ord, 6 flervalgsspørsmål), lengre sammenhengende grammatikk-luketekster (150–190 ord, 10–11 luker) som skiller tydelig fra Spansk II, valgfrihet mellom formell og uformell sjanger i Del 2 (220–320 ord) og 5 komplette temaer inkludert masseturisme, demokrati/politikk og kunst.',
        tensesRuleTitle: 'Nivåmål for Spansk III (B1–B2)',
        tensesRuleBody:
          'På nivå III forventes selvstendighet, lengre leseforståelse i kontekst, nyansering og presis grammatikk: sammenhengende bruk av preteritum (indefinido), imperfektum og pluskvamperfektum (había + participio), kondisjonalis og futurum, konjunktiv i nåtid og fortid (subjuntivo), objektspronomen og sikker kontroll på både formell og uformell stil.',
        sets: [
          {
            id: 'vgs3-identitet-medier',
            title: 'Sett 1: Sosiale medier, identitet og samfunnsdebatt',
            themeBadge: 'Teknologi og ungdom (B1–B2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (B1–B2)',
              instruction: 'Les den lengre kronikken nøye og svar på alle seks spørsmålene.',
              textTitle: 'El escaparate digital: identidad, algoritmos y debate público',
              text: 'Durante años, muchos adultos advertían a los adolescentes de que internet nos alejaría del mundo real, pero la situación actual resulta bastante más compleja que aquella predicción sencilla. Antes de que los vídeos breves dominaran casi todas las plataformas, las redes sociales funcionaban sobre todo como diarios cotidianos donde compartíamos fotografías sin editar con amistades cercanas. Sin embargo, cuando los algoritmos empezaron a premiar las opiniones polarizadas, la indignación rápida y las imágenes cuidadosamente retocadas, miles de jóvenes comenzaron a percibir la red como un escaparate permanente en el que cualquier imperfección parecía inaceptable.\n\nNo obstante, reducir el debate público a prohibiciones absolutas tampoco resuelve el fondo del problema. En un proyecto educativo desarrollado recientemente en varios institutos de Madrid y Valencia, el alumnado participó durante un trimestre en talleres prácticos para analizar cómo funcionan los mecanismos de recomendación, la publicidad encubierta y la comparación estética constante. Una estudiante de diecisiete años explicó que nunca antes había reflexionado sobre cuánto tiempo invertía cada semana en observar vidas ajenas sin cuestionar qué intereses comerciales había detrás. Lo más revelador del proyecto fue comprobar que, cuando los propios jóvenes investigaban los datos, muchos decidían cambiar sus hábitos por iniciativa propia.\n\nAl mismo tiempo, diversos sociólogos subrayan que estas plataformas también abren oportunidades valiosas para quienes viven en pueblos pequeños o buscan comunidades culturales y lingüísticas más amplias. Gracias a los canales digitales, estudiantes de distintos países intercambian música, literatura y puntos de vista sobre temas sociales que antes apenas aparecían en los medios tradicionales. Si los centros educativos integraran una alfabetización digital crítica desde el comienzo de la secundaria, los adolescentes dispondrían de mejores herramientas para distinguir entre la conexión genuina y el ruido comercial. Ojalá el diálogo informado entre familias, docentes y estudiantes sustituya pronto tanto al miedo como a la indiferencia.',
              questions: [
                {
                  prompt: 'Hvordan fungerte sosiale medier før korte videoer tok over plattformene, ifølge teksten?',
                  options: [
                    'Som hverdagsdagbøker der man delte uredigerte bilder med nære venner.',
                    'Som rene nyhetskanaler styrt av skolene.',
                    'Som anonyme forum der ingen delte personlige bilder.',
                    'Som rene reklamekanaler helt fra starten av.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«las redes sociales funcionaban sobre todo como diarios cotidianos donde compartíamos fotografías sin editar con amistades cercanas».',
                },
                {
                  prompt: 'Hva skjedde da algoritmene begynte å belønne polariserte meninger og retusjerte bilder?',
                  options: [
                    'Mange ungdommer sluttet helt å bruke internett.',
                    'Mange unge begynte å oppleve nettet som et permanent utstillingsvindu der ufullkommenhet virket uakseptabelt.',
                    'Voksne begynte å dele flere videoer enn ungdommer.',
                    'Reklamen forsvant fra de største plattformene.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«miles de jóvenes comenzaron a percibir la red como un escaparate permanente en el que cualquier imperfección parecía inaceptable».',
                },
                {
                  prompt: 'Hva var det mest avslørende resultatet av skoleprosjektet i Madrid og Valencia?',
                  options: [
                    'At elevene krevde totalforbud mot smarttelefoner på skolen.',
                    'At mange elever endret vanene sine på eget initiativ etter å ha undersøkt hvordan algoritmene virket.',
                    'At elevene brukte mer tid på skjult reklame enn før.',
                    'At bare lærere forsto hvordan anbefalingsmekanismer fungerer.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Lo más revelador del proyecto fue comprobar que, cuando los propios jóvenes investigaban los datos, muchos decidían cambiar sus hábitos por iniciativa propia».',
                },
                {
                  prompt: 'Hva innså den sytten år gamle deltakeren gjennom verkstedet?',
                  options: [
                    'At hun aldri tidligere hadde tenkt over hvor mye tid hun brukte på andres liv uten å spørre hvilke kommersielle interesser som sto bak.',
                    'At sosiale medier bare har fordeler for tenåringer.',
                    'At foreldrene brukte mer tid på sosiale medier enn elevene.',
                    'At tradisjonelle medier er helt overflødige i dag.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«nunca antes había reflexionado sobre cuánto tiempo invertía cada semana en observar vidas ajenas sin cuestionar qué intereses comerciales había detrás».',
                },
                {
                  prompt: 'Hvilken positiv mulighet ved digitale plattformer fremhever sosiologene i siste avsnitt?',
                  options: [
                    'At de gir unge i mindre lokalsamfunn tilgang til bredere kultur- og språkfellesskap på tvers av land.',
                    'At de gjør det unødvendig å lese litteratur på skolen.',
                    'At de fjerner all sosial uenighet blant ungdom.',
                    'At de automatisk beskytter mot kommersiell påvirkning.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Sosiologene trekker frem «oportunidades valiosas para quienes viven en pueblos pequeños o buscan comunidades culturales y lingüísticas más amplias».',
                },
                {
                  prompt: 'Hvilken overordnet holdning har artikkelen til hvordan samfunnet bør møte unges mediebruk?',
                  options: [
                    'Totalforbud og streng kontroll er den eneste løsningen.',
                    'Foreldre og skoler bør overlate alt ansvar til ungdommene alene.',
                    'Kritisk digital dannelse og informert dialog bør erstatte både frykt og likegyldighet.',
                    'Teknologiselskapene bør selv ta over undervisningen i videregående skole.',
                  ],
                  correctIndex: 2,
                  explanation:
                    'Teksten avviser «prohibiciones absolutas» og avslutter med «alfabetización digital crítica» og ønsket om at «el diálogo informado ... sustituya pronto tanto al miedo como a la indiferencia».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst (B1–B2)',
              examNote:
                'Om Udir-eksamen (PSP5830): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (sensorvurdert skriftlig produksjon med sjanger- og registerkrav). Denne sammenhengende luketeksten trener presis B1–B2-grammatikk i kontekst.',
              instruction: 'Les hele den sammenhengende teksten nøye og velg riktig ord eller verbform for hver av de ti lukene.',
              clozeTitle: 'Una semana fuera del ruido digital',
              clozeText:
                'Antes de empezar [[1]] bachillerato, yo nunca [[2]] pasado un fin de semana entero sin mirar el teléfono. Sin embargo, el otoño pasado [[3]] (tomar) la decisión de apagar las notificaciones durante siete días seguidos porque notaba que no descansaba bien. Al principio me [[4]] (sentir) un poco inquieta cada vez que dejaba el móvil en otra habitación, ya que temía perderme algún mensaje importante del grupo de clase.\n\nCon el paso de los días, sin embargo, descubrí que tenía tiempo suficiente [[5]] leer novelas, tocar la guitarra y salir a caminar con mi hermana. [[6]] más sorprendente de la experiencia fue comprobar lo rápido que mejoró mi concentración. Cuando le conté el experimento a mi tutor, [[7]] pareció una idea excelente para comentar en clase. Hoy [[8]] (pensar) que el equilibrio digital [[9]] (ser) un desafío clave en los próximos años, y ojalá los centros educativos [[10]] (organizar) debates abiertos donde escuchen también a los jóvenes.',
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
                  prompt: '«Al principio me ___ un poco inquieta...» (vedvarende følelse i fortid)',
                  options: ['sentía', 'sentí', 'siento', 'sentiré'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Gjentatt følelse og bakgrunnstilstand i starten («følte meg») står i imperfektum: «sentía».',
                },
                {
                  prompt: '«...tenía tiempo suficiente ___ leer novelas...»',
                  options: ['para', 'por', 'hacia', 'desde'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Hensikt og formål («nok tid til å lese») bruker preposisjonen «para» + infinitiv.',
                },
                {
                  prompt: '«___ más sorprendente de la experiencia fue comprobar...» (det mest overraskende)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: 'Foran adjektiv som uttrykker et generelt begrep («det mest overraskende») brukes nøytralt «lo».',
                },
                {
                  prompt: '«Cuando le conté el experimento a mi tutor, ___ pareció una idea excelente...» (for ham)',
                  options: ['le', 'lo', 'la', 'se'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: 'Ved «parecer» brukes indirekte objektspronomen for personen («a mi tutor» -> «le pareció»).',
                },
                {
                  prompt: '«Hoy ___ que el equilibrio digital...»',
                  options: ['pienso', 'pensé', 'pensaba', 'piense'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: 'Nåtidssignal «Hoy» og bekreftende meningsytring utløser indikativ presens: «pienso».',
                },
                {
                  prompt: '«...el equilibrio digital ___ un desafío clave en los próximos años.»',
                  options: ['será', 'era', 'fue', 'sea'],
                  correctIndex: 0,
                  grammarTag: 'Futurum (futuro simple)',
                  explanation: 'Fremtidsvurdering («vil bli» i årene som kommer) bruker futuro simple: «será».',
                },
                {
                  prompt: '«...ojalá los centros educativos ___ debates abiertos...»',
                  options: ['organicen', 'organizan', 'organizaron', 'organizarán'],
                  correctIndex: 0,
                  grammarTag: 'Konjunktiv i nåtid (subjuntivo)',
                  explanation: 'Etter ønskeuttrykket «ojalá» brukes presente de subjuntivo. Husk rettskrivingen z -> c før e: «organicen».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Langsvar med sjangervalg (220–320 ord)',
              examNote:
                'På Spansk III velger du selv mellom en formell og en uformell sjanger. Tilpass tiltaleform, ordforråd, bindeord og avslutning konsekvent til valgt stilnivå.',
              targetMin: 220,
              targetMax: 320,
              prompt:
                'Skriv en formell elevkronikk eller drøftende artikkel (220–320 ord) om sosiale medier, identitet og skjermvaner blant ungdom. Drøft både muligheter og utfordringer og begrunn hvilke tiltak skoler og samfunn bør velge fremover.',
              outline: [
                '1. Innledning: Presenter problemstillingen med saklig, engasjerende inngang.',
                '2. Utvikling over tid: Sammenlign tidligere digitale vaner med dagens situasjon (imperfektum, preteritum og pluskvamperfektum).',
                '3. Nyansert drøfting: Fordeler (por un lado) mot utfordringer (no obstante / por otro lado).',
                '4. Konklusjon: Tydelig anbefaling med kondisjonalis og konjunktiv (sería recomendable que / es fundamental que).',
              ],
              phraseBank: [
                'En la sociedad actual, resulta imprescindible reflexionar sobre...',
                'Antes de que las plataformas evolucionaran, pocos habían imaginado...',
                'Por un lado, ...; por otro lado, ...',
                'No obstante, conviene destacar que...',
                'Es fundamental que los centros educativos fomenten...',
                'En definitiva, sería recomendable que...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg drøfter både muligheter, utfordringer og konkrete tiltak innenfor 220–320 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Kronikken har saklig stilnivå, tydelige avsnitt og nyanserte bindeord (no obstante, conviene destacar, en definitiva).',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker presist samfunns- og medievokabular uten uformelle slenguttrykk.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg behersker imperfektum, preteritum, pluskvamperfektum, kondisjonalis og subjuntivo i nåtid.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (kort utdrag)',
                  text: 'Las redes sociales son muy populares hoy. Por un lado puedes hablar con amigos. Por otro lado pierdes mucho tiempo y duermes mal. Antes yo usaba el móvil mucho, pero ahora intento usarlo menos. Creo que es importante tener reglas.',
                  comment: 'Klar mening og riktig bruk av «por un lado / por otro lado», men for kort og mangler formelt stilnivå for nivå III.',
                },
                {
                  grade: 'Utdypet eksempel – formell kronikk (full lengde)',
                  text: 'Hoy en día resulta casi imposible analizar la adolescencia sin tener en cuenta la influencia constante de las redes sociales. Hace apenas una década, los jóvenes utilizaban estas plataformas sobre todo para mantenerse en contacto con sus amistades, y pocos expertos habían previsto hasta qué punto los algoritmos transformarían la manera en que construimos nuestra identidad pública. Cuando los vídeos breves y la publicidad encubierta ganaron terreno, la comparación estética se intensificó de forma notable.\n\nPor un lado, conviene reconocer que el entorno digital aporta oportunidades valiosas. Permite acceder a información en varios idiomas, descubrir expresiones culturales diversas y participar en debates sociales que antes resultaban inaccesibles para muchos estudiantes. Por otro lado, no obstante, el diseño adictivo de las aplicaciones y las notificaciones nocturnas afectan gravemente el descanso, la autoestima y la capacidad de concentración académica. Lo más preocupante es que a menudo los menores navegan sin conocer los intereses comerciales que condicionan cada contenido.\n\nPor este motivo, el curso pasado varios centros educativos impulsaron talleres prácticos de educación mediática en los que el alumnado analizó sus propios hábitos digitales. Los resultados demostraron que la reflexión crítica funciona mejor que el miedo. Si las autoridades educativas integraran esta formación desde edades tempranas, los jóvenes contarían con criterios más sólidos. En definitiva, es fundamental que familias, docentes y plataformas colaboren para que el entorno digital sea un espacio más saludable.',
                  grammarHighlights: [
                    { category: 'Imperfektum & Pluskvamperfektum', examples: 'utilizaban / habían previsto' },
                    { category: 'Preteritum', examples: 'ganaron, se intensificó, impulsaron, analizó, demostraron' },
                    { category: 'Kondisjonalis & Subjuntivo', examples: 'integraran -> contarían / es fundamental que ... colaboren, sea' },
                  ],
                  comment:
                    'Full eksamenslengde (230 ord): gjennomført formell kronikkstil med saklige bindeord, nøytralt lo, sikker tidsbruk og konjunktiv.',
                },
              ],
              genreChoices: [
                {
                  id: 'formell',
                  badge: 'Formell sjanger',
                  label: 'Elevkronikk eller drøftende artikkel',
                  description: 'Saklig, nyansert og upersonlig stil rettet mot en bred leserkrets.',
                  prompt:
                    'Skriv en formell elevkronikk eller drøftende artikkel (220–320 ord) om sosiale medier, identitet og skjermvaner blant ungdom. Drøft både muligheter og utfordringer og begrunn hvilke tiltak skoler og samfunn bør velge fremover.',
                  outline: [
                    '1. Innledning: Presenter problemstillingen med saklig, engasjerende inngang.',
                    '2. Utvikling over tid: Sammenlign tidligere digitale vaner med dagens situasjon (imperfektum, preteritum og pluskvamperfektum).',
                    '3. Nyansert drøfting: Fordeler (por un lado) mot utfordringer (no obstante / por otro lado).',
                    '4. Konklusjon: Tydelig anbefaling med kondisjonalis og konjunktiv (sería recomendable que / es fundamental que).',
                  ],
                  phraseBank: [
                    'En la sociedad actual, resulta imprescindible reflexionar sobre...',
                    'Antes de que las plataformas evolucionaran, pocos habían imaginado...',
                    'Por un lado, ...; por otro lado, ...',
                    'No obstante, conviene destacar que...',
                    'Es fundamental que los centros educativos fomenten...',
                    'En definitiva, sería recomendable que...',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg drøfter både muligheter, utfordringer og konkrete tiltak innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Kronikken har saklig stilnivå, tydelige avsnitt og nyanserte bindeord (no obstante, conviene destacar, en definitiva).',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg bruker presist samfunns- og medievokabular uten uformelle slenguttrykk.',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg behersker imperfektum, preteritum, pluskvamperfektum, kondisjonalis og subjuntivo i nåtid.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (kort utdrag)',
                      text: 'Las redes sociales son muy populares hoy. Por un lado puedes hablar con amigos. Por otro lado pierdes mucho tiempo y duermes mal. Antes yo usaba el móvil mucho, pero ahora intento usarlo menos. Creo que es importante tener reglas.',
                      comment: 'Klar mening og riktig bruk av «por un lado / por otro lado», men for kort og mangler formelt stilnivå for nivå III.',
                    },
                    {
                      grade: 'Utdypet eksempel – formell kronikk (full lengde)',
                      text: 'Hoy en día resulta casi imposible analizar la adolescencia sin tener en cuenta la influencia constante de las redes sociales. Hace apenas una década, los jóvenes utilizaban estas plataformas sobre todo para mantenerse en contacto con sus amistades, y pocos expertos habían previsto hasta qué punto los algoritmos transformarían la manera en que construimos nuestra identidad pública. Cuando los vídeos breves y la publicidad encubierta ganaron terreno, la comparación estética se intensificó de forma notable.\n\nPor un lado, conviene reconocer que el entorno digital aporta oportunidades valiosas. Permite acceder a información en varios idiomas, descubrir expresiones culturales diversas y participar en debates sociales que antes resultaban inaccesibles para muchos estudiantes. Por otro lado, no obstante, el diseño adictivo de las aplicaciones y las notificaciones nocturnas afectan gravemente el descanso, la autoestima y la capacidad de concentración académica. Lo más preocupante es que a menudo los menores navegan sin conocer los intereses comerciales que condicionan cada contenido.\n\nPor este motivo, el curso pasado varios centros educativos impulsaron talleres prácticos de educación mediática en los que el alumnado analizó sus propios hábitos digitales. Los resultados demostraron que la reflexión crítica funciona mejor que el miedo. Si las autoridades educativas integraran esta formación desde edades tempranas, los jóvenes contarían con criterios más sólidos. En definitiva, es fundamental que familias, docentes y plataformas colaboren para que el entorno digital sea un espacio más saludable.',
                      grammarHighlights: [
                        { category: 'Imperfektum & Pluskvamperfektum', examples: 'utilizaban / habían previsto' },
                        { category: 'Preteritum', examples: 'ganaron, se intensificó, impulsaron, analizó, demostraron' },
                        { category: 'Kondisjonalis & Subjuntivo', examples: 'integraran -> contarían / es fundamental que ... colaboren, sea' },
                      ],
                      comment:
                        'Full eksamenslengde (230 ord): gjennomført formell kronikkstil med saklige bindeord, nøytralt lo, sikker tidsbruk og konjunktiv.',
                    },
                  ],
                },
                {
                  id: 'uformell',
                  badge: 'Uformell sjanger',
                  label: 'Personlig blogginnlegg til ungdom',
                  description: 'Engasjerende, direkte jeg-stemme med tú/vosotros og egne refleksjoner.',
                  prompt:
                    'Skriv et personlig og reflekterende blogginnlegg til andre ungdommer (220–320 ord) om forholdet ditt til sosiale medier. Fortell hvordan vanene dine har endret seg over tid, drøft både hva du setter pris på og hva som stresser deg, og gi leserne konkrete råd.',
                  outline: [
                    '1. Direkte åpning til leserne (¡Hola a todos! / ¿Alguna vez habéis sentido que...?).',
                    '2. Personlig tilbakeblikk (imperfektum, preteritum og pluskvamperfektum).',
                    '3. Ekte nyansering av fordeler og ulemper (lo mejor / sin embargo / por otro lado).',
                    '4. Personlig eksperiment, råd og engasjerende spørsmål til leserne (condicional / subjuntivo).',
                  ],
                  phraseBank: [
                    '¡Hola a todos! Hoy os quiero contar algo que...',
                    'Antes de empezar el bachillerato, nunca había pensado que...',
                    'Lo mejor de las redes es que..., pero lo peor es que...',
                    'El otoño pasado decidí probar una pausa y...',
                    'Os recomiendo que probéis...',
                    '¿Y vosotros qué pensáis? ¡Contadme en los comentarios!',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg deler egen erfaring, nyanserer fordeler/ulemper og gir konkrete råd innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Innlegget har levende, uformell bloggstemme med god flyt og direkte henvendelse til leseren.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg varierer mellom personlige uttrykk og modent B1–B2-vokabular uten å bli for muntlig og unyansert.',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg kontrollerer fortidsformer (indefinido, imperfektum, pluskvamperfektum), kondisjonalis og subjuntivo.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (kort utdrag)',
                      text: '¡Hola amigos! Uso mucho Instagram y TikTok todos los días. A veces es divertido ver vídeos, pero también pierdo tiempo antes de dormir. La semana pasada dejé el móvil en el salón y dormí mejor.',
                      comment: 'Fin uformell tone, men altfor kort og mangler refleksjonsdybde, pluskvamperfektum og subjuntivo.',
                    },
                    {
                      grade: 'Utdypet eksempel – uformelt blogginnlegg (full lengde)',
                      text: '¡Hola a todos! Hoy quiero hablaros con total sinceridad sobre nuestra relación con las redes sociales. Cuando yo tenía trece años, apenas usaba aplicaciones para comunicarme y pasaba casi todas las tardes entrenando o charlando con mis amigos en el barrio sin mirar la pantalla. Antes de empezar el bachillerato, nunca había imaginado que perdería tanto tiempo libre frente al teléfono. Sin embargo, cuando cambié de colegio, descargué varias redes populares para no sentirme excluida y pronto noté lo rápido que desaparecían las horas.\n\nPor un lado, no voy a negar que las redes tienen cosas geniales: nos permiten mantener el contacto con amigos que viven lejos, descubrir música increíble y practicar español de forma auténtica con vídeos cortos y podcasts. Por otro lado, la presión por mostrar una vida perfecta y las notificaciones nocturnas pueden afectar mucho nuestro descanso y nuestra autoestima. Lo peor es cuando abrimos una aplicación por pura costumbre, sin buscar nada concreto.\n\nPor eso, el otoño pasado decidí hacer una prueba sencilla: apagué las notificaciones entre semana y dejé el móvil fuera del dormitorio antes de dormir. Aunque los primeros tres días me sentía bastante inquieta, al final de la semana dormí muchísimo mejor y recuperé tiempo para leer con calma. Os recomiendo que probéis lo mismo al menos una vez; ojalá descubráis cuánta tranquilidad se gana. ¿Y vosotros qué trucos usáis para desconectar? ¡Contadme en los comentarios!',
                      grammarHighlights: [
                        { category: 'Imperfektum & Pluskvamperfektum', examples: 'tenía, usaba, pasaba, sentía / había imaginado' },
                        { category: 'Preteritum', examples: 'cambié, descargué, noté, decidí, apagué, dejé, dormí, recuperé' },
                        { category: 'Kondisjonalis & Subjuntivo', examples: 'perdería / os recomiendo que probéis, ojalá descubráis' },
                      ],
                      comment:
                        'Full eksamenslengde (233 ord): levende og konsekvent uformell bloggstil med vosotros-tiltale, moden nyansering, pluskvamperfektum, kondisjonalis og subjuntivo.',
                    },
                  ],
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
            gradeCompass: {
              questionEs: '¿Deberían los institutos prohibir las redes sociales o enseñar a usarlas con sentido crítico?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkel mening uten drøfting eller B1–B2-strukturer',
                  spanish:
                    'Creo que no es bueno prohibir todo porque las redes sociales son útiles. Pero los jóvenes usan demasiado el móvil y deben estudiar más.',
                  norwegianWhy:
                    'Svarer på spørsmålet, men blir stående på et enkelt A2-nivå uten konkrete eksempler, nyanser eller konjunktiv og kondisjonalis.',
                  highlights: ['Klart standpunkt', 'Enkelt ordforråd', 'Mangler drøfting og B1–B2-tider'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Balansert drøfting med konkret eksempel og bindeord',
                  spanish:
                    'Por un lado, entiendo por qué muchos adultos se preocupan por la comparación constante y la falta de concentración en clase. Sin embargo, prohibirlo todo tampoco resuelve el problema fuera del horario escolar. En varios institutos los estudiantes analizaron cómo funcionan los algoritmos y muchos decidieron cambiar sus hábitos por iniciativa propia.',
                  norwegianWhy:
                    'God saklig tone, tydelig motargument (Sin embargo) og konkret eksempel fra teksten. Mangler likevel mer avanserte hypotetiske og konjunktive strukturer.',
                  highlights: ['Saklig argumentasjon', 'Konkret eksempel i preteritum', 'Kan løftes med kondisjonalis/subjuntivo'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Selvstendig B1–B2-drøfting med før-fortid, si-setning og subjuntivo',
                  spanish:
                    'Aunque las prohibiciones estrictas pueden reducir las distracciones a corto plazo, no abordan el fondo del problema: muchos jóvenes nunca habían reflexionado sobre los intereses comerciales que hay detrás de los algoritmos. Por un lado, las plataformas digitales permiten conectar con comunidades culturales amplias; no obstante, también convierten la vida cotidiana en un escaparate permanente. Si los centros educativos integraran talleres de alfabetización digital crítica desde el comienzo de la secundaria, el alumnado dispondría de herramientas reales para decidir con autonomía. Por eso es fundamental que docentes y estudiantes mantengan un diálogo abierto en lugar de basarse solo en el miedo.',
                  norwegianWhy:
                    'Treffer B1–B2 presist: presist akademisk ordforråd (alfabetización digital, escaparate), pluscuamperfecto (habían reflexionado), hypotetisk si-setning + kondisjonalis (integraran -> dispondría) og subjuntivo (es fundamental que mantengan).',
                  highlights: ['Pluscuamperfecto + presist register', 'Hypotetisk si-setning + kondisjonalis', 'Subjuntivo i konklusjon'],
                },
              ],
            },
          },
          {
            id: 'vgs3-baerekraft-turisme',
            title: 'Sett 2: Masseturisme, bærekraft og samfunnsansvar',
            themeBadge: 'Masseturisme og samfunn (B1–B2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (B1–B2)',
              instruction: 'Les den lengre reportasjen om masseturisme i Spania og økoturisme i Latin-Amerika, og svar på alle seks spørsmålene.',
              textTitle: 'El límite del turismo masivo: entre la economía y la vida local',
              text: 'Durante las últimas décadas, millones de viajeros internacionales han elegido España y América Latina por su clima, su patrimonio histórico y su gastronomía. En muchos municipios costeros e islas, el sector turístico se convirtió en el principal motor económico y generó miles de puestos de trabajo directos e indirectos. Sin embargo, el crecimiento acelerado de los vuelos de bajo coste y de las plataformas digitales de alquiler vacacional ha transformado por completo numerosos barrios tradicionales. En lugares tan distintos como Barcelona, Palma de Mallorca o las islas Canarias, miles de vecinos han salido a las calles en los últimos meses para denunciar un modelo que consideran insostenible.\n\nLas críticas de la población local no van dirigidas contra las personas que desean conocer otra cultura, sino contra las consecuencias concretas de la masificación. Cuando cientos de viviendas familiares se transforman en pisos turísticos, los alquileres se disparan y resulta casi imposible que jóvenes y trabajadores locales permanezcan en sus propios barrios. Además, en regiones áridas del sur y en varios archipiélagos, el consumo intensivo de agua en hoteles y piscinas agrava las sequías durante el verano, mientras las tiendas de barrio cierran y son sustituidas por cadenas idénticas pensadas únicamente para visitantes de paso. Ante esta presión, varios ayuntamientos han anunciado medidas más estrictas, desde limitar nuevas licencias hasta aumentar las tasas turísticas para financiar el transporte público.\n\nFrente a este escenario, otros destinos intentan consolidar una alternativa más equilibrada. En Costa Rica y en varias reservas naturales de Colombia, el ecoturismo regulado se ha convertido en una prioridad estratégica: se limita el número diario de entradas a los parques nacionales, se fomenta el alojamiento en pequeñas empresas familiares y parte de los ingresos financia directamente la conservación del bosque tropical. Los expertos coinciden en que el futuro del sector dependerá tanto de leyes claras como de viajeros más conscientes: elegir temporadas menos saturadas, desplazarse en tren cuando sea posible y respetar el ritmo cotidiano de las comunidades anfitrionas.',
              questions: [
                {
                  prompt: 'Hva fremhever teksten som to viktige årsaker til at masseturismen har forandret tradisjonelle nabolag så raskt?',
                  options: [
                    'Rask vekst i lavprisfly og digitale plattformer for korttidsutleie.',
                    'At alle museer ble gjort gratis for internasjonale besøkende.',
                    'At lokalbefolkningen sluttet å jobbe i reiselivsbransjen.',
                    'At togforbindelsene ble lagt ned i hele Spania.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«el crecimiento acelerado de los vuelos de bajo coste y de las plataformas digitales de alquiler vacacional ha transformado por completo numerosos barrios tradicionales».',
                },
                {
                  prompt: 'Hva understreker teksten om lokalbefolkningens protester i Barcelona, Mallorca og på Kanariøyene?',
                  options: [
                    'At de ønsker å stenge grensene for all utenlandsk kultur.',
                    'At kritikken ikke er rettet mot nysgjerrige reisende, men mot konkrete følger av overbelastning og masseturisme.',
                    'At innbyggerne vil bygge flere store hoteller langs kysten.',
                    'At protestene bare handler om prisen på flybilletter.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Las críticas de la población local no van dirigidas contra las personas que desean conocer otra cultura, sino contra las consecuencias concretas de la masificación».',
                },
                {
                  prompt: 'Hvilke to miljø- og hverdagskonsekvenser nevnes i tillegg til høye boligpriser?',
                  options: [
                    'Høyt vannforbruk som forverrer tørke, og at lokale nabolagsbutikker erstattes av like kjeder.',
                    'For mye regn om sommeren og færre bussruter om vinteren.',
                    'At alle strender har blitt omgjort til nasjonalparker.',
                    'At restauranter har sluttet å servere spansk mat.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Teksten peker på «el consumo intensivo de agua ... agrava las sequías» og at «las tiendas de barrio cierran y son sustituidas por cadenas idénticas».',
                },
                {
                  prompt: 'Hvordan prøver enkelte spanske kommuner å håndtere presset fra masseturismen?',
                  options: [
                    'Ved å fjerne turistskatten og subsidiere flere ferieleiligheter.',
                    'Ved å begrense nye utleielisenser og øke turistskatter for å finansiere kollektivtransport.',
                    'Ved å forby alle besøkende mellom mai og oktober.',
                    'Ved å flytte lokalbefolkningen ut av kystområdene.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«varios ayuntamientos han anunciado medidas más estrictas, desde limitar nuevas licencias hasta aumentar las tasas turísticas para financiar el transporte público».',
                },
                {
                  prompt: 'Hva kjennetegner økoturismemodellen i Costa Rica og naturreservater i Colombia?',
                  options: [
                    'Ubegrenset adgang til nasjonalparker for å øke billettinntektene raskt.',
                    'Begrenset daglig antall besøkende, små familiebedrifter og inntekter som finansierer naturvern.',
                    'Store internasjonale hotellkjeder som styrer all transport.',
                    'At turisme kun tillates for lokale forskere.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«se limita el número diario de entradas ... se fomenta el alojamiento en pequeñas empresas familiares y parte de los ingresos financia directamente la conservación del bosque tropical».',
                },
                {
                  prompt: 'Hva betyr uttrykket «las comunidades anfitrionas» i siste setning av teksten?',
                  options: [
                    'Lokalsamfunnene som tar imot de reisende.',
                    'De internasjonale flyselskapene som arrangerer turene.',
                    'De reisende som planlegger ferie på egen hånd.',
                    'Myndighetene som bestemmer billettpriser i Europa.',
                  ],
                  correctIndex: 0,
                  explanation: '«Anfitrión / anfitriona» betyr vert; «las comunidades anfitrionas» viser til lokalsamfunnene som er vertskap for turistene.',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst (B1–B2)',
              examNote:
                'Om Udir-eksamen (PSP5830): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (sensorvurdert skriftlig produksjon med sjanger- og registerkrav). Denne sammenhengende luketeksten trener presis B1–B2-grammatikk i kontekst.',
              instruction: 'Les den sammenhengende teksten om masseturisme og ansvarlig reising og velg riktig ord eller verbform for hver av de elleve lukene.',
              clozeTitle: 'Más allá del turismo de masas',
              clozeText:
                'Hace unos años, mi familia siempre [[1]] (viajar) en julio a zonas costeras muy masificadas porque nos parecía la opción más sencilla. Sin embargo, antes de cumplir diecisiete años, yo nunca [[2]] visto de cerca un proyecto real de ecoturismo comunitario. El verano pasado nosotros [[3]] (decidir) cambiar de rumbo e ir a una reserva natural en Costa Rica fuera de temporada. Allí aprendimos mucho sobre [[4]] conservación del bosque tropical y colaboramos [[5]] una cooperativa gestionada por familias locales.\n\n[[6]] más valioso de aquella estancia fue escuchar directamente a los vecinos hablar sobre cómo el turismo masivo había transformado otras regiones vecinas. Cuando nuestra guía nos explicó las normas del parque, [[7]] pidió que respetáramos los senderos señalizados y que evitáramos el plástico de un solo uso. Hoy muchas ciudades españolas también [[8]] (buscar) un equilibrio justo entre los ingresos económicos y la calidad de vida. Si yo [[9]] (poder) diseñar las políticas turísticas de mi país, [[10]] (apoyar) el transporte ferroviario y los alojamientos pequeños. En definitiva, es imprescindible que los viajeros [[11]] (elegir) opciones responsables.',
              questions: [
                {
                  prompt: '«Hace unos años, mi familia siempre ___ en julio a zonas costeras...»',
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
                  prompt: '«El verano pasado nosotros ___ cambiar de rumbo...»',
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
                  prompt: '«...y colaboramos ___ una cooperativa gestionada por familias locales.»',
                  options: ['con', 'por', 'para', 'entre'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: '«Colaborar con» betyr «å samarbeide med».',
                },
                {
                  prompt: '«___ más valioso de aquella estancia fue escuchar...» (det mest verdifulle)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: '«Det mest verdifulle» uttrykkes med nøytralt «lo» + hankjønn entall adjektiv: «Lo más valioso».',
                },
                {
                  prompt: '«Cuando nuestra guía nos explicó las normas..., ___ pidió que respetáramos...» (ba oss)',
                  options: ['nos', 'les', 'los', 'se'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: 'Guiden henvendte seg til oss («nos explicó ... nos pidió») -> indirekte objektspronomen «nos».',
                },
                {
                  prompt: '«Hoy muchas ciudades españolas también ___ un equilibrio justo...»',
                  options: ['buscan', 'buscaron', 'buscaban', 'busquen'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» viser til nåtid med indikativ i 3. person flertall -> «buscan».',
                },
                {
                  prompt: '«Si yo ___ diseñar las políticas turísticas de mi país...» (hvis jeg kunne)',
                  options: ['pudiera', 'puedo', 'pude', 'podré'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum konjunktiv',
                  explanation: 'Hypotetisk «si»-setning om nåtid/fremtid bruker imperfecto de subjuntivo: «Si yo pudiera».',
                },
                {
                  prompt: '«...___ el transporte ferroviario y los alojamientos pequeños.» (ville jeg støtte)',
                  options: ['apoyaría', 'apoyé', 'apoyaba', 'apoye'],
                  correctIndex: 0,
                  grammarTag: 'Kondisjonalis',
                  explanation: 'Hovedsetningen etter «Si yo pudiera...» bruker condicional simple: «apoyaría».',
                },
                {
                  prompt: '«...es imprescindible que los viajeros ___ opciones responsables.»',
                  options: ['elijan', 'eligen', 'eligieron', 'elegirán'],
                  correctIndex: 0,
                  grammarTag: 'Konjunktiv i nåtid (subjuntivo)',
                  explanation: '«Es imprescindible que» utløser presente de subjuntivo; g blir til j foran a: «elijan».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Masseturisme og ansvarlig reising med sjangervalg (220–320 ord)',
              examNote:
                'Velg mellom formell sitatrefleksjon/debattinnlegg og uformelt reisebrev/blogg. Begge sjangrene trener hovedtemaet masseturisme på B1–B2-nivå.',
              targetMin: 220,
              targetMax: 320,
              prompt:
                'Reflekter i en formell drøfting eller sitatrefleksjon (220–320 ord) over utsagnet: «Viajar nos abre la mente, pero el turismo masivo puede destruir lo que venimos a buscar.» Bruk konkrete eksempler fra Spania eller Latin-Amerika og drøft hva myndigheter og reisende bør gjøre.',
              outline: [
                '1. Innledning: Presenter sitatet og forklar hvorfor masseturisme er et hett samfunnstema i dag.',
                '2. Utfordringer: Konsekvenser av masseturisme i f.eks. Barcelona, Mallorca eller Kanariøyene.',
                '3. Alternativer og nyanser: Økoturisme (f.eks. Costa Rica), sesongspredning og lokal verdiskaping.',
                '4. Konklusjon: Eget standpunkt og tydelige anbefalinger (condicional og subjuntivo).',
              ],
              phraseBank: [
                'La cita plantea una paradoja muy actual porque...',
                'Por un lado, el turismo masivo genera empleo; por otro lado, ...',
                'Antes de analizar este problema, muchos no habían percibido...',
                'Sin embargo, existen alternativas sostenibles como...',
                'Si las autoridades aplicaran medidas más claras, ...',
                'Es imprescindible que viajemos de manera más responsable.',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg kommenterer sitatet direkte, bruker konkrete eksempler fra Spania eller Latin-Amerika og drøfter ansvarlig reising innenfor 220–320 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har saklig, formell refleksjonsstruktur med tydelige avsnitt og nyanserte bindeord.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker presist ordforråd om masseturisme, boligpriser, bærekraft og lokalsamfunn.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg behersker imperfektum, preteritum, pluskvamperfektum, kondisjonalis og subjuntivo.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'Muchas personas viajan a España porque hay sol y playa. El turismo da trabajo pero también crea problemas con precios altos. Es mejor viajar en tren y respetar a las personas que viven allí.',
                  comment: 'Tydelig poeng, men mangler kobling til sitatet, dybde, eksempler og avanserte bindeord.',
                },
                {
                  grade: 'Utdypet eksempel – formell sitatrefleksjon (full lengde)',
                  text: 'La cita sobre el turismo masivo refleja una paradoja muy actual: el turismo internacional aporta enormes beneficios económicos a países como España y Costa Rica, pero también plantea retos serios para el medio ambiente y las comunidades locales. Cuando era más joven, mi familia también viajaba en avión casi todos los veranos a zonas muy concurridas, porque antes nadie había cuestionado tanto ese modelo y nos parecía lo más cómodo.\n\nEn ciudades históricas como Barcelona o en islas como Mallorca, sin embargo, el aumento descontrolado de visitantes encareció la vivienda, llenó las calles principales y dificultó la vida cotidiana de muchos residentes. El año pasado, varios ayuntamientos aprobaron nuevas medidas para limitar los pisos turísticos y proteger los barrios tradicionales. Al mismo tiempo, países como Costa Rica demuestran que existe una alternativa viable: allí el ecoturismo financia directamente la conservación de los bosques tropicales y genera ingresos estables para pequeños negocios familiares.\n\nNo obstante, el cambio no depende solo de los gobiernos, sino también de nuestras decisiones individuales. Por un lado, viajar nos abre la mente y crea empleo; por otro lado, debemos evitar la saturación de los mismos lugares en julio y agosto. Si pudiera planificar mi próximo viaje con total libertad, elegiría destinos menos masificados, viajaría en tren siempre que fuera posible y permanecería más días en cada lugar. En definitiva, es necesario que viajemos de manera más consciente para que las generaciones futuras también puedan disfrutar del mundo.',
                  grammarHighlights: [
                    { category: 'Imperfektum & Pluskvamperfektum', examples: 'era, viajaba, parecía / había cuestionado' },
                    { category: 'Preteritum', examples: 'encareció, llenó, dificultó, aprobaron' },
                    { category: 'Condicional & Subjuntivo', examples: 'pudiera -> elegiría, viajaría / es necesario que viajemos, puedan' },
                  ],
                  comment:
                    'Full eksamenslengde (241 ord): direkte kobling til sitatet, presist samfunnsvokabular og sikker kontroll på alle B1–B2-strukturer.',
                },
              ],
              genreChoices: [
                {
                  id: 'formell',
                  badge: 'Formell sjanger',
                  label: 'Sitatrefleksjon eller debattinnlegg',
                  description: 'Saklig og analytisk drøfting av masseturisme med eksempler fra Spania og Latin-Amerika.',
                  prompt:
                    'Reflekter i en formell drøfting eller sitatrefleksjon (220–320 ord) over utsagnet: «Viajar nos abre la mente, pero el turismo masivo puede destruir lo que venimos a buscar.» Bruk konkrete eksempler fra Spania eller Latin-Amerika og drøft hva myndigheter og reisende bør gjøre.',
                  outline: [
                    '1. Innledning: Presenter sitatet og forklar hvorfor masseturisme er et hett samfunnstema i dag.',
                    '2. Utfordringer: Konsekvenser av masseturisme i f.eks. Barcelona, Mallorca eller Kanariøyene.',
                    '3. Alternativer og nyanser: Økoturisme (f.eks. Costa Rica), sesongspredning og lokal verdiskaping.',
                    '4. Konklusjon: Eget standpunkt og tydelige anbefalinger (condicional og subjuntivo).',
                  ],
                  phraseBank: [
                    'La cita plantea una paradoja muy actual porque...',
                    'Por un lado, el turismo masivo genera empleo; por otro lado, ...',
                    'Antes de analizar este problema, muchos no habían percibido...',
                    'Sin embargo, existen alternativas sostenibles como...',
                    'Si las autoridades aplicaran medidas más claras, ...',
                    'Es imprescindible que viajemos de manera más responsable.',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg kommenterer sitatet direkte, bruker konkrete eksempler fra Spania eller Latin-Amerika og drøfter ansvarlig reising innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Teksten har saklig, formell refleksjonsstruktur med tydelige avsnitt og nyanserte bindeord.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg bruker presist ordforråd om masseturisme, boligpriser, bærekraft og lokalsamfunn.',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg behersker imperfektum, preteritum, pluskvamperfektum, kondisjonalis og subjuntivo.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (utdrag)',
                      text: 'Muchas personas viajan a España porque hay sol y playa. El turismo da trabajo pero también crea problemas con precios altos. Es mejor viajar en tren y respetar a las personas que viven allí.',
                      comment: 'Tydelig poeng, men mangler kobling til sitatet, dybde, eksempler og avanserte bindeord.',
                    },
                    {
                      grade: 'Utdypet eksempel – formell sitatrefleksjon (full lengde)',
                      text: 'La cita sobre el turismo masivo refleja una paradoja muy actual: el turismo internacional aporta enormes beneficios económicos a países como España y Costa Rica, pero también plantea retos serios para el medio ambiente y las comunidades locales. Cuando era más joven, mi familia también viajaba en avión casi todos los veranos a zonas muy concurridas, porque antes nadie había cuestionado tanto ese modelo y nos parecía lo más cómodo.\n\nEn ciudades históricas como Barcelona o en islas como Mallorca, sin embargo, el aumento descontrolado de visitantes encareció la vivienda, llenó las calles principales y dificultó la vida cotidiana de muchos residentes. El año pasado, varios ayuntamientos aprobaron nuevas medidas para limitar los pisos turísticos y proteger los barrios tradicionales. Al mismo tiempo, países como Costa Rica demuestran que existe una alternativa viable: allí el ecoturismo financia directamente la conservación de los bosques tropicales y genera ingresos estables para pequeños negocios familiares.\n\nNo obstante, el cambio no depende solo de los gobiernos, sino también de nuestras decisiones individuales. Por un lado, viajar nos abre la mente y crea empleo; por otro lado, debemos evitar la saturación de los mismos lugares en julio y agosto. Si pudiera planificar mi próximo viaje con total libertad, elegiría destinos menos masificados, viajaría en tren siempre que fuera posible y permanecería más días en cada lugar. En definitiva, es necesario que viajemos de manera más consciente para que las generaciones futuras también puedan disfrutar del mundo.',
                      grammarHighlights: [
                        { category: 'Imperfektum & Pluskvamperfektum', examples: 'era, viajaba, parecía / había cuestionado' },
                        { category: 'Preteritum', examples: 'encareció, llenó, dificultó, aprobaron' },
                        { category: 'Condicional & Subjuntivo', examples: 'pudiera -> elegiría, viajaría / es necesario que viajemos, puedan' },
                      ],
                      comment:
                        'Full eksamenslengde (241 ord): direkte kobling til sitatet, presist samfunnsvokabular og sikker kontroll på alle B1–B2-strukturer.',
                    },
                  ],
                },
                {
                  id: 'uformell',
                  badge: 'Uformell sjanger',
                  label: 'Personlig reisebrev eller e-post til en spansk venn',
                  description: 'Varm, personlig tone (tú) som likevel drøfter masseturisme nyansert.',
                  prompt:
                    'Skriv en lengre, personlig e-post til din spanske venn Javier i Barcelona (220–320 ord) etter at dere har sett nyheter om demonstrasjoner mot masseturisme. Fortell hvordan du selv pleide å tenke om feriereiser, del inntrykk fra en konkret reise eller artikkel, og drøft sammen med ham hvordan unge kan reise mer ansvarlig.',
                  outline: [
                    '1. Vennlig og personlig åpning (¡Hola, Javier! Espero que todo te vaya genial...).',
                    '2. Tilbakeblikk og ny innsikt (imperfektum, pluskvamperfektum og preteritum).',
                    '3. Nyansert samtale om masseturisme vs. økoturisme (lo peor / sin embargo / por otro lado).',
                    '4. Personlige planer og spørsmål til vennen (condicional, subjuntivo og varm avslutning).',
                  ],
                  phraseBank: [
                    '¡Hola, Javier! Espero que todo te vaya muy bien.',
                    'Te escribo porque ayer leí un reportaje sobre el turismo masivo en tu ciudad...',
                    'Antes de leerlo, nunca había pensado en cuánto suben los alquileres...',
                    'Lo que más me sorprendió fue...',
                    'Si vinieras a Noruega, te recomendaría...',
                    'Ojalá pronto podamos organizar un viaje más tranquilo. ¡Un abrazo fuerte!',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg knytter brevet personlig til masseturisme i Spania/Latin-Amerika og drøfter løsninger innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'E-posten har konsekvent uformell vennetone (tú) med naturlige overganger og avslutning.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg kombinerer personlig brevstil med presist B1–B2-vokabular om turisme, bolig og miljø.',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg bruker pluskvamperfektum, preteritum, imperfektum, kondisjonalis, objektspronomen og subjuntivo presist.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (utdrag)',
                      text: '¡Hola, Javier! ¿Qué tal? Vi en la tele que hay demasiados turistas en Barcelona. Es un problema porque todo es caro. Yo quiero viajar en tren la próxima vez. Un abrazo.',
                      comment: 'Passende vennetone, men altfor kort og mangler refleksjon, pluskvamperfektum og subjuntivo.',
                    },
                    {
                      grade: 'Utdypet eksempel – uformell e-post (full lengde)',
                      text: '¡Hola, Javier! ¿Qué tal estás? Espero que todo te vaya genial con las clases este trimestre. Te escribo porque esta semana hemos trabajado en clase sobre el turismo masivo en España y pensé enseguida en ti y en tu barrio de Barcelona.\n\nLa verdad es que, hasta hace un par de años, yo tampoco había reflexionado demasiado sobre este tema. Cuando era más pequeño, mi familia viajaba casi todos los veranos en avión a playas muy concurridas y nos parecía lo más normal del mundo. Sin embargo, el verano pasado fuimos en tren a una zona rural del norte y hablamos con varios vecinos que nos explicaron cómo los pisos turísticos habían encarecido los alquileres en las grandes ciudades. Lo que más me impactó fue entender que el problema no son los viajeros curiosos, sino un modelo que expulsa a la gente local y agota recursos como el agua.\n\nPor otro lado, también leímos sobre el ecoturismo en Costa Rica, donde los visitantes apoyan a pequeños negocios familiares y financian el cuidado de la naturaleza. Si yo pudiera elegir nuestro próximo viaje juntos, evitaría julio y agosto, viajaría en tren y buscaría pueblos menos conocidos donde conocer de verdad la cultura local. Espero que las nuevas normas en tu ciudad ayuden a proteger los barrios tradicionales y que pronto podamos vernos sin tanto estrés turístico. ¿Cómo lo vivís vosotros en el día a día?\n\n¡Cuéntame pronto! Un abrazo muy fuerte,\nHenrik',
                      grammarHighlights: [
                        { category: 'Pluskvamperfektum & Imperfektum', examples: 'había reflexionado, habían encarecido / era, viajaba, parecía' },
                        { category: 'Preteritum & Objektspronomen', examples: 'pensé, fuimos, hablamos, impactó / te escribo, nos explicaron' },
                        { category: 'Kondisjonalis & Subjuntivo', examples: 'pudiera -> evitaría, viajaría, buscaría / espero que ... ayuden, podamos' },
                      ],
                      comment:
                        'Full eksamenslengde (241 ord): naturlig uformell e-post med sterk B1–B2-grammatikk, tydelig refleksjon rundt masseturisme og konsekvent tú-stil.',
                    },
                  ],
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
              prompt: 'Drøft konsekvenser av masseturisme og løsninger for mer bærekraftig reiseliv i Spania og Latin-Amerika.',
              questions: [
                {
                  es: '¿Por qué protestan muchos vecinos en ciudades como Barcelona o en las islas Canarias contra el turismo masivo?',
                  no: 'Hvorfor protesterer mange innbyggere i byer som Barcelona eller på Kanariøyene mot masseturisme?',
                  tipEs:
                    'Porque los pisos turísticos encarecen los alquileres, las tiendas tradicionales cierran y el consumo excesivo de agua agrava las sequías.',
                  audioSrc: null,
                },
                {
                  es: '¿Cómo cambiarías tú la forma de viajar en los próximos años para reducir el impacto negativo?',
                  no: 'Hvordan ville du endret måten å reise på i årene som kommer for å redusere negativ påvirkning?',
                  tipEs:
                    'Intentaría quedarme más tiempo en un solo lugar, viajar fuera de temporada en tren y apoyar negocios familiares locales.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Cómo se puede equilibrar el turismo con la calidad de vida de los vecinos?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkle fakta uten drøfting av tiltak eller konfliktlinjer',
                  spanish:
                    'El turismo da trabajo a muchas personas, pero en verano hay demasiada gente en Barcelona. Los turistas deben respetar las ciudades.',
                  norwegianWhy:
                    'Peker på en reell spenning, men mangler årsaksforklaringer, konkrete tiltak og varierte B1–B2-setningsstrukturer.',
                  highlights: ['Kort hovedpoeng', 'Enkle strukturer', 'Mangler konkrete løsninger'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelige årsaker og eksempler fra både Spania og Latin-Amerika',
                  spanish:
                    'Por un lado, el turismo es un motor económico muy importante para muchas regiones costeras. Sin embargo, los pisos turísticos han subido los alquileres y han cambiado el carácter de los barrios tradicionales. Por eso, varios ayuntamientos limitan las licencias, mientras en Costa Rica el ecoturismo controla el número diario de visitantes.',
                  norwegianWhy:
                    'God oversikt og sammenligning mellom Spania og Costa Rica med presise fagord (motor económico, pisos turísticos, ecoturismo). Kan løftes med hypotetisk refleksjon og subjuntivo.',
                  highlights: ['Konkrete årsakssammenhenger', 'Sammenligning Spania og Costa Rica', 'Saklig register'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Nyansert B1–B2-argumentasjon med før-fortid, si-setning og subjuntivo',
                  spanish:
                    'Durante años, muchas ciudades impulsaron el turismo masivo sin prever hasta qué punto la saturación había transformado la vida cotidiana de sus vecinos. No obstante, la solución no consiste en rechazar a los visitantes, sino en regular el sector con criterios sostenibles. Si los municipios limitaran las viviendas turísticas e invirtieran las tasas en transporte público, protegerían el acceso a la vivienda sin perder los beneficios económicos. Al mismo tiempo, modelos como el ecoturismo en Costa Rica demuestran que es imprescindible que tanto las leyes como los viajeros elijan opciones responsables y respeten el ritmo de las comunidades anfitrionas.',
                  norwegianWhy:
                    'Viser full B1–B2-modenhet: nyansering (no consiste en..., sino en...), pluscuamperfecto (había transformado), hypotetisk si-setning + kondisjonalis (limitaran/invirtieran -> protegerían) og subjuntivo (es imprescindible que elijan y respeten).',
                  highlights: ['Pluscuamperfecto + presis kontrast', 'Hypotetisk si-setning + kondisjonalis', 'Subjuntivo og presise samfunnsbegreper'],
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
              instruction: 'Les det lengre intervjuet med Mateo om utveksling og kulturmøter i Madrid, og svar på alle seks spørsmålene.',
              textTitle: 'Un trimestre en Madrid que amplió mi mirada',
              text: 'Cuando Mateo terminó el segundo año de bachillerato en Oslo, decidió solicitar una beca pública para cursar un trimestre de intercambio en un instituto del centro de Madrid. «Antes de subir al avión estaba convencido de que entendería casi todo porque había estudiado español durante cuatro años», recuerda entre risas. «Sin embargo, durante la primera semana la gente hablaba tan rápido y con tantas expresiones coloquiales que me costaba seguir incluso una conversación sencilla en el patio». Aunque al principio dudó si había tomado la decisión correcta, pronto comprendió que esa sensación de inseguridad formaba parte natural del aprendizaje.\n\nUn factor decisivo para su adaptación fue la convivencia diaria con su familia anfitriona en el barrio de Chamberí. Cenaban juntos cada noche sin televisión y le explicaban con paciencia el significado de los modismos locales, las costumbres escolares y las referencias culturales que aparecían en las noticias. Además, Mateo empezó a colaborar dos tardes por semana como voluntario en un centro juvenil donde organizaban actividades deportivas y apoyo escolar. Allí coincidió con adolescentes procedentes de España, Colombia, Perú y Argentina, y descubrió en primera persona la enorme riqueza y diversidad del español contemporáneo.\n\nHoy Mateo estudia comercio internacional en la universidad y afirma que aquellos tres meses marcaron un antes y un después tanto en su futuro profesional como en su manera de relacionarse con otras culturas. Según explica, aprender un idioma fuera del aula no solo consiste en dominar la gramática, sino en desarrollar empatía, flexibilidad y escucha activa. «Si alguien duda sobre solicitar un intercambio o una práctica laboral en el extranjero, le diría que se atreva sin esperar a hablar de manera perfecta: cometer errores al principio es inevitable y resulta la forma más rápida de crecer».',
              questions: [
                {
                  prompt: 'Hvorfor ble Mateo overrasket den første uka i Madrid?',
                  options: [
                    'Han trodde fire år med spansk var nok, men folk snakket så fort og muntlig at det var vanskelig å følge med.',
                    'Skolen hadde bare undervisning på engelsk for utvekslingselever.',
                    'Han hadde aldri studert spansk før han reiste.',
                    'Det fantes ingen andre ungdommer på skolen i Chamberí.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Han trodde han ville forstå nesten alt etter fire år med spansk, men «la gente hablaba tan rápido y con tantas expresiones coloquiales que me costaba seguir incluso una conversación sencilla».',
                },
                {
                  prompt: 'Hvordan bidro vertsfamilien i Chamberí til at Mateo tilpasset seg?',
                  options: [
                    'De betalte stipendet hans og kjørte ham til skolen hver morgen.',
                    'De spiste middag sammen uten TV og forklarte hverdagsuttrykk, skolevaner og nyheter tålmodig.',
                    'De ga ham betalt jobb i familiebedriften.',
                    'De snakket bare engelsk hjemme de første to månedene.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«Cenaban juntos cada noche sin televisión y le explicaban con paciencia el significado de los modismos locales, las costumbres escolares y las referencias culturales».',
                },
                {
                  prompt: 'Hva gjorde Mateo to ettermiddager i uka ved siden av skolen?',
                  options: [
                    'Han jobbet som frivillig på et ungdomssenter med idrett og leksehjelp.',
                    'Han underviste voksne i norsk grammatikk.',
                    'Han jobbet fulltid på et hotell i sentrum.',
                    'Han tok kveldskurs i økonomi på universitetet.',
                  ],
                  correctIndex: 0,
                  explanation: '«colaborar dos tardes por semana como voluntario en un centro juvenil donde organizaban actividades deportivas y apoyo escolar».',
                },
                {
                  prompt: 'Hva oppdaget Mateo gjennom de andre ungdommene på ungdomssenteret?',
                  options: [
                    'At spansk har stor språklig rikdom og mangfold på tvers av ulike spansktalende land.',
                    'At spansk høres helt likt ut i Spania, Peru og Argentina.',
                    'At ungdom fra Latin-Amerika ikke bruker muntlige uttrykk.',
                    'At det ikke er mulig å forstå andre varianter enn madridspansk.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Han møtte ungdom fra Spania, Colombia, Peru og Argentina og «descubrió en primera persona la enorme riqueza y diversidad del español contemporáneo».',
                },
                {
                  prompt: 'Hva innebærer det å lære et språk utenfor klasserommet, ifølge Mateo?',
                  options: [
                    'Å kun pugge avansert grammatikk og unngå å gjøre feil.',
                    'Å utvikle empati, fleksibilitet og aktiv lytting i tillegg til grammatikk.',
                    'Å bare studere internasjonal handel på universitetet.',
                    'Å lese aviser alene uten å snakke med lokalbefolkningen.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«no solo consiste en dominar la gramática, sino en desarrollar empatía, flexibilidad y escucha activa».',
                },
                {
                  prompt: 'Hvilket råd gir Mateo til andre som vurderer utveksling eller praksis i utlandet?',
                  options: [
                    'Å vente til man snakker helt feilfritt spansk.',
                    'Å tørre å søke uten å vente på perfeksjon, fordi feil i starten er uunngåelige og gir raskest utvikling.',
                    'Å bare reise sammen med en stor gruppe norske venner.',
                    'Å velge et kortere opphold på én uke i stedet for et helt semester.',
                  ],
                  correctIndex: 1,
                  explanation:
                    '«le diría que se atreva sin esperar a hablar de manera perfecta: cometer errores al principio es inevitable y resulta la forma más rápida de crecer».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst (B1–B2)',
              examNote:
                'Om Udir-eksamen (PSP5830): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (sensorvurdert skriftlig produksjon med sjanger- og registerkrav). Denne sammenhengende luketeksten trener presis B1–B2-grammatikk i kontekst.',
              instruction: 'Les hele teksten om Sofías opphold i Madrid og velg riktig ord eller verbform for hver av de ti lukene.',
              clozeTitle: 'La primera experiencia laboral en Madrid',
              clozeText:
                'Antes de viajar a España con una beca europea, Sofía nunca [[1]] vivido fuera de su ciudad natal. Cuando [[2]] (llegar) a Madrid en septiembre, todavía [[3]] (tener) dudas sobre su nivel oral y le preocupaba no entender bien a sus jefes. Sin embargo, cada tarde practicaba [[4]] sus compañeros de piso en [[5]] cocina compartida y anotaba las expresiones nuevas que escuchaba en el metro.\n\nUn mes después, su coordinadora le propuso participar en una reunión con clientes latinoamericanos. Aunque al principio se puso nerviosa, [[6]] salió mucho mejor de lo que esperaba. [[7]] más útil de aquella experiencia fue perder el miedo a equivocarse delante de otros. Hoy Sofía [[8]] (trabajar) como becaria en una organización cultural y asegura que en el futuro [[9]] (seguir) utilizando el español en su carrera. Ojalá más estudiantes noruegos [[10]] (atreverse) a solicitar una estancia internacional.',
              questions: [
                {
                  prompt: '«Antes de viajar a España..., Sofía nunca ___ vivido fuera...»',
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
                  prompt: '«...todavía ___ dudas sobre su nivel oral...»',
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
                  prompt: '«...en ___ cocina compartida...»',
                  options: ['la', 'el', 'las', 'un'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Cocina» er hunkjønn entall og tar bestemt artikkel «la».',
                },
                {
                  prompt: '«Aunque al principio se puso nerviosa, ___ salió mucho mejor...» (det gikk mye bedre for henne)',
                  options: ['le', 'la', 'lo', 'se'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: 'Uttrykket «salirle bien/mejor a alguien» bruker indirekte objektspronomen «le» (for Sofía).',
                },
                {
                  prompt: '«___ más útil de aquella experiencia fue perder el miedo...» (det mest nyttige)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: 'Foran adjektivet «más útil» om et generelt poeng brukes nøytralt «lo».',
                },
                {
                  prompt: '«Hoy Sofía ___ como becaria en una organización cultural...»',
                  options: ['trabaja', 'trabajó', 'trabajaba', 'trabaje'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» viser til nåtid med indikativ -> presens «trabaja».',
                },
                {
                  prompt: '«...asegura que en el futuro ___ utilizando el español...»',
                  options: ['seguirá', 'seguía', 'siguió', 'siga'],
                  correctIndex: 0,
                  grammarTag: 'Futurum (futuro simple)',
                  explanation: 'Fremtidsutsagn («vil fortsette») etter «en el futuro» bruker futuro simple: «seguirá».',
                },
                {
                  prompt: '«Ojalá más estudiantes noruegos ___ a solicitar una estancia internacional.»',
                  options: ['se atrevan', 'se atreven', 'se atrevieron', 'se atreverán'],
                  correctIndex: 0,
                  grammarTag: 'Konjunktiv i nåtid (subjuntivo)',
                  explanation: 'Etter «Ojalá» kreves presente de subjuntivo av «atreverse» (3. person flertall): «se atrevan».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Formell søknads-e-post eller uformelt blogginnlegg (220–320 ord)',
              examNote:
                'Her velger du selv mellom formell (usted/ustedes) og uformell (tú/vosotros) sjanger. Legg merke til hvordan hilsen, frasebank og stilnivå endrer seg.',
              targetMin: 220,
              targetMax: 320,
              prompt:
                'Skriv en formell søknads-e-post (220–320 ord) til ansvarlige for et utvekslings- eller praksisprogram i et spansktalende land. Presenter deg selv, beskriv tidligere erfaring og utfordringer, og begrunn hva oppholdet vil bety for fremtiden din.',
              outline: [
                '1. Formell åpning og hensikt (Estimados responsables: / Me dirijo a ustedes para...).',
                '2. Bakgrunn, språkerfaring og tidligere praksis (preteritum, imperfektum og pluskvamperfektum).',
                '3. Motivasjon og forventninger til kulturmøtet (condicional og futuro simple).',
                '4. Høflig avslutning med konjunktiv og formell hilsen (Espero que consideren... / Atentamente,).',
              ],
              phraseBank: [
                'Estimados responsables del programa:',
                'Me dirijo a ustedes con el fin de solicitar...',
                'Antes de participar en ese proyecto, nunca había...',
                'El año pasado trabajé como voluntario en...',
                'Estoy convencida de que esta estancia supondrá...',
                'Espero que consideren positivamente mi solicitud. Atentamente,',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg presenterer bakgrunn, erfaring, utfordringer og fremtidsmål innenfor 220–320 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Søknaden følger konsekvent formell e-poststruktur med usted/ustedes og høflig avslutning.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker formelt og presist ordforråd om utdanning, arbeid og kulturmøter uten muntlige uttrykk.',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg behersker preteritum, imperfektum, pluskvamperfektum, futurum, kondisjonalis og subjuntivo.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'Hola, me llamo Sara y quiero trabajar en Valencia este verano. Estudio español en el colegio y soy simpática. Me gusta hablar con la gente. Espero recibir una respuesta.',
                  comment: 'For uformell til å være formell søknad og altfor kort, men viser grunnleggende setningsstruktur.',
                },
                {
                  grade: 'Utdypet eksempel – formell søknads-e-post (full lengde)',
                  text: 'Estimados responsables del programa:\n\nMe llamo Sara Solberg, tengo diecisiete años y actualmente curso el segundo año de bachillerato en Trondheim. Me dirijo a ustedes porque me gustaría solicitar una plaza en su programa de intercambio juvenil en Valencia durante el próximo trimestre de otoño.\n\nLlevo casi cinco años estudiando español en el colegio y siempre he disfrutado aprendiendo sobre la historia y la vida cotidiana del mundo hispanohablante. Antes del verano pasado, nunca había trabajado en un entorno internacional, pero participé como voluntaria en un campamento deportivo cerca de mi ciudad. Allí organicé actividades para niños y aprendí a colaborar con personas de distintas culturas. Al principio me ponía un poco nerviosa cuando tenía que resolver problemas en otro idioma, pero poco a poco gané confianza y descubrí que escuchar con atención es tan importante como hablar rápido.\n\nAunque sé que los primeros días en España supondrán un reto lingüístico, estoy convencida de que convivir con una familia anfitriona me permitirá mejorar mi fluidez oral de una manera que ningún libro puede sustituir. Además, en el futuro quiero estudiar relaciones internacionales y trabajar con proyectos educativos entre Europa y América Latina, por lo que esta estancia sería una base excelente para mi formación. Por mi parte, puedo aportar entusiasmo, puntualidad y ganas de compartir costumbres noruegas con mis compañeros de clase. Espero que consideren positivamente mi solicitud.\n\nAgradezco de antemano su tiempo y atención.\nAtentamente,\nSara Solberg',
                  grammarHighlights: [
                    { category: 'Imperfektum & Pluskvamperfektum', examples: 'ponía, tenía / había trabajado' },
                    { category: 'Preteritum', examples: 'participé, organicé, aprendí, gané, descubrí' },
                    { category: 'Condicional / Futuro / Subjuntivo', examples: 'me gustaría, sería / supondrán, permitirá / consideren' },
                  ],
                  comment:
                    'Full eksamenslengde (238 ord): overbevisende formell e-post med sikker tiltaleform (ustedes), pluskvamperfektum, preteritum, imperfektum, futuro, condicional og subjuntivo.',
                },
              ],
              genreChoices: [
                {
                  id: 'formell',
                  badge: 'Formell sjanger',
                  label: 'Formell søknads-e-post (usted/ustedes)',
                  description: 'Søknad til ansvarlige for et utvekslings- eller praksisprogram i Spania/Latin-Amerika.',
                  prompt:
                    'Skriv en formell søknads-e-post (220–320 ord) til ansvarlige for et utvekslings- eller praksisprogram i et spansktalende land. Presenter deg selv, beskriv tidligere erfaring og utfordringer, og begrunn hva oppholdet vil bety for fremtiden din.',
                  outline: [
                    '1. Formell åpning og hensikt (Estimados responsables: / Me dirijo a ustedes para...).',
                    '2. Bakgrunn, språkerfaring og tidligere praksis (preteritum, imperfektum og pluskvamperfektum).',
                    '3. Motivasjon og forventninger til kulturmøtet (condicional og futuro simple).',
                    '4. Høflig avslutning med konjunktiv og formell hilsen (Espero que consideren... / Atentamente,).',
                  ],
                  phraseBank: [
                    'Estimados responsables del programa:',
                    'Me dirijo a ustedes con el fin de solicitar...',
                    'Antes de participar en ese proyecto, nunca había...',
                    'El año pasado trabajé como voluntario en...',
                    'Estoy convencida de que esta estancia supondrá...',
                    'Espero que consideren positivamente mi solicitud. Atentamente,',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg presenterer bakgrunn, erfaring, utfordringer og fremtidsmål innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Søknaden følger konsekvent formell e-poststruktur med usted/ustedes og høflig avslutning.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg bruker formelt og presist ordforråd om utdanning, arbeid og kulturmøter uten muntlige uttrykk.',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg behersker preteritum, imperfektum, pluskvamperfektum, futurum, kondisjonalis og subjuntivo.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (utdrag)',
                      text: 'Hola, me llamo Sara y quiero trabajar en Valencia este verano. Estudio español en el colegio y soy simpática. Me gusta hablar con la gente. Espero recibir una respuesta.',
                      comment: 'For uformell til å være formell søknad og altfor kort, men viser grunnleggende setningsstruktur.',
                    },
                    {
                      grade: 'Utdypet eksempel – formell søknads-e-post (full lengde)',
                      text: 'Estimados responsables del programa:\n\nMe llamo Sara Solberg, tengo diecisiete años y actualmente curso el segundo año de bachillerato en Trondheim. Me dirijo a ustedes porque me gustaría solicitar una plaza en su programa de intercambio juvenil en Valencia durante el próximo trimestre de otoño.\n\nLlevo casi cinco años estudiando español en el colegio y siempre he disfrutado aprendiendo sobre la historia y la vida cotidiana del mundo hispanohablante. Antes del verano pasado, nunca había trabajado en un entorno internacional, pero participé como voluntaria en un campamento deportivo cerca de mi ciudad. Allí organicé actividades para niños y aprendí a colaborar con personas de distintas culturas. Al principio me ponía un poco nerviosa cuando tenía que resolver problemas en otro idioma, pero poco a poco gané confianza y descubrí que escuchar con atención es tan importante como hablar rápido.\n\nAunque sé que los primeros días en España supondrán un reto lingüístico, estoy convencida de que convivir con una familia anfitriona me permitirá mejorar mi fluidez oral de una manera que ningún libro puede sustituir. Además, en el futuro quiero estudiar relaciones internacionales y trabajar con proyectos educativos entre Europa y América Latina, por lo que esta estancia sería una base excelente para mi formación. Por mi parte, puedo aportar entusiasmo, puntualidad y ganas de compartir costumbres noruegas con mis compañeros de clase. Espero que consideren positivamente mi solicitud.\n\nAgradezco de antemano su tiempo y atención.\nAtentamente,\nSara Solberg',
                      grammarHighlights: [
                        { category: 'Imperfektum & Pluskvamperfektum', examples: 'ponía, tenía / había trabajado' },
                        { category: 'Preteritum', examples: 'participé, organicé, aprendí, gané, descubrí' },
                        { category: 'Condicional / Futuro / Subjuntivo', examples: 'me gustaría, sería / supondrán, permitirá / consideren' },
                      ],
                      comment:
                        'Full eksamenslengde (238 ord): overbevisende formell e-post med sikker tiltaleform (ustedes), pluskvamperfektum, preteritum, imperfektum, futuro, condicional og subjuntivo.',
                    },
                  ],
                },
                {
                  id: 'uformell',
                  badge: 'Uformell sjanger',
                  label: 'Uformelt blogginnlegg til norske elever (tú/vosotros)',
                  description: 'Personlig og motiverende fortelling til jevnaldrende om utveksling og språklæring.',
                  prompt:
                    'Skriv et uformelt og personlig blogginnlegg til andre norske videregåendeelever (220–320 ord) om hvorfor språkutveksling eller praksis i et spansktalende land er verdt å prøve. Del konkrete erfaringer eller forventninger, hva som var eller kan være vanskelig i starten, og gi ærlige råd.',
                  outline: [
                    '1. Engasjerende bloggåpning (¡Hola a todos! / ¿Os habéis planteado alguna vez...?).',
                    '2. Tilbakeblikk: Forventninger vs. første møte med hverdagen (pluskvamperfektum, imperfektum og preteritum).',
                    '3. Hva kulturmøtet gir (lo mejor / por un lado / por otro lado).',
                    '4. Ærlige råd og oppmuntrende avslutning (os recomiendo que + subjuntivo / condicional).',
                  ],
                  phraseBank: [
                    '¡Hola a todos! Si estáis dudando sobre hacer un intercambio...',
                    'Antes de llegar, nunca había hablado español fuera del aula...',
                    'Al principio me daba un poco de vergüenza, pero...',
                    'Lo mejor de todo fue descubrir que...',
                    'Si tuviera que daros un solo consejo, os diría que...',
                    'Ojalá os animéis a intentarlo. ¡Contadme vuestras dudas abajo!',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg deler konkrete erfaringer/utfordringer og gir nyttige råd om språkutveksling innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Blogginnlegget har varm, uformell stil (tú/vosotros), gode avsnitt og engasjerende avslutning.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg bruker varierte uttrykk om utdanning, arbeid, kulturmøter og personlig utvikling.',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg kontrollerer fortidsformer, kondisjonalis, objektspronomen og subjuntivo i uformell stil.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (utdrag)',
                      text: '¡Hola! Estudiar en España es muy divertido. Conoces a mucha gente y hablas español todos los días. Al principio es un poco difícil, pero después te gusta mucho. ¡Anímate!',
                      comment: 'Hyggelig tone, men altfor kort og mangler konkret historie, nyansering og B1–B2-strukturer.',
                    },
                    {
                      grade: 'Utdypet eksempel – uformelt blogginnlegg (full lengde)',
                      text: '¡Hola a todos! Si estáis en segundo de bachillerato y os habéis preguntado alguna vez si merece la pena pasar un trimestre en España o en América Latina, hoy os quiero contar mi propia experiencia. Antes de solicitar una beca para estudiar en Valencia, yo nunca había vivido lejos de mi familia y pensaba que entendería casi todo porque llevaba cuatro años estudiando español en Noruega.\n\n¡Qué sorpresa me llevé la primera semana! La gente hablaba rapidísimo, usaba expresiones que nunca aparecían en los libros y, al principio, me daba bastante vergüenza cometer errores delante de mis compañeros nuevos. Sin embargo, mi familia anfitriona me ayudó muchísimo: cenábamos juntos cada noche y me explicaban todo con paciencia. Además, empecé a entrenar en un club local y conocí a chicos de España, Colombia y México. Lo más bonito de aquellos meses fue comprobar que el español abre puertas a culturas muy distintas entre sí.\n\nPor supuesto, no todo fue fácil: hubo días en los que echaba de menos a mis amigos de casa y me costaba seguir algunas clases de historia. Aun así, si tuviera que daros un solo consejo, os diría que os atreváis a salir de vuestra zona de confort. En el futuro, hablar otro idioma con seguridad os abrirá muchas oportunidades laborales y personales. Ojalá os animéis a probarlo alguna vez. ¿A qué ciudad hispanohablante os gustaría viajar? ¡Dejad vuestra respuesta en los comentarios!',
                      grammarHighlights: [
                        { category: 'Pluskvamperfektum & Imperfektum', examples: 'había vivido / pensaba, hablaba, daba, cenábamos' },
                        { category: 'Preteritum & Nøytralt lo', examples: 'me llevé, ayudó, empecé, conocí / Lo más bonito' },
                        { category: 'Kondisjonalis & Subjuntivo', examples: 'tuviera -> os diría / os atreváis, ojalá os animéis' },
                      ],
                      comment:
                        'Full eksamenslengde (236 ord): engasjerende uformell bloggstil med sikker bruk av vosotros, pluskvamperfektum, imperfektum konjunktiv, kondisjonalis og subjuntivo.',
                    },
                  ],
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
            gradeCompass: {
              questionEs: '¿Qué aporta estudiar o hacer prácticas en un país hispanohablante?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Kort svar uten nyanser eller konkret eksemplifisering',
                  spanish:
                    'Estudiar en España es muy bueno porque practicas español todos los días y conoces nuevos amigos. También ayuda para conseguir un trabajo.',
                  norwegianWhy:
                    'Riktig poeng, men overfladisk. Mangler refleksjon om utfordringer, kulturell forståelse og avanserte verbformer.',
                  highlights: ['Kort og generelt', 'Enkel presens', 'Ingen drøfting av utfordringer'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Konkrete fordeler og utfordringer med god flyt',
                  spanish:
                    'Vivir un trimestre en una ciudad como Madrid no solo mejora tu vocabulario, sino que también te enseña cómo hablan las personas en la vida real. Al principio puede resultar difícil seguir conversaciones rápidas con modismos locales, pero convivir con una familia anfitriona y participar en actividades de voluntariado te da mucha confianza para el futuro laboral.',
                  norwegianWhy:
                    'Viser tydelig sammenheng med no solo... sino que también, tar med en realistisk utfordring og bruker presise ord (modismos, familia anfitriona, voluntariado).',
                  highlights: ['No solo... sino que también', 'Realistisk nyansering', 'Godt fag- og samfunnsvokabular'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Selvstendig B1–B2-refleksjon med før-fortid, kondisjonalis og subjuntivo',
                  spanish:
                    'Antes de salir al extranjero, muchos estudiantes creen que dominar la gramática basta, porque nunca habían experimentado lo rápido que cambia el español cotidiano según la región. Sin embargo, una estancia internacional desarrolla competencias que van más allá del aula: empatía, escucha activa y flexibilidad intercultural. Si alguien dudara sobre solicitar una beca o unas prácticas en el mundo hispanohablante, le diría que no espere a hablar de manera perfecta, ya que cometer errores forma parte del aprendizaje. Ojalá más centros educativos fomenten estos intercambios para preparar a los jóvenes ante un mercado laboral cada vez más global.',
                  norwegianWhy:
                    'Kombinerer pluscuamperfecto (habían experimentado), hypotetisk si-setning + kondisjonalis (dudara -> le diría), og subjuntivo både i råd og ønske (que no espere, Ojalá ... fomenten) med et naturlig og variert register.',
                  highlights: ['Pluscuamperfecto + kontrast', 'Hypotetisk si-setning + kondisjonalis', 'Subjuntivo i råd og ønske'],
                },
              ],
            },
          },
          {
            id: 'vgs3-demokrati-politikk',
            title: 'Sett 4: Demokrati, politikk og samfunnsforhold',
            themeBadge: 'Samfunn og politikk (B1–B2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (B1–B2)',
              instruction: 'Les artikkelen om ungdomsdemokrati og samfunnsengasjement i den spansktalende verden og svar på alle seks spørsmålene.',
              textTitle: '¿Desinterés o nuevas formas de participación? La juventud y la democracia',
              text: 'Cada vez que se celebran elecciones generales en España o en distintos países de América Latina, resurge el mismo debate en los medios de comunicación: ¿por qué muchos ciudadanos menores de veinticinco años sienten distancia frente a los partidos políticos tradicionales? Según varios informes recientes sobre cultura cívica, la participación electoral juvenil suele ser más baja que la de generaciones mayores, lo que lleva a algunos comentaristas a hablar de apatía. Sin embargo, cuando los investigadores preguntan directamente a los estudiantes de bachillerato y universidad, descubren un panorama bastante más matizado.\n\nLejos de mostrarse indiferentes ante los problemas sociales, numerosos jóvenes siguen con atención cuestiones como el acceso a la vivienda, el empleo digno, la igualdad de género y la crisis climática. El problema, explican muchos participantes en las encuestas, es que a menudo perciben el debate parlamentario como un espectáculo polarizado en el que se buscan titulares rápidos en lugar de acuerdos duraderos. En países como Chile, Colombia o España, movimientos estudiantiles y asociaciones vecinales han demostrado en los últimos años que la juventud prefiere formas concretas de participación: presupuestos participativos en los municipios, asambleas locales, voluntariado y campañas digitales que presionan a las instituciones para rendir cuentas.\n\nPara fortalecer la democracia a largo plazo, numerosos politólogos coinciden en que no basta con pedir a los jóvenes que voten cada cuatro años. También es necesario reforzar la educación cívica en los institutos, enseñar a verificar fuentes frente a la desinformación en línea y abrir espacios reales donde la voz juvenil influya en decisiones municipales. En definitiva, la salud democrática de cualquier sociedad depende tanto de instituciones transparentes como de ciudadanos informados que confíen en que su participación puede generar cambios reales.',
              questions: [
                {
                  prompt: 'Hvilken vanlig påstand i mediene utfordrer artikkelen allerede i første avsnitt?',
                  options: [
                    'At lavere valgdeltakelse blant unge automatisk betyr at de er likegyldige til samfunnet.',
                    'At unge under tjuefem år ikke har stemmerett i Spania og Latin-Amerika.',
                    'At eldre velgere aldri følger med på politikk.',
                    'At politiske partier har blitt forbudt på universiteter.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Noen kommentatorer snakker om apati på grunn av lavere valgdeltakelse, men når forskere spør unge direkte, «descubren un panorama bastante más matizado».',
                },
                {
                  prompt: 'Hvilke konkrete samfunnsspørsmål er mange unge opptatt av, ifølge undersøkelsene?',
                  options: [
                    'Tilgang på bolig, anstendig arbeid, likestilling og klimakrisen.',
                    'Kun utenrikshandel og skatteregler for store banker.',
                    'Bare idrettsarrangementer og underholdningsprogrammer.',
                    'Å avskaffe lokale kommunestyrer.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«siguen con atención cuestiones como el acceso a la vivienda, el empleo digno, la igualdad de género y la crisis climática».',
                },
                {
                  prompt: 'Hvorfor opplever mange unge avstand til tradisjonell partipolitikk?',
                  options: [
                    'Fordi de opplever debatten som polarisert og mer opptatt av raske overskrifter enn varige løsninger.',
                    'Fordi det ikke finnes politiske partier på sosiale medier.',
                    'Fordi politiske valg bare holdes hvert tiende år.',
                    'Fordi ungdommer ikke får lov til å delta i lokale foreninger.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«perciben el debate parlamentario como un espectáculo polarizado en el que se buscan titulares rápidos en lugar de acuerdos duraderos».',
                },
                {
                  prompt: 'Hvilke former for demokratisk deltakelse foretrekker mange unge i land som Chile, Colombia og Spania?',
                  options: [
                    'Deltakende kommunebudsjetter, lokale forsamlinger, frivillighet og digitale kampanjer.',
                    'Å boikotte all lokal aktivitet og kun lese trykte aviser.',
                    'Å overlate alle beslutninger til internasjonale selskaper.',
                    'Å unngå enhver kontakt med skoler og nabolag.',
                  ],
                  correctIndex: 0,
                  explanation:
                    'Teksten nevner «presupuestos participativos en los municipios, asambleas locales, voluntariado y campañas digitales».',
                },
                {
                  prompt: 'Hva mener statsvitere må til i tillegg til å oppfordre unge til å stemme ved valg?',
                  options: [
                    'Styrke demokratiopplæringen i skolen, trene kildekritikk mot desinformasjon og gi unge reell innflytelse lokalt.',
                    'Fjerne all politisk debatt fra internett og skoler.',
                    'Gjøre det obligatorisk for elever å melde seg inn i et politisk parti.',
                    'Redusere antallet lokalvalg for å spare penger.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«reforzar la educación cívica en los institutos, enseñar a verificar fuentes frente a la desinformación en línea y abrir espacios reales donde la voz juvenil influya en decisiones municipales».',
                },
                {
                  prompt: 'Hva betyr uttrykket «rendir cuentas» i slutten av andre avsnitt?',
                  options: [
                    'Å stå til ansvar / gjøre rede for beslutningene sine.',
                    'Å gi opp en politisk kampanje.',
                    'Å stenge digitale plattformer før et valg.',
                    'Å samle inn penger til en skolefest.',
                  ],
                  correctIndex: 0,
                  explanation: '«Rendir cuentas» betyr å stå til ansvar eller avlegge regnskap for egne handlinger og beslutninger.',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst (B1–B2)',
              examNote:
                'Om Udir-eksamen (PSP5830): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (sensorvurdert skriftlig produksjon med sjanger- og registerkrav). Denne sammenhengende luketeksten trener presis B1–B2-grammatikk i kontekst.',
              instruction: 'Les teksten om en skoledebatt om demokrati og velg riktig ord eller verbform for hver av de elleve lukene.',
              clozeTitle: 'Un debate escolar sobre la participación ciudadana',
              clozeText:
                'Hace dos años, en nuestro instituto casi nadie [[1]] (hablar) de política municipal fuera de la clase de historia. Antes de las últimas elecciones locales, muchos estudiantes nunca [[2]] asistido a una reunión del ayuntamiento ni sabían cómo se decidía el presupuesto juvenil. Sin embargo, el trimestre pasado un grupo de alumnos [[3]] (organizar) un foro abierto sobre [[4]] libertad de expresión, la vivienda y el transporte público, y varios concejales aceptaron debatir [[5]] nosotros.\n\n[[6]] más interesante de la jornada fue comprobar que, cuando los representantes escuchaban de verdad, los jóvenes proponían soluciones muy concretas. Una concejala [[7]] aseguró que llevaría nuestras propuestas al pleno municipal del mes siguiente. Hoy cada vez más estudiantes [[8]] (comprender) que la democracia exige compromiso diario y que en el futuro [[9]] (deber) contrastar bien las noticias falsas. Si todos los municipios [[10]] (escuchar) a sus jóvenes con regularidad, la confianza ciudadana crecería. Por eso es fundamental que la escuela [[11]] (fomentar) el diálogo respetuoso.',
              questions: [
                {
                  prompt: '«Hace dos años, en nuestro instituto casi nadie ___ de política municipal...»',
                  options: ['hablaba', 'habló', 'habla', 'hable'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Bakgrunnsbeskrivelse av hvordan det pleide å være for to år siden -> imperfektum «hablaba».',
                },
                {
                  prompt: '«Antes de las últimas elecciones..., muchos estudiantes nunca ___ asistido...»',
                  options: ['habían', 'han', 'hubieron', 'habrían'],
                  correctIndex: 0,
                  grammarTag: 'Pluskvamperfektum',
                  explanation: 'Før-fortid («hadde aldri deltatt» før valget) bruker pluscuamperfecto: «habían asistido».',
                },
                {
                  prompt: '«...el trimestre pasado un grupo de alumnos ___ un foro abierto...»',
                  options: ['organizó', 'organizaba', 'organiza', 'organizaría'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'Avsluttet enkelthendelse i forrige termin («el trimestre pasado») med «un grupo» (3. pers. entall) -> «organizó».',
                },
                {
                  prompt: '«...un foro abierto sobre ___ libertad de expresión...»',
                  options: ['la', 'el', 'las', 'un'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Libertad» er hunkjønn entall (ord på -tad/-dad er hunkjønn) -> bestemt artikkel «la».',
                },
                {
                  prompt: '«...varios concejales aceptaron debatir ___ nosotros.»',
                  options: ['con', 'por', 'para', 'entre'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: '«Å debattere med oss» bruker preposisjonen «con».',
                },
                {
                  prompt: '«___ más interesante de la jornada fue comprobar...» (det mest interessante)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: 'Nøytralt «lo» brukes foran adjektiv for å uttrykke «det mest interessante».',
                },
                {
                  prompt: '«Una concejala ___ aseguró que llevaría nuestras propuestas...» (forsikret oss)',
                  options: ['nos', 'les', 'los', 'me'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: 'Sammenhengen viser at det gjaldt «nuestras propuestas» -> indirekte objektspronomen «nos».',
                },
                {
                  prompt: '«Hoy cada vez más estudiantes ___ que la democracia exige compromiso diario...»',
                  options: ['comprenden', 'comprendieron', 'comprendían', 'comprendan'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» med faktakonstatering i 3. person flertall krever indikativ presens: «comprenden».',
                },
                {
                  prompt: '«...y que en el futuro ___ contrastar bien las noticias falsas.» (vil måtte)',
                  options: ['deberán', 'debían', 'debieron', 'deban'],
                  correctIndex: 0,
                  grammarTag: 'Futurum (futuro simple)',
                  explanation: 'Fremtidsutsagn etter «en el futuro» bruker futuro simple: «deberán».',
                },
                {
                  prompt: '«Si todos los municipios ___ a sus jóvenes con regularidad, la confianza ciudadana crecería.»',
                  options: ['escucharan', 'escuchan', 'escucharon', 'escucharán'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum konjunktiv',
                  explanation: 'Hypotetisk «si»-setning koblet med kondisjonalis («crecería») krever imperfecto de subjuntivo: «escucharan».',
                },
                {
                  prompt: '«Por eso es fundamental que la escuela ___ el diálogo respetuoso.»',
                  options: ['fomente', 'fomenta', 'fomentó', 'fomentará'],
                  correctIndex: 0,
                  grammarTag: 'Konjunktiv i nåtid (subjuntivo)',
                  explanation: 'Verdidom med subjektskifte («es fundamental que la escuela...») utløser presente de subjuntivo: «fomente».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Demokrati og samfunnsengasjement med sjangervalg (220–320 ord)',
              examNote:
                'Velg mellom formelt debattinnlegg/brev til lokalpolitikere og uformell refleksjon til en spansktalende venn. Begge trener presis samfunns- og demokratiterminologi på B1–B2-nivå.',
              targetMin: 220,
              targetMax: 320,
              prompt:
                'Skriv et formelt debattinnlegg eller leserbrev til lokalpolitikere (220–320 ord) om hvordan kommuner og skoler kan styrke unges demokratiske deltakelse. Drøft årsaker til politisk avstand, løft frem minst to konkrete forslag (f.eks. ungdomsråd, kildekritikk eller deltakende budsjett), og begrunn hvorfor dette er viktig for fremtiden.',
              outline: [
                '1. Formell innledning: Presenter temaet og hvorfor unges stemme i demokratiet angår hele samfunnet.',
                '2. Analyse av utfordringen: Hvorfor mange unge opplever avstand til tradisjonell politikk (imperfektum, preteritum og pluskvamperfektum).',
                '3. Konkrete tiltak: Skoledebatt, kildekritikk og medbestemmelse i kommunen (por un lado / además / si + imperf. subj. -> condicional).',
                '4. Formell konklusjon: Tydelig oppfordring til politikerne (es necesario que / espero que + subjuntivo).',
              ],
              phraseBank: [
                'Estimados representantes municipales:',
                'En el debate público actual suele afirmarse que...',
                'Sin embargo, lo más preocupante no es el desinterés, sino...',
                'Por ello, considero imprescindible que las instituciones...',
                'Si los municipios abrieran espacios reales de diálogo, los jóvenes...',
                'En definitiva, fortalecer la democracia exige...',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg drøfter unges demokratiske deltakelse og kommer med konkrete, begrunnede forslag innenfor 220–320 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Teksten har konsekvent formell og saklig debattstil med tydelige avsnitt og nyanserte bindeord.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker presise samfunnsfaglige begreper på spansk (participación ciudadana, desinformación, instituciones, igualdad).',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg behersker fortidsformer (inkl. pluskvamperfektum), kondisjonalis, hypotetiske si-setninger og konjunktiv i nåtid.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'La democracia es muy importante para todos. Muchos jóvenes no votan porque piensan que los políticos no escuchan. En el instituto debemos hablar más de política y votar en las elecciones.',
                  comment: 'Klart hovedpoeng, men altfor kort og mangler konkret drøfting, formelt register og B1–B2-strukturer.',
                },
                {
                  grade: 'Utdypet eksempel – formelt debattinnlegg (full lengde)',
                  text: 'Estimados representantes municipales:\n\nTras cada convocatoria electoral suele repetirse la misma preocupación en los medios: la baja participación de los ciudadanos más jóvenes. Sin embargo, reducir este fenómeno a una supuesta apatía juvenil resulta demasiado simple. Antes de que los debates políticos se trasladaran principalmente a vídeos breves en redes sociales, muchos estudiantes ya habían percibido una gran distancia entre el lenguaje de los partidos y los problemas cotidianos que les afectan, como la vivienda, el empleo o el futuro del clima.\n\nPor un lado, la desinformación digital y la polarización constante dificultan que los jóvenes confíen en las instituciones democráticas. Por otro lado, cuando los institutos y los municipios ofrecen espacios reales de participación, la respuesta cambia por completo. El año pasado, varios centros escolares de nuestra región organizaron jornadas sobre presupuestos participativos en las que el alumnado analizó necesidades locales y presentó propuestas viables. Lo más significativo fue comprobar el entusiasmo y la responsabilidad con que participaron los estudiantes.\n\nPor todo ello, si las autoridades locales escucharan de manera regular a los consejos juveniles y reforzaran la educación cívica en los colegios, aumentaría la confianza en el sistema democrático. En definitiva, es imprescindible que las instituciones rindan cuentas con claridad y que abran canales accesibles para la juventud, porque una democracia sólida solo se construye cuando todas las generaciones sienten que su voz importa.',
                  grammarHighlights: [
                    { category: 'Pluskvamperfektum & Preteritum', examples: 'habían percibido / organizaron, analizó, presentó, fue' },
                    { category: 'Si-setning & Kondisjonalis', examples: 'Si ... escucharan y reforzaran -> aumentaría' },
                    { category: 'Konjunktiv i nåtid & Nøytralt lo', examples: 'dificultan que ... confíen, es imprescindible que ... rindan, abran / Lo más significativo' },
                  ],
                  comment:
                    'Full eksamenslengde (226 ord): modent formelt debattinnlegg med samfunnsfaglig presisjon, pluskvamperfektum, hypotetisk si-setning og sikker bruk av konjunktiv.',
                },
              ],
              genreChoices: [
                {
                  id: 'formell',
                  badge: 'Formell sjanger',
                  label: 'Formelt debattinnlegg eller leserbrev',
                  description: 'Saklig og argumenterende innlegg rettet mot lokalpolitikere eller en avis.',
                  prompt:
                    'Skriv et formelt debattinnlegg eller leserbrev til lokalpolitikere (220–320 ord) om hvordan kommuner og skoler kan styrke unges demokratiske deltakelse. Drøft årsaker til politisk avstand, løft frem minst to konkrete forslag (f.eks. ungdomsråd, kildekritikk eller deltakende budsjett), og begrunn hvorfor dette er viktig for fremtiden.',
                  outline: [
                    '1. Formell innledning: Presenter temaet og hvorfor unges stemme i demokratiet angår hele samfunnet.',
                    '2. Analyse av utfordringen: Hvorfor mange unge opplever avstand til tradisjonell politikk (imperfektum, preteritum og pluskvamperfektum).',
                    '3. Konkrete tiltak: Skoledebatt, kildekritikk og medbestemmelse i kommunen (por un lado / además / si + imperf. subj. -> condicional).',
                    '4. Formell konklusjon: Tydelig oppfordring til politikerne (es necesario que / espero que + subjuntivo).',
                  ],
                  phraseBank: [
                    'Estimados representantes municipales:',
                    'En el debate público actual suele afirmarse que...',
                    'Sin embargo, lo más preocupante no es el desinterés, sino...',
                    'Por ello, considero imprescindible que las instituciones...',
                    'Si los municipios abrieran espacios reales de diálogo, los jóvenes...',
                    'En definitiva, fortalecer la democracia exige...',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg drøfter unges demokratiske deltakelse og kommer med konkrete, begrunnede forslag innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Teksten har konsekvent formell og saklig debattstil med tydelige avsnitt og nyanserte bindeord.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg bruker presise samfunnsfaglige begreper på spansk (participación ciudadana, desinformación, instituciones, igualdad).',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg behersker fortidsformer (inkl. pluskvamperfektum), kondisjonalis, hypotetiske si-setninger og konjunktiv i nåtid.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (utdrag)',
                      text: 'La democracia es muy importante para todos. Muchos jóvenes no votan porque piensan que los políticos no escuchan. En el instituto debemos hablar más de política y votar en las elecciones.',
                      comment: 'Klart hovedpoeng, men altfor kort og mangler konkret drøfting, formelt register og B1–B2-strukturer.',
                    },
                    {
                      grade: 'Utdypet eksempel – formelt debattinnlegg (full lengde)',
                      text: 'Estimados representantes municipales:\n\nTras cada convocatoria electoral suele repetirse la misma preocupación en los medios: la baja participación de los ciudadanos más jóvenes. Sin embargo, reducir este fenómeno a una supuesta apatía juvenil resulta demasiado simple. Antes de que los debates políticos se trasladaran principalmente a vídeos breves en redes sociales, muchos estudiantes ya habían percibido una gran distancia entre el lenguaje de los partidos y los problemas cotidianos que les afectan, como la vivienda, el empleo o el futuro del clima.\n\nPor un lado, la desinformación digital y la polarización constante dificultan que los jóvenes confíen en las instituciones democráticas. Por otro lado, cuando los institutos y los municipios ofrecen espacios reales de participación, la respuesta cambia por completo. El año pasado, varios centros escolares de nuestra región organizaron jornadas sobre presupuestos participativos en las que el alumnado analizó necesidades locales y presentó propuestas viables. Lo más significativo fue comprobar el entusiasmo y la responsabilidad con que participaron los estudiantes.\n\nPor todo ello, si las autoridades locales escucharan de manera regular a los consejos juveniles y reforzaran la educación cívica en los colegios, aumentaría la confianza en el sistema democrático. En definitiva, es imprescindible que las instituciones rindan cuentas con claridad y que abran canales accesibles para la juventud, porque una democracia sólida solo se construye cuando todas las generaciones sienten que su voz importa.',
                      grammarHighlights: [
                        { category: 'Pluskvamperfektum & Preteritum', examples: 'habían percibido / organizaron, analizó, presentó, fue' },
                        { category: 'Si-setning & Kondisjonalis', examples: 'Si ... escucharan y reforzaran -> aumentaría' },
                        { category: 'Konjunktiv i nåtid & Nøytralt lo', examples: 'dificultan que ... confíen, es imprescindible que ... rindan, abran / Lo más significativo' },
                      ],
                      comment:
                        'Full eksamenslengde (226 ord): modent formelt debattinnlegg med samfunnsfaglig presisjon, pluskvamperfektum, hypotetisk si-setning og sikker bruk av konjunktiv.',
                    },
                  ],
                },
                {
                  id: 'uformell',
                  badge: 'Uformell sjanger',
                  label: 'Personlig brev eller kommentar til en spansktalende venn',
                  description: 'Personlig, engasjert samtale (tú) om hvordan ungdom opplever demokrati og samfunn.',
                  prompt:
                    'Skriv en lengre, personlig e-post til din spansktalende venninne Camila i Chile eller Spania (220–320 ord) om hvordan ungdom i Norge og hennes land engasjerer seg i demokrati og samfunnsspørsmål. Fortell om en skoledebatt eller et valg du har fulgt, sammenlign utfordringer som desinformasjon og ulikhet, og del hva du håper for fremtiden.',
                  outline: [
                    '1. Personlig åpning med hilsen og kobling til samfunnsdebatten (¡Hola, Camila! ¿Cómo estás?).',
                    '2. Konkret opplevelse fra skolevalg eller debatt (imperfektum, pluskvamperfektum og preteritum).',
                    '3. Egen refleksjon om muligheter og utfordringer for unges engasjement (lo bueno / lo difícil / sin embargo).',
                    '4. Fremtidsønsker og direkte spørsmål til vennen (condicional, subjuntivo og varm hilsen).',
                  ],
                  phraseBank: [
                    '¡Hola, Camila! Espero que todo te vaya bien por allí.',
                    'Te escribo porque esta semana tuvimos un debate en el instituto sobre...',
                    'Antes de aquel debate, yo nunca había pensado en...',
                    'Lo que más me preocupa hoy en día es...',
                    'Si pudiéramos cambiar algo en cómo se debate en internet, yo...',
                    'Ojalá cada vez más jóvenes sientan que su opinión cuenta. ¡Un abrazo!',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg reflekterer personlig og konkret rundt ungdom, demokrati og samfunnsforhold innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Brevet har varm, konsekvent uformell stil (tú) med naturlige overganger og gode spørsmål til mottakeren.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg kombinerer naturlig vennetone med godt samfunnsvokabular uten gjentakelser.',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg kontrollerer pluskvamperfektum, preteritum, imperfektum, objektspronomen, kondisjonalis og subjuntivo.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (utdrag)',
                      text: '¡Hola, Camila! ¿Qué tal? Hoy hablamos en clase sobre la política y los jóvenes. Creo que es importante votar y leer noticias verdaderas. ¿Cómo es en tu país? Un abrazo.',
                      comment: 'Fin åpning, men altfor kort og mangler konkret opplevelse, nyansering og B1–B2-grammatikk.',
                    },
                    {
                      grade: 'Utdypet eksempel – uformell e-post (full lengde)',
                      text: '¡Hola, Camila! ¿Qué tal todo por allí? Espero que estés bien y que los exámenes de este trimestre no te tengan demasiado ocupada. Te escribo porque el martes tuvimos un debate escolar en mi instituto sobre la juventud y la democracia, y me acordé muchísimo de lo que me contaste sobre los movimientos estudiantiles en tu país.\n\nTe confieso que, hasta el año pasado, yo nunca había seguido de cerca la política local porque siempre pensaba que las discusiones entre partidos eran demasiado agresivas y aburridas. Sin embargo, cuando los candidatos vinieron a nuestra escuela y respondieron directamente a nuestras preguntas sobre el transporte público, la salud mental y el medio ambiente, cambié bastante de opinión. Lo mejor del encuentro fue ver que casi toda mi clase participó con respeto y con argumentos muy bien preparados.\n\nAun así, creo que hoy tenemos un reto enorme con las noticias falsas en redes sociales: a veces resulta muy difícil distinguir un dato fiable de un rumor diseñado solo para provocar enfado. Si yo pudiera mejorar algo en nuestra sociedad, crearía más espacios de diálogo entre jóvenes y políticos locales durante todo el año, no solo una semana antes de votar. Ojalá nuestra generación siga defendiendo la libertad de expresión y la igualdad sin perder la capacidad de escuchar a quienes piensan distinto. ¿Cómo viven los jóvenes el debate político en tu ciudad ahora mismo?\n\n¡Cuéntame pronto! Un abrazo enorme,\nLukas',
                      grammarHighlights: [
                        { category: 'Pluskvamperfektum & Imperfektum', examples: 'había seguido / pensaba, eran' },
                        { category: 'Preteritum & Objektspronomen', examples: 'tuvimos, vinieron, respondieron, cambié / te escribo, me contaste' },
                        { category: 'Kondisjonalis & Subjuntivo', examples: 'pudiera -> crearía / espero que estés, no te tengan, ojalá ... siga defendiendo' },
                      ],
                      comment:
                        'Full eksamenslengde (238 ord): varm, uformell brevstil med moden samfunnsrefleksjon, objektspronomen, nøytralt lo, pluskvamperfektum og begge konjunktivtider.',
                    },
                  ],
                },
              ],
            },
            oralTask: {
              prompt: 'Drøft unges rolle i demokratiet, ytringsfrihet og samfunnsengasjement i Spania, Latin-Amerika og Norge.',
              questions: [
                {
                  es: '¿Crees que a los jóvenes de hoy les interesa la política o simplemente participan de otra manera?',
                  no: 'Tror du dagens unge er interessert i politikk, eller deltar de bare på en annen måte?',
                  tipEs:
                    'Creo que sí les importan temas como el clima, la vivienda y la igualdad, pero prefieren acciones concretas, asociaciones locales y debates directos antes que los partidos tradicionales.',
                  audioSrc: null,
                },
                {
                  es: '¿Por qué es tan peligroso el impacto de la desinformación en una democracia?',
                  no: 'Hvorfor er desinformasjon så farlig for et demokrati?',
                  tipEs:
                    'Porque debilita la confianza entre ciudadanos e instituciones y dificulta que las personas tomen decisiones informadas al votar.',
                  audioSrc: null,
                },
                {
                  es: 'Si pudieras proponer una medida política para mejorar la vida de los jóvenes en tu municipio, ¿cuál elegirías?',
                  no: 'Hvis du kunne foreslå ett politisk tiltak for å bedre livet til unge i kommunen din, hva ville du valgt?',
                  tipEs:
                    'Propondría crear un transporte público más barato para estudiantes y un consejo juvenil con presupuesto propio para actividades culturales.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Tienen los jóvenes menos interés por la política o participan de otra manera?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkel påstand uten nyansering eller eksempler',
                  spanish:
                    'Muchos jóvenes no votan porque los partidos políticos discuten demasiado. Pero a los jóvenes les importa el clima y el futuro.',
                  norwegianWhy:
                    'Riktig observasjon, men kort og uten å forklare hvordan unge faktisk deltar eller hvordan demokratiet kan styrkes.',
                  highlights: ['Enkel årsak', 'Kort og uutviklet', 'Mangler konkrete eksempler'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelig kontrast mellom partipolitikk og nye deltakelsesformer',
                  spanish:
                    'Aunque la participación electoral juvenil suele ser más baja, esto no significa que los jóvenes sean indiferentes. Al contrario, siguen con atención temas como la vivienda, la igualdad y el cambio climático. Sin embargo, muchos prefieren el voluntariado, las asociaciones locales o campañas digitales porque sienten que el debate parlamentario está demasiado polarizado.',
                  norwegianWhy:
                    'Nyanserer påstanden med aunque og al contrario, bruker presis politisk terminologi (participación electoral, debate parlamentario) og viser én subjuntivo-form (sean).',
                  highlights: ['Nyansert motargument', 'Presist samfunnsordforråd', 'Konkrete deltakelsesformer'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Moden B1–B2-drøfting med før-fortid, si-setning og subjuntivo',
                  spanish:
                    'Reducir el compromiso juvenil a las cifras de abstención resulta engañoso: antes de organizar nuestro último foro escolar, muchos estudiantes nunca habían asistido a un pleno municipal, no por apatía, sino porque nadie les había explicado cómo influir realmente. Lejos de mostrarse indiferentes, los jóvenes en países como Chile, Colombia o España impulsan asambleas vecinales y presupuestos participativos para exigir que las instituciones rindan cuentas. Si los municipios escucharan de forma regular a los consejos juveniles y los institutos reforzaran la verificación de fuentes frente a la desinformación, la confianza democrática crecería notablemente. En definitiva, es esencial que toda sociedad ofrezca espacios reales donde la voz joven cuente.',
                  norwegianWhy:
                    'Høyt B1–B2-nivå med pluscuamperfecto (habían asistido/explicado), presise faguttrykk (abstención, presupuestos participativos, rendir cuentas), si-setning + kondisjonalis (escucharan/reforzaran -> crecería) og subjuntivo (rindan, ofrezca, cuente).',
                  highlights: ['Pluscuamperfecto + fagbegreper', 'Hypotetisk si-setning + kondisjonalis', 'Sikker subjuntivo i flere ledd'],
                },
              ],
            },
          },
          {
            id: 'vgs3-kunst-samfunn',
            title: 'Sett 5: Kunst og kultur som samfunnsstemme',
            themeBadge: 'Kunst og kultur (B1–B2)',
            readingTask: {
              title: 'Del 1A: Leseforståelse (B1–B2)',
              instruction: 'Les den lengre kulturartikkelen om kunst som historisk minne og samfunnskritikk i den spansktalende verden og svar på alle seks spørsmålene.',
              textTitle: 'El arte como memoria y voz crítica: del Guernica al arte urbano',
              text: 'A lo largo de la historia del mundo hispanohablante, el arte nunca ha sido únicamente un objeto decorativo reservado para las salas silenciosas de los museos. En momentos de crisis política, conflicto o transformación social, pintores, muralistas y artistas urbanos han utilizado la imagen para denunciar injusticias, preservar la memoria colectiva y abrir preguntas incómodas. Uno de los ejemplos más universales sigue siendo el «Guernica», pintado por Pablo Picasso en 1937 tras el bombardeo de la localidad vasca durante la Guerra Civil española. Con su paleta en blanco, negro y gris y sus figuras fragmentadas, la obra no retrata una batalla gloriosa, sino el sufrimiento de la población civil, y hoy continúa recibiendo a miles de visitantes cada día en el Museo Reina Sofía de Madrid.\n\nAl otro lado del Atlántico, el muralismo mexicano de la primera mitad del siglo XX demostró también el enorme poder público de la pintura. Artistas como Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros cubrieron los muros de escuelas, ministerios y plazas con escenas de historia indígena, trabajo cotidiano y lucha social, convencidos de que la cultura debía pertenecer a toda la ciudadanía y no solo a una minoría privilegiada. De manera distinta pero igualmente influyente, Frida Kahlo convirtió su experiencia personal —el dolor físico, la identidad mestiza y el papel de la mujer— en un lenguaje simbólico que todavía inspira a generaciones enteras.\n\nEn el siglo XXI, esa tradición crítica ha encontrado un nuevo escenario en el arte urbano. En ciudades como Bogotá, Valparaíso o Valencia, colectivos juveniles pintan murales que abordan la protección del medio ambiente, los derechos humanos y la diversidad cultural en barrios que antes apenas figuraban en las guías turísticas. Aunque algunos ayuntamientos debaten todavía dónde termina el vandalismo y dónde empieza el patrimonio contemporáneo, lo cierto es que el arte en el espacio público sigue invitándonos a detenernos, mirar nuestro entorno con otros ojos y dialogar sobre la sociedad que queremos construir.',
              questions: [
                {
                  prompt: 'Hva understreker teksten om Picassos «Guernica» i første avsnitt?',
                  options: [
                    'At bildet skildrer sivilbefolkningens lidelse fremfor en ærerik kamp, og ble malt etter bombingen i 1937.',
                    'At verket ble malt med sterke farger for å feire slutten på krigen.',
                    'At maleriet opprinnelig ble laget som et utendørs veggmaleri i Mexico.',
                    'At kunstverket i dag bare vises i digitale utstillinger.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«no retrata una batalla gloriosa, sino el sufrimiento de la población civil» etter bombingen av Guernica i 1937.',
                },
                {
                  prompt: 'Hvorfor malte de meksikanske muralistene på veggene til skoler, departementer og torg?',
                  options: [
                    'Fordi de mente at kultur skulle tilhøre hele befolkningen, ikke bare en privilegert minoritet.',
                    'Fordi det ikke fantes museer i Mexico på 1900-tallet.',
                    'Fordi de bare ønsket å dekorere bygninger for utenlandske turister.',
                    'Fordi lerret og oljemaling var forbudt i landet.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«convencidos de que la cultura debía pertenecer a toda la ciudadanía y no solo a una minoría privilegiada».',
                },
                {
                  prompt: 'Hvordan skilte Frida Kahlos kunst seg fra de store offentlige veggmaleriene, ifølge teksten?',
                  options: [
                    'Hun gjorde personlige erfaringer med smerte, identitet og kvinnerollen til et sterkt symbolsk uttrykk.',
                    'Hun malte utelukkende landskap fra Spania i svart og hvitt.',
                    'Hun fokuserte kun på politiske bygninger og økonomisk statistikk.',
                    'Hun sluttet å male før hennes kunst ble kjent i Latin-Amerika.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«convirtió su experiencia personal —el dolor físico, la identidad mestiza y el papel de la mujer— en un lenguaje simbólico».',
                },
                {
                  prompt: 'Hvilke temaer tar unge gatekunstkollektiver opp i byer som Bogotá, Valparaíso og Valencia?',
                  options: [
                    'Miljøvern, menneskerettigheter og kulturelt mangfold.',
                    'Utelukkende reklame for nye restauranter og kjøpesentre.',
                    'Bare portretter av historiske konger og generaler.',
                    'Tekniske tegninger av moderne arkitektur.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«pintan murales que abordan la protección del medio ambiente, los derechos humanos y la diversidad cultural».',
                },
                {
                  prompt: 'Hvilken diskusjon pågår fortsatt i enkelte kommuner rundt gatekunst?',
                  options: [
                    'Hvor grensen går mellom hærverk og samtidskunst/kulturarv.',
                    'Om alle tradisjonelle museer bør stenges helt.',
                    'Om malere bør få lov til å bruke farger utendørs.',
                    'Om barn under tolv år bør forbys fra å besøke utstillinger.',
                  ],
                  correctIndex: 0,
                  explanation:
                    '«algunos ayuntamientos debaten todavía dónde termina el vandalismo y dónde empieza el patrimonio contemporáneo».',
                },
                {
                  prompt: 'Hva er artikkelens hovedkonklusjon om kunst i det offentlige rom?',
                  options: [
                    'At kunst har mistet sin betydning i det 21. århundret.',
                    'At kunst bør holdes unna politiske og sosiale spørsmål.',
                    'At kunst inviterer oss til å stoppe opp, se omgivelsene med nye øyne og føre samtaler om samfunnet vi vil bygge.',
                    'At kun historiske verk fra 1930-tallet kan påvirke samfunnet.',
                  ],
                  correctIndex: 2,
                  explanation:
                    '«sigue invitándonos a detenernos, mirar nuestro entorno con otros ojos y dialogar sobre la sociedad que queremos construir».',
                },
              ],
            },
            languageTask: {
              title: 'Del 1B: Grammatikk i sammenhengende tekst (B1–B2)',
              examNote:
                'Om Udir-eksamen (PSP5830): Sentralgitt skriftlig eksamen er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (sensorvurdert skriftlig produksjon med sjanger- og registerkrav). Denne sammenhengende luketeksten trener presis B1–B2-grammatikk i kontekst.',
              instruction: 'Les teksten om et museumsbesøk i Madrid og velg riktig ord eller verbform for hver av de elleve lukene.',
              clozeTitle: 'Frente al Guernica en Madrid',
              clozeText:
                'Cuando yo era más pequeña, siempre [[1]] (pensar) que los museos de arte moderno eran lugares serios y un poco aburridos. Antes de viajar a Madrid con mi clase de español, nunca [[2]] visto en persona una obra tan grande como el «Guernica». Sin embargo, el mes pasado [[3]] (entrar) en la sala principal del Museo Reina Sofía y me quedé en silencio delante [[4]] enorme lienzo de Picasso. Nuestra profesora nos explicó el contexto histórico de 1937 y [[5]] mostró los bocetos preparatorios que el pintor había dibujado en París.\n\n[[6]] más impresionante del cuadro no fue solo su tamaño, sino la fuerza emocional de cada rostro. Después de la visita, paseamos [[7]] el barrio de Lavapiés, donde descubrimos murales urbanos llenos de color que dialogaban con problemas actuales del vecindario. Hoy [[8]] (entender) mucho mejor que el arte [[9]] (seguir) siendo una herramienta esencial para la memoria colectiva. Si yo [[10]] (tener) la oportunidad de volver el año próximo, visitaría también los murales de México. Ojalá la cultura [[11]] (llegar) siempre a todos los barrios.',
              questions: [
                {
                  prompt: '«Cuando yo era más pequeña, siempre ___ que los museos... eran...»',
                  options: ['pensaba', 'pensé', 'pienso', 'pensaría'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum',
                  explanation: 'Tidligere oppfatning over tid («tenkte alltid») står i imperfektum: «pensaba».',
                },
                {
                  prompt: '«Antes de viajar a Madrid..., nunca ___ visto en persona...»',
                  options: ['había', 'he', 'hube', 'habría'],
                  correctIndex: 0,
                  grammarTag: 'Pluskvamperfektum',
                  explanation: 'Erfaring før reisen til Madrid («hadde aldri sett») krever pluscuamperfecto: «había visto».',
                },
                {
                  prompt: '«...el mes pasado ___ en la sala principal del Museo Reina Sofía...»',
                  options: ['entré', 'entraba', 'entro', 'entraría'],
                  correctIndex: 0,
                  grammarTag: 'Preteritum (indefinido)',
                  explanation: 'Konkret handling i forrige måned («el mes pasado») -> preteritum «entré».',
                },
                {
                  prompt: '«...delante ___ enorme lienzo de Picasso.» (de + el)',
                  options: ['del', 'de la', 'de los', 'al'],
                  correctIndex: 0,
                  grammarTag: 'Artikkel',
                  explanation: '«Delante de» + hankjønn entall «el enorme lienzo» trekkes sammen til «del».',
                },
                {
                  prompt: '«Nuestra profesora nos explicó el contexto... y ___ mostró los bocetos...» (viste oss)',
                  options: ['nos', 'les', 'los', 'la'],
                  correctIndex: 0,
                  grammarTag: 'Objektspronomen',
                  explanation: 'Læreren viste skissene til oss («nos explicó ... y nos mostró») -> indirekte objektspronomen «nos».',
                },
                {
                  prompt: '«___ más impresionante del cuadro no fue solo su tamaño...» (det mest imponerende)',
                  options: ['Lo', 'El', 'La', 'Los'],
                  correctIndex: 0,
                  grammarTag: 'Nøytralt lo',
                  explanation: 'Nøytralt «lo» foran adjektiv brukes om en generell egenskap: «Lo más impresionante».',
                },
                {
                  prompt: '«Después de la visita, paseamos ___ el barrio de Lavapiés...» (rundt i / gjennom)',
                  options: ['por', 'para', 'desde', 'hacia'],
                  correctIndex: 0,
                  grammarTag: 'Preposisjon',
                  explanation: 'Bevegelse rundt i et område («spaserte gjennom nabolaget») bruker preposisjonen «por».',
                },
                {
                  prompt: '«Hoy ___ mucho mejor que el arte...»',
                  options: ['entiendo', 'entendí', 'entendía', 'entienda'],
                  correctIndex: 0,
                  grammarTag: 'Presens',
                  explanation: '«Hoy» viser til nåtid i 1. person entall med e -> ie-diftongering: «entiendo».',
                },
                {
                  prompt: '«...que el arte ___ siendo una herramienta esencial...» (vil fortsette å være)',
                  options: ['seguirá', 'seguía', 'siguió', 'siga'],
                  correctIndex: 0,
                  grammarTag: 'Futurum (futuro simple)',
                  explanation: 'Fremtidsvurdering om kunstens rolle bruker futuro simple: «seguirá».',
                },
                {
                  prompt: '«Si yo ___ la oportunidad de volver el año próximo, visitaría...»',
                  options: ['tuviera', 'tengo', 'tuve', 'tendré'],
                  correctIndex: 0,
                  grammarTag: 'Imperfektum konjunktiv',
                  explanation: 'Hypotetisk «si»-setning sammen med kondisjonalis («visitaría») krever imperfecto de subjuntivo: «tuviera».',
                },
                {
                  prompt: '«Ojalá la cultura ___ siempre a todos los barrios.»',
                  options: ['llegue', 'llega', 'llegó', 'llegará'],
                  correctIndex: 0,
                  grammarTag: 'Konjunktiv i nåtid (subjuntivo)',
                  explanation: 'Etter «Ojalá» brukes presente de subjuntivo av «llegar»; husk g -> gu før e: «llegue».',
                },
              ],
            },
            writingTask: {
              title: 'Del 2: Kunst og kultur som samfunnsstemme med sjangervalg (220–320 ord)',
              examNote:
                'Velg mellom formell kulturartikkel/refleksjon og uformelt reisebrev/blogg om en kunst- eller kulturopplevelse.',
              targetMin: 220,
              targetMax: 320,
              prompt:
                'Skriv en formell kulturartikkel eller drøftende tekst (220–320 ord) om hvordan kunst, film, musikk eller gatekunst kan påvirke samfunnet. Trekk inn minst ett konkret eksempel fra den spansktalende verden (for eksempel Picasso, Frida Kahlo, meksikansk muralismo eller moderne gatekunst) og drøft hvorfor kunstnerisk frihet er viktig i et demokrati.',
              outline: [
                '1. Innledning: Presenter kunstens rolle utover ren dekorasjon og underholdning.',
                '2. Historisk eller kulturelt eksempel fra den spansktalende verden (preteritum, imperfektum og pluskvamperfektum).',
                '3. Drøfting i samtiden: Gatekunst, museer og kunstnerisk ytringsfrihet (por un lado / no obstante).',
                '4. Konklusjon: Hvorfor samfunnet bør støtte og beskytte kultur (condicional og subjuntivo).',
              ],
              phraseBank: [
                'A lo largo de la historia, el arte ha servido no solo para..., sino también para...',
                'Un ejemplo emblemático de esta función social es...',
                'Por un lado, ...; no obstante, ...',
                'Lo más valioso del arte en el espacio público es que...',
                'Si las ciudades invirtieran más en proyectos culturales, ...',
                'Resulta esencial que toda sociedad proteja la libertad creativa.',
              ],
              checklist: [
                {
                  criterion: 'Innhold og oppgaveløsning',
                  detail: 'Jeg bruker minst ett konkret spansktalende kunsteksempel og drøfter kunstens samfunnsrolle innenfor 220–320 ord.',
                },
                {
                  criterion: 'Struktur og sammenheng',
                  detail: 'Kulturartikkelen har saklig, formelt register, klare avsnitt og gode argumenterende bindeord.',
                },
                {
                  criterion: 'Ordforråd og variasjon',
                  detail: 'Jeg bruker nyanserte kultur- og samfunnsord (patrimonio, memoria colectiva, expresión artística, libertad creativa).',
                },
                {
                  criterion: 'Språklig korrekthet',
                  detail: 'Jeg bruker fortidsformer (inkl. pluskvamperfektum), kondisjonalis, hypotetiske si-setninger og subjuntivo presist.',
                },
              ],
              models: [
                {
                  grade: 'Grunnleggende eksempel (utdrag)',
                  text: 'El arte es muy importante en España y México. Picasso pintó el Guernica y Frida Kahlo hizo muchos cuadros famosos. El arte urbano también es bonito en las ciudades. Creo que todos debemos visitar museos.',
                  comment: 'Riktige eksempler, men altfor kort og mangler refleksjon rundt samfunnsrolle og B1–B2-strukturer.',
                },
                {
                  grade: 'Utdypet eksempel – formell kulturartikkel (full lengde)',
                  text: 'A lo largo de la historia, el arte ha cumplido una función mucho más profunda que la simple decoración: ha funcionado como espejo crítico de la sociedad y como refugio de la memoria colectiva. En el mundo hispanohablante encontramos ejemplos sobresalientes de este compromiso. Cuando Pablo Picasso pintó el «Guernica» en 1937, muchos ciudadanos europeos todavía no habían comprendido hasta qué punto la guerra moderna destruiría la vida cotidiana de la población civil. Su obra transformó el horror en un símbolo universal a favor de la paz.\n\nDe manera similar, el muralismo mexicano llevó la historia y las reivindicaciones sociales a las paredes de edificios públicos para que la cultura llegara a todos, mientras Frida Kahlo convirtió la experiencia íntima en una reflexión sobre la identidad y la igualdad. Hoy en día, esa misma energía crítica se manifiesta en el arte urbano de ciudades como Bogotá, Valparaíso o Valencia, donde los murales invitan al vecindario a debatir sobre ecología, diversidad y derechos humanos.\n\nPor un lado, existen opiniones divididas sobre cómo regular las intervenciones artísticas en la calle; por otro lado, lo más valioso del arte público es su capacidad para acercar la cultura a quienes raramente entran en un museo. Si las instituciones invirtieran más recursos en educación artística y espacios culturales abiertos, fomentarían el pensamiento crítico desde la juventud. En definitiva, es fundamental que cualquier sociedad democrática proteja la libertad creativa y reconozca el arte como una voz indispensable.',
                  grammarHighlights: [
                    { category: 'Pluskvamperfektum & Preteritum', examples: 'habían comprendido / pintó, transformó, llevó, convirtió' },
                    { category: 'Si-setning & Kondisjonalis', examples: 'destruiría / Si ... invirtieran -> fomentarían' },
                    { category: 'Konjunktiv i nåtid & Nøytralt lo', examples: 'para que ... llegara, es fundamental que ... proteja y reconozca / lo más valioso' },
                  ],
                  comment:
                    'Full eksamenslengde (241 ord): velformulert formell kulturartikkel med solide eksempler fra Spania og Latin-Amerika og komplett B1–B2-grammatikk.',
                },
              ],
              genreChoices: [
                {
                  id: 'formell',
                  badge: 'Formell sjanger',
                  label: 'Formell kulturartikkel eller refleksjon',
                  description: 'Saklig og analytisk artikkel om kunst, historisk minne og ytringsfrihet.',
                  prompt:
                    'Skriv en formell kulturartikkel eller drøftende tekst (220–320 ord) om hvordan kunst, film, musikk eller gatekunst kan påvirke samfunnet. Trekk inn minst ett konkret eksempel fra den spansktalende verden (for eksempel Picasso, Frida Kahlo, meksikansk muralismo eller moderne gatekunst) og drøft hvorfor kunstnerisk frihet er viktig i et demokrati.',
                  outline: [
                    '1. Innledning: Presenter kunstens rolle utover ren dekorasjon og underholdning.',
                    '2. Historisk eller kulturelt eksempel fra den spansktalende verden (preteritum, imperfektum og pluskvamperfektum).',
                    '3. Drøfting i samtiden: Gatekunst, museer og kunstnerisk ytringsfrihet (por un lado / no obstante).',
                    '4. Konklusjon: Hvorfor samfunnet bør støtte og beskytte kultur (condicional og subjuntivo).',
                  ],
                  phraseBank: [
                    'A lo largo de la historia, el arte ha servido no solo para..., sino también para...',
                    'Un ejemplo emblemático de esta función social es...',
                    'Por un lado, ...; no obstante, ...',
                    'Lo más valioso del arte en el espacio público es que...',
                    'Si las ciudades invirtieran más en proyectos culturales, ...',
                    'Resulta esencial que toda sociedad proteja la libertad creativa.',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg bruker minst ett konkret spansktalende kunsteksempel og drøfter kunstens samfunnsrolle innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Kulturartikkelen har saklig, formelt register, klare avsnitt og gode argumenterende bindeord.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg bruker nyanserte kultur- og samfunnsord (patrimonio, memoria colectiva, expresión artística, libertad creativa).',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg bruker fortidsformer (inkl. pluskvamperfektum), kondisjonalis, hypotetiske si-setninger og subjuntivo presist.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (utdrag)',
                      text: 'El arte es muy importante en España y México. Picasso pintó el Guernica y Frida Kahlo hizo muchos cuadros famosos. El arte urbano también es bonito en las ciudades. Creo que todos debemos visitar museos.',
                      comment: 'Riktige eksempler, men altfor kort og mangler refleksjon rundt samfunnsrolle og B1–B2-strukturer.',
                    },
                    {
                      grade: 'Utdypet eksempel – formell kulturartikkel (full lengde)',
                      text: 'A lo largo de la historia, el arte ha cumplido una función mucho más profunda que la simple decoración: ha funcionado como espejo crítico de la sociedad y como refugio de la memoria colectiva. En el mundo hispanohablante encontramos ejemplos sobresalientes de este compromiso. Cuando Pablo Picasso pintó el «Guernica» en 1937, muchos ciudadanos europeos todavía no habían comprendido hasta qué punto la guerra moderna destruiría la vida cotidiana de la población civil. Su obra transformó el horror en un símbolo universal a favor de la paz.\n\nDe manera similar, el muralismo mexicano llevó la historia y las reivindicaciones sociales a las paredes de edificios públicos para que la cultura llegara a todos, mientras Frida Kahlo convirtió la experiencia íntima en una reflexión sobre la identidad y la igualdad. Hoy en día, esa misma energía crítica se manifiesta en el arte urbano de ciudades como Bogotá, Valparaíso o Valencia, donde los murales invitan al vecindario a debatir sobre ecología, diversidad y derechos humanos.\n\nPor un lado, existen opiniones divididas sobre cómo regular las intervenciones artísticas en la calle; por otro lado, lo más valioso del arte público es su capacidad para acercar la cultura a quienes raramente entran en un museo. Si las instituciones invirtieran más recursos en educación artística y espacios culturales abiertos, fomentarían el pensamiento crítico desde la juventud. En definitiva, es fundamental que cualquier sociedad democrática proteja la libertad creativa y reconozca el arte como una voz indispensable.',
                      grammarHighlights: [
                        { category: 'Pluskvamperfektum & Preteritum', examples: 'habían comprendido / pintó, transformó, llevó, convirtió' },
                        { category: 'Si-setning & Kondisjonalis', examples: 'destruiría / Si ... invirtieran -> fomentarían' },
                        { category: 'Konjunktiv i nåtid & Nøytralt lo', examples: 'para que ... llegara, es fundamental que ... proteja y reconozca / lo más valioso' },
                      ],
                      comment:
                        'Full eksamenslengde (241 ord): velformulert formell kulturartikkel med solide eksempler fra Spania og Latin-Amerika og komplett B1–B2-grammatikk.',
                    },
                  ],
                },
                {
                  id: 'uformell',
                  badge: 'Uformell sjanger',
                  label: 'Personlig reisebrev eller kulturblogg (tú/vosotros)',
                  description: 'Levende og personlig skildring av en utstilling, gatekunstvandring eller kunstner.',
                  prompt:
                    'Skriv et personlig reisebrev til en spansk venn eller et uformelt blogginnlegg (220–320 ord) om en sterk kunst- eller kulturopplevelse (ekte eller tenkt, f.eks. et besøk på Reina Sofía, en gatekunstvandring eller en spansktalende kunstner du liker). Fortell hva du opplevde, hva kunsten fikk deg til å tenke på, og hvorfor du anbefaler andre å oppleve den.',
                  outline: [
                    '1. Varm, uformell åpning til leseren eller vennen (¡Hola, Sofía! / ¡Hola a todos!).',
                    '2. Opplevelsen i detalj: Forventning før vs. møte med kunsten (pluskvamperfektum, imperfektum og preteritum).',
                    '3. Personlig refleksjon over budskap og samfunn (lo más impresionante / sin embargo).',
                    '4. Anbefaling med objektspronomen, kondisjonalis og subjuntivo + personlig avslutning.',
                  ],
                  phraseBank: [
                    '¡Hola, Sofía! Te escribo todavía emocionada después de...',
                    'Antes de visitar aquella exposición, yo nunca había pensado que...',
                    'Lo que más me impactó fue ver cómo...',
                    'Te recomiendo que no te pierdas...',
                    'Si algún día viajáramos juntas a México o a Madrid, me encantaría...',
                    '¿Qué obra de arte o canción te ha hecho reflexionar últimamente? ¡Un abrazo!',
                  ],
                  checklist: [
                    {
                      criterion: 'Innhold og oppgaveløsning',
                      detail: 'Jeg skildrer en konkret kunst- eller kulturopplevelse og reflekterer over betydningen innenfor 220–320 ord.',
                    },
                    {
                      criterion: 'Struktur og sammenheng',
                      detail: 'Teksten har levende, personlig og konsekvent uformell tone med gode overganger.',
                    },
                    {
                      criterion: 'Ordforråd og variasjon',
                      detail: 'Jeg kombinerer engasjerende personlig språk med presise ord om kunst, følelser og samfunn.',
                    },
                    {
                      criterion: 'Språklig korrekthet',
                      detail: 'Jeg bruker pluskvamperfektum, preteritum, imperfektum, objektspronomen, kondisjonalis og subjuntivo riktig.',
                    },
                  ],
                  models: [
                    {
                      grade: 'Grunnleggende eksempel (utdrag)',
                      text: '¡Hola, Sofía! Ayer fui a un museo muy grande en Madrid y vi el Guernica de Picasso. Es enorme y muy triste, pero me gustó mucho. También vimos arte en la calle. ¡Tienes que ir!',
                      comment: 'Hyggelig og direkte, men altfor kort og mangler refleksjon, pluskvamperfektum og subjuntivo.',
                    },
                    {
                      grade: 'Utdypet eksempel – uformelt reisebrev (full lengde)',
                      text: '¡Hola, Sofía! ¿Qué tal estás? Espero que todo te vaya genial esta semana. Te escribo todavía impresionada después de nuestro viaje escolar a Madrid, porque ayer viví una de las experiencias culturales más intensas que recuerdo.\n\nAntes de entrar en el Museo Reina Sofía, te confieso que nunca había sentido demasiada curiosidad por la pintura histórica; cuando era más pequeña pensaba que los museos eran sitios silenciosos y algo lejanos. Sin embargo, en cuanto me detuve delante del «Guernica» de Picasso, todo cambió. Lo más impactante no fue solamente el enorme tamaño del lienzo, sino la expresión de dolor en cada rostro y el silencio absoluto de la sala. Nuestra profesora nos explicó cómo el cuadro denunciaba el bombardeo de 1937, y por primera vez sentí que una obra del pasado hablaba directamente del presente.\n\nPor la tarde paseamos por el barrio de Lavapiés y descubrimos murales urbanos llenos de color sobre la igualdad y el cuidado del planeta. Me fascinó ver cómo el arte sale también a la calle para dialogar con los vecinos. Te recomiendo muchísimo que visites tanto el museo como el barrio si vuelves pronto a Madrid. Si pudiéramos organizar un viaje cultural juntas el año que viene, me encantaría conocer también la Casa Azul de Frida Kahlo en Ciudad de México. Ojalá sigamos descubriendo obras que nos hagan pensar. ¿Cuál es la última exposición o película que te ha marcado?\n\n¡Un abrazo fuerte!\nMaja',
                      grammarHighlights: [
                        { category: 'Pluskvamperfektum & Imperfektum', examples: 'había sentido / era, pensaba, eran, denunciaba, hablaba' },
                        { category: 'Preteritum & Objektspronomen', examples: 'viví, me detuve, cambió, explicó, descubrimos / te escribo, te recomiendo' },
                        { category: 'Kondisjonalis & Subjuntivo', examples: 'pudiéramos -> me encantaría / te recomiendo que visites, ojalá sigamos, nos hagan pensar' },
                      ],
                      comment:
                        'Full eksamenslengde (239 ord): personlig og varmt reisebrev i sikker tú-stil med rik refleksjon og full B1–B2-grammatikk.',
                    },
                  ],
                },
              ],
            },
            oralTask: {
              prompt: 'Snakk om kunstens rolle i samfunnet og kulturuttrykk fra Spania og Latin-Amerika.',
              questions: [
                {
                  es: '¿Crees que el arte debe ser solamente estético o también expresar opiniones políticas y sociales?',
                  no: 'Mener du at kunst bare bør være estetisk, eller også uttrykke politiske og sosiale meninger?',
                  tipEs:
                    'Pienso que el arte puede ser ambas cosas, pero muchas obras históricas como el Guernica o los murales mexicanos son tan importantes precisamente porque nos hacen reflexionar sobre la sociedad.',
                  audioSrc: null,
                },
                {
                  es: '¿Qué opinas del arte urbano y los murales en las ciudades actuales?',
                  no: 'Hva mener du om gatekunst og veggmalerier i dagens byer?',
                  tipEs:
                    'Cuando se hacen con respeto y calidad, los murales dan vida a los barrios y acercan la cultura a personas que normalmente no visitan museos.',
                  audioSrc: null,
                },
                {
                  es: '¿Conoces algún artista, músico o cineasta del mundo hispanohablante cuya obra te parezca interesante? ¿Por qué?',
                  no: 'Kjenner du en kunstner, musiker eller filmskaper fra den spansktalende verden som du synes er interessant? Hvorfor?',
                  tipEs:
                    'Me interesa mucho Frida Kahlo porque usaba colores y símbolos personales para hablar de la identidad, el dolor y la fuerza de las mujeres.',
                  audioSrc: null,
                },
              ],
            },
            gradeCompass: {
              questionEs: '¿Por qué puede el arte ser una voz importante en una sociedad democrática?',
              levels: [
                {
                  grade: 'Grunnleggende',
                  label: 'Enkelt kulturreferat uten dypere refleksjon',
                  spanish:
                    'El arte es importante porque muestra la historia y las emociones. Por ejemplo, Picasso pintó el Guernica y en muchas ciudades hay murales bonitos.',
                  norwegianWhy:
                    'Nevner riktige eksempler, men knytter dem ikke til demokrati, samfunnskritikk eller mer komplekse språkstrukturer.',
                  highlights: ['Kort kulturreferanse', 'Enkle setninger', 'Mangler drøfting av demokrati'],
                },
                {
                  grade: 'Sammenhengende',
                  label: 'Tydelig kobling mellom kunsthistorie, gatekunst og samfunnsdebatt',
                  spanish:
                    'El arte no sirve solamente para decorar museos, sino también para preservar la memoria colectiva y abrir preguntas difíciles. Cuando Pablo Picasso pintó el Guernica en 1937, denunció el sufrimiento de la población civil, y los muralistas mexicanos llevaron la historia a los edificios públicos. Hoy el arte urbano en ciudades como Bogotá o Valparaíso cumple un papel parecido al invitar a los vecinos a dialogar.',
                  norwegianWhy:
                    'God historisk linje fra Picasso og meksikansk muralismo til moderne gatekunst, med tydelig bindeordbruk (no... sino también) og godt kulturvokabular.',
                  highlights: ['Historisk linje + samtid', 'Presise kulturbegreper', 'God sammenheng'],
                },
                {
                  grade: 'Utdypet og selvstendig',
                  label: 'Analytisk B1–B2-refleksjon med før-fortid, kondisjonalis og subjuntivo',
                  spanish:
                    'A lo largo de la historia hispanohablante, el arte ha actuado como espejo crítico en momentos en que muchos ciudadanos todavía no habían asimilado la magnitud de un conflicto o una injusticia. Tanto el «Guernica» de Picasso como los murales de Diego Rivera o la obra simbólica de Frida Kahlo demostraron que la creación artística puede dar voz a quienes raramente aparecen en el discurso oficial. Por un lado, las ciudades siguen debatiendo cómo regular el arte urbano; no obstante, lo más valioso de la cultura en el espacio público es su capacidad para fomentar el pensamiento crítico. Si las instituciones invirtieran más en educación artística, fortalecerían una ciudadanía más empática. Por ello resulta fundamental que toda democracia proteja la libertad creativa.',
                  norwegianWhy:
                    'Analytisk B1–B2-svar med pluscuamperfecto (no habían asimilado), nøytralt lo (lo más valioso), hypotetisk si-setning + kondisjonalis (invirtieran -> fortalecerían) og subjuntivo (resulta fundamental que proteja).',
                  highlights: ['Pluscuamperfecto + nøytralt lo', 'Hypotetisk si-setning + kondisjonalis', 'Subjuntivo og presist kulturspråk'],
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
