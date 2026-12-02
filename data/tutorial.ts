// Textos do tutorial de abertura (coach marks), nas 10 línguas da app.
// Linguagem neutra em género em todas as línguas.
//
// Cada passo tem um alvo (CoachTarget com o mesmo nome) ou nenhum: sem alvo,
// o balão aparece ao centro (boas-vindas e despedida).

import type { Lang } from '../i18n/i18n';

export type TutorialStepId =
  | 'welcome'
  | 'home-tabs'
  | 'home-stats'
  | 'pillars'
  | 'home-plan'
  | 'home-severity'
  | 'header-actions'
  | 'support-now'
  | 'support-techniques'
  | 'support-mind'
  | 'support-sounds'
  | 'calendar-card'
  | 'resources-list'
  | 'tabbar'
  | 'end';

type StepText = { title: string; text: string };
type UI = { skip: string; next: string; back: string; done: string; start: string; replay: string; replayDesc: string };
type Pack = { ui: UI; steps: Record<TutorialStepId, StepText> };

const PACKS: Record<Lang, Pack> = {
  pt: {
    ui: { skip: 'Saltar', next: 'Seguinte', back: 'Anterior', start: "Vamos lá", done: 'Começar', replay: 'Ver o tutorial outra vez', replayDesc: 'Uma visita rápida aos ecrãs principais' },
    steps: {
      welcome: { title: 'Olá! Esta é a Serena', text: 'Uma visita rápida de um minuto pelos ecrãs principais. Podes saltar quando quiseres.' },
      'home-tabs': { title: "Visão geral e Estatísticas", text: "Na Visão geral tens o dia de hoje; em Estatísticas vês gráficos da ansiedade, das exposições e do humor ao longo do tempo." },
      'home-stats': { title: "Estatísticas", text: "Toca no título do gráfico para escolher o que ver — ansiedade, previsões, exposições, gravidade, humor e mais — e muda o período por baixo. Toca num ponto para ver o valor." },
      pillars: { title: 'Os teus pilares', text: 'Prática, Repetição e Aproximação. Vão-se enchendo à medida que praticas — é o teu progresso à vista.' },
      'home-plan': { title: "O teu plano de hoje", text: "Marca o que fizeres — algumas tarefas marcam-se sozinhas. Tocar numa tarefa abre o exercício; em Editar escolhes as tarefas e os dias." },
      'home-severity': { title: "Como está a fobia hoje?", text: "Um toque por dia, de 0 a 5. Conforme o número, recebes uma sugestão pensada para ti e para o teu dia." },
      'header-actions': { title: "Definições", text: "Aqui tens o teu perfil e mudas a aparência, a língua, as tuas escolhas, os dados e a cópia de segurança." },
      'support-now': { title: 'Num momento difícil', text: 'No separador Apoio começa por aqui, em "Agora mesmo", quando surgir um gatilho ou uma onda de ansiedade.' },
      'support-techniques': { title: "Acalmar o corpo", text: "Respiração guiada e varrimento corporal ajudam o corpo a sair do alarme. Pratica-as em dias calmos para estarem prontas quando precisares. Toca no ⓘ para saber mais." },
      'support-mind': { title: "Ocupar a mente", text: "Arco-íris, 7 balões, Recitar e Pensamento positivo dão à mente algo concreto enquanto a ansiedade passa. Os jogos de cores também são ótimos para fazer com crianças." },
      'support-sounds': { title: "Sons", text: "Sons calmos para acalmar ou adormecer, todos criados pela Serena. Continuam a tocar enquanto usas o resto da app." },
      'calendar-card': { title: 'Calendário', text: 'Marca os dias: a vermelho os ataques ou comportamentos de segurança, a verde os dias com exposição.' },
      'resources-list': { title: 'Recursos', text: 'Lições, exercícios, planos, registos e linhas de apoio. Podes reordenar a lista ao teu gosto.' },
      tabbar: { title: 'Navegação', text: 'Usa esta barra para mudar entre Início, Apoio, Calendário e Recursos.' },
      end: { title: 'Tudo pronto', text: 'Vai ao teu ritmo — cada passo pequeno conta. Podes rever este tutorial em Definições.' },
    },
  },
  'pt-BR': {
    ui: { skip: 'Pular', next: 'Próximo', back: 'Anterior', start: "Vamos lá", done: 'Começar', replay: 'Ver o tutorial de novo', replayDesc: 'Uma visita rápida às telas principais' },
    steps: {
      welcome: { title: 'Olá! Esta é a Serena', text: 'Uma visita rápida de um minuto pelas telas principais. Você pode pular quando quiser.' },
      'home-tabs': { title: "Visão geral e Estatísticas", text: "Na Visão geral fica o seu dia de hoje; em Estatísticas você vê gráficos da ansiedade, das exposições e do humor ao longo do tempo." },
      'home-stats': { title: "Estatísticas", text: "Toque no título do gráfico para escolher o que ver — ansiedade, previsões, exposições, gravidade, humor e mais — e mude o período logo abaixo. Toque num ponto para ver o valor." },
      pillars: { title: 'Seus pilares', text: 'Prática, Repetição e Aproximação. Eles vão se enchendo conforme você pratica — é o seu progresso à vista.' },
      'home-plan': { title: "Seu plano de hoje", text: "Marque o que fizer — algumas tarefas se marcam sozinhas. Tocar numa tarefa abre o exercício; em Editar você escolhe as tarefas e os dias." },
      'home-severity': { title: "Como está a fobia hoje?", text: "Um toque por dia, de 0 a 5. Conforme o número, você recebe uma sugestão pensada para você e para o seu dia." },
      'header-actions': { title: "Configurações", text: "Aqui fica o seu perfil e você muda a aparência, o idioma, suas escolhas, os dados e o backup." },
      'support-now': { title: 'Num momento difícil', text: 'Na aba Apoio, comece por aqui, em "Agora mesmo", quando surgir um gatilho ou uma onda de ansiedade.' },
      'support-techniques': { title: "Acalmar o corpo", text: "Respiração guiada e escaneamento corporal ajudam o corpo a sair do alarme. Pratique em dias calmos para estarem prontas quando precisar. Toque no ⓘ para saber mais." },
      'support-mind': { title: "Ocupar a mente", text: "Arco-íris, 7 balões, Recitar e Pensamento positivo dão à mente algo concreto enquanto a ansiedade passa. Os jogos de cores também são ótimos para fazer com crianças." },
      'support-sounds': { title: "Sons", text: "Sons calmos para relaxar ou dormir, todos criados pela Serena. Continuam tocando enquanto você usa o resto do app." },
      'calendar-card': { title: 'Calendário', text: 'Marque os dias: em vermelho as crises ou comportamentos de segurança, em verde os dias com exposição.' },
      'resources-list': { title: 'Recursos', text: 'Lições, exercícios, planos, registros e linhas de apoio. Você pode reordenar a lista como quiser.' },
      tabbar: { title: 'Navegação', text: 'Use esta barra para alternar entre Início, Apoio, Calendário e Recursos.' },
      end: { title: 'Tudo pronto', text: 'Vá no seu ritmo — cada pequeno passo conta. Você pode rever este tutorial em Configurações.' },
    },
  },
  en: {
    ui: { skip: 'Skip', next: 'Next', back: 'Back', start: "Show me around", done: 'Get started', replay: 'Show the tour again', replayDesc: 'A quick tour of the main screens' },
    steps: {
      welcome: { title: 'Hi! This is Serena', text: 'A quick one-minute tour of the main screens. You can skip at any time.' },
      'home-tabs': { title: "Overview and Statistics", text: "Overview shows your day; Statistics shows charts of anxiety, exposures and mood over time." },
      'home-stats': { title: "Statistics", text: "Tap the chart title to choose what to see — anxiety, predictions, exposures, severity, mood and more — and change the period below. Tap a point to see its value." },
      pillars: { title: 'Your pillars', text: 'Practice, Repetition and Approach. They fill up as you practise — your progress at a glance.' },
      'home-plan': { title: "Your plan for today", text: "Tick off what you do — some tasks tick themselves. Tapping a task opens the exercise; in Edit you choose tasks and days." },
      'home-severity': { title: "How is the phobia today?", text: "One tap a day, from 0 to 5. Depending on the number, you get a suggestion picked for you and your day." },
      'header-actions': { title: "Settings", text: "Your profile lives here, and you can change the look, language, your choices, data and backup." },
      'support-now': { title: 'In a hard moment', text: 'In the Support tab, start here under "Right now" when a trigger or a wave of anxiety hits.' },
      'support-techniques': { title: "Calm the body", text: "Guided breathing and the body scan help your body leave alarm mode. Practise them on calm days so they are ready when you need them. Tap the ⓘ to learn more." },
      'support-mind': { title: "Occupy the mind", text: "Rainbow, 7 balloons, Recite and Positive self-talk give the mind something concrete while the anxiety passes. The colour games are also great to do with children." },
      'support-sounds': { title: "Sounds", text: "Calm sounds to relax or fall asleep, all made by Serena. They keep playing while you use the rest of the app." },
      'calendar-card': { title: 'Calendar', text: 'Mark your days: red for attacks or safety behaviours, green for days with exposure.' },
      'resources-list': { title: 'Resources', text: 'Lessons, exercises, plans, logs and helplines. You can reorder the list however you like.' },
      tabbar: { title: 'Navigation', text: 'Use this bar to switch between Home, Support, Calendar and Resources.' },
      end: { title: 'All set', text: 'Go at your own pace — every small step counts. You can replay this tour in Settings.' },
    },
  },
  es: {
    ui: { skip: 'Saltar', next: 'Siguiente', back: 'Anterior', start: "Vamos allá", done: 'Empezar', replay: 'Ver el tutorial otra vez', replayDesc: 'Un recorrido rápido por las pantallas principales' },
    steps: {
      welcome: { title: '¡Hola! Esto es Serena', text: 'Un recorrido rápido de un minuto por las pantallas principales. Puedes saltarlo cuando quieras.' },
      'home-tabs': { title: "Resumen y Estadísticas", text: "En Resumen tienes tu día; en Estadísticas ves gráficos de la ansiedad, las exposiciones y el ánimo a lo largo del tiempo." },
      'home-stats': { title: "Estadísticas", text: "Toca el título del gráfico para elegir qué ver —ansiedad, predicciones, exposiciones, gravedad, ánimo y más— y cambia el periodo debajo. Toca un punto para ver su valor." },
      pillars: { title: 'Tus pilares', text: 'Práctica, Repetición y Acercamiento. Se van llenando a medida que practicas: tu progreso a la vista.' },
      'home-plan': { title: "Tu plan de hoy", text: "Marca lo que hagas: algunas tareas se marcan solas. Tocar una tarea abre el ejercicio; en Editar eliges las tareas y los días." },
      'home-severity': { title: "¿Cómo está la fobia hoy?", text: "Un toque al día, de 0 a 5. Según el número, recibes una sugerencia pensada para ti y para tu día." },
      'header-actions': { title: "Ajustes", text: "Aquí está tu perfil y cambias la apariencia, el idioma, tus elecciones, los datos y la copia de seguridad." },
      'support-now': { title: 'En un momento difícil', text: 'En la pestaña Apoyo, empieza por aquí, en "Ahora mismo", cuando aparezca un detonante o una ola de ansiedad.' },
      'support-techniques': { title: "Calmar el cuerpo", text: "La respiración guiada y el escaneo corporal ayudan al cuerpo a salir de la alarma. Practícalas en días tranquilos para tenerlas listas. Toca la ⓘ para saber más." },
      'support-mind': { title: "Ocupar la mente", text: "Arcoíris, 7 globos, Recitar y Pensamiento positivo dan a la mente algo concreto mientras pasa la ansiedad. Los juegos de colores también son ideales con niños." },
      'support-sounds': { title: "Sonidos", text: "Sonidos tranquilos para calmarte o dormir, todos creados por Serena. Siguen sonando mientras usas el resto de la app." },
      'calendar-card': { title: 'Calendario', text: 'Marca los días: en rojo las crisis o conductas de seguridad, en verde los días con exposición.' },
      'resources-list': { title: 'Recursos', text: 'Lecciones, ejercicios, planes, registros y líneas de ayuda. Puedes reordenar la lista a tu gusto.' },
      tabbar: { title: 'Navegación', text: 'Usa esta barra para cambiar entre Inicio, Apoyo, Calendario y Recursos.' },
      end: { title: 'Todo listo', text: 'Ve a tu ritmo: cada pequeño paso cuenta. Puedes volver a ver este tutorial en Ajustes.' },
    },
  },
  fr: {
    ui: { skip: 'Passer', next: 'Suivant', back: 'Précédent', start: "C'est parti", done: 'Commencer', replay: 'Revoir le tutoriel', replayDesc: 'Un tour rapide des écrans principaux' },
    steps: {
      welcome: { title: 'Bonjour ! Voici Serena', text: 'Un tour rapide d\'une minute des écrans principaux. Tu peux passer à tout moment.' },
      'home-tabs': { title: "Aperçu et Statistiques", text: "L'Aperçu montre ta journée ; les Statistiques montrent l'anxiété, les expositions et l'humeur au fil du temps." },
      'home-stats': { title: "Statistiques", text: "Touche le titre du graphique pour choisir quoi voir — anxiété, prédictions, expositions, gravité, humeur et plus — et change la période en dessous. Touche un point pour voir sa valeur." },
      pillars: { title: 'Tes piliers', text: 'Pratique, Répétition et Approche. Ils se remplissent au fil de ta pratique : tes progrès en un coup d\'œil.' },
      'home-plan': { title: "Ton plan du jour", text: "Coche ce que tu fais — certaines tâches se cochent toutes seules. Toucher une tâche ouvre l'exercice ; dans Modifier, tu choisis les tâches et les jours." },
      'home-severity': { title: "Comment va la phobie aujourd'hui ?", text: "Un toucher par jour, de 0 à 5. Selon le chiffre, tu reçois une suggestion pensée pour toi et ta journée." },
      'header-actions': { title: "Réglages", text: "Ici, tu trouves ton profil et tu changes l'apparence, la langue, tes choix, les données et la sauvegarde." },
      'support-now': { title: 'Dans un moment difficile', text: 'Dans l\'onglet Soutien, commence ici, dans « Maintenant », quand un déclencheur ou une vague d\'anxiété arrive.' },
      'support-techniques': { title: "Apaiser le corps", text: "La respiration guidée et le scan corporel aident le corps à sortir de l'alarme. Entraîne-toi les jours calmes pour qu'elles soient prêtes. Touche le ⓘ pour en savoir plus." },
      'support-mind': { title: "Occuper l'esprit", text: "Arc-en-ciel, 7 ballons, Réciter et Pensée positive donnent à l'esprit quelque chose de concret pendant que l'anxiété passe. Les jeux de couleurs sont aussi parfaits avec des enfants." },
      'support-sounds': { title: "Sons", text: "Des sons apaisants pour se calmer ou s'endormir, tous créés par Serena. Ils continuent pendant que tu utilises le reste de l'app." },
      'calendar-card': { title: 'Calendrier', text: 'Marque tes journées : en rouge les crises ou comportements de sécurité, en vert les jours avec exposition.' },
      'resources-list': { title: 'Ressources', text: 'Leçons, exercices, plans, journaux et lignes d\'écoute. Tu peux réorganiser la liste comme tu veux.' },
      tabbar: { title: 'Navigation', text: 'Utilise cette barre pour passer entre Accueil, Soutien, Calendrier et Ressources.' },
      end: { title: 'C\'est prêt', text: 'Avance à ton rythme : chaque petit pas compte. Tu peux revoir ce tutoriel dans les Réglages.' },
    },
  },
  de: {
    ui: { skip: 'Überspringen', next: 'Weiter', back: 'Zurück', start: "Tour starten", done: 'Los geht\'s', replay: 'Tour erneut ansehen', replayDesc: 'Ein kurzer Rundgang durch die wichtigsten Bildschirme' },
    steps: {
      welcome: { title: 'Hallo! Das ist Serena', text: 'Ein kurzer Rundgang von einer Minute durch die wichtigsten Bildschirme. Du kannst jederzeit überspringen.' },
      'home-tabs': { title: "Überblick und Statistiken", text: "Der Überblick zeigt deinen Tag; in den Statistiken siehst du Angst, Expositionen und Stimmung im Verlauf." },
      'home-stats': { title: "Statistiken", text: "Tippe auf den Diagrammtitel, um auszuwählen, was du sehen willst – Angst, Vorhersagen, Expositionen, Stärke, Stimmung und mehr – und ändere darunter den Zeitraum. Tippe auf einen Punkt für den Wert." },
      pillars: { title: 'Deine Säulen', text: 'Übung, Wiederholung und Annäherung. Sie füllen sich, während du übst – dein Fortschritt auf einen Blick.' },
      'home-plan': { title: "Dein Plan für heute", text: "Hake ab, was du machst – manche Aufgaben haken sich selbst ab. Ein Tipp auf eine Aufgabe öffnet die Übung; unter Bearbeiten wählst du Aufgaben und Tage." },
      'home-severity': { title: "Wie ist die Phobie heute?", text: "Ein Tipp pro Tag, von 0 bis 5. Je nach Zahl bekommst du einen Vorschlag passend zu dir und deinem Tag." },
      'header-actions': { title: "Einstellungen", text: "Hier findest du dein Profil und änderst Darstellung, Sprache, deine Auswahl, Daten und Sicherung." },
      'support-now': { title: 'In einem schweren Moment', text: 'Im Tab Hilfe beginnst du hier unter „Jetzt gerade“, wenn ein Auslöser oder eine Angstwelle kommt.' },
      'support-techniques': { title: "Den Körper beruhigen", text: "Geführtes Atmen und Body-Scan helfen dem Körper aus dem Alarm. Übe sie an ruhigen Tagen, damit sie bereit sind. Tippe auf das ⓘ für mehr." },
      'support-mind': { title: "Den Kopf beschäftigen", text: "Regenbogen, 7 Luftballons, Aufsagen und positive Sätze geben dem Kopf etwas Konkretes, während die Angst vorbeizieht. Die Farbspiele eignen sich auch toll für Kinder." },
      'support-sounds': { title: "Klänge", text: "Ruhige Klänge zum Entspannen oder Einschlafen, alle von Serena erstellt. Sie spielen weiter, während du den Rest der App nutzt." },
      'calendar-card': { title: 'Kalender', text: 'Markiere deine Tage: rot für Attacken oder Sicherheitsverhalten, grün für Tage mit Exposition.' },
      'resources-list': { title: 'Ressourcen', text: 'Lektionen, Übungen, Pläne, Einträge und Hilfetelefone. Du kannst die Liste beliebig umsortieren.' },
      tabbar: { title: 'Navigation', text: 'Mit dieser Leiste wechselst du zwischen Start, Hilfe, Kalender und Ressourcen.' },
      end: { title: 'Alles bereit', text: 'Geh in deinem Tempo – jeder kleine Schritt zählt. Du kannst diese Tour in den Einstellungen wiederholen.' },
    },
  },
  it: {
    ui: { skip: 'Salta', next: 'Avanti', back: 'Indietro', start: "Andiamo", done: 'Inizia', replay: 'Rivedi il tutorial', replayDesc: 'Un giro veloce delle schermate principali' },
    steps: {
      welcome: { title: 'Ciao! Questa è Serena', text: 'Un giro veloce di un minuto tra le schermate principali. Puoi saltarlo quando vuoi.' },
      'home-tabs': { title: "Panoramica e Statistiche", text: "La Panoramica mostra la tua giornata; nelle Statistiche vedi ansia, esposizioni e umore nel tempo." },
      'home-stats': { title: "Statistiche", text: "Tocca il titolo del grafico per scegliere cosa vedere — ansia, previsioni, esposizioni, gravità, umore e altro — e cambia il periodo qui sotto. Tocca un punto per vederne il valore." },
      pillars: { title: 'I tuoi pilastri', text: 'Pratica, Ripetizione e Avvicinamento. Si riempiono man mano che fai pratica: i tuoi progressi a colpo d\'occhio.' },
      'home-plan': { title: "Il tuo piano di oggi", text: "Spunta ciò che fai: alcune attività si spuntano da sole. Toccare un'attività apre l'esercizio; in Modifica scegli attività e giorni." },
      'home-severity': { title: "Come va la fobia oggi?", text: "Un tocco al giorno, da 0 a 5. In base al numero, ricevi un suggerimento pensato per te e per la tua giornata." },
      'header-actions': { title: "Impostazioni", text: "Qui trovi il tuo profilo e cambi aspetto, lingua, le tue scelte, i dati e il backup." },
      'support-now': { title: 'In un momento difficile', text: 'Nella scheda Supporto, inizia da qui, in "Proprio ora", quando arriva un fattore scatenante o un\'ondata d\'ansia.' },
      'support-techniques': { title: "Calmare il corpo", text: "La respirazione guidata e il body scan aiutano il corpo a uscire dall'allarme. Esercitati nei giorni tranquilli, così saranno pronte. Tocca la ⓘ per saperne di più." },
      'support-mind': { title: "Occupare la mente", text: "Arcobaleno, 7 palloncini, Recitare e Pensiero positivo danno alla mente qualcosa di concreto mentre l'ansia passa. I giochi dei colori sono ottimi anche con i bambini." },
      'support-sounds': { title: "Suoni", text: "Suoni calmi per rilassarsi o addormentarsi, tutti creati da Serena. Continuano a suonare mentre usi il resto dell'app." },
      'calendar-card': { title: 'Calendario', text: 'Segna i giorni: in rosso gli attacchi o i comportamenti protettivi, in verde i giorni con esposizione.' },
      'resources-list': { title: 'Risorse', text: 'Lezioni, esercizi, piani, registri e linee di ascolto. Puoi riordinare l\'elenco come preferisci.' },
      tabbar: { title: 'Navigazione', text: 'Usa questa barra per passare tra Home, Supporto, Calendario e Risorse.' },
      end: { title: 'Tutto pronto', text: 'Procedi con calma: ogni piccolo passo conta. Puoi rivedere questo tutorial nelle Impostazioni.' },
    },
  },
  nl: {
    ui: { skip: 'Overslaan', next: 'Volgende', back: 'Vorige', start: "Rondleiding starten", done: 'Beginnen', replay: 'Rondleiding opnieuw bekijken', replayDesc: 'Een korte rondleiding langs de belangrijkste schermen' },
    steps: {
      welcome: { title: 'Hoi! Dit is Serena', text: 'Een korte rondleiding van een minuut langs de belangrijkste schermen. Je kunt altijd overslaan.' },
      'home-tabs': { title: "Overzicht en Statistieken", text: "Het overzicht toont je dag; bij Statistieken zie je angst, blootstellingen en stemming door de tijd." },
      'home-stats': { title: "Statistieken", text: "Tik op de titel van de grafiek om te kiezen wat je ziet – angst, voorspellingen, blootstellingen, ernst, stemming en meer – en wijzig eronder de periode. Tik op een punt voor de waarde." },
      pillars: { title: 'Je pijlers', text: 'Oefenen, Herhalen en Benaderen. Ze vullen zich terwijl je oefent – je voortgang in één oogopslag.' },
      'home-plan': { title: "Je plan voor vandaag", text: "Vink af wat je doet – sommige taken vinken zichzelf af. Tik op een taak om de oefening te openen; bij Bewerken kies je taken en dagen." },
      'home-severity': { title: "Hoe is de fobie vandaag?", text: "Eén tik per dag, van 0 tot 5. Afhankelijk van het getal krijg je een suggestie voor jou en je dag." },
      'header-actions': { title: "Instellingen", text: "Hier vind je je profiel en wijzig je weergave, taal, je keuzes, gegevens en back-up." },
      'support-now': { title: 'In een moeilijk moment', text: 'Begin op het tabblad Steun hier, bij "Nu meteen", als er een trigger of een golf van angst komt.' },
      'support-techniques': { title: "Het lichaam kalmeren", text: "Begeleide ademhaling en de bodyscan helpen je lichaam uit de alarmstand. Oefen ze op rustige dagen, zodat ze klaarstaan. Tik op de ⓘ voor meer uitleg." },
      'support-mind': { title: "Je hoofd bezighouden", text: "Regenboog, 7 ballonnen, Opzeggen en Positieve gedachten geven je hoofd iets concreets terwijl de angst voorbijgaat. De kleurenspellen zijn ook leuk met kinderen." },
      'support-sounds': { title: "Geluiden", text: "Rustige geluiden om te ontspannen of in slaap te vallen, allemaal gemaakt door Serena. Ze blijven spelen terwijl je de rest van de app gebruikt." },
      'calendar-card': { title: 'Kalender', text: 'Markeer je dagen: rood voor aanvallen of veiligheidsgedrag, groen voor dagen met blootstelling.' },
      'resources-list': { title: 'Bronnen', text: 'Lessen, oefeningen, plannen, logboeken en hulplijnen. Je kunt de lijst naar wens ordenen.' },
      tabbar: { title: 'Navigatie', text: 'Gebruik deze balk om te wisselen tussen Start, Steun, Kalender en Bronnen.' },
      end: { title: 'Klaar', text: 'Ga in je eigen tempo – elke kleine stap telt. Je kunt deze rondleiding opnieuw bekijken in Instellingen.' },
    },
  },
  pl: {
    ui: { skip: 'Pomiń', next: 'Dalej', back: 'Wstecz', start: "Pokaż mi", done: 'Zaczynamy', replay: 'Obejrzyj samouczek ponownie', replayDesc: 'Krótki przegląd głównych ekranów' },
    steps: {
      welcome: { title: 'Cześć! To jest Serena', text: 'Krótki, minutowy przegląd głównych ekranów. W każdej chwili można go pominąć.' },
      'home-tabs': { title: "Przegląd i Statystyki", text: "Przegląd pokazuje bieżący dzień; w Statystykach widać wykresy lęku, ekspozycji i nastroju w czasie." },
      'home-stats': { title: "Statystyki", text: "Dotknij tytułu wykresu, by wybrać, co pokazać — lęk, prognozy, ekspozycje, nasilenie, nastrój i więcej — a poniżej zmień okres. Dotknij punktu, by zobaczyć wartość." },
      pillars: { title: 'Twoje filary', text: 'Praktyka, Powtarzanie i Zbliżanie się. Wypełniają się wraz z ćwiczeniami – postępy widoczne od razu.' },
      'home-plan': { title: "Twój plan na dziś", text: "Zaznaczaj, co zrobione — niektóre zadania zaznaczają się same. Dotknięcie zadania otwiera ćwiczenie; w Edytuj wybierasz zadania i dni." },
      'home-severity': { title: "Jak dziś z fobią?", text: "Jedno dotknięcie dziennie, od 0 do 5. Zależnie od liczby pojawi się propozycja dopasowana do ciebie i twojego dnia." },
      'header-actions': { title: "Ustawienia", text: "Tutaj jest profil; można też zmienić wygląd, język, wybory, dane i kopię zapasową." },
      'support-now': { title: 'W trudnej chwili', text: 'W zakładce Wsparcie zacznij tutaj, w sekcji „Właśnie teraz”, gdy pojawi się wyzwalacz lub fala lęku.' },
      'support-techniques': { title: "Uspokój ciało", text: "Oddech z przewodnikiem i skanowanie ciała pomagają ciału wyjść z alarmu. Ćwicz je w spokojne dni, by były gotowe. Dotknij ⓘ, by dowiedzieć się więcej." },
      'support-mind': { title: "Zajmij umysł", text: "Tęcza, 7 balonów, Recytowanie i Pozytywne myślenie dają umysłowi coś konkretnego, gdy lęk mija. Gry z kolorami świetnie sprawdzają się też z dziećmi." },
      'support-sounds': { title: "Dźwięki", text: "Spokojne dźwięki do wyciszenia lub zasypiania, wszystkie stworzone przez Serenę. Grają dalej, gdy korzystasz z reszty aplikacji." },
      'calendar-card': { title: 'Kalendarz', text: 'Zaznaczaj dni: na czerwono ataki lub zachowania zabezpieczające, na zielono dni z ekspozycją.' },
      'resources-list': { title: 'Zasoby', text: 'Lekcje, ćwiczenia, plany, zapiski i telefony zaufania. Listę można dowolnie uporządkować.' },
      tabbar: { title: 'Nawigacja', text: 'Ten pasek pozwala przełączać się między ekranami Początek, Wsparcie, Kalendarz i Zasoby.' },
      end: { title: 'Wszystko gotowe', text: 'Działaj we własnym tempie – liczy się każdy mały krok. Samouczek można obejrzeć ponownie w Ustawieniach.' },
    },
  },
  ru: {
    ui: { skip: 'Пропустить', next: 'Далее', back: 'Назад', start: "Поехали", done: 'Начать', replay: 'Показать обучение снова', replayDesc: 'Короткий обзор основных экранов' },
    steps: {
      welcome: { title: 'Привет! Это Serena', text: 'Короткий обзор основных экранов на одну минуту. Его можно пропустить в любой момент.' },
      'home-tabs': { title: "Обзор и Статистика", text: "В обзоре — твой день; в статистике — графики тревоги, экспозиций и настроения во времени." },
      'home-stats': { title: "Статистика", text: "Нажми на заголовок графика, чтобы выбрать, что смотреть, — тревогу, прогнозы, экспозиции, тяжесть, настроение и другое, — а ниже смени период. Нажми на точку, чтобы увидеть значение." },
      pillars: { title: 'Твои опоры', text: 'Практика, Повторение и Приближение. Они заполняются по мере практики — прогресс сразу виден.' },
      'home-plan': { title: "Твой план на сегодня", text: "Отмечай сделанное — некоторые задачи отмечаются сами. Нажатие на задачу открывает упражнение; в «Изменить» выбираешь задачи и дни." },
      'home-severity': { title: "Как фобия сегодня?", text: "Одно касание в день, от 0 до 5. В зависимости от числа ты получишь подсказку под себя и свой день." },
      'header-actions': { title: "Настройки", text: "Здесь твой профиль, а также оформление, язык, твой выбор, данные и резервная копия." },
      'support-now': { title: 'В трудный момент', text: 'Во вкладке «Поддержка» начни отсюда, с раздела «Прямо сейчас», когда появляется триггер или волна тревоги.' },
      'support-techniques': { title: "Успокоить тело", text: "Дыхание с подсказками и сканирование тела помогают телу выйти из тревоги. Практикуй их в спокойные дни, чтобы они были наготове. Нажми ⓘ, чтобы узнать больше." },
      'support-mind': { title: "Занять ум", text: "Радуга, 7 шариков, Проговаривание и Позитивные мысли дают уму конкретное занятие, пока тревога проходит. Игры с цветами хорошо подходят и для детей." },
      'support-sounds': { title: "Звуки", text: "Спокойные звуки, чтобы расслабиться или уснуть, — все созданы Serena. Они продолжают звучать, пока ты пользуешься приложением." },
      'calendar-card': { title: 'Календарь', text: 'Отмечай дни: красным — приступы или защитное поведение, зелёным — дни с экспозицией.' },
      'resources-list': { title: 'Ресурсы', text: 'Уроки, упражнения, планы, записи и линии помощи. Список можно упорядочить как удобно.' },
      tabbar: { title: 'Навигация', text: 'С помощью этой панели можно переключаться между Главной, Поддержкой, Календарём и Ресурсами.' },
      end: { title: 'Всё готово', text: 'Двигайся в своём темпе — важен каждый маленький шаг. Это обучение можно посмотреть снова в Настройках.' },
    },
  },
};

// Ordem dos passos do tutorial.
export const TUTORIAL_ORDER: TutorialStepId[] = [
  'welcome', 'home-tabs', 'home-stats', 'pillars', 'home-plan', 'home-severity', 'header-actions', 'support-now', 'support-techniques', 'support-mind', 'support-sounds', 'calendar-card', 'resources-list', 'tabbar', 'end',
];

// Passos sem elemento a realçar (balão ao centro).
export const TUTORIAL_NO_TARGET: TutorialStepId[] = ['welcome', 'end'];

export function tutorialPack(lang: Lang): Pack {
  return PACKS[lang] ?? PACKS.en;
}

export const TUTORIAL_LANGS = Object.keys(PACKS) as Lang[];
