/* AYLA — Wildlife Crime Investigation | Investigation experience 0.2
 * Mission AY-001 is a playable investigation. Claims are assessed on source strength.
 * Babylon.js provides the 3D runtime; no account, analytics, or server is required.
 */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const screens = ['aftermathScreen','promotionScreen','missionSelectScreen','startScreen','introScreen','dialogScreen','terminalScreen','mapScreen','boardScreen','reportScreen','finalScreen','helpScreen','restrictedScreen','pecManScreen','arcadeHubScreen','arcadeFetrisScreen','arcadeJiboiaScreen','winstonOfficeScreen'];
  const ui = {
    pt: {
      hudLocation:'CENTRAL DE INTELIGÊNCIA',hudMission:'MISSÃO EM ANDAMENTO',missionTitle:'O Manifesto Inconsistente',missionSubtitle:'Identifique o que as evidências realmente demonstram.',heroSub:'Toda evidência tem uma história. Nem toda história é verdade.',heroDescription:'Entre na central de inteligência. Conheça Ayla e Winston. Explore, investigue e aprenda a distinguir fatos de hipóteses.',begin:'INICIAR INVESTIGAÇÃO',resume:'CONTINUAR MISSÃO',missionCount:'MISSÃO DEMONSTRATIVA',language:'IDIOMA',prologue:'PRÓLOGO',skip:'PULAR INTRODUÇÃO ↗',story:'A HISTÓRIA DE AYLA',next:'CONTINUAR',enter:'ENTRAR NA CENTRAL',mentor:'SEU MENTOR',continue:'CONTINUAR',terminal:'TERMINAL DE FONTES ABERTAS',selectSource:'SELECIONE UMA FONTE PARA ANALISAR',terminalFoot:'Analise a procedência de cada registro e compare as evidências disponíveis.',mapTitle:'HIPÓTESES DE ROTA',routeWarning:'Linhas tracejadas indicam hipóteses, não rotas criminosas comprovadas.',boardTitle:'QUADRO DE EVIDÊNCIAS',boardFoot:'A semelhança entre ocorrências não demonstra, por si só, uma rede comum.',reportTitle:'RELATÓRIO DE INTELIGÊNCIA',reportIntro:'Revise as evidências e selecione a conclusão mais defensável para cada tópico.',backToScene:'VOLTAR À CENTRAL',submitReport:'ENTREGAR DOSSIÊ',caseComplete:'DOSSIÊ CONCLUÍDO',finalHeading:'A verdade exige evidências.',finalBody:'Você documentou uma inconsistência, separou locais confirmados de destinos alegados e encaminhou o dossiê para análise por autoridades competentes. Ninguém foi acusado sem provas verificadas.',sourcesReviewed:'FONTES REVISADAS',findings:'CONCLUSÕES',case:'DOSSIÊ',playAgain:'REINICIAR MISSÃO',controls:'CONTROLES',move:'Mover Ayla',camera:'Arraste para girar a câmera',interact:'Interagir com objetos e personagens',close:'Fechar painéis',understood:'ENTENDI',beginLabel:'INICIANDO CENTRAL DE INTELIGÊNCIA',hint:'INTERAGIR',hintSub:'Pressione E ou clique',objectiveWinston:'Converse com Winston.',objectiveTerminal:'Examine as quatro fontes no terminal OSINT.',objectiveMap:'Analise o mapa e diferencie rotas comprovadas de hipóteses.',objectiveBoard:'Compare evidências no quadro.',objectiveReport:'Acesse a mesa de relatórios e conclua o dossiê.',objectiveComplete:'Missão concluída.',sourceReviewed:'FONTE REVISADA',markReviewed:'ADICIONAR À ANÁLISE',viewed:'Fonte revisada',docAlert:'AVALIAÇÃO DE CONFIABILIDADE',docClassification:'ANÁLISE DE EVIDÊNCIAS / AY-001',dialogNext:'CONTINUAR',legendConfirmed:'CONFIRMADO',legendConfirmedText:'Fiscalização no Posto Rio Claro; 18 aves apreendidas conforme o registro.',legendSuspected:'NÃO VERIFICADO',legendSuspectedText:'Destinos e vínculos sugeridos por publicações online; não há confirmação independente.',evidenceConfirmed:'Fatos observados',evidenceObserved:'Registro administrativo: 18 aves vivas; documentação incompatível com o conteúdo.',evidenceOpen:'Pista de fonte aberta',evidenceLead:'Postagem menciona 30 aves e suposto destino no Porto Azul, sem fonte original verificável.',evidenceRoute:'Limites geográficos',evidenceRouteText:'O ponto de apreensão é conhecido, mas o destino final não foi comprovado.',evidenceGap:'Lacunas relevantes',evidenceGapText:'Não há identidade confirmada de articuladores, registros de transporte adicionais nem destinatário verificado.',locked:'Antes de finalizar, converse com Winston, examine as quatro fontes, analise o mapa e consulte o quadro.',question1:'1. Qual quantidade está documentada na apreensão?',question2:'2. Qual interpretação da rota está sustentada?',question3:'3. Qual encaminhamento respeita os limites das evidências?',answers1:['18 aves vivas.','30 aves vendidas no exterior.','Nenhuma apreensão foi realizada.'],answers2:['O carregamento chegou ao exterior.','O destino foi sugerido, mas não confirmado.','A postagem comprova a rota completa.'],answers3:['Acusar publicamente alguém com base na postagem.','Encerrar a investigação por falta de dados.','Preservar provas, apontar lacunas e encaminhar pistas às autoridades competentes.'],answerError:'Revise suas respostas: uma hipótese não substitui prova. Reavalie os documentos e tente novamente.',incomplete:'Responda às três perguntas antes de concluir.',successToast:'Avaliação concluída com rigor. Bom trabalho!',sourceToast:'Fonte adicionada ao dossiê.',readyToast:'As quatro fontes foram analisadas.',mentorLines:['Ayla, antes de concluir qualquer coisa, verifique o que os documentos realmente mostram. Nosso trabalho não é encontrar alguém para culpar. É esclarecer os fatos.','Há quatro fontes no terminal. Algumas se contradizem. Compare-as com o mapa e depois prepare seu dossiê. Uma pista não é prova.'],storyFrames:[['O rio foi seu primeiro mapa','Ayla cresceu ouvindo a floresta. Sabia reconhecer os sons das aves muito antes de conhecer o nome de todas as cidades.','01 / THE BEGINNING'],['O silêncio mudou tudo','Na adolescência, viu aves resgatadas de um transporte clandestino. Quase nada se sabia sobre quem organizou a captura. Aquela dúvida ficou com ela.','02 / THE TURNING POINT'],['Perguntas viraram vocação','Anos de estudo em conservação, geografia e fontes abertas lhe ensinaram algo fundamental: uma informação só é útil quando sua origem e seus limites são conhecidos.','03 / THE PATH'],['Winston tinha uma regra','Winston, investigador veterano, tornou-se seu mentor. “A intuição pode iniciar uma investigação. Mas só a evidência pode concluí-la.” Hoje, o primeiro caso está esperando.','04 / THE MENTOR']],sources:[{id:'SR-047',cat:'[O] REGISTRO OFICIAL',title:'Auto de fiscalização',date:'14 NOV · CASO AY-001',body:'Uma fiscalização no Posto Rio Claro identificou 18 aves vivas em recipientes de transporte. Os documentos do veículo indicavam “material decorativo” como conteúdo. Não há identificação de destinatário neste registro.',note:'FATO OBSERVADO [O]: local, data, quantidade e declaração documental. Não demonstra destino nem autoria.'},{id:'OS-047',cat:'[N] FONTE ABERTA',title:'Postagem sobre Porto Azul',date:'DATA NÃO VERIFICADA',body:'Uma postagem pública sem autoria verificável alega que “30 aves raras foram enviadas ao Porto Azul”. Não inclui imagem original datada, documento ou segunda fonte independente.',note:'PISTA [N]: a postagem não confirma 30 aves, Porto Azul, nem conexão com a apreensão.'},{id:'VT-047',cat:'[O] VERIFICAÇÃO TÉCNICA',title:'Registro veterinário',date:'15 NOV · CASO AY-001',body:'O registro veterinário documenta o recebimento de 18 aves vivas procedentes da fiscalização. O estado sanitário exige cuidados. Nenhuma espécie ou origem geográfica foi individualmente validada nesse documento.',note:'FATO OBSERVADO [O]: 18 aves recebidas. Não extrapolar para espécies, rotas ou redes.'},{id:'AN-047',cat:'[N] NOTA DE ANÁLISE',title:'Comparação de fontes',date:'NOTA TÉCNICA / AY-001',body:'O auto e o registro veterinário coincidem quanto às 18 aves. A postagem fala em 30 aves e em um porto, mas carece de corroboração. Não existe, por ora, vínculo documentado entre a pessoa que postou e qualquer delito.',note:'LACUNA: divergência de quantidade; destino e envolvidos sem confirmação.'}]},
    en: {
      hudLocation:'INTELLIGENCE OPERATIONS CENTER',hudMission:'ACTIVE INVESTIGATION',missionTitle:'The Inconsistent Manifest',missionSubtitle:'Identify what the evidence actually supports.',heroSub:'Every clue has a story. Not every story is true.',heroDescription:'Enter the intelligence operations center. Meet Ayla and Winston. Explore, investigate and learn to separate facts from assumptions.',begin:'BEGIN INVESTIGATION',resume:'RESUME MISSION',missionCount:'DEMONSTRATION MISSION',language:'LANGUAGE',prologue:'PROLOGUE',skip:'SKIP INTRODUCTION ↗',story:'AYLA’S STORY',next:'CONTINUE',enter:'ENTER OPERATIONS CENTER',mentor:'YOUR MENTOR',continue:'CONTINUE',terminal:'OPEN-SOURCE INTELLIGENCE TERMINAL',selectSource:'CHOOSE A SOURCE TO REVIEW',terminalFoot:'Examine source provenance and compare the available evidence.',mapTitle:'ROUTE HYPOTHESES',routeWarning:'Dashed lines represent hypotheses, not proven trafficking routes.',boardTitle:'EVIDENCE BOARD',boardFoot:'Similar incidents alone do not establish a common criminal network.',reportTitle:'INTELLIGENCE ASSESSMENT',reportIntro:'Review the evidence and select the most defensible conclusion for each topic.',backToScene:'BACK TO OPERATIONS CENTER',submitReport:'SUBMIT DOSSIER',caseComplete:'DOSSIER COMPLETE',finalHeading:'Truth requires evidence.',finalBody:'You documented an inconsistency, separated confirmed locations from alleged destinations, and referred the dossier for authorized investigative review. No person was accused without verified proof.',sourcesReviewed:'SOURCES REVIEWED',findings:'CONCLUSIONS',case:'DOSSIER',playAgain:'REPLAY MISSION',controls:'CONTROLS',move:'Move Ayla',camera:'Drag to rotate the camera',interact:'Interact with objects and characters',close:'Close panels',understood:'UNDERSTOOD',beginLabel:'STARTING INTELLIGENCE CENTER',hint:'INTERACT',hintSub:'Press E or click',objectiveWinston:'Talk to Winston.',objectiveTerminal:'Review all four sources on the OSINT terminal.',objectiveMap:'Examine the map and distinguish proven routes from hypotheses.',objectiveBoard:'Compare the evidence on the board.',objectiveReport:'Go to the report desk and complete the dossier.',objectiveComplete:'Mission complete.',sourceReviewed:'SOURCE REVIEWED',markReviewed:'ADD TO CASE FILE',viewed:'Source reviewed',docAlert:'SOURCE RELIABILITY ASSESSMENT',docClassification:'EVIDENCE ASSESSMENT / AY-001',dialogNext:'CONTINUE',legendConfirmed:'CONFIRMED',legendConfirmedText:'Inspection at Rio Claro checkpoint; 18 birds documented in the case record.',legendSuspected:'UNVERIFIED',legendSuspectedText:'Destinations and links suggested in online claims; no independent verification.',evidenceConfirmed:'Observed facts',evidenceObserved:'Administrative record: 18 live birds; cargo paperwork inconsistent with contents.',evidenceOpen:'Open-source lead',evidenceLead:'A post mentions 30 birds and a supposed Porto Azul destination, without a verifiable original source.',evidenceRoute:'Geographic limitations',evidenceRouteText:'The seizure location is known; the final destination has not been verified.',evidenceGap:'Important gaps',evidenceGapText:'No verified identification of organizers, onward transport documents or confirmed recipient.',locked:'Before finishing, speak with Winston, review all four sources, examine the map and inspect the board.',question1:'1. What quantity is documented by the seizure?',question2:'2. Which route interpretation is supported?',question3:'3. Which response respects the evidence?',answers1:['18 live birds.','30 birds sold overseas.','No seizure took place.'],answers2:['The shipment reached another country.','A destination was suggested but not verified.','The online post proves the entire route.'],answers3:['Publicly accuse a person because of a post.','Close the investigation due to missing details.','Preserve evidence, identify gaps and refer leads to authorized authorities.'],answerError:'Review your answers: a hypothesis is not proof. Revisit the evidence and try again.',incomplete:'Answer all three questions before submitting.',successToast:'Evidence-based assessment complete. Good work!',sourceToast:'Source added to your case file.',readyToast:'All four sources reviewed.',mentorLines:['Ayla, before reaching any conclusion, check what the documents really show. Our work is not to find someone to blame. It is to establish the facts.','Four sources are waiting on the terminal. Some contradict each other. Compare them with the map and then prepare your dossier. A lead is not proof.'],storyFrames:[['The river was her first map','Ayla grew up listening to the forest. She knew birdsong long before she knew the names of distant cities.','01 / THE BEGINNING'],['The silence changed everything','As a teenager, she saw birds rescued from illegal transport. Almost nothing was known about who organized their capture. The question stayed with her.','02 / THE TURNING POINT'],['Questions became a calling','Years of studying conservation, geography and open-source intelligence taught her a basic rule: information only helps when its origin and limitations are understood.','03 / THE PATH'],['Winston had one rule','Winston, a veteran investigator, became her mentor. “Intuition may start an investigation. Only evidence can finish it.” Today, her first case is waiting.','04 / THE MENTOR']],sources:[{id:'SR-047',cat:'[O] OFFICIAL RECORD',title:'Inspection record',date:'14 NOV · CASE AY-001',body:'An inspection at Rio Claro checkpoint documented 18 live birds in transport containers. Vehicle documents described the cargo as “decorative materials”. The record does not identify a recipient.',note:'OBSERVED [O]: place, date, number and cargo declaration. Does not establish a destination or perpetrator.'},{id:'OS-047',cat:'[N] OPEN SOURCE',title:'Post mentioning Porto Azul',date:'DATE UNVERIFIED',body:'A public post with no verifiable author claims that “30 rare birds were shipped to Porto Azul”. It includes no dated original image, document or independent corroborating source.',note:'LEAD [N]: the post does not confirm 30 birds, Porto Azul or a link to the seizure.'},{id:'VT-047',cat:'[O] TECHNICAL RECORD',title:'Veterinary intake record',date:'15 NOV · CASE AY-001',body:'A veterinary intake log records receipt of 18 live birds from the inspection. The animals need care. Species and geographic origins have not been individually verified in this record.',note:'OBSERVED [O]: 18 birds received. Do not extrapolate species, routes or networks.'},{id:'AN-047',cat:'[N] ANALYTICAL NOTE',title:'Cross-source comparison',date:'ANALYTICAL NOTE / AY-001',body:'The seizure and veterinary records agree on 18 birds. The online post mentions 30 birds and a port, but remains uncorroborated. No documented link connects the poster to an offense.',note:'GAP: conflicting quantity; no confirmation of destinations or people involved.'}]},
    es: {
      hudLocation:'CENTRO DE INTELIGENCIA',hudMission:'INVESTIGACIÓN EN CURSO',missionTitle:'El Manifiesto Inconsistente',missionSubtitle:'Identifica lo que realmente demuestran las pruebas.',heroSub:'Cada pista tiene una historia. No todas las historias son verdad.',heroDescription:'Entra en el centro de inteligencia. Conoce a Ayla y Winston. Explora, investiga y aprende a diferenciar hechos de hipótesis.',begin:'INICIAR INVESTIGACIÓN',resume:'CONTINUAR MISIÓN',missionCount:'MISIÓN DEMOSTRATIVA',language:'IDIOMA',prologue:'PRÓLOGO',skip:'SALTAR INTRODUCCIÓN ↗',story:'LA HISTORIA DE AYLA',next:'CONTINUAR',enter:'ENTRAR AL CENTRO',mentor:'TU MENTOR',continue:'CONTINUAR',terminal:'TERMINAL DE FUENTES ABIERTAS',selectSource:'ELIGE UNA FUENTE PARA REVISAR',terminalFoot:'Examina la procedencia de cada registro y compara las pruebas disponibles.',mapTitle:'HIPÓTESIS DE RUTA',routeWarning:'Las líneas discontinuas son hipótesis, no rutas de tráfico comprobadas.',boardTitle:'TABLERO DE PRUEBAS',boardFoot:'La semejanza entre incidentes no demuestra por sí sola una red criminal.',reportTitle:'INFORME DE INTELIGENCIA',reportIntro:'Revisa las pruebas y elige la conclusión más defendible para cada tema.',backToScene:'VOLVER AL CENTRO',submitReport:'ENTREGAR EXPEDIENTE',caseComplete:'EXPEDIENTE FINALIZADO',finalHeading:'La verdad requiere pruebas.',finalBody:'Documentaste una inconsistencia, separaste lugares confirmados de destinos alegados y remitiste el expediente para revisión autorizada. Nadie fue acusado sin pruebas verificadas.',sourcesReviewed:'FUENTES REVISADAS',findings:'CONCLUSIONES',case:'EXPEDIENTE',playAgain:'REINICIAR MISIÓN',controls:'CONTROLES',move:'Mover a Ayla',camera:'Arrastra para girar la cámara',interact:'Interactuar con objetos y personajes',close:'Cerrar paneles',understood:'ENTENDIDO',beginLabel:'INICIANDO CENTRO DE INTELIGENCIA',hint:'INTERACTUAR',hintSub:'Pulsa E o haz clic',objectiveWinston:'Habla con Winston.',objectiveTerminal:'Revisa las cuatro fuentes de la terminal OSINT.',objectiveMap:'Analiza el mapa y distingue rutas confirmadas e hipótesis.',objectiveBoard:'Compara las pruebas en el tablero.',objectiveReport:'Ve a la mesa de informes y completa el expediente.',objectiveComplete:'Misión completada.',sourceReviewed:'FUENTE REVISADA',markReviewed:'AÑADIR AL EXPEDIENTE',viewed:'Fuente revisada',docAlert:'EVALUACIÓN DE CONFIABILIDAD',docClassification:'EVALUACIÓN DE PRUEBAS / AY-001',dialogNext:'CONTINUAR',legendConfirmed:'CONFIRMADO',legendConfirmedText:'Inspección en el puesto Río Claro; 18 aves documentadas en el registro.',legendSuspected:'NO VERIFICADO',legendSuspectedText:'Destinos y vínculos sugeridos en publicaciones online; sin confirmación independiente.',evidenceConfirmed:'Hechos observados',evidenceObserved:'Registro administrativo: 18 aves vivas; documentación incompatible con la carga.',evidenceOpen:'Pista de fuente abierta',evidenceLead:'Una publicación menciona 30 aves y Porto Azul sin una fuente original verificable.',evidenceRoute:'Límites geográficos',evidenceRouteText:'Se conoce el lugar de incautación, pero no se confirmó el destino final.',evidenceGap:'Vacíos importantes',evidenceGapText:'Sin identificación comprobada de organizadores, documentos posteriores de transporte o receptor confirmado.',locked:'Antes de terminar, habla con Winston, revisa las cuatro fuentes, examina el mapa y consulta el tablero.',question1:'1. ¿Qué cantidad documenta la incautación?',question2:'2. ¿Qué interpretación de la ruta está sustentada?',question3:'3. ¿Qué respuesta respeta las pruebas?',answers1:['18 aves vivas.','30 aves vendidas en el exterior.','No hubo incautación.'],answers2:['La carga llegó a otro país.','Se sugirió un destino, pero no fue verificado.','La publicación demuestra toda la ruta.'],answers3:['Acusar públicamente a alguien por una publicación.','Cerrar la investigación por falta de datos.','Preservar pruebas, identificar vacíos y remitir pistas a las autoridades competentes.'],answerError:'Revisa las respuestas: una hipótesis no es una prueba. Vuelve a analizar los documentos e inténtalo otra vez.',incomplete:'Responde las tres preguntas antes de terminar.',successToast:'Evaluación fundamentada completada. ¡Buen trabajo!',sourceToast:'Fuente añadida al expediente.',readyToast:'Las cuatro fuentes fueron revisadas.',mentorLines:['Ayla, antes de concluir, comprueba qué muestran realmente los documentos. Nuestro trabajo no es buscar a alguien a quien culpar, sino establecer los hechos.','En la terminal te esperan cuatro fuentes. Algunas se contradicen. Compáralas con el mapa y después elabora tu expediente. Una pista no es una prueba.'],storyFrames:[['El río fue su primer mapa','Ayla creció escuchando la selva. Conocía el canto de las aves antes de conocer el nombre de muchas ciudades.','01 / THE BEGINNING'],['El silencio lo cambió todo','De adolescente, vio aves rescatadas de un transporte ilegal. Casi nada se sabía sobre quién había organizado su captura. Esa pregunta la acompañó.','02 / THE TURNING POINT'],['Las preguntas se volvieron vocación','Años de estudio de conservación, geografía e inteligencia de fuentes abiertas le enseñaron que la información solo sirve cuando se conocen su origen y sus límites.','03 / THE PATH'],['Winston tenía una regla','Winston, investigador veterano, se convirtió en su mentor. «La intuición puede iniciar una investigación. Solo las pruebas pueden concluirla». Hoy la espera su primer caso.','04 / THE MENTOR']],sources:[{id:'SR-047',cat:'[O] REGISTRO OFICIAL',title:'Acta de inspección',date:'14 NOV · CASO AY-001',body:'Una inspección en Río Claro encontró 18 aves vivas en contenedores. Los documentos del vehículo indicaban «materiales decorativos». El acta no identifica ningún destinatario.',note:'OBSERVADO [O]: lugar, fecha, cantidad y declaración de carga. No demuestra destino ni autoría.'},{id:'OS-047',cat:'[N] FUENTE ABIERTA',title:'Publicación sobre Porto Azul',date:'FECHA NO VERIFICADA',body:'Una publicación de autoría no verificable afirma que «30 aves raras fueron enviadas a Porto Azul». No incluye imagen original fechada, documento ni segunda fuente independiente.',note:'PISTA [N]: la publicación no confirma 30 aves, Porto Azul ni un vínculo con la incautación.'},{id:'VT-047',cat:'[O] REGISTRO TÉCNICO',title:'Informe veterinario',date:'15 NOV · CASO AY-001',body:'El registro veterinario documenta la recepción de 18 aves vivas procedentes de la inspección. Los animales necesitan atención. En ese documento no se verificaron individualmente especies ni orígenes.',note:'OBSERVADO [O]: 18 aves recibidas. No extrapolar a especies, rutas o redes.'},{id:'AN-047',cat:'[N] NOTA ANALÍTICA',title:'Comparación de fuentes',date:'NOTA ANALÍTICA / AY-001',body:'El acta y el registro veterinario coinciden en 18 aves. La publicación habla de 30 aves y de un puerto, pero carece de corroboración. Ningún vínculo documentado conecta a quien publicó con un delito.',note:'VACÍO: cantidad divergente; destinos e implicados sin confirmar.'}]}
  };

  const introNarrative = {
  "pt": {
    "captions": [
      "Desde criança, Ayla se sentia parte da natureza. Os rios, as florestas e os animais eram seu lugar no mundo.",
      "Aos 17 anos, Ayla presenciou o resgate de aves retiradas de uma rota de tráfico. Algumas estavam feridas. Muitas perguntas ficaram sem resposta.",
      "A experiência mudou seu caminho. Ela estudou conservação, legislação ambiental, análise de dados e investigação com fontes abertas.",
      "Anos depois, Winston, um investigador experiente, convidou Ayla a integrar uma unidade de inteligência contra crimes ambientais.",
      "Hoje, Ayla investiga o tráfico de animais silvestres, cruzando registros, fontes públicas e evidências documentais.",
      "Cada investigação pode proteger animais e revelar conexões. Mas suspeitas não são provas: conclusões exigem verificação."
    ],
    "title": "AGORA, UMA NOVA MISSÃO COMEÇA.",
    "body": "Uma possível rede de tráfico está em atividade. Novas evidências acabam de surgir.\n\nWinston espera por Ayla na central. É hora de analisar fontes, comparar registros e descobrir o que as provas realmente sustentam.",
    "kicker": "NOVA MISSÃO",
    "patch": "INTELIGÊNCIA AMBIENTAL",
    "role": "INVESTIGADORA DE CRIMES CONTRA A VIDA SILVESTRE"
  },
  "en": {
    "captions": [
      "Since childhood, Ayla felt at home in nature. Rivers, forests and wildlife were her world.",
      "At 17, Ayla witnessed birds being rescued from illegal transport. Some were injured. Many questions remained unanswered.",
      "The experience changed her path. She studied conservation, environmental law, data analysis and open-source investigation.",
      "Years later, Winston, an experienced investigator, invited Ayla to join an environmental crime intelligence unit.",
      "Today, Ayla investigates wildlife trafficking, connecting records, open sources and documented evidence.",
      "Every investigation can protect wildlife and reveal connections. But suspicion is not proof: conclusions require verification."
    ],
    "title": "NOW, A NEW MISSION BEGINS.",
    "body": "A possible trafficking network is active. New evidence has just emerged.\n\nWinston is waiting for Ayla at the operations center. It is time to examine sources, compare records and establish what the evidence actually supports.",
    "kicker": "NEW MISSION",
    "patch": "ENVIRONMENTAL INTELLIGENCE",
    "role": "WILDLIFE CRIME INVESTIGATOR"
  },
  "es": {
    "captions": [
      "Desde niña, Ayla se sentía parte de la naturaleza. Los ríos, los bosques y los animales eran su mundo.",
      "A los 17 años, Ayla presenció el rescate de aves transportadas ilegalmente. Algunas estaban heridas. Muchas preguntas quedaron sin respuesta.",
      "La experiencia cambió su rumbo. Estudió conservación, legislación ambiental, análisis de datos e investigación de fuentes abiertas.",
      "Años después, Winston, investigador experimentado, invitó a Ayla a unirse a una unidad de inteligencia contra delitos ambientales.",
      "Hoy, Ayla investiga el tráfico de fauna silvestre, conectando registros, fuentes abiertas y pruebas documentadas.",
      "Cada investigación puede proteger la fauna y revelar conexiones. Pero una sospecha no es una prueba: hay que verificar las conclusiones."
    ],
    "title": "AHORA COMIENZA UNA NUEVA MISIÓN.",
    "body": "Una posible red de tráfico está activa. Acaban de surgir nuevas pruebas.\n\nWinston espera a Ayla en el centro de operaciones. Es hora de analizar fuentes, comparar registros y establecer qué demuestran realmente las pruebas.",
    "kicker": "NUEVA MISIÓN",
    "patch": "INTELIGENCIA AMBIENTAL",
    "role": "INVESTIGADORA DE DELITOS CONTRA LA FAUNA SILVESTRE"
  }
};

  let lang = 'en';
  try { const saved=localStorage.getItem('ayla-language'); if(ui[saved])lang=saved; } catch(e){}
  let introIndex=0,dialogIndex=0,playerActive=false,mentorMet=false,mapSeen=false,boardSeen=false,done=false;
  let sourcesReviewed=new Set(),selectedSource=-1,activePanel=null,nearby=null,toastTimeout=null;
  let cinematicPending=false,cinematicTimer=null,cinematicMode='idle',patrolPaused=false,seatTarget=null,demoActive=false,demoTimers=[];
  let seatInProgress=false,seatApproachStarted=false,seatLastPosition=null,seatFinished=false,seatQueued=false;
  const sceneCue={pt:{winston:'CONVERSA COM WINSTON',terminal:'ACESSANDO TERMINAL OSINT',map:'ANALISANDO ROTAS',board:'EXAMINANDO EVIDÊNCIAS',report:'PREPARANDO DOSSIÊ'},en:{winston:'BRIEFING WITH WINSTON',terminal:'ACCESSING OSINT TERMINAL',map:'ROUTE INTELLIGENCE',board:'REVIEWING THE EVIDENCE',report:'PREPARING CASE DOSSIER'},es:{winston:'REUNIÓN CON WINSTON',terminal:'ACCEDIENDO A TERMINAL OSINT',map:'ANÁLISIS DE RUTAS',board:'EXAMINANDO EVIDENCIAS',report:'PREPARANDO EXPEDIENTE'}};
  const missions=window.AYLAMissionsV2;
  const postMission=window.AYLAPostMission;
  let aftermathDebrief=false;
  let activeMission=missions?.current()||'AY-001';
  const stateKey='ayla-alpha-v01';
  const gameplayPanels=['dialogScreen','terminalScreen','mapScreen','boardScreen','reportScreen','helpScreen','restrictedScreen','pecManScreen','arcadeHubScreen','arcadeFetrisScreen','arcadeJiboiaScreen','winstonOfficeScreen'];
  // Missions remain available before login. A verified, approved Firebase
  // account switches the same scene to free roaming, without signing out when
  // the restricted communication window is closed.
  let approvedSession=false;
  let accountSignedIn=false, accountEmail='', accountState='guest';
  function updateAccountIndicator(){
    const labels={
      pt:{guest:'Visitante',pending:'Login · autorização pendente',approved:'Logado · autorizado',exit:'Sair / Missões'},
      en:{guest:'Guest',pending:'Signed in · pending approval',approved:'Signed in · authorized',exit:'Sign out / Missions'},
      es:{guest:'Visitante',pending:'Sesión iniciada · pendiente',approved:'Conectado · autorizado',exit:'Salir / Misiones'}
    };
    const words=labels[lang]||labels.pt;
    const indicator=$('aylaAccountMode'),control=$('aylaGuestMode');
    if(indicator){
      indicator.textContent=words[accountState]||words.guest;
      indicator.title=accountEmail||'';
    }
    if(control){
      control.textContent=words.exit;
      control.classList.toggle('hidden',!accountSignedIn);
      control.title=accountEmail||'';
    }
    const missionCode=$('missionCode');
    if(missionCode)missionCode.textContent=approvedSession?'SECURE COMMS':activeMission;
  }
  function syncAccess(){
    $('missionMenuButton')?.classList.toggle('hidden',approvedSession||!playerActive);
    renderRank();
    if(!$('missionHud'))return;
    const inRoom=playerActive&&!visible('startScreen')&&!visible('introScreen');
    $('missionHud').classList.toggle('hidden',!inRoom||approvedSession);
    if(approvedSession){
      $('resumeButton')?.classList.add('hidden');
      if(activePanel&&activePanel!=='restrictedScreen')closePanels();
    }else{
      // When an approved user signs out while exploring the wall, restore
      // the playable public scene, not an invisible locked input panel.
      if(activePanel==='wallScreen')closePanels();
      updateHud();
    }
    updateAccountIndicator();
    window.AYLAWall?.setAuthorized(approvedSession);
    if(window.AYLAGlobeDecor){
      window.AYLAGlobeDecor.globe?.setEnabled(!approvedSession);
      window.AYLAGlobeDecor.header?.setEnabled(!approvedSession);
    }
    updateHint();
  }
  window.addEventListener('ayla:auth-state',event=>{
    approvedSession=event.detail?.approved===true;
    accountSignedIn=event.detail?.signedIn===true;
    accountState=event.detail?.state|| (approvedSession?'approved':accountSignedIn?'pending':'guest');
    accountEmail=typeof event.detail?.email==='string'?event.detail.email:'';
    syncAccess();
  });
  function t(key){return missions?.override(activeMission,lang,key)??ui[lang][key]??key;}
  function safe(str){return String(str).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\bUrsus tibetanus\b/g,'<em>Ursus tibetanus</em>');}
  function show(id){screens.forEach((s)=>$(s).classList.toggle('hidden',s!==id));}
  function hide(id){$(id).classList.add('hidden');}
  function enterPanel(id){activePanel=id;$('renderCanvas').classList.add('panel-active');$(id).classList.remove('hidden');$('hintBox').classList.add('hidden');}
  function closePanels(){displayCameraPose=null;window.AYLAChess?.close(false);window.AYLADarts?.close(false);restoreReportCamera();if(activePanel==='restrictedScreen')window.AYLARestricted?.close();if(activePanel==='wallScreen')window.AYLAWall?.unfocus();if(activePanel==='arcadeHubScreen')window.AYLAArcade?.close();if(activePanel==='pecManScreen')window.AYLAPecMan?.close();if(activePanel==='winstonOfficeScreen')window.AYLAWinstonOffice?.close();clearTimeout(cinematicTimer);demoTimers.forEach(clearTimeout);demoTimers=[];demoActive=false;cinematicPending=false;cinematicMode='idle';seatTarget=null;seatInProgress=false;seatApproachStarted=false;seatFinished=false;seatQueued=false;navigation?.cancelSeat?.();if(ayla?.setSeated)ayla.setSeated(false);$('cinematicCue').classList.add('hidden');$('renderCanvas').classList.remove('panel-active');gameplayPanels.forEach(hide);activePanel=null;patrolPaused=false;if(winston?.setTalking)winston.setTalking(false);if(winston?.setDialogue)winston.setDialogue(false);if(ayla?.setSeated)ayla.setSeated(false);if(ayla?.setCinematic)ayla.setCinematic('idle');if(ayla?.setInteraction)ayla.setInteraction('idle');updateHint();}
  function visible(id){return !$(id).classList.contains('hidden');}
  function notify(message){clearTimeout(toastTimeout);$('toast').textContent=message;$('toast').classList.remove('hidden');toastTimeout=setTimeout(()=>hide('toast'),2800);}
  function save(){missions?.save(activeMission,{mentorMet,mapSeen,boardSeen,done,sources:[...sourcesReviewed]});}
  function restore(){const data=missions?.load(activeMission);if(data){mentorMet=!!data.mentorMet;mapSeen=!!data.mapSeen;boardSeen=!!data.boardSeen;done=!!data.done;sourcesReviewed=new Set(data.sources||[]);}}
  function resetMission(){mentorMet=mapSeen=boardSeen=done=false;sourcesReviewed.clear();selectedSource=-1;missions?.reset(activeMission);updateHud();}

  const mi=(key)=>missions?.text(lang,key)||key;

  function rankText(){const c=postMission.forLang(lang);return missions.aftermath().level2?c.rankTwo:c.rankOne;}
  function renderRank(){const el=$('aylaRank');if(!el)return;el.textContent=rankText();el.classList.toggle('hidden',approvedSession||!playerActive);}
  function renderAftermathArchive(){
    const st=missions.aftermath(),c=postMission.forLang(lang),panel=$('aftermathArchive');
    const completed=missions.ids.slice(0,4).reduce((n,id)=>n+(missions.completed(id)?1:0),0);
    const bar=$('aylaLevelProgressFill');
    bar.style.width=(completed/4*100)+'%';
    panel.querySelector('.level-up-meter').setAttribute('aria-valuenow',String(completed));
    $('aylaMissionLevel').textContent=st.level2?c.rankTwo:c.rankOne;
    $('aylaLevelProgressText').textContent=completed+' / 4 '+c.levelUpProgress;
    $('aftermathArchiveTitle').textContent=st.level2?c.levelUpDone:c.levelUpTitle;
    $('aftermathArchiveDescription').textContent=st.level2?c.promotionBody:c.levelUpDescription;
    $('aftermathArchiveStatus').textContent=st.level2?c.archiveCompleted:st.pending?c.levelUpPending:st.unlocked?c.levelUpReady:c.levelUpLocked;
    const btn=$('aftermathArchiveButton');
    btn.disabled=!st.unlocked;
    btn.textContent=st.level2?c.levelUpReview:st.pending?c.levelUpTalk:st.unlocked?c.levelUpSee:mi('locked');
    panel.classList.toggle('is-locked',!st.unlocked);
    panel.classList.toggle('is-ready',st.unlocked&&!st.level2);
    panel.classList.toggle('is-promoted',st.level2);
    // The Level 2 progress box appears only after Mission 4 is completed.
    panel.classList.toggle('hidden',!st.unlocked);
  }
  function renderAftermath(){
    const c=postMission.forLang(lang);
    const pairs={aftermathTag:'eventTag',aftermathTitle:'eventTitle',aftermathLead:'eventLead',aftermathFrom:'routeFrom',aftermathFromLabel:'routeFromLabel',aftermathTo:'routeTo',aftermathToLabel:'routeToLabel',aftermathCount:'evidenceCount',aftermathEggs:'evidenceName',aftermathContact:'contact',aftermathLink:'link',aftermathFollowup:'followup',aftermathCautionTitle:'cautionTitle',aftermathCaution:'caution',aftermathContinue:'continue',aftermathBack:'return',aftermathClose:'return'};
    for(const [id,key] of Object.entries(pairs))$(id).textContent=c[key];
    $('aftermathContinue').classList.toggle('hidden',missions.aftermath().level2);
  }
  function renderPromotion(){
    const c=postMission.forLang(lang);
    for(const [id,key] of Object.entries({promotionTag:'promotionTag',promotionTitle:'promotionTitle',promotionRole:'promotionRole',promotionBody:'promotionBody',promotionArchive:'promotionArchive',promotionRoom:'promotionRoom'}))$(id).textContent=c[key];
  }
  function openAftermath(){
    if(!missions.aftermath().unlocked){openMissionArchive();return;}
    if(activePanel)closePanels();
    setPlayerActive(false);
    for(const id of ['missionMenuButton','missionHud','hintBox','mobileControls','topbar','aylaRank'])$(id)?.classList.add('hidden');
    show('aftermathScreen');renderAftermath();
  }

  function renderMissionArchive(){
    const fields={missionSelectTitle:'header',missionSelectIntro:'intro',missionTitle1:'m1',missionTitle2:'m2',missionTitle3:'m3',missionTitle4:'m4',missionTitle5:'m5',missionTitle6:'m6',missionTitle7:'m7',missionTitle8:'m8',missionDescription1:'m1Description',missionDescription2:'m2Description',missionDescription3:'m3Description',missionDescription4:'m4Description',missionDescription5:'m5Description',missionDescription6:'m6Description',missionDescription7:'m7Description',missionDescription8:'m8Description',missionProgressNotice:'local',missionExport:'backup',missionImport:'restore'};
    for(const [id,key] of Object.entries(fields))if($(id))$(id).textContent=mi(key);
    renderAftermathArchive();
    for(let i=1;i<=8;i++){
      const id='AY-00'+i,state=missions.load(id),locked=!missions.unlocked(id),completed=state.completed;
      const started=state.mentorMet||state.mapSeen||state.boardSeen||state.sources.length>0;
      $('missionCard'+i).classList.toggle('is-locked',locked);
      $('missionCard'+i).classList.toggle('is-complete',completed);
      $('missionStatus'+i).textContent=locked?mi('locked'):completed?mi('finished'):started?mi('inProgress'):mi('available');
      $('missionPlay'+i).textContent=locked?mi('locked'):completed?mi('review'):started?mi('resume'):mi('start');
      $('missionPlay'+i).disabled=locked;
      $('missionReplay'+i).classList.toggle('hidden',!completed);
      $('missionReplay'+i).textContent=mi('replay');
      $('missionDescription'+i).textContent=mi('m'+i+'Description')+(locked?' '+mi(i===8?'unlock8':i===7?'unlock7':i===6?'unlock6':i===5?'unlock5':i===4?'unlock4':i===3?'unlock3':'unlock'):'');
    }
  }
  function openMissionArchive(){
    if(activePanel)closePanels();
    aftermathDebrief=false;
    setPlayerActive(false);
    for(const id of ['missionMenuButton','missionHud','hintBox','mobileControls','topbar'])$(id)?.classList.add('hidden');
    show('missionSelectScreen');renderMissionArchive();
  }
  function selectMission(id,replay=false){
    if(!missions?.unlocked(id)){notify(mi(id==='AY-008'?'needFinish8':id==='AY-007'?'needFinish7':id==='AY-006'?'needFinish6':id==='AY-005'?'needFinish5':id==='AY-004'?'needFinish4':id==='AY-003'?'needFinish3':'needFinish'));return;}
    if(activePanel)closePanels();
    missions.choose(id);activeMission=id;restore();
    if(replay)resetMission();
    selectedSource=-1;
    if(ayla)ayla.root.position.set(0,0,1.2);
    aftermathDebrief=false;
    localize();launch();
  }
  function showMissionComplete(){
    $('finalMissionCode').textContent=activeMission;
    $('finalScreen').querySelector('[data-t="finalHeading"]').textContent=t('finalHeading');
    $('finalScreen').querySelector('[data-t="finalBody"]').textContent=t('finalBody');
    const nextMission=activeMission==='AY-001'?'AY-002':activeMission==='AY-002'?'AY-003':activeMission==='AY-003'?'AY-004':activeMission==='AY-004'&&missions.unlocked('AY-005')?'AY-005':activeMission==='AY-005'&&missions.unlocked('AY-006')?'AY-006':activeMission==='AY-006'&&missions.unlocked('AY-007')?'AY-007':activeMission==='AY-007'&&missions.unlocked('AY-008')?'AY-008':null;
    $('missionNextButton').classList.toggle('hidden',!nextMission||!missions.unlocked(nextMission));
    $('missionNextButton').textContent=mi('next');$('missionReturnButton').textContent=mi('select');
    $('aftermathFinalButton').classList.toggle('hidden',activeMission!=='AY-004'||!missions.aftermath().unlocked);
    $('aftermathFinalButton').textContent=postMission.forLang(lang).finalButton;
  }


  const navigationCopy={
    pt:{home:'← Voltar ao Início',review:'Rever introdução',reset:'Resetar progresso',resetPrompt:'Deseja realmente apagar TODO o progresso do AYLA? As oito missões, o Nível 2, os desbloqueios e o desdobramento com Winston serão zerados. Essa ação não pode ser desfeita.',resetDone:'Todo o progresso foi zerado. Ayla voltou ao Nível 1.',resetFailed:'Não foi possível salvar o reset neste navegador.'},
    en:{home:'← Back to Home',review:'Replay introduction',reset:'Reset progress',resetPrompt:'Erase ALL AYLA progress? This resets all eight missions, Level 2, all unlocks and the Winston follow-up. This cannot be undone.',resetDone:'All progress was reset. Ayla is back at Level 1.',resetFailed:'Unable to save the reset in this browser.'},
    es:{home:'← Volver al Inicio',review:'Volver a ver la introducción',reset:'Reiniciar progreso',resetPrompt:'¿Eliminar TODO el progreso de AYLA? Se reiniciarán las ocho misiones, el Nivel 2, los desbloqueos y la conversación con Winston. No se puede deshacer.',resetDone:'Progreso reiniciado. Ayla volvió al Nivel 1.',resetFailed:'No se pudo guardar el reinicio en este navegador.'}
  };
  function navigationText(){return navigationCopy[lang]||navigationCopy.en}
  function localizeNavigation(){
    const c=navigationText();
    for(const id of ['missionSelectClose','homeFromCentral'])$(id).textContent=c.home;
    $('replayIntroduction').textContent=c.review;
    for(const id of ['resetFromStart','resetFromArchive'])$(id).textContent=c.reset;
  }
  function returnToIntroduction(){
    if(activePanel)closePanels();
    if(activePanel==='wallScreen')window.AYLAWall?.unfocus?.();
    aftermathDebrief=false;
    setPlayerActive(false);
    held={};
    for(const id of ['topbar','missionHud','hintBox','mobileControls','aylaRank'])$(id)?.classList.add('hidden');
    $('toast').classList.add('hidden');
    $('langDrop').classList.add('hidden');
    intro(); // Read-only replay; saved mission state and promotion remain intact.
  }
  function resetAllProgress(){
    if(!window.confirm(navigationText().resetPrompt))return;
    if(activePanel)closePanels();
    if(!missions.resetAll()){notify(navigationText().resetFailed);return;}
    activeMission='AY-001';
    restore();
    selectedSource=-1;
    dialogIndex=0;
    aftermathDebrief=false;
    held={};
    setPlayerActive(false);
    if(ayla)ayla.root.position.set(0,0,1.2);
    for(const id of ['topbar','missionHud','hintBox','mobileControls','aylaRank'])$(id)?.classList.add('hidden');
    localize();
    openMissionArchive();
    notify(navigationText().resetDone);
  }

  function localize(){document.documentElement.lang=lang;localizeNavigation();updateAccountIndicator();renderRank();if(visible('aftermathScreen'))renderAftermath();if(visible('promotionScreen'))renderPromotion();if($('missionMenuButton'))$('missionMenuButton').textContent=mi('missions');window.AYLAPecMan?.setLanguage(lang);window.AYLAArcade?.setLanguage(lang);window.AYLAChess?.setLanguage?.(lang);window.AYLADarts?.setLanguage?.(lang);document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=t(el.dataset.t);});$('loadingLabel').textContent=t('beginLabel');$('nextIntroLabel').textContent=t('enter');$('hintTitle').textContent=t('hint');$('hintSub').textContent=t('hintSub');$('langButton').innerHTML=lang.toUpperCase()+' <span>⌄</span>';document.querySelectorAll('[data-language],[data-lang]').forEach(el=>{el.classList.toggle('selected',(el.dataset.language||el.dataset.lang)===lang);});if(visible('introScreen'))renderIntro();if(visible('dialogScreen'))renderDialog();if(visible('terminalScreen'))renderSources();if(visible('mapScreen'))renderMap();if(visible('boardScreen'))renderBoard();if(visible('reportScreen'))renderReport();if(visible('finalScreen'))showMissionComplete();updateHud();updateHint();}
  function setLanguage(s){if(!ui[s])return;lang=s;window.AYLARestricted?.setLanguage(s);window.AYLAWall?.setLanguage(s);try{localStorage.setItem('ayla-language',s)}catch(e){}localize();hide('langDrop');if(visible('missionSelectScreen'))renderMissionArchive();}
  function renderIntro(){
    const story=introNarrative[lang]||introNarrative.en;
    document.querySelectorAll('[data-intro-caption]').forEach((node)=>{
      const index=Number(node.dataset.introCaption);
      node.textContent=story.captions[index]||'';
    });
    $('introMissionTitle').textContent=story.title;
    $('introMissionBody').textContent=story.body;
    document.querySelector('[data-intro-kicker]').textContent=story.kicker;
    if(document.querySelector('[data-intro-patch]'))document.querySelector('[data-intro-patch]').textContent=story.patch;
    if(document.querySelector('[data-intro-role]'))document.querySelector('[data-intro-role]').textContent=story.role;
    $('nextIntroLabel').textContent=t('enter');
  }
  function intro(){show('introScreen');introIndex=0;renderIntro();}
  function setPlayerActive(active){
    playerActive=active;
    window.AYLAAudioV9?.setInOffice(active);
  }
  function launch(){missions?.markIntro();show('');screens.forEach(hide);$('topbar').classList.remove('hidden');$('missionHud').classList.toggle('hidden',approvedSession);$('mobileControls').classList.remove('hidden');setPlayerActive(true);updateHud();syncAccess();if(engine)engine.resize();}
  function progress(){return (mentorMet?1:0)+(sourcesReviewed.size===4?1:0)+(mapSeen?1:0)+(boardSeen?1:0);}
  function updateHud(){const p=progress();if($('missionHud')){$('missionHud').querySelector('[data-t="missionTitle"]').textContent=t('missionTitle');$('missionHud').querySelector('[data-t="missionSubtitle"]').textContent=t('missionSubtitle');}$('progressFill').style.width=(25*p)+'%';$('progressText').textContent=p+' / 4';let objective='objectiveWinston';if(done)objective='objectiveComplete';else if(!mentorMet)objective='objectiveWinston';else if(sourcesReviewed.size!==4)objective='objectiveTerminal';else if(!mapSeen)objective='objectiveMap';else if(!boardSeen)objective='objectiveBoard';else objective='objectiveReport';$('objectiveText').textContent=missions.aftermath().pending?postMission.forLang(lang).objective:t(objective);$('resumeButton').classList.toggle('hidden',approvedSession||(p===0&&!done));}
  function markMentor(){mentorMet=true;save();updateHud();}
  function showDialog(){dialogIndex=0;aftermathDebrief=!!missions.aftermath().pending&&missions.aftermath().unlocked;if(winston?.setTalking)winston.setTalking(true);enterPanel('dialogScreen');renderDialog();}
  function renderDialog(){$('dialogBody').textContent=aftermathDebrief?postMission.forLang(lang).dialogue[dialogIndex]:t('mentorLines')[dialogIndex];$('dialogNext').querySelector('span').textContent=t('dialogNext');}
  function nextDialog(){
    if(aftermathDebrief){
      if(dialogIndex<postMission.forLang(lang).dialogue.length-1){dialogIndex++;renderDialog();return;}
      closePanels();aftermathDebrief=false;
      if(missions.promote()){renderRank();renderPromotion();show('promotionScreen');}
      else openMissionArchive();
      return;
    }
    if(dialogIndex===0){dialogIndex=1;renderDialog();}else{markMentor();closePanels();}
  }
  function showSources(){selectedSource=-1;enterPanel('terminalScreen');renderSources();}
  function showRestricted(){enterPanel('restrictedScreen');if(window.AYLARestricted)window.AYLARestricted.open(lang);else $('restrictedStatus').textContent={pt:'Conectando ao Firebase...',en:'Connecting to Firebase...',es:'Conectando a Firebase...'}[lang];}
  function caseText(value){return activeMission==='AY-008'&&window.AYLAMissionEight?.formatScientific?window.AYLAMissionEight.formatScientific(value):activeMission==='AY-007'&&window.AYLAMissionSeven?.formatScientific?window.AYLAMissionSeven.formatScientific(value):safe(value);}
  function renderSources(){const s=t('sources');$('sourceCount').textContent=sourcesReviewed.size+'/4';$('sourceList').innerHTML=s.map((d,i)=>'<button type="button" class="source-button '+(i===selectedSource?'active':'')+'" data-source="'+i+'"><span class="src-id">'+safe(d.id)+' '+(sourcesReviewed.has(i)?'<span class="reviewed">✓</span>':'')+'</span><strong>'+safe(d.title)+'</strong><small>'+safe(d.cat)+'</small></button>').join('');$('sourceList').querySelectorAll('[data-source]').forEach(btn=>btn.onclick=()=>{selectedSource=Number(btn.dataset.source);renderSources();});if(selectedSource===-1){$('sourceDetail').innerHTML='<div class="empty-state">'+safe(t('selectSource'))+'</div>';return;}const d=s[selectedSource];$('sourceDetail').innerHTML='<div class="doc-meta"><span>'+safe(d.id)+'</span><span>'+safe(d.cat)+'</span><span>'+safe(d.date)+'</span></div><h3 class="doc-title">'+safe(d.title)+'</h3>'+(activeMission==='AY-008'?(window.AYLAMissionEight?.renderEvidence(selectedSource,lang,missions.load('AY-008'))||''):activeMission==='AY-007'?(window.AYLAMissionSeven?.renderEvidence(selectedSource,lang,missions.load('AY-007'))||''):activeMission==='AY-006'?(window.AYLAMissionSix?.renderEvidence(selectedSource,lang,missions.load('AY-006'))||''):activeMission==='AY-005'?(window.AYLAMissionFive?.renderEvidence(selectedSource,lang)||''):activeMission==='AY-004'?(window.AYLAMissionFour?.renderEvidence(selectedSource,lang)||''):activeMission==='AY-003'?(window.AYLAMissionThree?.renderEvidence(selectedSource,lang)||''):'')+'<p class="doc-body">'+caseText(d.body)+'</p><div class="doc-note"><strong>'+safe(t('docAlert'))+'</strong><br>'+caseText(d.note)+'</div><div class="doc-meta">'+(activeMission==='AY-006'?safe(({pt:'ANÁLISE DE EVIDÊNCIAS / AY-006',en:'EVIDENCE ASSESSMENT / AY-006',es:'EVALUACIÓN DE PRUEBAS / AY-006'}[lang]||'EVIDENCE ASSESSMENT / AY-006')):safe(t('docClassification')))+'</div><div class="doc-actions"><button type="button" id="reviewSourceButton" class="primary-button"><span>'+(sourcesReviewed.has(selectedSource)?safe(t('viewed'))+' ✓':safe(t('markReviewed')))+' </span>→</button></div>';$('reviewSourceButton').onclick=()=>{sourcesReviewed.add(selectedSource);save();updateHud();notify(sourcesReviewed.size===4?t('readyToast'):t('sourceToast'));renderSources();};if(activeMission==='AY-007'){const translate=$('m7-translate-confirm');if(translate)translate.onclick=()=>{const choice=document.querySelector('input[name="m7-translation"]:checked');const t7=window.AYLAMissionSeven.copy(lang);const ok=choice&&window.AYLAMissionSeven.verifiedTranslation(choice.value);if(ok){missions.save('AY-007',{m7Decoded:true});notify(t7.decodeOk);renderSources();updateHud();}else{$('m7-translation-result').textContent=t7.decodeError;}};}if(activeMission==='AY-008'){
  const cfg=window.AYLAMissionEight;
  for(const [kind,field,verify] of [['soc','m8SocChecked','verifiedSoc'],['archive','m8ArchiveChecked','verifiedArchive'],['finance','m8FinanceChecked','verifiedFinance']]){
   const btn=$('m8-'+kind+'-confirm');if(!btn)continue;
   btn.onclick=()=>{const chosen=document.querySelector('input[name="m8-'+kind+'"]:checked'),ok=chosen&&cfg[verify](chosen.value),txt=cfg.copy(lang);
    if(!ok){$('m8-'+kind+'-feedback').textContent=txt[kind+'Error'];return;}
    missions.save('AY-008',{[field]:true});notify(txt[kind+'Ok']);renderSources();updateHud();
   };
  }
 }const capture=$('m6CaptureStory');if(capture&&!missions.load('AY-006').m6StoryCaptured)capture.onclick=()=>{missions.save('AY-006',{m6StoryCaptured:true});notify(window.AYLAMissionSix.copy(lang).captured);renderSources();};}
  function showMap(){mapSeen=true;save();updateHud();enterPanel('mapScreen');renderMap();}
  function renderMap(){const mapWrap=document.querySelector('#mapScreen .map-svg-wrap');if(mapWrap){mapWrap.classList.toggle('mission-two-map',activeMission==='AY-002');mapWrap.classList.toggle('mission-three-map',activeMission==='AY-003');mapWrap.classList.toggle('mission-four-map',activeMission==='AY-004');mapWrap.classList.toggle('mission-five-map',activeMission==='AY-005');mapWrap.classList.toggle('mission-six-map',activeMission==='AY-006');mapWrap.classList.toggle('mission-seven-map',activeMission==='AY-007');mapWrap.classList.toggle('mission-eight-map',activeMission==='AY-008');mapWrap.dataset.caseLabel=activeMission==='AY-008'?({pt:'VIAGENS PUBLICADAS / LOJA ALEMÃ · ROTAS DE COLÔNIAS NÃO COMPROVADAS',en:'PUBLISHED TRAVEL / GERMAN SHOP · COLONY ROUTES UNVERIFIED',es:'VIAJES PUBLICADOS / TIENDA ALEMANA · RUTAS DE COLONIAS SIN COMPROBAR'}[lang]||''):activeMission==='AY-007'?({pt:'BENI · APREENSÃO DOCUMENTADA / OFICINA E DESTINO ASIÁTICO A VERIFICAR',en:'BENI · DOCUMENTED SEIZURE / WORKSHOP AND ASIAN DESTINATION UNVERIFIED',es:'BENI · INCAUTACIÓN DOCUMENTADA / TALLER Y DESTINO ASIÁTICO SIN VERIFICAR'}[lang]||''):activeMission==='AY-006'?({pt:'MOSCOU → MADRID-BARAJAS · QUATRO VIAGENS REGISTRADAS',en:'MOSCOW → MADRID-BARAJAS · FOUR DOCUMENTED TRIPS',es:'MOSCÚ → MADRID-BARAJAS · CUATRO VUELOS DOCUMENTADOS'}[lang]||''):activeMission==='AY-005'?({pt:'MAPA DO JOGO · CIDADES E LOTES INVENTADOS',en:'GAME MAP · INVENTED TOWNS AND PLOTS',es:'MAPA DEL JUEGO · CIUDADES Y PARCELAS INVENTADAS'}[lang]||''):activeMission==='AY-004'?({pt:'SANTA CATARINA → 6 VIAGENS À ÁSIA EM 2025 · PASSAGEM POR HONG KONG / CARGA NÃO VERIFICADA',en:'SANTA CATARINA → SIX ASIA VOYAGES IN 2025 · HONG KONG PORT CALL / CARGO UNVERIFIED',es:'SANTA CATARINA → SEIS VIAJES A ASIA EN 2025 · ESCALA EN HONG KONG / CARGA SIN VERIFICAR'}[lang]||''):activeMission==='AY-003'?({pt:'PERFIL ONLINE → CONTATO ••••6142 → PROPOSTA VIA AEROPORTO / TRAJETO NÃO COMPROVADO',en:'SOCIAL PROFILE → CONTACT ••••6142 → AIRPORT PROPOSAL / NO JOURNEY VERIFIED',es:'PERFIL SOCIAL → CONTACTO ••••6142 → PROPUESTA EN AEROPUERTO / VIAJE SIN VERIFICAR'}[lang]||''):({pt:'SERRA CLARA · LOCAL DE FISCALIZAÇÃO DOCUMENTADO / ORIGEM E DESTINO NÃO CONFIRMADOS',en:'SERRA CLARA · DOCUMENTED INSPECTION SITE / ORIGIN AND DESTINATION UNVERIFIED',es:'SERRA CLARA · LUGAR DE INSPECCIÓN DOCUMENTADO / ORIGEN Y DESTINO SIN CONFIRMAR'}[lang]||'');}$('mapLegend').innerHTML='<div class="legend-item"><strong>● '+safe(t('legendConfirmed'))+'</strong>'+safe(t('legendConfirmedText'))+'</div><div class="legend-item warn"><strong>◌ '+safe(t('legendSuspected'))+'</strong>'+safe(t('legendSuspectedText'))+'</div>';renderMissionFiveMap();renderMissionSixMap();renderMissionSevenMap();renderMissionEightMap();}

  function renderMissionFiveMap(){
    const target=$('mapScreen').querySelector('.map-space');
    if(!target)return;
    let root=$('m5-workspace');
    if(activeMission!=='AY-005'){
      if(root)root.remove();
      return;
    }
    if(!root){
      root=document.createElement('div');
      root.id='m5-workspace';
      target.appendChild(root);
    }
    const cfg=window.AYLAMissionFive;
    root.innerHTML=cfg.renderMap(lang,missions.load('AY-005'));
    const btn=root.querySelector('#m5-check');
    if(!btn)return;
    btn.onclick=()=>{
      const town=root.querySelector('#m5-town').value;
      const plot=root.querySelector('#m5-plot').value;
      const text=cfg.copy(lang);
      if(!town||!plot){root.querySelector('#m5-result').textContent=text.missing;return;}
      const solved=cfg.valid(town,plot);
      missions.save('AY-005',{m5Town:town,m5Plot:plot,m5Solved:solved});
      root.querySelector('#m5-result').textContent=solved?text.success:text.failure;
      root.classList.toggle('m5-correct',solved);
      updateHud();
      if(solved)notify(text.success);
    };
  }

  function renderMissionSixMap(){
    const target=$('mapScreen').querySelector('.map-space');
    if(!target)return;
    let root=$('m6-workspace');
    if(activeMission!=='AY-006'){
      if(root)root.remove();
      return;
    }
    if(!root){
      root=document.createElement('div');
      root.id='m6-workspace';
      target.appendChild(root);
    }
    root.innerHTML=window.AYLAMissionSix.renderMap(lang);
  }

  function renderMissionSevenMap(){
    const target=$('mapScreen').querySelector('.map-space');if(!target)return;
    let root=$('m7-workspace');
    if(activeMission!=='AY-007'){if(root)root.remove();return;}
    if(!root){root=document.createElement('div');root.id='m7-workspace';target.appendChild(root);}
    const cfg=window.AYLAMissionSeven;
    root.innerHTML=cfg.renderMap(lang,missions.load('AY-007'));
    const btn=root.querySelector('#m7-map-check');
    if(btn)btn.onclick=()=>{
      const route=root.querySelector('#m7-route').value,zone=root.querySelector('#m7-zone').value;
      const ok=cfg.verifiedMap(route,zone);
      root.querySelector('#m7-map-feedback').textContent=ok?cfg.copy(lang).mapSuccess:cfg.copy(lang).mapError;
      if(ok){missions.save('AY-007',{m7RouteChecked:true,m7ZoneChecked:true});mapSeen=true;save();updateHud();notify(cfg.copy(lang).mapSuccess);renderMissionSevenMap();}
    };
  }
  function renderMissionEightMap(){
 const target=$('mapScreen').querySelector('.map-space');if(!target)return;
 let root=$('m8-workspace');
 if(activeMission!=='AY-008'){if(root)root.remove();return;}
 if(!root){root=document.createElement('div');root.id='m8-workspace';target.appendChild(root);}
 const cfg=window.AYLAMissionEight;root.innerHTML=cfg.renderMap(lang,missions.load('AY-008'));
 const btn=root.querySelector('#m8-map-check');
 if(btn)btn.onclick=()=>{
  const route=root.querySelector('#m8-route').value,zone=root.querySelector('#m8-zone').value;
  const ok=cfg.verifiedMap(route,zone),txt=cfg.copy(lang);
  root.querySelector('#m8-map-feedback').textContent=ok?txt.mapSuccess:txt.mapError;
  if(ok){missions.save('AY-008',{m8GeoChecked:true});mapSeen=true;save();updateHud();notify(txt.mapSuccess);renderMissionEightMap();}
 };
}
function showBoard(){boardSeen=true;save();updateHud();enterPanel('boardScreen');renderBoard();}
  function renderBoard(){const all=[{key:'evidenceConfirmed',body:'evidenceObserved',warn:false,source:0},{key:'evidenceOpen',body:'evidenceLead',warn:true,source:1},{key:'evidenceRoute',body:'evidenceRouteText',warn:true,source:3},{key:'evidenceGap',body:'evidenceGapText',warn:true,source:3}];$('boardContent').innerHTML=all.map((c)=>'<div class="board-card '+(c.warn?'warn ':'')+(sourcesReviewed.has(c.source)?'':'locked')+'"><div class="tag">'+(c.warn?'[N] / ?':'[O] / ✓')+'</div><h3>'+safe(t(c.key))+'</h3><p>'+caseText(t(c.body))+'</p></div>').join('')+(activeMission==='AY-008'?window.AYLAMissionEight.renderNetwork(lang,missions.load('AY-008')):activeMission==='AY-007'?window.AYLAMissionSeven.renderNetwork(lang,missions.load('AY-007')):activeMission==='AY-006'?window.AYLAMissionSix.renderNetwork(lang):'');}


  // Dossier camera is presentation-only. Never modify Ayla's yaw, position,
  // locomotion state or rig: her original walking and turning belong to navigation.
  // Camera for the two north-wall screens. Sample Ayla's location once on
  // interaction so the view stays BEHIND her, at shoulder height and below
  // the architectural ceiling beams. Do not climb to an overhead orbit.
  let displayCameraPose=null;
  function chooseDisplayCameraPose(id){
    if(!ayla)return null;
    const panelX=id==='map'?2.4:-5.9;
    const look={x:panelX,y:2.78,z:8.70};
    const player=ayla.root.position;
    // Third-person camera 3 m south of Ayla, below every ceiling rib.
    const behind={x:Math.max(-10.3,Math.min(10.3,player.x)),
      y:3.40,z:Math.max(-7.5,Math.min(4.0,player.z-3.0))};
    const dx=behind.x-look.x,dy=behind.y-look.y,dz=behind.z-look.z;
    const radius=Math.max(4.8,Math.hypot(dx,dy,dz));
    // Hold an eye-level view (about 3.4 m in this scaled office); never tilt
    // toward the ceiling beams while reading the north-wall panels.
    const beta=Math.max(1.44,Math.min(1.49,Math.acos(Math.max(-1,Math.min(1,dy/radius)))));
    return {...look,radius,beta,alpha:Math.atan2(dz,dx)};
  }
  let reportCameraPose=null,reportCameraRestore=null;
  function chooseReportCameraPose(){
    if(!ayla||!camera||!navigation)return null;
    const p=ayla.root.position;
    // Babylon ArcRotateCamera alpha: camera behind current character yaw.
    const behind=Math.PI/2-ayla.root.rotation.y;
    const beta=1.11,desiredRadius=5.0;
    const reach=desiredRadius*Math.sin(beta);
    const offsets=[0,.28,-.28,.56,-.56,.84,-.84,1.12,-1.12];
    let bestAlpha=behind,bestClear=0;
    for(const offset of offsets){
      const alpha=behind+offset;
      let clear=0;
      // Keep the camera's XZ path inside the operations center and off desks.
      for(let d=.35;d<=reach;d+=.18){
        const x=p.x+Math.cos(alpha)*d,z=p.z+Math.sin(alpha)*d;
        if(navigation.blocked(x,z,.12,null,null))break;
        clear=d;
      }
      if(clear>bestClear){bestClear=clear;bestAlpha=alpha;}
      if(clear>=reach-.2)break;
    }
    // A fixed radius was the reason shots could cross the wall even when an
    // unobstructed angle was selected. Use the actually verified distance.
    const radius=Math.max(1.45,Math.min(desiredRadius,(bestClear-.15)/Math.sin(beta)));
    return {x:p.x,y:1.52,z:p.z,radius,beta,alpha:bestAlpha};
  }
  function focusReportCamera(){
    if(!camera)return;
    // This function is called both on interaction and when the panel opens.
    // Save the original view only once, before the cinematic changes it.
    if(!reportCameraRestore){
      reportCameraRestore={
        alpha:camera.alpha,beta:camera.beta,radius:camera.radius,
        lowerRadiusLimit:camera.lowerRadiusLimit,target:camera.target.clone()
      };
    }
    if(!reportCameraPose)reportCameraPose=chooseReportCameraPose();
    if(!reportCameraPose)return;
    const pose=reportCameraPose;
    // Small radius is necessary when the desk is close to the wall.
    camera.lowerRadiusLimit=1.4;
    camera.alpha=pose.alpha;camera.beta=pose.beta;camera.radius=pose.radius;
    camera.inertialAlphaOffset=0;camera.inertialBetaOffset=0;camera.inertialRadiusOffset=0;
    camera.target.set(pose.x,pose.y,pose.z);
  }
  function restoreReportCamera(){
    if(reportCameraRestore&&camera){
      const prev=reportCameraRestore;
      camera.alpha=prev.alpha;camera.beta=prev.beta;camera.radius=prev.radius;
      camera.lowerRadiusLimit=prev.lowerRadiusLimit;
      camera.inertialAlphaOffset=0;camera.inertialBetaOffset=0;camera.inertialRadiusOffset=0;
      camera.target.copyFrom(prev.target);
    }
    reportCameraPose=null;reportCameraRestore=null;
  }
  function showReport(){focusReportCamera();enterPanel('reportScreen');renderReport();}
  function renderReport(){const ready=mentorMet&&mapSeen&&boardSeen&&sourcesReviewed.size===4&&(activeMission!=='AY-005'||missions.load('AY-005').m5Solved)&&(activeMission!=='AY-006'||missions.load('AY-006').m6StoryCaptured)&&(activeMission!=='AY-007'||(missions.load('AY-007').m7Decoded&&missions.load('AY-007').m7RouteChecked&&missions.load('AY-007').m7ZoneChecked))&&(activeMission!=='AY-008'||(missions.load('AY-008').m8SocChecked&&missions.load('AY-008').m8ArchiveChecked&&missions.load('AY-008').m8FinanceChecked&&missions.load('AY-008').m8GeoChecked));const form=$('reportForm');$('reportFeedback').classList.add('hidden');if(!ready){$('reportQuestions').innerHTML='<div class="question"><p>'+safe(activeMission==='AY-006'&&!missions.load('AY-006').m6StoryCaptured?window.AYLAMissionSix.copy(lang).captureRequired:activeMission==='AY-008'?window.AYLAMissionEight.copy(lang).locked:activeMission==='AY-007'?window.AYLAMissionSeven.copy(lang).locked:t('locked'))+'</p></div>';form.querySelector('[type="submit"]').disabled=true;return;}form.querySelector('[type="submit"]').disabled=false;$('reportQuestions').innerHTML=(activeMission==='AY-006'?window.AYLAMissionSix.storyAttachment(lang):'')+[1,2,3].map((i)=>'<div class="question"><h3>'+safe(t('question'+i))+'</h3>'+t('answers'+i).map((a,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'"><span>'+safe(a)+'</span></label>').join('')+'</div>').join('');}
  function evaluateReport(e){e.preventDefault();const choices=[1,2,3].map(i=>{const el=document.querySelector('input[name="q'+i+'"]:checked');return el?Number(el.value):-1;});const feedback=$('reportFeedback');feedback.classList.remove('hidden','ok');if(choices.includes(-1)){feedback.textContent=t('incomplete');return;}if((activeMission!=='AY-005'||missions.load('AY-005').m5Solved)&&(activeMission!=='AY-006'||missions.load('AY-006').m6StoryCaptured)&&(activeMission!=='AY-007'||(missions.load('AY-007').m7Decoded&&missions.load('AY-007').m7RouteChecked&&missions.load('AY-007').m7ZoneChecked))&&(activeMission!=='AY-008'||(missions.load('AY-008').m8SocChecked&&missions.load('AY-008').m8ArchiveChecked&&missions.load('AY-008').m8FinanceChecked&&missions.load('AY-008').m8GeoChecked))&&choices.every((choice,i)=>choice===(missions?.correct(activeMission)||[0,1,2])[i])){done=true;save();feedback.classList.add('ok');feedback.textContent=t('successToast');closePanels();show('finalScreen');showMissionComplete();updateHud();}else{feedback.textContent=t('answerError');}}
  function updateHint(){const on=playerActive&&!activePanel&&nearby&&(!approvedSession||nearby.id==='restricted'||nearby.id==='wall'||nearby.id==='pecman'||nearby.id==='winstonOffice'||nearby.id==='boombox'||nearby.id==='chess'||nearby.id==='darts');const hint=$('hintBox');hint.classList.toggle('hidden',!on);if(on){const name={winston:'Winston',terminal:t('terminal'),restricted:{pt:'Área restrita',en:'Restricted area',es:'Área restringida'}[lang],wall:{pt:'Telão do Observatório',en:'Observatory display',es:'Pantalla del Observatorio'}[lang],map:t('mapTitle'),board:t('boardTitle'),report:t('reportTitle'),pecman:{pt:'FLIPERAMA · 3 JOGOS',en:'ARCADE · 3 GAMES',es:'ARCADE · 3 JUEGOS'}[lang],chess:{pt:'JOGAR XADREZ',en:'PLAY CHESS',es:'JUGAR AJEDREZ'}[lang],darts:{pt:'JOGAR DARDOS',en:'PLAY DARTS',es:'JUGAR DARDOS'}[lang],winstonOffice:{pt:'Escritório de C. Winston',en:"C. Winston's office",es:'Despacho de C. Winston'}[lang],boombox:(window.AYLAAudioV9?.boomboxIsOn()?{pt:'DESLIGAR CHOPIN',en:'TURN OFF CHOPIN',es:'APAGAR CHOPIN'}[lang]:{pt:'LIGAR CHOPIN',en:'TURN ON CHOPIN',es:'ENCENDER CHOPIN'}[lang])}[nearby.id];$('hintTitle').textContent=name;}else $('hintTitle').textContent=t('hint');}
  function openPecMan(){
    if(!playerActive||activePanel||cinematicPending||!window.AYLAArcade)return;
    held={};
    cinematicMode='idle';
    enterPanel('arcadeHubScreen');
    window.AYLAArcade.open(lang,closePanels);
  }
  function interact(id){
    if(!playerActive||activePanel||window.AYLAChess?.isOpen()||window.AYLADarts?.isOpen()||cinematicPending)return;
    if(!['winston','terminal','restricted','wall','map','board','report','pecman','winstonOffice','boombox','chess','darts'].includes(id))return;
    if(approvedSession&&id!=='restricted'&&id!=='wall'&&id!=='pecman'&&id!=='winstonOffice'&&id!=='boombox'&&id!=='chess'&&id!=='darts')return;
    if(id==='wall'){
      if(!approvedSession)return;
      cinematicMode='wall';activePanel='wallScreen';
      window.AYLAWall?.focus();
      $('renderCanvas').classList.add('panel-active');
      $('hintBox').classList.add('hidden');
      return;
    }
    if(id==='restricted'){cinematicMode='restricted';showRestricted();return;}
    if(id==='boombox'){window.AYLAAudioV9?.toggleBoombox();updateHint();return;}
    if(id==='chess'){held={};window.AYLAChess?.open(lang,closePanels);return;}
    if(id==='darts'){held={};window.AYLADarts?.open(lang,closePanels);return;}
    if(id==='pecman'){openPecMan();return;}if(id==='winstonOffice'){enterPanel('winstonOfficeScreen');window.AYLAWinstonOffice?.open(lang);return;}
    cinematicPending=true;cinematicMode=id;patrolPaused=(id==='winston');
    if(id==='map'||id==='board')displayCameraPose=chooseDisplayCameraPose(id);
    if(id==='report')focusReportCamera();
    const cue=$('cinematicCue');
    cue.textContent=(sceneCue[lang]||sceneCue.en)[id];cue.classList.remove('hidden');
    if(ayla?.setInteraction)ayla.setInteraction(id);
    if(ayla?.setCinematic)ayla.setCinematic(id);
    if(id==='winston'){
      if(winston?.setDialogue)winston.setDialogue(true);
      if(winston?.setTalking)winston.setTalking(true);
    }
    $('hintBox').classList.add('hidden');
    const open=()=>{cinematicPending=false;cue.classList.add('hidden');if(!playerActive)return;switch(id){case 'winston':showDialog();break;case 'terminal':showSources();break;case 'restricted':showRestricted();break;case 'map':showMap();break;case 'board':showBoard();break;case 'report':showReport();break;}};
    cinematicTimer=setTimeout(open,3000);
  }


  $('missionMenuButton').onclick=openMissionArchive;
  $('homeFromCentral').onclick=returnToIntroduction;
  $('replayIntroduction').onclick=returnToIntroduction;
  $('resetFromStart').onclick=resetAllProgress;
  $('resetFromArchive').onclick=resetAllProgress;
  $('missionSelectClose').onclick=returnToIntroduction;
  $('missionPlay1').onclick=()=>selectMission('AY-001');
  $('missionPlay2').onclick=()=>selectMission('AY-002');
  $('missionPlay3').onclick=()=>selectMission('AY-003');
  $('missionPlay4').onclick=()=>selectMission('AY-004');
  $('missionPlay5').onclick=()=>selectMission('AY-005');
  $('missionPlay6').onclick=()=>selectMission('AY-006');
  $('missionPlay7').onclick=()=>selectMission('AY-007');
   $('missionPlay8').onclick=()=>selectMission('AY-008');
  $('aftermathArchiveButton').onclick=()=>{
    const st=missions.aftermath();
    if(!st.unlocked)return;
    if(st.pending){
      activeMission='AY-004';missions.choose('AY-004');restore();localize();launch();
      notify(postMission.forLang(lang).objective);
    }else openAftermath();
  };
  $('aftermathFinalButton').onclick=openAftermath;
  $('aftermathClose').onclick=openMissionArchive;
  $('aftermathBack').onclick=openMissionArchive;
  $('aftermathContinue').onclick=()=>{if(missions.aftermath().level2){openMissionArchive();return;}missions.markNews();activeMission='AY-004';missions.choose('AY-004');restore();localize();launch();notify(postMission.forLang(lang).objective);};
  $('promotionArchive').onclick=openMissionArchive;
  $('promotionRoom').onclick=()=>{activeMission='AY-004';missions.choose('AY-004');restore();localize();launch();};
  $('missionReplay1').onclick=()=>selectMission('AY-001',true);
  $('missionReplay2').onclick=()=>selectMission('AY-002',true);
  $('missionReplay3').onclick=()=>selectMission('AY-003',true);
  $('missionReplay4').onclick=()=>selectMission('AY-004',true);
  $('missionReplay5').onclick=()=>selectMission('AY-005',true);
  $('missionReplay6').onclick=()=>selectMission('AY-006',true);
  $('missionReplay7').onclick=()=>selectMission('AY-007',true);
   $('missionReplay8').onclick=()=>selectMission('AY-008',true);
  $('missionNextButton').onclick=()=>{const nextMission=activeMission==='AY-001'?'AY-002':activeMission==='AY-002'?'AY-003':activeMission==='AY-003'?'AY-004':activeMission==='AY-004'&&missions.unlocked('AY-005')?'AY-005':activeMission==='AY-005'&&missions.unlocked('AY-006')?'AY-006':activeMission==='AY-006'&&missions.unlocked('AY-007')?'AY-007':activeMission==='AY-007'&&missions.unlocked('AY-008')?'AY-008':null;if(nextMission)selectMission(nextMission);};
  $('missionReturnButton').onclick=openMissionArchive;
  $('missionExport').onclick=async()=>{
    const code=missions.copyCode();
    try{await navigator.clipboard.writeText(code);notify(mi('backupSuccess'));}
    catch(e){window.prompt(mi('backupFallback'),code);}
  };
  $('missionImport').onclick=()=>{
    const code=window.prompt(mi('importPrompt'));if(!code)return;
    if(missions.importCode(code)){notify(mi('importSuccess'));renderMissionArchive();}
    else notify(mi('importFailure'));
  };

  $('langButton').onclick=()=> $('langDrop').classList.toggle('hidden');
  document.querySelectorAll('[data-lang],[data-language]').forEach(el=>el.addEventListener('click',()=>setLanguage(el.dataset.lang||el.dataset.language)));
  $('startButton').onclick=()=>approvedSession?launch():(missions?.introSeen()?openMissionArchive():intro());
  $('aylaGuestMode').onclick=async()=>{
    const button=$('aylaGuestMode');
    if(button.disabled)return;
    button.disabled=true;
    try{
      const ok=await window.AYLARestricted?.signOut?.();
      if(ok){
        // Closing the restricted view does not sign out, but explicitly
        // selecting this action does. Restore the public mission in place.
        if(activePanel==='restrictedScreen')closePanels();
        syncAccess();
      }else if(!window.AYLARestricted?.signOut){
        notify({pt:'Login ainda não disponível.',en:'Login is not available yet.',es:'El acceso todavía no está disponible.'}[lang]);
      }
    }finally{button.disabled=false;}
  };
  $('resumeButton').onclick=openMissionArchive;
  $('nextIntro').onclick=()=>{missions?.markIntro();openMissionArchive();};
  $('skipIntro').onclick=()=>{missions?.markIntro();openMissionArchive();};
  $('dialogNext').onclick=nextDialog;
  $('reportForm').onsubmit=evaluateReport;
  $('closeReport').onclick=closePanels;
  $('helpButton').onclick=()=>enterPanel('helpScreen');
  window.addEventListener('ayla:wall-close',()=>{if(activePanel==='wallScreen')closePanels()});
  window.addEventListener('ayla:wall-open',()=>{if(playerActive&&!activePanel&&approvedSession)interact('wall')});
  $('restartButton').onclick=()=>{resetMission();if(ayla)ayla.root.position.set(0,0,1.2);localize();launch();};
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closePanels);
  $('mobileInteract').onclick=()=>{if(nearby)interact(nearby.id);};
  $('winstonOfficeBack').onclick=closePanels;
  // A visible in-game demonstration for verifying the character actions and camera.
  function runCinematicDemo(){
    if(!playerActive||activePanel||cinematicPending||demoActive)return;
    demoActive=true;cinematicPending=true;cinematicMode='winston';patrolPaused=false;
    const cue=$('cinematicCue');
    cue.textContent={pt:'WINSTON EM PATRULHA',en:'WINSTON ON PATROL',es:'WINSTON EN PATRULLA'}[lang];
    cue.classList.remove('hidden');$('hintBox').classList.add('hidden');
    demoTimers.push(setTimeout(()=>{
      if(!demoActive)return;
      cinematicMode='terminal';
      if(ayla?.setInteraction)ayla.setInteraction('terminal');
      if(ayla?.setCinematic)ayla.setCinematic('terminal');
      cue.textContent={pt:'AYLA NO TERMINAL OSINT',en:'AYLA AT THE OSINT DESK',es:'AYLA EN EL TERMINAL OSINT'}[lang];
    },3200));
    demoTimers.push(setTimeout(()=>{
      if(!demoActive)return;
      demoActive=false;cinematicPending=false;cue.classList.add('hidden');
      cinematicMode='terminal';showSources();
    },7100));
  }
  // Player-controlled inspection camera: optional close view, unchanged collision logic.
  let closeCamera=true;
  function toggleCamera(){
    closeCamera=!closeCamera;
    const btn=$('cameraButton');
    if(btn){btn.classList.toggle('active',closeCamera);btn.setAttribute('aria-pressed',String(closeCamera));}
    if(camera)camera.radius=closeCamera?5.3:9.8;
  }
  $('cameraButton').onclick=toggleCamera;
  let held={};
  addEventListener('keydown',(e)=>{const key=e.key.toLowerCase();if(playerActive&&(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','e','shift'].includes(key)))e.preventDefault();held[key]=true;if(key==='escape')closePanels();if(key==='c'&&!e.repeat&&playerActive&&!activePanel)toggleCamera();if(key==='e'&&!e.repeat&&nearby)interact(nearby.id);});
  addEventListener('keyup',(e)=>held[e.key.toLowerCase()]=false);
  addEventListener('blur',()=>held={});
  document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',(e)=>{e.preventDefault();held[k]=true;b.setPointerCapture(e.pointerId);});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>held[k]=false));});
  restore();localize();

  let engine,scene,camera,ayla,winston,navigation,crowd;const interactables=[];
  function setupScene(){
    const B=window.BABYLON;
    if(!B){$('engineError').textContent='The 3D engine could not be loaded. Check your connection and reload.';$('engineError').classList.remove('hidden');hide('loading');return;}
    try{engine=new B.Engine($('renderCanvas'),true,{antialias:true,stencil:true});}catch(err){$('engineError').textContent='WebGL initialization failed: '+String(err);$('engineError').classList.remove('hidden');hide('loading');return;}
    scene=new B.Scene(engine);scene.clearColor=new B.Color4(.018,.042,.048,1);
    // Neutral cinematic exposure prevents the green/cyan lights from blowing out faces.
    const imaging=scene.imageProcessingConfiguration;
    imaging.toneMappingEnabled=true;
    imaging.toneMappingType=B.ImageProcessingConfiguration.TONEMAPPING_ACES;
    imaging.exposure=.82;imaging.contrast=1.17;
    const hemi=new B.HemisphericLight('ambient',new B.Vector3(0,1,0),scene);hemi.intensity=.64;hemi.diffuse=B.Color3.FromHexString('#e0e9e4');hemi.groundColor=B.Color3.FromHexString('#454d4b');
    const dir=new B.DirectionalLight('keyLight',new B.Vector3(-.3,-1,.45),scene);dir.position=new B.Vector3(4,11,-5);dir.intensity=1.02;dir.diffuse=B.Color3.FromHexString('#f7eee1');
    const l1=new B.PointLight('greenGlow',new B.Vector3(-7,4,5),scene);l1.diffuse=B.Color3.FromHexString('#8ba99b');l1.intensity=1.75;l1.range=11;
    const l2=new B.PointLight('cyanGlow',new B.Vector3(5,4,-4),scene);l2.diffuse=B.Color3.FromHexString('#84b1b3');l2.intensity=2.0;l2.range=11;
    function material(name,color,emissive){const m=new B.StandardMaterial(name,scene);m.diffuseColor=B.Color3.FromHexString(color);m.specularColor=new B.Color3(.07,.13,.1);if(emissive)m.emissiveColor=B.Color3.FromHexString(emissive);return m;}
    const M={floor:material('floor','#203c3a'),wall:material('wall','#142f30'),wall2:material('wall2','#0a252a'),frame:material('frame','#3a5750'),green:material('green','#8caa7b','#233e2c'),wood:material('wood','#435d4a'),metal:material('metal','#192c2b'),screen:material('screen','#1a4549','#123b3e'),paper:material('paper','#8eaa9b'),glass:material('glass','#35665e'),skin:material('skin','#b67e65'),hair:material('hair','#202020'),jacket:material('jacket','#24615c'),pants:material('pants','#20343c'),skinW:material('skinW','#aa846a'),hairW:material('hairW','#b7beb6'),jacketW:material('jacketW','#4d6465')};M.glass.alpha=.34;
    function bx(name,w,h,d,x,y,z,mat,parent){const o=B.MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);o.position.set(x,y,z);o.material=mat;if(parent)o.parent=parent;return o;}
    function ball(name,r,x,y,z,mat,parent){const o=B.MeshBuilder.CreateSphere(name,{diameter:r*2,segments:14},scene);o.position.set(x,y,z);o.material=mat;if(parent)o.parent=parent;return o;}
    function cylinder(name,r,h,x,y,z,mat,parent){const o=B.MeshBuilder.CreateCylinder(name,{diameter:r*2,height:h,tessellation:16},scene);o.position.set(x,y,z);o.material=mat;if(parent)o.parent=parent;return o;}
    bx('floor',24,.24,20,0,-.2,0,M.floor);
    for(let n=-11;n<=11;n+=2)bx('floorLine',.025,.01,19,n,-.072,0,M.frame);
    for(let n=-9;n<=9;n+=2)bx('floorLine',23,.01,.025,0,-.068,n,M.frame);
    bx('northWall',24,5.7,.35,0,2.7,9.7,M.wall2);bx('westWall',.35,5.7,20,-11.9,2.7,0,M.wall);bx('eastWall',.35,5.7,8,11.9,2.7,5,M.wall);
    bx('wallAccent',23,.15,.4,0,5.5,9.42,M.green);bx('frontBeam',24,.15,.24,0,5.3,-9.7,M.frame);
    for(let x=-9;x<=9;x+=4.5){bx('window',4.1,2.9,.06,x+1.9,2.8,9.5,M.glass);bx('pillar',.12,5.3,.38,x,2.65,9.46,M.frame);}
    for(let x=-7;x<=7;x+=7)for(let z=-4;z<=4;z+=4)bx('lightPanel',2.5,.14,.38,x,5.15,z,M.green);
    function desk(x,z,w,d){const root=new B.TransformNode('desk',scene);root.position.set(x,0,z);bx('deskTop',w,.18,d,0,1.01,0,M.wood,root);for(let k of [-1,1])for(let j of [-1,1])bx('deskLeg',.13,.96,.13,k*(w/2-.18),.47,j*(d/2-.17),M.metal,root);return root;}
    function computer(root,x,z){bx('monitorCase',1.4,.9,.12,x,1.7,z,M.metal,root);bx('screen',1.27,.76,.05,x,1.72,z-.075,M.screen,root);bx('stand',.09,.3,.1,x,1.14,z+.03,M.frame,root);bx('keyboard',1.1,.07,.38,x,1.16,z-.55,M.metal,root);for(let i=0;i<6;i++)bx('screenGlyph',.08+i*.08,.025,.01,x-.43,1.97-i*.105,z-.104,M.green,root);}
    const terminalDesk=desk(4.7,-3.3,3.5,1.7);computer(terminalDesk,-.75,.09);computer(terminalDesk,.85,.12);
    // Use the existing right-hand monitor for authorized access.
    // Text is drawn onto a front-facing, unlit screen plane so it remains
    // readable from the approach side and never appears mirrored.
    const restrictedTex=new B.DynamicTexture('ayla-restricted-terminal',{width:1024,height:640},scene,true);
    const rc=restrictedTex.getContext();
    rc.fillStyle='#06171b';rc.fillRect(0,0,1024,640);
    rc.strokeStyle='#759f90';rc.lineWidth=9;rc.strokeRect(26,25,972,590);
    rc.fillStyle='#a9d5a6';rc.font='bold 42px monospace';rc.fillText('AYLA // SECURE ACCESS',65,110);
    rc.strokeStyle='#88ba9d';rc.lineWidth=17;rc.strokeRect(447,257,130,125);
    rc.beginPath();rc.arc(512,257,49,Math.PI,0);rc.stroke();
    rc.fillStyle='#cae99f';rc.font='bold 61px Arial';rc.textAlign='center';rc.fillText('ÁREA RESTRITA',512,469);
    rc.fillStyle='#7fa99e';rc.font='29px monospace';rc.fillText('FIREBASE / LOGIN',512,536);
    restrictedTex.update();
    const restrictedDisplay=B.MeshBuilder.CreatePlane('ayla-restricted-monitor-face',{width:1.19,height:.72},scene);
    restrictedDisplay.parent=terminalDesk;
    restrictedDisplay.position.set(.85,1.72,.12-.113);
    restrictedDisplay.rotation.y=Math.PI;
    const restrictedMat=new B.StandardMaterial('restricted-screen-emissive',scene);
    restrictedMat.diffuseTexture=restrictedTex;restrictedMat.disableLighting=true;restrictedMat.backFaceCulling=false;
    restrictedDisplay.material=restrictedMat;
    // The restricted access is now anchored to the evidence-desk laptop.
    restrictedDisplay.metadata={};
    restrictedDisplay.setEnabled(false);

    const reportDesk=desk(-7.3,-5.65,3.8,1.9);bx('paperReport',.86,.025,1.2,-.35,1.14,-.04,M.paper,reportDesk);bx('fileBand',.87,.035,.12,-.35,1.18,.18,M.green,reportDesk);
    const fileDesk=desk(5.4,4.0,3.4,1.8);for(let i=0;i<4;i++)bx('documents',.75,.03,.95,-1+i*.52,1.13,i*.12-.28,M.paper,fileDesk);bx('evidenceBox',.95,.6,.73,.85,1.41,-.03,M.frame,fileDesk);
    const boardDesk=desk(-6,5.3,3.5,1.7);bx('folders',1,.13,.74,0,1.17,0,M.paper,boardDesk);
    bx('mapDisplay',4.7,2.7,.15,2.5,3.15,9.25,M.screen);for(let i=0;i<5;i++)bx('mapLine',.045,.17+i*.09,.018,.6+i*.75,2.7+Math.sin(i)*.3,9.16,M.green);ball('mapPoint',.11,1.0,3.2,9.11,M.green);ball('mapPoint',.11,3.5,3.6,9.11,M.paper);
    bx('bulletinBoard',4.7,2.7,.13,-5.9,3.1,9.24,M.wood);for(let i=0;i<5;i++){const card=bx('note',.65,.83,.04,-7.6+i*.86,2.95+(i%2)*.24,9.13,M.paper);card.rotation.z=(i%3-1)*.08;}for(let i=0;i<4;i++){let wire=bx('connection',.62,.022,.024,-7.12+i*.85,3.21,9.08,M.green);wire.rotation.z=i%2?.27:-.24;}
    // Decorative plants removed; the wall-display area is unobstructed.

    // Environmental intelligence center: layered materials, illuminated surfaces and working equipment.
    const cyan=material('interface cyan','#1f7f88','#0c454c');
    const brass=material('brushed gold','#b1a074');
    const trim=material('brushed aluminum','#537773');
    const deep=material('graphite','#081c25');
    const amber=material('evidence amber','#b37b3f','#7a4e24');
    const greenStrip=material('floor wayfinding','#5d9468','#3a7656');
    const softLight=material('ceiling white','#dff2db','#8eaa9b');
    const seaglass=material('glass panel','#3c8c8c','#13353d');seaglass.alpha=.25;
    // Architectural grid and layered ceiling ribs.
    for(let x=-10.8;x<=10.8;x+=2.7){
      bx('ceilingRib',.075,.16,18,x,5.55,0,trim);
      bx('suspendedStrip',.04,.035,16,x,5.32,0,greenStrip);
    }
    for(let z=-8.6;z<=7.5;z+=3.2){
      bx('ceilingCrossbeam',21,.13,.08,0,5.5,z,trim);
      bx('luminaire',3.7,.075,.17,0,5.24,z,softLight);
    }
    for(let x=-9.5;x<10;x+=4){
      bx('floorGuide',.07,.008,3.6,x,-.067,.3,greenStrip);
    }
    // Reinforced window frames and lower back-wall trim.
    bx('northSkirting',23,.12,.11,0,.18,9.42,trim);
    bx('westSkirting',.11,.12,19,-11.65,.18,0,trim);
    for(let x=-9;x<=9;x+=4.5){
      bx('windowTop',4.14,.075,.12,x+1.9,4.27,9.38,trim);
      bx('windowBottom',4.14,.08,.12,x+1.9,1.36,9.38,trim);
      bx('windowHalf',4.14,.04,.1,x+1.9,2.82,9.36,trim);
    }
    // Chairs removed. Workstation interactions are standing-only.
    function terminalSlab(x,y,z,w,h,label){
      const p=bx('dataDisplay',w,h,.06,x,y,z,deep);
      // Same proven Babylon image-material strategy as the four large dossier
      // posters on the west wall. Keep the picture in FRONT of every monitor
      // box; a procedural surface must never obscure the uploaded artwork.
      if(label==='OSINT / NETWORK'||label==='GEOINT / ROUTES'){
        p.setEnabled(false);
        const isGeoint=label==='GEOINT / ROUTES';
        const artworkId=isGeoint?'geoint-routes':'osint-network';
        const aspect=1672/941; // Both uploaded landscape artworks are 1672x941.
        const trim=material(artworkId+'-frame-gold','#796142','#2d2417');
        const matting=material(artworkId+'-frame-mat','#111b17','#080f0d');
        const outside=bx(artworkId+'-frame-border',w,h,.028,x,y,z-.08,trim);
        outside.isPickable=false;
        const inner=bx(artworkId+'-frame-dark-mat',w-.08,h-.08,.025,x,y,z-.108,matting);
        inner.isPickable=false;
        // Fit INSIDE the existing frame; preserve the image's exact aspect
        // ratio, including for the slightly wider GEOINT / ROUTES frame.
        const width=Math.min(w-.16,(h-.16)*aspect),height=width/aspect;
        const plane=B.MeshBuilder.CreatePlane('ayla-'+artworkId+'-landscape-image',
          {width,height,sideOrientation:B.Mesh.DOUBLESIDE},scene);
        // Exposed room-facing surface. 0.05m in front of all frame geometry
        // avoids z-fighting and black overlays even in grazing camera angles.
        plane.position.set(x,y,z-.170);
        plane.isPickable=false;
        plane.alwaysSelectAsActiveMesh=true;
        plane.renderingGroupId=2;
        const imageMat=new B.StandardMaterial(artworkId+'-landscape-image-material',scene);
        imageMat.backFaceCulling=false;
        imageMat.twoSidedLighting=true;
        imageMat.disableLighting=true;
        imageMat.diffuseColor=B.Color3.White();
        imageMat.emissiveColor=B.Color3.White();
        imageMat.specularColor=B.Color3.Black();
        const backup=new B.DynamicTexture(artworkId+'-landscape-fallback',
          {width:1024,height:576},scene,false);
        const c=backup.getContext();
        c.fillStyle='#15231c';c.fillRect(0,0,1024,576);
        c.strokeStyle='#9a7c4b';c.lineWidth=16;c.strokeRect(12,12,1000,552);
        c.fillStyle='#e8d4a7';c.textAlign='center';
        c.font='bold 62px Georgia';c.fillText(label,512,266);
        c.font='31px Georgia';c.fillText(isGeoint?'GEOSPATIAL ROUTE ANALYSIS':'INTELLIGENCE ANALYSIS',512,322);
        backup.update(false);
        imageMat.diffuseTexture=backup;
        imageMat.emissiveTexture=backup;
        plane.material=imageMat;
        const url=isGeoint
          ?'assets/posters/geoint-routes.png?v=20261214-1'
          :'assets/posters/osint-network.webp?v=20261214-2';
        const image=new B.Texture(url,scene,false,true,B.Texture.TRILINEAR_SAMPLINGMODE,
          ()=>{
            if(plane.isDisposed())return;
            image.wrapU=B.Texture.CLAMP_ADDRESSMODE;
            image.wrapV=B.Texture.CLAMP_ADDRESSMODE;
            imageMat.diffuseTexture=image;
            imageMat.emissiveTexture=image;
            backup.dispose();
            console.info('[AYLA] '+label+' landscape artwork ready',image.getSize());
          },
          (message,error)=>console.error('[AYLA] '+label+' artwork failed to load',url,message,error));
        return p;
      }
      const tex=new B.DynamicTexture('datastream-'+label,{width:1024,height:512},scene,true);
      const ctx=tex.getContext();
      ctx.fillStyle='#06242b';ctx.fillRect(0,0,1024,512);
      ctx.strokeStyle='#245457';ctx.lineWidth=2;
      for(let i=0;i<14;i++){ctx.beginPath();ctx.moveTo(i*75,0);ctx.lineTo(i*75,512);ctx.stroke()}
      for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(0,i*70);ctx.lineTo(1024,i*70);ctx.stroke()}
      ctx.fillStyle='#a9edbb';ctx.font='bold 49px Arial';ctx.fillText(label,48,90);
      ctx.fillStyle='#60a8a6';
      for(let i=0;i<11;i++){ctx.fillRect(46,130+i*28,120+(i*71)%390,8)}
      ctx.strokeStyle='#a8d970';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(544,400);
      for(let i=0;i<11;i++)ctx.lineTo(544+i*37,300+Math.sin(i*1.2)*57);ctx.stroke();
      ctx.fillStyle='#b1d88f';ctx.font='24px monospace';ctx.fillText('AY / ACTIVE INVESTIGATION',540,460);
      tex.update();
      const mt=new B.StandardMaterial('holo screen '+label,scene);mt.diffuseTexture=tex;mt.emissiveColor=new B.Color3(.45,.55,.51);mt.backFaceCulling=false;
      bx('dataSurface',w-.09,h-.09,.009,x,y,z-.042,mt);
      return p;
    }
    terminalSlab(2.4,3.12,9.13,4.45,2.45,'GEOINT / ROUTES');
    terminalSlab(-5.9,3.12,9.06,4.1,2.45,'OSINT / NETWORK');
    // Decorative server rack columns removed; this wall section stays open.
    function fieldKit(x,z){
      bx('fieldcase',.86,.24,.55,x,1.27,z,deep);
      bx('fieldcaseLid',.9,.07,.58,x,1.43,z,trim);
      bx('fieldcaseLatch',.1,.07,.03,x,1.41,z-.3,brass);
    }
    fieldKit(5.8,4.13);
    // Decorative plus-sign floor markers intentionally removed.
    // Glowing interactive pylons above existing interaction rings, without new collision zones.
    function labelBeacon(x,z,txt){
      const pillar=cylinder('interactionPillar',.08,.77,x,.62,z,cyan);
      const bulb=ball('interactionLight',.14,x,1.1,z,M.green);
      const plane=B.MeshBuilder.CreatePlane('interactionLabel',{width:2.1,height:.48},scene);
      plane.position.set(x,1.78,z);
      plane.billboardMode=B.Mesh.BILLBOARDMODE_ALL;
      const tex=new B.DynamicTexture('interactionTexture '+txt,{width:512,height:128},scene,true);
      const c=tex.getContext();c.fillStyle='#08252d';c.fillRect(0,0,512,128);
      c.strokeStyle='#9acc8c';c.lineWidth=6;c.strokeRect(5,5,502,118);
      c.fillStyle='#deffbd';c.font='bold 37px Arial';c.textAlign='center';c.fillText(txt,256,78);tex.update();
      const labelMat=new B.StandardMaterial('labelMaterial '+txt,scene);labelMat.diffuseTexture=tex;labelMat.emissiveColor=new B.Color3(.55,.62,.56);labelMat.backFaceCulling=false;plane.material=labelMat;
      return {pillar,bulb,plane};
    }
    // Named 3D billboards and illuminated hoops were removed. The nearby E prompt remains.
    const winstonBeacon=null;

    // AYLA 0.3: original articulated human characters built with Babylon.js meshes.
    // These procedural actors replace the prior geometric placeholder avatars.
    if (!window.AYLACharacterFactory) {
      throw new Error('AYLACharacterFactory did not load. Refresh the page.');
    }
    ayla=window.AYLACharacterFactory.create(B,scene,{name:'Ayla',x:0,z:1.2,isWinston:false,asset:'jungle-explorer-rigged.glb'});
    winston=window.AYLACharacterFactory.create(B,scene,{name:'Winston',x:-5.7,z:-2.3,isWinston:true,asset:'businessman-rigged.glb'});
    winston.root.rotation.y=1.3;
    const points=[{id:'winston',x:-5.7,z:-2.3},{id:'terminal',x:4.7,z:-3.3},{id:'restricted',x:5.55,z:4.08},{id:'map',x:2.2,z:7.3},{id:'board',x:-6.0,z:7.3},{id:'report',x:-7.3,z:-5.65},{id:'pecman',x:9.25,z:.6},{id:'winstonOffice',x:4.95,z:-8.52},{id:'boombox',x:-5.02,z:5.25},{id:'chess',x:7.45,z:1.70},{id:'darts',x:10.65,z:1.25}];
    // Patrol stays within the open west corridor, away from desks and workstations.
    const patrol=[[-5.7,-2.3],[-4.0,-1.35],[-2.75,1.05],[-4.7,2.55],[-5.15,3.35],[-7.75,-1.25]];
    let patrolIndex=1,patrolRest=0,patrolRoute=[],patrolStuck=0;
    function animateWinston(dt,now){
      const pause=patrolPaused||activePanel==='dialogScreen'||(cinematicMode==='winston'&&!demoActive)||!playerActive;
      if(pause){winston.animate(dt,false,false,now);return;}
      if(patrolRest>0){patrolRest-=dt;winston.animate(dt,false,false,now);return;}
      const [tx,tz]=patrol[patrolIndex];
      const goal={x:tx,z:tz};
      if(navigation.blocked(goal.x,goal.z,.39,null,null)){
        patrolIndex=(patrolIndex+1)%patrol.length;
        patrolRoute=[];patrolRest=.12;patrolStuck=0;
        winston.animate(dt,false,false,now);return;
      }
      if(!patrolRoute.length)patrolRoute=navigation.path(winston.root.position,goal,null);
      if(!patrolRoute.length){
        patrolIndex=(patrolIndex+1)%patrol.length;
        patrolRest=.25;patrolStuck=0;
        winston.animate(dt,false,false,now);return;
      }
      const waypoint=patrolRoute[0];
      const before=Math.hypot(winston.root.position.x-waypoint.x,winston.root.position.z-waypoint.z);
      const moved=navigation.moveNPC(winston,waypoint,dt,othersFor(winston));
      const after=Math.hypot(winston.root.position.x-waypoint.x,winston.root.position.z-waypoint.z);
      if(moved.arrived||after<.20)patrolRoute.shift();
      if(!patrolRoute.length&&Math.hypot(winston.root.position.x-goal.x,winston.root.position.z-goal.z)<.42){
        patrolIndex=(patrolIndex+1)%patrol.length;patrolRest=.75;
      }
      // Sideways collision avoidance is not forward route progress.
      patrolStuck=after<before-.0005?0:patrolStuck+dt;
      if(patrolStuck>1.5){
        patrolRoute=[];patrolStuck=0;patrolRest=.20;
        patrolIndex=(patrolIndex+1)%patrol.length;
      }
      winston.animate(dt,moved.moving,false,now);
    }
    points.forEach((p)=>{const ring=B.MeshBuilder.CreateTorus('interaction_'+p.id,{diameter:1.28,thickness:.08,tessellation:36},scene);ring.position.set(p.x,.22,p.z);ring.rotation.x=Math.PI/2;ring.material=M.green;ring.metadata={interaction:p.id};p.ring=ring;ring.setEnabled(false);
      // Invisible click targets preserve mouse/touch access after removing
      // the animated naming plates and floor hoops.
      const proxy=B.MeshBuilder.CreateSphere('interaction-target-'+p.id,{diameter:1.72,segments:8},scene);
      proxy.position.set(p.x,1.36,p.z);proxy.visibility=.001;proxy.isPickable=true;
      proxy.metadata={interaction:p.id};p.proxy=proxy;
      interactables.push(p);});
    // Capsule-based collision and pathfinding for desks, walls, props and actors.
    if(!window.AYLANavigationV8||!window.AYLARoomV8)throw new Error('AYLA 0.8 environment was not loaded');
    const room=window.AYLARoomV8.install(B,scene);
    window.AYLAGlobeDecor={globe:room.globe,header:scene.getMeshByName('v8-global-header')};
    const historic=window.AYLAVintageV9.install(B,scene);
    const winstonOfficeDoor=window.AYLAWinstonOffice?.install(B,scene);
    const {minX,maxX,minZ,maxZ}=historic.cameraBounds;
    const wallClearance=.30;

    class OfficeCamera extends B.ArcRotateCamera {
      _getViewMatrix(){
        // Limit the rendered orbit after Babylon has applied drag, zoom and inertia.
        // Retain the requested radius so it recovers as soon as there is room.
        const radius=this.radius;
        const offsetX=Math.cos(this.alpha)*Math.sin(this.beta)*radius;
        const offsetZ=Math.sin(this.alpha)*Math.sin(this.beta)*radius;
        const {x,z}=this.target;
        let fraction=1;
        if(offsetX>0)fraction=Math.min(fraction,(maxX-wallClearance-x)/offsetX);
        if(offsetX<0)fraction=Math.min(fraction,(minX+wallClearance-x)/offsetX);
        if(offsetZ>0)fraction=Math.min(fraction,(maxZ-wallClearance-z)/offsetZ);
        if(offsetZ<0)fraction=Math.min(fraction,(minZ+wallClearance-z)/offsetZ);
        this.radius=radius*fraction;
        const view=super._getViewMatrix();
        this.radius=radius;
        return view;
      }
    }

    camera=new OfficeCamera('camera',-Math.PI/2,1.15,5.3,new B.Vector3(0,1.5,1.2),scene);
    camera.attachControl($('renderCanvas'),true);
    camera.minZ=.04;camera.maxZ=100;
    camera.lowerRadiusLimit=4.8;camera.upperRadiusLimit=19;
    camera.lowerBetaLimit=.47;camera.upperBetaLimit=1.49;
    camera.wheelPrecision=32;camera.panningSensibility=0;
    camera.angularSensibilityX=2200;camera.angularSensibilityY=1900;
    camera.inputs.removeByType('ArcRotateCameraKeyboardMoveInput');
    const surubim=window.AYLASurubim.create(B,scene,$('surubimSubtitle'));
    const wallTap=B.MeshBuilder.CreatePlane('ayla-wall-interaction',{width:5.44,height:3.83},scene);
    wallTap.position.set(-1.55,2.93,-9.02);
    // The ornamental globe has no action in the game: never present an E
    // prompt or an invisible click target when Ayla passes the wall.
    wallTap.visibility=.0001;wallTap.isPickable=false;
    window.AYLAWall?.init(B,scene,camera,engine);
    window.AYLAWall?.setLanguage(lang);
    window.AYLAWall?.setAuthorized(approvedSession);

    // PEC MAN: a period-inspired upright arcade cabinet, in the existing east bay.
    const pecRoot=new B.TransformNode('pec-man-arcade-cabinet',scene);
    pecRoot.position.set(10.10,0,.6); // Shift cabinet 0.65m toward the east wall to align with shelving.
    function arcadeMat(name,hex,roughness,metallic=0){
      const m=new B.PBRMaterial('pec-man-'+name,scene);
      m.albedoColor=B.Color3.FromHexString(hex);m.roughness=roughness;m.metallic=metallic;return m;
    }
    const pecWood=arcadeMat('walnut','#594237',.63);
    const pecDark=arcadeMat('dark-walnut','#342920',.72);
    const pecBrass=arcadeMat('aged-brass','#a68a53',.43,.63);
    const pecBlack=arcadeMat('black-enamel','#202523',.48,.18);
    const pecRubber=arcadeMat('rubber','#171b19',.88);
    const pecRed=arcadeMat('burgundy','#9b3931',.35);
    const pecGreen=arcadeMat('forest-green','#59765b',.36);
    const pecCream=arcadeMat('ivory','#e1cf9c',.38);
    function arcadeBox(n,w,h,d,x,y,z,m){
      const mesh=bx('pec-man-'+n,w,h,d,x,y,z,m,pecRoot);mesh.isPickable=false;return mesh;
    }
    // Stacked cabinet sections with recessed screen, extended control deck,
    // thick side cheeks and a separate illuminated marquee.
    arcadeBox('foot',.94,.13,1.12,-.01,.065,0,pecDark);
    arcadeBox('base',.76,.85,.98,.02,.53,0,pecWood);
    arcadeBox('service-door',.035,.57,.73,-.379,.48,0,pecDark);
    for(const z of [-.39,.39])arcadeBox('door-moulding',.055,.63,.032,-.39,.48,z,pecBrass);
    arcadeBox('door-top',.055,.025,.8,-.39,.79,0,pecBrass);
    arcadeBox('door-bottom',.055,.025,.8,-.39,.17,0,pecBrass);
    arcadeBox('upper-housing',.77,.85,.98,.035,1.38,0,pecDark);
    for(const z of [-.51,.51]){
      arcadeBox('side-cheek',.82,1.68,.055,.015,.96,z,pecWood);
      arcadeBox('side-inlay',.60,1.44,.012,.035,.96,z*1.06,pecDark);
      arcadeBox('side-gilt-top',.65,.018,.016,.035,1.68,z*1.075,pecBrass);
      arcadeBox('side-gilt-bottom',.65,.018,.016,.035,.24,z*1.075,pecBrass);
    }
    arcadeBox('crown',.94,.095,1.11,-.025,1.865,0,pecWood);
    arcadeBox('crown-gilt',.96,.018,1.13,-.025,1.817,0,pecBrass);
    arcadeBox('control-deck',.46,.11,.99,-.46,.98,0,pecDark);
    arcadeBox('control-face',.42,.027,.88,-.46,1.048,0,pecBlack);
    arcadeBox('control-front-brass',.025,.045,.99,-.70,.981,0,pecBrass);
    arcadeBox('screen-bezel',.07,.68,.91,-.387,1.43,0,pecBrass);
    arcadeBox('screen-gasket',.075,.626,.84,-.402,1.43,0,pecRubber);
    arcadeBox('marquee-frame',.13,.245,.98,-.38,1.76,0,pecDark);
    arcadeBox('marquee-upper-trim',.14,.025,.99,-.39,1.88,0,pecBrass);
    function arcadeTexture(name,width,height,draw){
      const texture=new B.DynamicTexture(name,{width,height},scene,true);
      // Retain the west-facing UV correction used by the original cabinet.
      texture.uScale=-1;texture.uOffset=1;
      texture.wrapU=B.Texture.CLAMP_ADDRESSMODE;texture.wrapV=B.Texture.CLAMP_ADDRESSMODE;
      draw(texture.getContext(),width,height);texture.update();
      return texture;
    }
    function arcadeFace(name,w,h,x,y,tex){
      const mat=new B.StandardMaterial(name+'-material',scene);
      mat.diffuseTexture=tex;mat.emissiveTexture=tex;
      mat.emissiveColor=new B.Color3(.82,.82,.82);mat.disableLighting=true;mat.backFaceCulling=false;
      const mesh=B.MeshBuilder.CreatePlane(name,{width:w,height:h},scene);
      mesh.parent=pecRoot;mesh.position.set(x,y,0);mesh.rotation.y=-Math.PI/2;
      mesh.material=mat;mesh.metadata={interaction:'pecman'};return mesh;
    }
    const marqueeTex=arcadeTexture('pec-man-marquee-art',1024,256,(ctx,w,h)=>{
      ctx.fillStyle='#172620';ctx.fillRect(0,0,w,h);
      ctx.strokeStyle='#b69b64';ctx.lineWidth=8;ctx.strokeRect(15,15,w-30,h-30);
      ctx.textAlign='center';ctx.font='bold 120px Georgia';ctx.fillStyle='#ead39b';ctx.fillText('PEC MAN',w/2,140);
      ctx.font='24px monospace';ctx.fillStyle='#b0bf9f';ctx.fillText('AYLA  /  ARCADE',w/2,202);
    });
    arcadeFace('pec-man-marquee-display',.87,.19,-.457,1.755,marqueeTex);
    const screenTex=arcadeTexture('pec-man-attract-screen',768,576,(ctx,w,h)=>{
      ctx.fillStyle='#091817';ctx.fillRect(0,0,w,h);
      ctx.textAlign='center';ctx.font='bold 34px monospace';ctx.fillStyle='#e7d19d';ctx.fillText('PEC MAN',w/2,47);
      ctx.font='19px monospace';ctx.fillStyle='#a4bba6';ctx.fillText('AYLA / ARCADE',w/2,76);
      const gx=66,gy=103,step=32,cols=21,rows=12;
      ctx.strokeStyle='#6e9c78';ctx.lineWidth=5;ctx.strokeRect(gx-13,gy-13,(cols-1)*step+26,(rows-1)*step+26);
      const walls=[[2,2,5,2],[8,2,4,2],[14,2,5,2],[2,5,4,2],[8,5,5,2],[15,5,4,2],[2,8,5,2],[9,8,3,2],[14,8,5,2]];
      const blocked=(x,y)=>walls.some(([a,b,c,d])=>x>=a&&x<a+c&&y>=b&&y<b+d);
      ctx.strokeStyle='#497a71';ctx.lineWidth=4;
      for(const [x,y,a,b] of walls)ctx.strokeRect(gx+(x-.38)*step,gy+(y-.38)*step,(a-.24)*step,(b-.24)*step);
      ctx.fillStyle='#e2c795';
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(!blocked(x,y)){ctx.beginPath();ctx.arc(gx+x*step,gy+y*step,2.8,0,Math.PI*2);ctx.fill();}
      ctx.fillStyle='#e9b854';ctx.beginPath();ctx.moveTo(gx+3*step,gy+4*step);ctx.arc(gx+3*step,gy+4*step,15,.53,Math.PI*2-.53);ctx.closePath();ctx.fill();
      for(const [x,y,color] of [[13,4,'#b85249'],[17,7,'#739d9b']]){
        ctx.fillStyle=color;ctx.beginPath();ctx.arc(gx+x*step,gy+y*step,13,Math.PI,0);ctx.lineTo(gx+x*step+13,gy+y*step+12);ctx.lineTo(gx+x*step-13,gy+y*step+12);ctx.closePath();ctx.fill();
        ctx.fillStyle='#e3e3cc';for(const dx of [-5,5]){ctx.beginPath();ctx.arc(gx+x*step+dx,gy+y*step,3,0,Math.PI*2);ctx.fill();}
      }
      ctx.fillStyle='#e5c58b';ctx.font='bold 22px monospace';ctx.fillText('PRESS E  /  START',w/2,536);
    });
    arcadeFace('pec-man-arcade-display',.78,.585,-.447,1.43,screenTex);
    function arcadeCylinder(n,diam,h,x,y,z,m){
      const mesh=B.MeshBuilder.CreateCylinder('pec-man-'+n,{diameter:diam,height:h,tessellation:24},scene);
      mesh.parent=pecRoot;mesh.position.set(x,y,z);mesh.material=m;mesh.isPickable=false;return mesh;
    }
    arcadeCylinder('joystick-base',.18,.035,-.50,1.072,-.23,pecBrass);
    arcadeCylinder('joystick-stem',.038,.15,-.50,1.15,-.23,pecBlack);
    const joyBall=B.MeshBuilder.CreateSphere('pec-man-joystick-ball',{diameter:.115,segments:20},scene);
    joyBall.parent=pecRoot;joyBall.position.set(-.50,1.245,-.23);joyBall.material=pecRed;joyBall.isPickable=false;
    for(const [z,m] of [[.10,pecCream],[.28,pecGreen]]){
      arcadeCylinder('button-ring',.124,.026,-.50,1.074,z,pecBrass);
      arcadeCylinder('button-cap',.09,.028,-.50,1.095,z,m);
    }
    arcadeBox('coin-plate',.035,.18,.15,-.411,.48,.10,pecBrass);
    arcadeBox('coin-slot',.009,.086,.019,-.433,.50,.10,pecBlack);
    arcadeBox('coin-return',.011,.037,.09,-.433,.43,.10,pecBlack);
    for(let k=0;k<5;k++)arcadeBox('speaker-vent',.018,.018,.39,-.426,.87+k*.023,0,pecBlack);
    // Preserve the existing PEC MAN game, collision/proximity ring and the two
    // dynamically drawn display planes. Swap only the physical arcade cabinet.
    // On failed GLB load, all of the original furniture stays visible.
    const pecLegacyMeshes=pecRoot.getChildMeshes(false).slice();
    (async function installOriginalArcadeCabinet(){
      let loaded=null, importedRoot=null;
      try{
        loaded=await B.SceneLoader.ImportMeshAsync('','assets/props/','arcade-machine.glb',scene);
        if(scene.isDisposed === true)return;
        if(!loaded.meshes.some(m=>/arcade-machine_body/i.test(m.name)))throw new Error('Arcade GLB body mesh missing');
        importedRoot=new B.TransformNode('pec-man-original-glb-root',scene);
        importedRoot.parent=pecRoot;
        // The supplied cabinet faces +Z; turn it toward the west-facing
        // player interaction point (x=8.6) without mirroring UVs.
        importedRoot.rotation.y=-Math.PI/2;
        importedRoot.position.x=-.09;
        importedRoot.scaling.setAll(1.03);
        const nodes=[...loaded.meshes,...(loaded.transformNodes||[])];
        nodes.filter(m=>!m.parent).forEach(n=>{if(n!==importedRoot)n.parent=importedRoot;});
        // Use the original screen, marquee and neon surfaces provided by
        // arcade-machine.glb. Do not overlay the old PEC MAN textures: their
        // independently oriented planes caused mirrored text on the cabinet.
        // Clicking the imported cabinet still opens PEC MAN, and the original
        // proximity/E shortcut is kept by the scene's pecman interaction point.
        for(const mesh of loaded.meshes){
          if(!mesh.getTotalVertices?.())continue;
          mesh.setEnabled(true);
          mesh.isPickable=true;
          mesh.metadata={...(mesh.metadata||{}),interaction:'pecman'};
        }
        const body=loaded.meshes.find(m=>/arcade-machine_body/i.test(m.name));
        if(!body||body.getTotalVertices?.()===0)throw new Error('Arcade cabinet has no drawable geometry');
        // Hide every component of the legacy cabinet, INCLUDING both the
        // old attract-mode screen and PEC MAN marquee. Nothing is reparented
        // onto the user-selected GLB.
        for(const mesh of pecLegacyMeshes)mesh.setEnabled(false);
        pecRoot.metadata={arcadeModel:'assets/props/arcade-machine.glb',interactive:true};
        console.info('[AYLA] Original arcade-machine.glb installed; PEC MAN preserved.');
      }catch(error){
        console.warn('[AYLA] Original arcade model unavailable, keeping previous PEC MAN cabinet:',error);
        for(const mesh of pecLegacyMeshes)mesh.setEnabled(true);
        if(loaded){for(const m of loaded.meshes)try{m.dispose()}catch(e){}}
        if(importedRoot)importedRoot.dispose();
      }
    })();
    // Small Christmas centerpiece ON the DOSSIER table, not on the floor.
    // Right/front part of the desktop is clear of the laptop, clipboard,
    // magnifying glass, lamp, plant and other evidence.
    const treeX=-7.15,treeZ=-4.99,treeHeight=.62;
    const treeRoot=new B.TransformNode('ayla-christmas-tree',scene);
    treeRoot.position.set(treeX,1.13,treeZ);
    // Original procedural model is ~1.92 m high. 0.32x yields a modest
    // 62 cm desktop decoration while keeping its proportions uniform.
    const treeTableScale=treeHeight/1.92;
    treeRoot.scaling.setAll(treeTableScale);
    const temporaryTree=new B.TransformNode('christmas-tree-local-preview',scene);
    temporaryTree.parent=treeRoot;
    const treeMaterials=[];
    function treeMat(n,hex,metal=0,rough=.85){
      const m=new B.PBRMaterial('christmas-'+n,scene);
      m.albedoColor=B.Color3.FromHexString(hex);m.metallic=metal;m.roughness=rough;treeMaterials.push(m);return m;
    }
    const fir=[treeMat('fir-dark','#203d2b'),treeMat('fir-mid','#31543a'),treeMat('fir-tips','#496443')];
    const bark=treeMat('bark','#594136');
    const wicker=treeMat('wicker','#886443');
    const gold=treeMat('gold','#bf9b50',.7,.28);
    const red=treeMat('red','#a83c32',.38,.3);
    const lightMat=treeMat('warm-bulbs','#f0d4a0',0,.45);
    lightMat.emissiveColor=B.Color3.FromHexString('#ffe0a3').scale(.52);
    function treeMesh(mesh,mat,x,y,z){mesh.parent=temporaryTree;mesh.position.set(x,y,z);mesh.material=mat;mesh.isPickable=false;return mesh;}
    treeMesh(B.MeshBuilder.CreateCylinder('tree-wicker-basket',{height:.28,diameterTop:.52,diameterBottom:.40,tessellation:24},scene),wicker,0,.14,0);
    treeMesh(B.MeshBuilder.CreateTorus('tree-basket-rim',{diameter:.51,thickness:.035,tessellation:30},scene),wicker,0,.285,0);
    treeMesh(B.MeshBuilder.CreateCylinder('tree-trunk',{height:1.5,diameterTop:.035,diameterBottom:.08,tessellation:10},scene),bark,0,.83,0);
    let seed=179;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
    // Sprigs are batched by color to keep draw calls low on Windows and Mac.
    const sprigs=[[],[],[]];
    for(let tier=0;tier<12;tier++){
      const y=.40+tier*.112,r=.61*(1-tier/12)+.045;
      const count=Math.max(5,Math.round(r*34));
      for(let j=0;j<count;j++){
        const a=(j/count)*Math.PI*2+tier*.81+(rnd()-.5)*.18;
        const len=r*(.80+rnd()*.20),thick=.12*(1-tier/18);
        const mesh=B.MeshBuilder.CreateCylinder('fir-sprig',{height:len,diameterTop:.018,diameterBottom:thick,tessellation:7},scene);
        const dir=new B.Vector3(Math.cos(a),-.26,Math.sin(a)).normalize();
        const axis=B.Vector3.Cross(B.Axis.Y,dir).normalize();
        mesh.rotationQuaternion=B.Quaternion.RotationAxis(axis,Math.acos(B.Vector3.Dot(B.Axis.Y,dir)));
        mesh.position.set(Math.cos(a)*len*.47,y-.035,Math.sin(a)*len*.47);
        sprigs[(j+tier)%3].push(mesh);
      }
    }
    for(let i=0;i<sprigs.length;i++){
      const merged=B.Mesh.MergeMeshes(sprigs[i],true,true);
      if(merged)treeMesh(merged,fir[i],0,0,0);
    }
    for(let j=0;j<38;j++){
      const y=.47+(j%10)*.119,a=j*2.39996,r=.60*(1-(y-.42)/1.47);
      const sphere=B.MeshBuilder.CreateSphere('tree-bauble',{diameter:j%3===0?.085:.065,segments:10},scene);
      treeMesh(sphere,j%3===0?gold:red,Math.cos(a)*r,y,Math.sin(a)*r);
    }
    for(let j=0;j<30;j++){
      const y=.48+j*.043,a=j*1.24,r=.60*(1-(y-.42)/1.46);
      treeMesh(B.MeshBuilder.CreateSphere('tree-warm-light',{diameter:.024,segments:6},scene),lightMat,Math.cos(a)*r,y,Math.sin(a)*r);
    }
    // Solid five-point star, using a small fan of triangles on both sides.
    const star=new B.Mesh('tree-gold-star',scene),sv=[],si=[];
    for(const z of [-.018,.018]){
      sv.push(0,0,z);for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.059:.137;sv.push(Math.cos(a)*r,Math.sin(a)*r,z);}
    }
    for(let i=0;i<10;i++){const n=(i+1)%10;si.push(0,1+n,1+i,11,12+i,12+n,1+i,1+n,12+n,1+i,12+n,12+i);}
    const starData=new B.VertexData();starData.positions=sv;starData.indices=si;const sn=[];B.VertexData.ComputeNormals(sv,si,sn);starData.normals=sn;starData.applyToMesh(star);treeMesh(star,gold,0,1.785,0);
    // Prefer the exact real Grab3D light model when locally available.
    // Only use the procedural stand-in if the actual asset is unavailable.
    // Containers remain hidden until their scaling and origin are normalized.
    const treeSources=[
      ['assets/decor/','realistic-christmas-tree-light.glb']
    ];
    async function loadChristmasTree(){
      for(const [root,file] of treeSources){
        let container=null,importedRoot=null;
        try{
          container=await B.SceneLoader.LoadAssetContainerAsync(root,file,scene,undefined,'.glb');
          const meshes=container.meshes.filter(m=>m.getTotalVertices?.()>0);
          if(!meshes.length)throw Error('Christmas tree has no renderable meshes');
          importedRoot=new B.TransformNode('christmas-tree-grab3d',scene);
          const nodes=[...container.meshes,...container.transformNodes];
          const nodeSet=new Set(nodes);
          for(const n of nodes){if(!n.parent||!nodeSet.has(n.parent))n.parent=importedRoot;}
          let min=new B.Vector3(Infinity,Infinity,Infinity),max=new B.Vector3(-Infinity,-Infinity,-Infinity);
          for(const m of meshes){m.computeWorldMatrix(true);const b=m.getBoundingInfo().boundingBox;min=B.Vector3.Minimize(min,b.minimumWorld);max=B.Vector3.Maximize(max,b.maximumWorld);m.isPickable=false;}
          const height=max.y-min.y;
          if(!Number.isFinite(height)||height<=0)throw Error('Invalid Christmas tree bounds');
          const scale=(treeHeight/treeTableScale)/height;
          importedRoot.scaling.setAll(scale);
          importedRoot.position.set(-(min.x+max.x)*scale/2,-min.y*scale,-(min.z+max.z)*scale/2);
          importedRoot.parent=treeRoot;
          container.addAllToScene();
          temporaryTree.setEnabled(false);
          window.AYLAChristmasTree={status:'original',source:root+file,position:{x:treeX,z:treeZ}};
          return;
        }catch(err){try{container?.dispose();importedRoot?.dispose();}catch(e){}console.warn('[AYLA] Christmas tree asset unavailable:',root+file,err);}
      }
      window.AYLAChristmasTree={status:'local-preview',position:{x:treeX,z:treeZ}};
    }
    window.AYLAChristmasTree={status:'loading',position:{x:treeX,z:treeZ}};
    loadChristmasTree().catch(err=>console.warn('[AYLA] Christmas tree:',err));
    const centralDecor=window.AYLACentralDecor?.install(B,scene);
    const polyhavenFurniture=window.AYLAPolyhavenFurniture?.install(B,scene);
    navigation=window.AYLANavigationV8.create([...room.obstacles,...historic.obstacles,
      ...(polyhavenFurniture?.obstacles||[]),
      ...(centralDecor?.obstacles||[]),
      {x:10.02,z:.6,w:1.30,d:1.13,tag:'pec-man-arcade'},
      // No floor obstacle: the Christmas tree sits on the existing solid
      // desk and must not affect Winston, Theo or Surubim's foot navigation.
      ]);
    crowd=window.AYLACrowdV9.create(B,scene,navigation,ayla,winston,()=>playerActive&&!activePanel&&!cinematicPending,()=>lang,surubim.collider);
    function peopleExcept(actor){
      return [ayla,winston,...(crowd?.actors||[]).map(c=>c.actor)].filter(a=>a&&a!==actor)
        .map(a=>({x:a.root.position.x,z:a.root.position.z,r:.37}));
    }
    function othersFor(actor){
      const people=peopleExcept(actor);
      const cat=surubim.collider();
      if(cat)people.push(cat);
      return people;
    }
    function collision(x,z){return navigation.blocked(x,z,.34,othersFor(ayla),null);}
    scene.onPointerObservable.add((info)=>{if(info.type!==B.PointerEventTypes.POINTERPICK||!playerActive||activePanel)return;const mesh=info.pickInfo&&info.pickInfo.pickedMesh;const id=mesh?.metadata?.interaction;if(id==='surubim')surubim.meow();else if(id)interact(id);});
    engine.runRenderLoop(()=>{
      const dt=Math.min(engine.getDeltaTime()/1000,.06);
      const allow=playerActive&&!activePanel&&!window.AYLAChess?.isOpen()&&!window.AYLADarts?.isOpen()&&!cinematicPending&&!visible('finalScreen')&&!seatInProgress&&!ayla?.isSeated?.();
      const hx=(held['d']||held['arrowright']?1:0)-(held['a']||held['arrowleft']?1:0);
      const hz=(held['w']||held['arrowup']?1:0)-(held['s']||held['arrowdown']?1:0);
      const moved=navigation.walk(ayla,camera,hx,hz,allow,!!held['shift'],dt,othersFor(ayla));
      // No automatic chair approach or sit animation.
      const approaching=false;
      if(moved.moving&&ayla?.setInteraction)ayla.setInteraction('idle');
      ayla.animate(dt,moved.moving||approaching,moved.running&&!approaching,performance.now());
      animateWinston(dt,performance.now());
      crowd.update(dt,performance.now());
      surubim.update(dt,ayla.root.position,playerActive&&!activePanel&&!cinematicPending&&!visible('finalScreen'),navigation,peopleExcept());
      if(cinematicMode==='winston' && (cinematicPending||activePanel==='dialogScreen')){
        // Both investigators face each other throughout their conversation.
        for(const [person,other] of [[ayla,winston],[winston,ayla]]){
          const dx=other.root.position.x-person.root.position.x,dz=other.root.position.z-person.root.position.z;
          const desired=Math.atan2(-dx,-dz);
          const diff=Math.atan2(Math.sin(desired-person.root.rotation.y),Math.cos(desired-person.root.rotation.y));
          person.root.rotation.y+=diff*Math.min(1,dt*4.5);
        }
      }
      if(!approvedSession)room.tick(dt);
      // Cinematic focus when engaging a workstation or speaking with Winston.
      const shots={winston:{x:winston.root.position.x+.1,y:1.8,z:winston.root.position.z,radius:5.15,beta:1.21,alpha:-1.45},terminal:{x:4.65,y:1.55,z:-2.73,radius:5.1,beta:1.20,alpha:-1.0},restricted:{x:5.55,y:1.65,z:4.15,radius:5.0,beta:1.20,alpha:-1.1},report:reportCameraPose||chooseReportCameraPose()};
      const shot=activePanel==='wallScreen'&&approvedSession
        ?{x:-1.55,y:2.95,z:-9.1,radius:6.6,beta:1.43,alpha:1.5708}
        :activePanel==='restrictedScreen'&&approvedSession
        ?{x:.45,y:2.95,z:-9.1,radius:8.5,beta:1.22,alpha:1.27}
        :(cinematicPending||activePanel)
          &&((cinematicMode==='map'||cinematicMode==='board')
            ?displayCameraPose:shots[cinematicMode]);
      const target=shot?new B.Vector3(shot.x,shot.y,shot.z):new B.Vector3(ayla.root.position.x,1.46,ayla.root.position.z);
      const k=Math.min(1,dt*(shot?3.0:5.5));
      B.Vector3.LerpToRef(camera.target,target,k,camera.target);
      if(shot){camera.radius+=(shot.radius-camera.radius)*k;camera.beta+=(shot.beta-camera.beta)*k;let da=((shot.alpha-camera.alpha+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;camera.alpha+=da*k;}
      if(!shot&&cinematicMode==='idle'){camera.radius+=((closeCamera?5.3:9.8)-camera.radius)*Math.min(1,dt*2.4);camera.beta+=(1.15-camera.beta)*Math.min(1,dt*1.8);}
      const winstonMarker=interactables.find(p=>p.id==='winston');
      if(winstonMarker){winstonMarker.x=winston.root.position.x;winstonMarker.z=winston.root.position.z;winstonMarker.ring.position.x=winstonMarker.x;winstonMarker.ring.position.z=winstonMarker.z;if(winstonMarker.proxy){winstonMarker.proxy.position.x=winstonMarker.x;winstonMarker.proxy.position.z=winstonMarker.z;}if(winstonBeacon){winstonBeacon.pillar.position.x=winstonMarker.x;winstonBeacon.pillar.position.z=winstonMarker.z;winstonBeacon.bulb.position.x=winstonMarker.x;winstonBeacon.bulb.position.z=winstonMarker.z;winstonBeacon.plane.position.x=winstonMarker.x;winstonBeacon.plane.position.z=winstonMarker.z;}}
      winston.root.position.y=0;interactables.forEach((p,i)=>{p.ring.position.y=.22+Math.sin(performance.now()*.003+i)*.06;const k=1+.07*Math.sin(performance.now()*.003+i);p.ring.scaling.set(k,k,k);});let next=null,best=3.2;interactables.forEach(p=>{if(approvedSession&&p.id!=='restricted'&&p.id!=='wall'&&p.id!=='pecman'&&p.id!=='winstonOffice'&&p.id!=='chess'&&p.id!=='darts'&&p.id!=='boombox')return;const d=Math.hypot(ayla.root.position.x-p.x,ayla.root.position.z-p.z);if(d<best){best=d;next=p;}});if(next!==nearby){nearby=next;updateHint();}
      const wallButton=$('aylaWallButton');if(wallButton)wallButton.classList.toggle('hidden',!(approvedSession&&next?.id==='wall'&&!activePanel));
      scene.render();
      window.AYLAWall?.update();
    });
    addEventListener('resize',()=>engine.resize());hide('loading');show('startScreen');localize();
  }
  setupScene();
})();