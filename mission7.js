/* AYLA / AY-007 — investigative training scenario.
   ALL individuals, manifests, operational sites and event records below are FICTIONAL.
   Background: WCS (2022) multilingual survey of jaguar-part trade;
   Polisar et al., 2023, https://pubmed.ncbi.nlm.nih.gov/36689405/
   Never infer guilt from a surname, written language or nationality. */
(function(){
'use strict';
const locales={
 pt:{
  missionTitle:'As Presas da Floresta',missionSubtitle:'Bolívia: caça ilegal de onças, dentes, peles, possíveis intermediários e destinatários escritos em mandarim.',
  mentorLines:[
   'Ayla, a polícia boliviana solicitou apoio da Agência para examinar um caso de caça ilegal e comércio de partes de onça-pintada. Um flagrante fictício no Beni resultou na retenção de oito dentes, duas peças de couro e fragmentos ósseos. Há também um laudo independente sobre um animal morto por disparo.',
   'Os registros incluem uma remessa mencionada em notas comerciais, uma assinatura em um depósito e dois nomes escritos em chinês. Traduza com cuidado, reconstrua apenas os trechos que a documentação permite e identifique locais prioritários para verificação. Um nome em mandarim não prova identidade nem participação criminosa.'
  ],
  terminal:'TERMINAL · TRÁFICO DE ONÇA-PINTADA',terminalFoot:'Exercício investigativo fictício · originais e traduções devem ser preservados.',
  mapTitle:'ROTAS, ALVOS E LOCAIS A VERIFICAR',routeWarning:'Diagrama de investigação fictício. Linhas não descrevem uma rota real de tráfico.',
  boardTitle:'ANÁLISE DE REDE · ONÇA-PINTADA',boardFoot:'Pessoas, idiomas e endereços mencionados não constituem, isoladamente, prova de crime.',
  reportTitle:'DOSSIÊ AY-007 · ONÇA-PINTADA',reportIntro:'Separe material apreendido, morte por caça, nomes em mandarim e alegações sobre rotas e possíveis locais de processamento.',
  objectiveWinston:'Receba de Winston o pedido da polícia boliviana.',
  objectiveTerminal:'Analise quatro registros e valide a tradução do destinatário em mandarim.',
  objectiveMap:'Marque o trecho confirmado e o local que exige diligência.',
  objectiveBoard:'Reveja a rede de interesses e as lacunas de autoria e procedência.',
  objectiveReport:'Entregue o dossiê após a verificação linguística e espacial.',
  docClassification:'AY-007 · REGISTROS FICTÍCIOS / VALIDAÇÃO DE FONTES',
  legendConfirmed:'EVIDÊNCIA DOCUMENTADA NO CASO',legendConfirmedText:'Apreensão dos itens em posto fictício no Beni; laudo separado documenta abate por disparo.',
  legendSuspected:'HIPÓTESES A VERIFICAR',legendSuspectedText:'Oficina, intermediários, destinatários em mandarim e destino asiático não têm vínculo criminal comprovado.',
  evidenceConfirmed:'Apreensão e morte por caça',evidenceObserved:'O auto registra oito dentes, duas peças de couro e fragmentos ósseos; a perícia em outra ocorrência documenta uma onça morta por disparo. Não é possível inferir o número de animais a partir dos itens.',
  evidenceOpen:'Nomes e escrita em mandarim',evidenceLead:'As inscrições 收件人：林海 e 收件人：陈伟 significam “Destinatário: Lin Hai” e “Destinatário: Chen Wei”. Não há identidade civil nem endereço confirmados.',
  evidenceRoute:'Trecho observado e destino alegado',evidenceRouteText:'A interceptação interna está documentada. Uma referência a comprador no exterior não demonstra transporte concluído para a Ásia.',
  evidenceGap:'Alvos e local para diligência',evidenceGapText:'Tomás Valdez assinou um recebimento e Ariana Ríos aparece em uma nota de depósito. A oficina El Cedro é apenas pista logística; requer diligência policial, documentação e comparação pericial.',
  question1:'1. Qual conclusão é sustentada pela perícia e pelo auto?',answers1:['Os oito dentes correspondem necessariamente a quatro onças.','Foram apreendidos produtos identificados como de onça; um laudo distinto sustenta um abate, sem vínculo entre os casos demonstrado.','Os nomes em chinês identificam os autores da caça.'],
  question2:'2. O que a análise do mandarim e dos registros de transporte permite concluir?',answers2:['Foram encontrados nomes escritos como destinatários; o envio internacional e as identidades ainda exigem confirmação.','Os destinatários receberam pessoalmente as peles na Ásia.','O idioma comprova a participação de uma organização estrangeira.'],
  question3:'3. Qual encaminhamento atende ao pedido da polícia?',answers3:['Divulgar os nomes dos destinatários e o depósito como culpados.','Traçar uma rota até a Ásia mesmo sem comprovante de exportação.','Priorizar a conferência do depósito e da oficina indicada, solicitar dados oficiais, preservar a grafia original e separar vínculos comprovados dos hipotéticos.'],
  locked:'Converse com Winston, examine as quatro fontes, confira o mandarim, avalie o mapa e consulte o quadro antes de enviar.',
  successToast:'Dossiê encaminhado com rotas, evidências e diligências delimitadas.',
  finalHeading:'Um nome não é uma prova. Uma pista não é uma rota.',
  finalBody:'Ayla entregou à polícia boliviana um dossiê fictício que distingue a apreensão e o abate documentados das hipóteses sobre intermediários, processamento e demanda externa. Preservou os nomes em mandarim, a tradução e as lacunas de identidade, sem acusações não verificadas.',
  decodeHeading:'VERIFICAÇÃO LINGUÍSTICA / MANDARIM',decodePrompt:'Qual é a leitura investigativa correta das inscrições?',decodeOptions:['A escrita prova que Lin Hai e Chen Wei compraram o material.','São nomes grafados como destinatários; a tradução não valida identidade, entrega nem participação criminosa.','A escrita indica um endereço completo e a rota de transporte.'],
  decodeButton:'VALIDAR TRADUÇÃO',decodeOk:'Tradução registrada com ressalvas de identidade e proveniência.',decodeError:'Releia o original: nomes não bastam para provar entrega ou autoria.',
  mapHeading:'PAINEL DE TRIAGEM / BOLÍVIA',mapIntro:'Três locais são ilustrativos. Selecione o trecho sustentado e o endereço que deve ser verificado, sem presumir culpa.',
  routeQuestion:'Qual trecho está efetivamente documentado?',routeOptions:[['','Selecione o trecho'],['asia','Bolívia → Ásia: exportação confirmada'],['seizure','Fiscalização local → retenção no posto fictício'],['warehouse','Oficina → porto externo: carga entregue']],
  zoneQuestion:'Qual local é prioridade para uma diligência?',zoneOptions:[['','Selecione o local'],['market','Mercado asiático: beneficiamento confirmado'],['warehouse','Oficina El Cedro: indício em nota de depósito, pendente de comprovação'],['forest','Toda a floresta do Beni: zona comprovada de caça']],
  mapButton:'REGISTRAR HIPÓTESES',mapSuccess:'Trecho documentado e hipótese territorial distinguidos.',mapError:'Separe o evento registrado das conjecturas sobre destino e processamento.',
  translationBadge:'ORIGINAL · NÃO CERTIFICA IDENTIDADE',targetLabel:'ALVOS PARA CONFERÊNCIA, NÃO ACUSADOS',
  labels:['POSTO LAGUNA CLARA · REGISTRO FICTÍCIO','OFICINA EL CEDRO · PISTA','DESTINO ASIÁTICO · ALEGADO'],
  statusVerified:'DOCUMENTADO',statusHypothesis:'A VERIFICAR',
  sources:[
   {id:'AP-701',cat:'[O] AUTO FICTÍCIO DE APREENSÃO',title:'Dentes, couro e fragmentos retidos',date:'BOLÍVIA / BENI · CENÁRIO AY-007',body:'A polícia relata a retenção de oito dentes, duas peças de couro e fragmentos ósseos em um posto de fiscalização fictício chamado Laguna Clara. Um documento de transporte cita Tomás Valdez como signatário do recebimento.',note:'FATO NO CASO SIMULADO: itens retidos. A quantidade não permite contar quantos indivíduos de Panthera onca foram mortos. A assinatura não comprova autoria do tráfico.'},
   {id:'PER-702',cat:'[T] PERÍCIA VETERINÁRIA',title:'Espécie e vestígios de caça ilegal',date:'LAUDO INDEPENDENTE · AY-007',body:'Exame genético dos produtos retidos identificou Panthera onca. Em ocorrência independente, um cadáver de onça apresenta ferimento compatível com disparo; a causa de morte é objeto de laudo e a caça foi comunicada à polícia.',note:'IDENTIFICAÇÃO: Panthera onca. O cadáver não está vinculado materialmente aos oito dentes e às peles apreendidos; a cadeia de custódia deve ser preservada.'},
   {id:'DOC-703',cat:'[O] EXTRATO DE NOTA COMERCIAL',title:'Depósito, assinatura e possível oficina',date:'DOCUMENTO SOB VERIFICAÇÃO · AY-007',body:'Uma nota obtida pela polícia menciona Ariana Ríos como responsável por um depósito e faz referência à “Oficina El Cedro”. A origem da nota, a função do endereço e o vínculo com as partes apreendidas ainda necessitam de confirmação.',note:'PISTA: possível ponto de armazenamento ou processamento. Não há prova de beneficiamento ilícito nem da participação de Ariana Ríos.'},
   {id:'ZH-704',cat:'[N] MENSAGEM EM MANDARIM',title:'Destinatários grafados em caracteres chineses',date:'CÓPIA PRESERVADA · AY-007',body:'Um recorte de mensagem apresenta “收件人：林海；地址待确认” e “收件人：陈伟；地址待确认”. Tradução contextual: “Destinatário: Lin Hai; endereço ainda a confirmar” e “Destinatário: Chen Wei; endereço ainda a confirmar”.',note:'PISTA: grafia e tradução preliminar. Não existe comprovação da identidade civil, do endereço, de envio efetivo à China ou de envolvimento em crime.'}
  ]
 },
 en:{
  missionTitle:'Fangs of the Forest',missionSubtitle:'Bolivia: jaguar poaching, teeth, skins, potential intermediaries and recipient names written in Mandarin.',
  mentorLines:[
   'Ayla, Bolivian police requested assistance from the Agency in a fictitious jaguar-poaching and wildlife-parts case. Eight teeth, two pieces of skin and bone fragments were seized at a fictional checkpoint in Beni. A separate forensic report concerns a jaguar killed by gunshot.',
   'The documents include a commercial note, a warehouse signature and two names written in Chinese. Translate them cautiously, reconstruct only documented route sections, and identify sites for lawful verification. Mandarin writing alone does not establish anyone’s identity or guilt.'
  ],
  terminal:'TERMINAL · JAGUAR TRADE',terminalFoot:'Fictional investigation · preserve original writing and translation provenance.',
  mapTitle:'ROUTES, PERSONS AND SITES TO VERIFY',routeWarning:'Fictional investigation diagram. Lines do not describe a real trafficking route.',
  boardTitle:'JAGUAR NETWORK ASSESSMENT',boardFoot:'Names, languages and addresses are not proof of a crime by themselves.',
  reportTitle:'DOSSIER AY-007 · JAGUAR',reportIntro:'Distinguish seized items, evidence of poaching, Mandarin names, route allegations and suspected processing sites.',
  objectiveWinston:'Get the Bolivian police briefing from Winston.',objectiveTerminal:'Review four records and verify the Mandarin recipient translation.',
  objectiveMap:'Identify the documented route segment and one site requiring follow-up.',objectiveBoard:'Review the network and gaps in provenance and attribution.',objectiveReport:'Submit the dossier after language and geographic verification.',
  docClassification:'AY-007 · FICTIONAL RECORDS / SOURCE VERIFICATION',
  legendConfirmed:'DOCUMENTED IN THE FICTIONAL CASE',legendConfirmedText:'Items seized at a fictional Beni checkpoint; a separate report documents a jaguar shot dead.',
  legendSuspected:'LEADS REQUIRING VERIFICATION',legendSuspectedText:'Workshop, intermediaries, Mandarin recipient names and Asian destination have no proven criminal connection.',
  evidenceConfirmed:'Seizure and poaching evidence',evidenceObserved:'Eight teeth, two skin pieces and bone fragments were seized. A separate report documents a jaguar killed by a firearm; the number of jaguars involved cannot be inferred from those items.',
  evidenceOpen:'Names written in Mandarin',evidenceLead:'收件人：林海 and 收件人：陈伟 mean “Recipient: Lin Hai” and “Recipient: Chen Wei”. Neither legal identity nor address is verified.',
  evidenceRoute:'Observed segment and claimed destination',evidenceRouteText:'The local interception is documented. A reference to an overseas buyer does not establish that a shipment reached Asia.',
  evidenceGap:'Persons and processing-site leads',evidenceGapText:'Tomás Valdez signed a receipt; Ariana Ríos appears on a warehouse note. El Cedro workshop is an investigative lead only, requiring police verification.',
  question1:'1. What do the seizure record and forensic assessment support?',answers1:['Eight teeth necessarily mean four jaguars were killed.','Jaguar parts were identified; a separate report concerns a shooting, without a proven link between the cases.','Chinese names identify the poachers.'],
  question2:'2. What do the Mandarin messages and transport records establish?',answers2:['Two recipient names are written down; identities and international delivery are not verified.','The recipients personally received the skins in Asia.','The language proves the involvement of a foreign criminal network.'],
  question3:'3. What should the police receive?',answers3:['Publish the listed recipients and warehouse personnel as offenders.','Draw a verified export route without transport records.','Recommend lawful checks of the warehouse and workshop, preserve the original text, and separate evidence from leads.'],
  locked:'Talk to Winston, review four sources, verify Mandarin, assess the map, and inspect the board.',
  successToast:'The dossier clearly separates evidence, routes and recommended checks.',
  finalHeading:'A name is not proof. A lead is not a route.',
  finalBody:'Ayla delivered a fictional dossier to Bolivian police, separating documented seizure and poaching evidence from unverified links to intermediaries, processing and overseas demand. The Mandarin texts, translation and attribution gaps were preserved.',
  decodeHeading:'MANDARIN LANGUAGE VERIFICATION',decodePrompt:'What is the defensible reading of these characters?',
  decodeOptions:['The text proves Lin Hai and Chen Wei purchased wildlife parts.','They are written as recipients, but identity, delivery and participation remain unverified.','The text contains a complete address and confirmed shipping route.'],
  decodeButton:'VERIFY TRANSLATION',decodeOk:'Translation recorded with provenance and identity limitations.',decodeError:'Names alone cannot establish delivery or responsibility.',
  mapHeading:'BOLIVIA / TRIAGE DESK',mapIntro:'All operational locations are invented. Select one documented segment and a site worth verifying.',
  routeQuestion:'Which segment is documented?',routeOptions:[['','Select segment'],['asia','Bolivia → Asia: confirmed export'],['seizure','Local inspection → seizure at fictional checkpoint'],['warehouse','Workshop → overseas port: delivered cargo']],
  zoneQuestion:'Which site should police verify?',zoneOptions:[['','Select site'],['market','Asian market: confirmed processing'],['warehouse','El Cedro workshop: warehouse-note lead, not verified'],['forest','All of Beni forest: confirmed hunting site']],
  mapButton:'RECORD ASSESSMENT',mapSuccess:'Documented segment distinguished from a location lead.',mapError:'Distinguish the seizure from speculative processing and export.',
  translationBadge:'ORIGINAL / IDENTITY NOT VERIFIED',targetLabel:'PERSONS FOR VERIFICATION, NOT SUSPECTS BY DEFAULT',
  labels:['LAGUNA CLARA · FICTIONAL SEIZURE','EL CEDRO WORKSHOP · LEAD','ASIAN DESTINATION · CLAIMED'],
  statusVerified:'DOCUMENTED',statusHypothesis:'VERIFY',
  sources:[
   {id:'AP-701',cat:'[O] FICTIONAL SEIZURE RECORD',title:'Teeth, hide and bone fragments seized',date:'BENI, BOLIVIA · AY-007 SIMULATION',body:'Police record eight teeth, two pieces of skin and bone fragments seized at a fictional checkpoint called Laguna Clara. Tomás Valdez is named as a signatory on an accompanying receipt.',note:'CASE FACT: confiscated items, not a count of jaguars. A signature alone does not establish criminal responsibility.'},
   {id:'PER-702',cat:'[T] FORENSIC ASSESSMENT',title:'Species and suspected illegal killing',date:'SEPARATE EXPERT REPORT · AY-007',body:'Genetic analysis identified the seized items as Panthera onca. A separate jaguar carcass has injuries consistent with a firearm, and police were notified of the killing.',note:'IDENTIFICATION: Panthera onca. No proven match between that carcass and the seized items.'},
   {id:'DOC-703',cat:'[O] COMMERCIAL NOTE',title:'Warehouse signature and workshop',date:'UNVERIFIED ORIGIN · AY-007',body:'A note obtained by police mentions Ariana Ríos as responsible for a warehouse and refers to the “El Cedro Workshop”. Neither the workshop’s activities nor any link with seized jaguar items has been established.',note:'LEAD: a possible storage or processing site, pending official checks. The note does not prove that Ariana Ríos took part in an offense.'},
   {id:'ZH-704',cat:'[N] MANDARIN MESSAGE',title:'Recipient names in Chinese characters',date:'PRESERVED COPY · AY-007',body:'The messages contain “收件人：林海；地址待确认” and “收件人：陈伟；地址待确认”. Literal reading: “Recipient: Lin Hai; address to be confirmed” and “Recipient: Chen Wei; address to be confirmed”.',note:'LEAD: names and tentative translation only. There is no verified legal identity, address, export, arrival in China or criminal link.'}
  ]
 },
 es:{
  missionTitle:'Los Colmillos del Bosque',missionSubtitle:'Bolivia: caza ilegal del jaguar, colmillos, pieles, intermediarios hipotéticos y nombres de destinatarios en mandarín.',
  mentorLines:[
   'Ayla, la policía boliviana pidió apoyo a la Agencia en un caso ficticio de caza ilegal y comercio de partes de jaguar. Un control simulado en Beni retuvo ocho dientes, dos piezas de piel y fragmentos óseos. Un informe forense independiente describe un jaguar muerto por disparo.',
   'Hay una nota comercial, la firma de un almacén y dos nombres en caracteres chinos. Traduce con cautela, reconstruye solo los tramos documentados y prioriza sitios para verificar. El mandarín no demuestra identidad ni culpabilidad.'
  ],
  terminal:'TERMINAL · TRÁFICO DE JAGUAR',terminalFoot:'Investigación ficticia · conservar originales y procedencia de la traducción.',
  mapTitle:'RUTAS, PERSONAS Y SITIOS POR VERIFICAR',routeWarning:'Esquema ficticio. Las líneas no indican rutas reales de tráfico.',
  boardTitle:'RED DE INTERÉS · JAGUAR',boardFoot:'Nombres, idiomas y direcciones no son por sí solos prueba de delito.',
  reportTitle:'EXPEDIENTE AY-007 · JAGUAR',reportIntro:'Distingue las piezas incautadas, el posible abatimiento ilegal, nombres en mandarín y posibles lugares de procesamiento.',
  objectiveWinston:'Recibe el informe de Winston solicitado por la policía boliviana.',objectiveTerminal:'Revisa cuatro fuentes y valida la interpretación del mandarín.',objectiveMap:'Distingue el tramo documentado y un sitio por verificar.',objectiveBoard:'Examina la red y las lagunas de autoría y procedencia.',objectiveReport:'Entrega el expediente tras verificar lengua y geografía.',
  docClassification:'AY-007 · REGISTROS FICTICIOS / VALIDACIÓN',
  legendConfirmed:'DOCUMENTADO EN EL CASO FICTICIO',legendConfirmedText:'Incautación en un control inventado en Beni; peritaje separado documenta un jaguar muerto por disparo.',
  legendSuspected:'HIPÓTESIS POR VERIFICAR',legendSuspectedText:'Taller, intermediarios, destinatarios en mandarín y destino asiático sin vínculos criminales acreditados.',
  evidenceConfirmed:'Incautación y caza ilegal',evidenceObserved:'Se retuvieron ocho dientes, dos piezas de piel y fragmentos óseos; otro informe documenta un jaguar abatido. No se infiere el número de ejemplares de las partes.',
  evidenceOpen:'Nombres en mandarín',evidenceLead:'收件人：林海 y 收件人：陈伟 significan “Destinatario: Lin Hai” y “Destinatario: Chen Wei”. Sin identidad civil ni domicilio confirmados.',
  evidenceRoute:'Trayecto comprobado y destino alegado',evidenceRouteText:'Se documentó la interceptación local; una referencia a clientes extranjeros no demuestra una exportación completada.',
  evidenceGap:'Personas y taller para diligencias',evidenceGapText:'Tomás Valdez firmó un recibo y Ariana Ríos figura en una nota de almacén. El taller El Cedro es solo una pista para comprobación policial.',
  question1:'1. ¿Qué avalan el acta y el peritaje?',answers1:['Ocho colmillos demuestran la muerte de cuatro jaguares.','Se identificaron partes de jaguar y un informe separado registra un abatimiento, sin vínculo demostrado.','Los nombres chinos identifican a los cazadores.'],
  question2:'2. ¿Qué demuestran los mensajes en mandarín?',answers2:['Constan nombres de destinatarios, pero no se verificaron identidades ni entrega internacional.','Los destinatarios recibieron las pieles en Asia.','El idioma demuestra una red criminal extranjera.'],
  question3:'3. ¿Qué procede recomendar?',answers3:['Acusar públicamente a los destinatarios y el personal del almacén.','Dibujar una ruta de exportación acreditada sin documentos.','Verificar oficialmente el almacén y el taller, conservar el original y distinguir pruebas de hipótesis.'],
  locked:'Habla con Winston, revisa cuatro fuentes, verifica el mandarín, evalúa el mapa y consulta el tablero.',
  successToast:'Expediente presentado con hechos, hipótesis y diligencias diferenciados.',
  finalHeading:'Un nombre no es prueba. Una pista no es ruta.',
  finalBody:'Ayla entregó a la policía boliviana un expediente ficticio que separa los hechos registrados de las hipótesis sobre intermediarios, talleres y demanda exterior. Conservó las grafías y los límites de atribución.',
  decodeHeading:'VERIFICACIÓN DE MANDARÍN',decodePrompt:'¿Cuál es la lectura investigativa correcta?',
  decodeOptions:['Los textos prueban que Lin Hai y Chen Wei compraron las partes.','Figuran como destinatarios, pero identidad, entrega y participación no están verificadas.','El texto contiene una dirección completa y una ruta confirmada.'],
  decodeButton:'VALIDAR TRADUCCIÓN',decodeOk:'Traducción registrada sin atribuir identidad ni culpa.',decodeError:'Un nombre no confirma autoría ni entrega.',
  mapHeading:'BOLIVIA / MESA DE TRIAGE',mapIntro:'Los lugares operativos son inventados. Identifica el tramo documentado y un lugar para verificar.',
  routeQuestion:'¿Qué tramo está documentado?',routeOptions:[['','Seleccione'],['asia','Bolivia → Asia: exportación confirmada'],['seizure','Inspección local → incautación en control ficticio'],['warehouse','Taller → puerto extranjero: entrega confirmada']],
  zoneQuestion:'¿Qué sitio debe comprobar la policía?',zoneOptions:[['','Seleccione'],['market','Mercado asiático: procesado comprobado'],['warehouse','Taller El Cedro: pista documental, aún sin verificar'],['forest','Todo el bosque de Beni: zona de caza probada']],
  mapButton:'REGISTRAR EVALUACIÓN',mapSuccess:'Tramo probado y lugar hipotético diferenciados.',mapError:'Separe la incautación de hipótesis sobre exportación y talleres.',
  translationBadge:'ORIGINAL / IDENTIDAD NO VERIFICADA',targetLabel:'PERSONAS PARA VERIFICAR, NO CULPABLES',
  labels:['LAGUNA CLARA · INCAUTACIÓN FICTICIA','TALLER EL CEDRO · PISTA','DESTINO ASIÁTICO · ALEGADO'],
  statusVerified:'DOCUMENTADO',statusHypothesis:'POR VERIFICAR',
  sources:[
   {id:'AP-701',cat:'[O] ACTA FICTICIA',title:'Dientes, pieles y huesos retenidos',date:'BENI, BOLIVIA · SIMULACIÓN AY-007',body:'Un control ficticio llamado Laguna Clara registra ocho dientes, dos piezas de piel y fragmentos óseos. Tomás Valdez aparece como firmante de un recibo.',note:'HECHO DEL CASO: piezas incautadas, sin inferir el número de jaguares. Firmar un recibo no demuestra culpabilidad.'},
   {id:'PER-702',cat:'[T] PERITAJE',title:'Especie y posible caza ilegal',date:'INFORME SEPARADO · AY-007',body:'El ADN identificó las piezas como Panthera onca. Un cadáver de jaguar analizado por separado presenta heridas compatibles con disparo, comunicadas a la policía.',note:'IDENTIFICACIÓN: Panthera onca. No se acreditó vínculo entre el cadáver y las piezas retenidas.'},
   {id:'DOC-703',cat:'[O] NOTA COMERCIAL',title:'Firma del almacén y taller',date:'DOCUMENTO POR VERIFICAR · AY-007',body:'Una nota obtenida por la policía cita a Ariana Ríos como responsable de un almacén y menciona el “Taller El Cedro”. No están verificadas sus actividades ni los vínculos con los productos incautados.',note:'PISTA: posible lugar de almacenaje o procesado, requiere diligencia oficial; no hay prueba contra Ariana Ríos.'},
   {id:'ZH-704',cat:'[N] MENSAJE EN MANDARÍN',title:'Nombres escritos en chino',date:'COPIA CONSERVADA · AY-007',body:'Las notas muestran “收件人：林海；地址待确认” y “收件人：陈伟；地址待确认”. Traducción: “Destinatario: Lin Hai; dirección pendiente” y “Destinatario: Chen Wei; dirección pendiente”.',note:'PISTA: traducción provisional; sin identidad, dirección, envío a China ni participación en delito comprobados.'}
  ]
 }
};
function safe(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function copy(lang){return locales[lang]||locales.en;}
function renderEvidence(index,lang,state){
 const t=copy(lang);
 if(index===0)return '<div class="m7-evidence m7-seizure"><div class="m7-evidence-heading">'+safe(t.statusVerified)+' · <em>Panthera onca</em></div><div class="m7-evidence-tiles"><span><strong>08</strong> '+(lang==='pt'?'dentes':lang==='es'?'dientes':'teeth')+'</span><span><strong>02</strong> '+(lang==='pt'?'peças de couro':lang==='es'?'piezas de piel':'skin pieces')+'</span><span><strong>01</strong> '+(lang==='pt'?'registro de fragmentos':lang==='es'?'registro de fragmentos':'fragment record')+'</span></div></div>';
 if(index===1)return '<div class="m7-evidence m7-lab"><span class="m7-dna">DNA / <em>Panthera onca</em></span><div class="m7-separator"></div><p>'+(lang==='pt'?'LAUDO DE ESPÉCIE ≠ VÍNCULO COM ABATE':lang==='es'?'IDENTIFICACIÓN ≠ VÍNCULO CON ABATIMIENTO':'SPECIES ID ≠ PROOF OF LINKED POACHING')+'</p></div>';
 if(index===2)return '<div class="m7-evidence m7-warehouse"><h4>'+safe(t.targetLabel)+'</h4><div class="m7-people"><span>Tomás Valdez <small>'+(lang==='pt'?'recebimento':lang==='es'?'recibo':'receipt')+'</small></span><span>Ariana Ríos <small>'+(lang==='pt'?'nota de depósito':lang==='es'?'nota del almacén':'warehouse note')+'</small></span><span>El Cedro <small>'+safe(t.statusHypothesis)+'</small></span></div></div>';
 if(index===3)return '<div class="m7-evidence m7-linguistic '+(state?.m7Decoded?'m7-solved':'')+'"><div class="m7-evidence-heading">'+safe(t.decodeHeading)+'</div><div class="m7-hanzi" lang="zh-Hans"><p>收件人：林海；地址待确认</p><p>收件人：陈伟；地址待确认</p></div><span class="m7-caution">'+safe(t.translationBadge)+'</span><fieldset><legend>'+safe(t.decodePrompt)+'</legend>'+t.decodeOptions.map((x,i)=>'<label class="m7-answer"><input type="radio" name="m7-translation" value="'+i+'" '+(state?.m7Decoded&&i===1?'checked':'')+' '+(state?.m7Decoded?'disabled':'')+'><span>'+safe(x)+'</span></label>').join('')+'</fieldset><button type="button" class="primary-button" id="m7-translate-confirm" '+(state?.m7Decoded?'disabled':'')+'>'+safe(state?.m7Decoded?t.decodeOk:t.decodeButton)+'</button><p id="m7-translation-result" role="status">'+(state?.m7Decoded?safe(t.decodeOk):'')+'</p></div>';
 return '';
}
function renderMap(lang,state){
 const t=copy(lang),selectedRoute=state?.m7RouteChecked?'seizure':'',selectedZone=state?.m7ZoneChecked?'warehouse':'';
 function options(list,selected){return list.map(([v,n])=>'<option value="'+safe(v)+'" '+(v===selected?'selected':'')+'>'+safe(n)+'</option>').join('');}
 return '<section class="m7-map-workspace" id="m7-case-map"><header><span>AY-007 / GEOINT · '+(lang==='pt'?'SIMULAÇÃO':lang==='es'?'SIMULACIÓN':'SIMULATION')+'</span><h3>'+safe(t.mapHeading)+'</h3><p>'+safe(t.mapIntro)+'</p></header><div class="m7-route-display"><div class="m7-node m7-node-real"><small>'+safe(t.statusVerified)+'</small><strong>'+safe(t.labels[0])+'</strong></div><div class="m7-route-line"><span>······</span>?</div><div class="m7-node"><small>'+safe(t.statusHypothesis)+'</small><strong>'+safe(t.labels[1])+'</strong></div><div class="m7-route-line"><span>······</span>?</div><div class="m7-node"><small>'+safe(t.statusHypothesis)+'</small><strong>'+safe(t.labels[2])+'</strong></div></div><div class="m7-map-questions"><label>'+safe(t.routeQuestion)+'<select id="m7-route" '+(state?.m7RouteChecked?'disabled':'')+'>'+options(t.routeOptions,selectedRoute)+'</select></label><label>'+safe(t.zoneQuestion)+'<select id="m7-zone" '+(state?.m7ZoneChecked?'disabled':'')+'>'+options(t.zoneOptions,selectedZone)+'</select></label></div><div class="m7-map-result"><button type="button" class="primary-button" id="m7-map-check" '+(state?.m7RouteChecked&&state?.m7ZoneChecked?'disabled':'')+'>'+safe(t.mapButton)+'</button><span id="m7-map-feedback" role="status">'+(state?.m7RouteChecked&&state?.m7ZoneChecked?safe(t.mapSuccess):'')+'</span></div></section>';
}
function renderNetwork(lang,state){
 const t=copy(lang);
 return '<section class="m7-network"><h3>'+safe(t.targetLabel)+'</h3><div class="m7-network-grid"><div><strong>Tomás Valdez</strong><small>'+safe(t.statusHypothesis)+'</small></div><div><strong>Ariana Ríos</strong><small>'+safe(t.statusHypothesis)+'</small></div><div><strong>林海 / Lin Hai</strong><small>'+safe(t.statusHypothesis)+'</small></div><div><strong>陈伟 / Chen Wei</strong><small>'+safe(t.statusHypothesis)+'</small></div></div><p>'+safe(t.evidenceGapText)+'</p></section>';
}
function verifiedTranslation(choice){return Number(choice)===1;}
function verifiedMap(route,zone){return route==='seizure'&&zone==='warehouse';}
window.AYLAMissionSeven={locales,copy,answer:[1,0,2],renderEvidence,renderMap,renderNetwork,verifiedTranslation,verifiedMap};
})();
