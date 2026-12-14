/* AYLA / AY-008 — training case inspired by general international ant-trade intelligence methods.
   All characters, commercial names, accounts and case records here are invented.
   Public dates and geography within the story are authored exercise evidence, not real allegations.
   Never infer trafficking from travel, nationality, species marketing or payment alone. */
(function(){
'use strict';
const locales={
 "pt": {
  "missionTitle": "O Rastro das Colônias",
  "missionSubtitle": "Comércio internacional de formigas: viagens publicadas, redes sociais, anúncios arquivados e pagamentos sob autorização.",
  "mentorLines": [
   "Ayla, uma autoridade ambiental alemã solicitou apoio para verificar a origem de colônias de formigas oferecidas pela KolonieWelt. O proprietário, Konrad Falken, publica vídeos de expedições em diferentes países e mantém uma loja especializada. A suspeita de tráfico precisa ser confrontada com evidências, não com suposições.",
   "Cruze datas de publicação e de ocorrência, locais identificáveis nos vídeos, perfis sociais, versões históricas do catálogo e documentação financeira obtida por vias legais. A loja em Würzburg é um ponto comercial, não a origem biológica das espécies. Produza um relatório com hipóteses verificáveis e lacunas."
  ],
  "terminal": "TERMINAL · COMÉRCIO INTERNACIONAL DE FORMIGAS",
  "terminalFoot": "Preserve URL, data de publicação, captura histórica, autoria, proveniência e integridade de cada fonte.",
  "mapTitle": "GEOINT · VIAGENS, ORIGEM E COMÉRCIO",
  "routeWarning": "Locais mostrados nas publicações não demonstram coleta, exportação ou transporte de animais.",
  "boardTitle": "SOCMINT · REDE DE VÍNCULOS",
  "boardFoot": "Mesmo nome comercial em múltiplas plataformas sugere vínculo de contas, não prova uma transação ilícita.",
  "reportTitle": "DOSSIÊ AY-008 · RASTRO DAS COLÔNIAS",
  "reportIntro": "Triangule viagens, perfis, arquivos da loja e eventuais transações. Diferencie anúncio, compra, procedência, captura e remessa.",
  "objectiveWinston": "Receba a solicitação da autoridade alemã com Winston.",
  "objectiveTerminal": "Analise quatro fontes e valide SOCMINT, Wayback e limites dos dados financeiros.",
  "objectiveMap": "Diferencie locais visitados, ponto comercial e possível rota não comprovada.",
  "objectiveBoard": "Examine a rede pessoa–conta–viagem–espécie–anúncio.",
  "objectiveReport": "Envie o dossiê apenas após registrar as quatro verificações.",
  "docClassification": "AY-008 · INTEGRIDADE, CRONOLOGIA E PROVENIÊNCIA",
  "legendConfirmed": "PUBLICAÇÕES E REGISTROS DISPONÍVEIS",
  "legendConfirmedText": "Vídeos, perfis associados à marca, capturas arquivadas e resposta financeira com escopo limitado.",
  "legendSuspected": "CONEXÕES A VERIFICAR",
  "legendSuspectedText": "Coleta, origem dos exemplares, exportação, venda efetiva e legalidade dos documentos não foram demonstradas.",
  "evidenceConfirmed": "Presença pública em viagens",
  "evidenceObserved": "Vídeos publicados situam Falken no Pará, na Tailândia e na África do Sul. Datas de publicação não certificam quando o material foi filmado, nem comprovam coleta.",
  "evidenceOpen": "Perfis e plataforma de vendas",
  "evidenceLead": "O canal Falken Field Notes aponta para KolonieWelt; posts e identificadores semelhantes conectam perfis públicos. Não há imagem conclusiva de coleta ou transporte de colônias.",
  "evidenceRoute": "Anúncios recuperados via Wayback",
  "evidenceRouteText": "Capturas de 24/04/2025 e 29/07/2025 exibem anúncios de espécies relacionadas ao Brasil e à Tailândia. 'Origem direta' é uma alegação do comerciante, não certificação da proveniência.",
  "evidenceGap": "Pagamentos e documentos ausentes",
  "evidenceGapText": "Resposta de operadora obtida mediante autorização legal confirma pagamentos agregados à loja, sem discriminar espécies. Solicitar, se pertinente e autorizado, notas, licenças, registros aduaneiros e documentação de transporte.",
  "question1": "1. Qual vínculo é sustentado pelo cruzamento SOCMINT/Wayback?",
  "answers1": [
   "A publicação de vídeos prova captura ilegal das espécies anunciadas.",
   "Perfis se relacionam à loja e há anúncios arquivados após publicações de viagem, mas a origem dos animais continua aberta.",
   "A marca na vitrine comprova a entrada irregular na Alemanha."
  ],
  "question2": "2. Qual é a conclusão GEOINT correta?",
  "answers2": [
   "Locais de postagem e visitas podem ser mapeados; a loja alemã é ponto comercial, mas não há rota física comprovada para os animais.",
   "Belém → Würzburg é uma rota comprovada de todas as formigas anunciadas.",
   "A África do Sul confirma a procedência dos exemplares brasileiros."
  ],
  "question3": "3. Como usar a cooperação com a operadora de cartões?",
  "answers3": [
   "Solicitar dados pessoais sem fundamento, pois há anúncios na internet.",
   "Tratar uma liquidação financeira como prova de espécie, captura e exportação.",
   "Usar dados apenas com fundamento legal, escopo definido e minimização; conciliá-los com documentos fiscais, aduaneiros e de transporte antes de atribuir origem ou delito."
  ],
  "locked": "Fale com Winston, analise as quatro fontes, valide SOCMINT, Wayback e a triagem financeira, e complete GEOINT e o quadro.",
  "successToast": "Dossiê enviado com cronologia, fontes preservadas, hipóteses e diligências legais.",
  "finalHeading": "Um anúncio não é uma venda. Uma viagem não é uma rota de fauna.",
  "finalBody": "Ayla cruzou publicações, geolocalização contextual, perfis sociais, snapshots de catálogo e dados financeiros autorizados. O relatório identifica correlações temporais sem converter suspeitas em conclusões de tráfico. Recomenda verificações documentais sobre procedência, movimentação e licitude.",
  "statusVerified": "REGISTRO DISPONÍVEL",
  "statusHypothesis": "A VERIFICAR",
  "socHeading": "SOCMINT · VÍNCULO ENTRE CONTAS",
  "socPrompt": "O que os identificadores e links entre plataformas sustentam?",
  "socOptions": [
   "Os vídeos comprovam que Falken coletou as formigas vendidas.",
   "O canal, os perfis e a loja estão publicamente associados; coleta e venda específica não foram demonstradas.",
   "Uma geotag brasileira comprova a origem de todo o estoque."
  ],
  "socButton": "VALIDAR VÍNCULOS",
  "socDone": "VÍNCULOS VALIDADOS",
  "socOk": "Contas relacionadas; hipótese de fornecimento permanece não comprovada.",
  "socError": "Vínculo entre perfis não equivale a prova de captura.",
  "archiveHeading": "WAYBACK MACHINE · HISTÓRICO DO CATÁLOGO",
  "archivePrompt": "Qual inferência é permitida pelos snapshots?",
  "archiveOptions": [
   "Se o anúncio atual sumiu, o anterior jamais existiu.",
   "As páginas arquivadas registram ofertas em datas determinadas, sem comprovar origem, venda ou entrega.",
   "Um anúncio arquivado certifica exportação legal da colônia."
  ],
  "archiveButton": "VALIDAR ARQUIVO",
  "archiveDone": "ARQUIVO VALIDADO",
  "archiveOk": "Ofertas documentadas historicamente; proveniência ainda precisa de evidências independentes.",
  "archiveError": "Diferencie um anúncio preservado de captura, transação ou remessa.",
  "financeHeading": "COOPERAÇÃO FINANCEIRA · BASE LEGAL",
  "financePrompt": "Como interpretar o retorno da operadora?",
  "financeOptions": [
   "Um pagamento à loja prova tráfico de espécies do país visitado.",
   "Sem descrição de espécies, os pagamentos comprovam que todo o comércio é legal.",
   "Pagamentos autorizados podem confirmar operações comerciais; espécies, origem e transporte exigem outros documentos."
  ],
  "financeButton": "VALIDAR ANÁLISE",
  "financeDone": "ANÁLISE VALIDADA",
  "financeOk": "Escopo e limites da cooperação financeira registrados.",
  "financeError": "Uma transação não substitui prova de espécie, procedência ou crime.",
  "mapHeading": "TRIANGULAÇÃO ESPACIAL E TEMPORAL",
  "mapIntro": "Selecione a interpretação sustentada. Datas correspondem à publicação dos conteúdos, não necessariamente à filmagem ou à captura de animais.",
  "routeQuestion": "O que é geograficamente verificável?",
  "routeOptions": [
   [
    "",
    "Selecione"
   ],
   [
    "shipment",
    "Belém → Alemanha: exportação de formigas comprovada"
   ],
   [
    "presence",
    "O conteúdo indica presença nos locais divulgados, não rota da carga"
   ],
   [
    "all",
    "Todos os países visitados comprovam coleta"
   ]
  ],
  "zoneQuestion": "Como classificar Würzburg e os locais de vídeo?",
  "zoneOptions": [
   [
    "",
    "Selecione"
   ],
   [
    "origin",
    "A loja em Würzburg é a origem natural das colônias"
   ],
   [
    "commercial",
    "Würzburg é ponto comercial; vídeos identificam visitas, não extração"
   ],
   [
    "collection",
    "Toda a região de Chiang Mai é área de coleta confirmada"
   ]
  ],
  "mapButton": "REGISTRAR GEOINT",
  "mapSuccess": "Ponto comercial, presença pública e origem biológica foram diferenciados.",
  "mapError": "Não transforme postagem ou endereço de loja em rota de animais.",
  "labels": [
   "PARÁ · BRASIL / VÍDEO 12 MAR",
   "CHIANG MAI · TAILÂNDIA / 09 JUN",
   "WÜRZBURG · ALEMANHA / LOJA"
  ],
  "negativeControl": "África do Sul: conteúdo de viagem, sem anúncio correspondente neste conjunto.",
  "networkLabels": [
   "Konrad Falken",
   "Falken Field Notes",
   "KolonieWelt",
   "Operadora / resposta autorizada"
  ],
  "networkRoles": [
   "Pessoa em conteúdos públicos",
   "Canal de vídeos / perfis",
   "Catálogo e ponto comercial",
   "Dados agregados; sem espécie"
  ],
  "sources": [
   {
    "id": "VID-801",
    "cat": "[O] VÍDEOS PÚBLICOS",
    "title": "Expedições e datas publicadas",
    "date": "12 MAR · 09 JUN · 03 SET 2025",
    "body": "O canal 'Falken Field Notes', administrado por Konrad Falken, publicou materiais associados ao Pará (Brasil), Chiang Mai (Tailândia) e à África do Sul. Os vídeos mostram deslocamentos e ambientes naturais, mas não documentam captura, coleta ou transporte transfronteiriço de formigas. A data de filmagem não foi confirmada.",
    "note": "PRESERVAR: URL, autoria, título, timestamp do trecho, data de publicação e geolocalização contextual. Não confundir publicação com data da ocorrência."
   },
   {
    "id": "SOC-802",
    "cat": "[S] SOCMINT / IDENTIFICADORES",
    "title": "Canal, perfis e loja associados",
    "date": "13 MAR · 10 JUN 2025",
    "body": "O canal Falken Field Notes e o perfil público @koloniewelt.field vinculam a loja KolonieWelt e compartilham postagens de viagem. O comerciante descreve em legendas espécies como Atta laevigata e Polyrhachis dives. Nomes, links e legendas conectam as contas, mas não validam procedência ou comércio efetivo.",
    "note": "ASSOCIAÇÃO ENTRE CONTAS: conferível por links cruzados; geotag, descrição de espécies e publicações não provam coleta nem posse de colônias."
   },
   {
    "id": "WB-803",
    "cat": "[N] WAYBACK / CATÁLOGO",
    "title": "Duas ofertas históricas de colônias",
    "date": "24 ABR · 29 JUL 2025",
    "body": "Captura arquivada de 24/04/2025 apresenta Atta laevigata com alegação 'Brasilien / Direkte Herkunft'. Outra, de 29/07/2025, anuncia Polyrhachis dives e indica Tailândia. A loja está situada em Würzburg, Alemanha. Em página mais recente, uma oferta não está disponível; isso não demonstra que houve venda.",
    "note": "HISTÓRICO [N]: snapshots verificam texto, oferta e data arquivada. A origem alegada requer documentação e cadeia de custódia."
   },
   {
    "id": "FIN-804",
    "cat": "[T] OPERADORA / RESPOSTA FORMAL",
    "title": "Transações com escopo limitado",
    "date": "REQUISIÇÃO AUTORIZADA · 2025",
    "body": "Em resposta a requisição formal com base legal e autorização competente, a operadora apresenta pagamentos consolidados associados à KolonieWelt no período das ofertas. Os dados recebidos não contêm espécie, comprador identificado, remessa, local de captura nem documentos de importação. Não foi feita consulta indiscriminada a cartões pessoais.",
    "note": "CONCLUSÃO [T]: vínculo comercial genérico é complementar. Necessária análise proporcional, restrita ao escopo autorizado, com documentação fiscal, transporte, permissões e cadeia de custódia."
   }
  ]
 },
 "en": {
  "missionTitle": "Trail of the Colonies",
  "missionSubtitle": "International ant commerce: travel videos, social profiles, archived listings and lawfully obtained payment records.",
  "mentorLines": [
   "Ayla, a German environmental authority asked the Agency to assess the origin of ant colonies offered by KolonieWelt. Its owner, Konrad Falken, films international field trips and runs a specialist online shop. We must test possible trafficking allegations against evidence, not assumptions.",
   "Cross-reference publication dates, identifiable locations, social profiles, historic catalog snapshots and financial records obtained through lawful cooperation. The Würzburg shop is a commercial location, not the species' biological origin. Report what is demonstrated and what needs verification."
  ],
  "terminal": "TERMINAL · INTERNATIONAL ANT TRADE",
  "terminalFoot": "Preserve URLs, publication dates, archived captures, authorship, provenance and evidence integrity.",
  "mapTitle": "GEOINT · TRAVEL, ORIGIN AND TRADE",
  "routeWarning": "Places in public posts do not prove collecting, exporting or transporting any animals.",
  "boardTitle": "SOCMINT · ASSOCIATION NETWORK",
  "boardFoot": "Shared brand names and links connect accounts, not necessarily criminal conduct.",
  "reportTitle": "AY-008 DOSSIER · TRAIL OF THE COLONIES",
  "reportIntro": "Correlate travel, accounts, web archives and payments. Keep an advertisement separate from a sale, origin, collection and delivery.",
  "objectiveWinston": "Receive the German authority's request from Winston.",
  "objectiveTerminal": "Examine four sources and validate SOCMINT, Wayback and financial limitations.",
  "objectiveMap": "Separate visited places, the shop and unverified routes.",
  "objectiveBoard": "Review person–account–trip–species–listing connections.",
  "objectiveReport": "Submit the dossier once all four checks are recorded.",
  "docClassification": "AY-008 · CHRONOLOGY, INTEGRITY AND PROVENANCE",
  "legendConfirmed": "AVAILABLE RECORDS",
  "legendConfirmedText": "Public videos, linked social profiles, archived offers and a limited formal financial response.",
  "legendSuspected": "REQUIRES VERIFICATION",
  "legendSuspectedText": "Collection, biological origin, export, completed sale and legality of documents remain unverified.",
  "evidenceConfirmed": "Public travel appearances",
  "evidenceObserved": "Published videos place Falken in Pará, Thailand and South Africa. Upload dates do not prove filming dates or specimen collection.",
  "evidenceOpen": "Linked accounts and shop",
  "evidenceLead": "Falken Field Notes links to KolonieWelt; shared identifiers connect public profiles. There is no conclusive record of collecting or transporting colonies.",
  "evidenceRoute": "Listings recovered with Wayback",
  "evidenceRouteText": "Snapshots dated 24 April and 29 July 2025 show ant offers linked by their descriptions to Brazil and Thailand. 'Direct origin' is a seller's claim, not independent provenance verification.",
  "evidenceGap": "Payments and missing documents",
  "evidenceGapText": "A lawfully obtained provider response confirms aggregated payments to the shop but does not identify species. Where necessary and legally authorized, seek invoices, permits, customs declarations and shipping documents.",
  "question1": "1. Which SOCMINT/Wayback link is supported?",
  "answers1": [
   "Travel videos prove illegal collection of listed ants.",
   "Public accounts link to the shop and archived listings follow travel publications, but specimen origin is not established.",
   "A store name proves unlawful entry into Germany."
  ],
  "question2": "2. Which GEOINT assessment is defensible?",
  "answers2": [
   "Map public appearances and the German shop; no physical transport route for specimens has been established.",
   "Belém to Würzburg is a confirmed route for every ant listing.",
   "A South Africa trip verifies the origin of Brazilian specimens."
  ],
  "question3": "3. How may credit-card provider cooperation be used?",
  "answers3": [
   "Request personal data without legal basis because the shop is online.",
   "Treat a payment settlement as proof of species, capture and export.",
   "Use data only under proper legal authority and scope; corroborate with invoices, customs and transport records before attributing origin or crime."
  ],
  "locked": "Speak to Winston, examine all four records, validate SOCMINT, Wayback and financial interpretation, then complete GEOINT and network review.",
  "successToast": "Dossier submitted with chronology, preserved sources, hypotheses and lawful follow-up.",
  "finalHeading": "A listing is not a sale. A journey is not a wildlife route.",
  "finalBody": "Ayla correlated public posts, contextual geolocation, social identities, archived catalog pages and lawfully provided financial data. The dossier reports chronological links without treating suspicion as trafficking proof. It identifies records still needed to verify origin and cross-border movement.",
  "statusVerified": "AVAILABLE RECORD",
  "statusHypothesis": "TO VERIFY",
  "socHeading": "SOCMINT · ACCOUNT LINKS",
  "socPrompt": "What do cross-platform links and usernames demonstrate?",
  "socOptions": [
   "Videos prove Falken collected every listed ant.",
   "The channel, profiles and store are publicly connected; collection and individual sales remain unproven.",
   "A Brazilian geotag proves the origin of the whole inventory."
  ],
  "socButton": "VERIFY ACCOUNT LINKS",
  "socDone": "LINKS VERIFIED",
  "socOk": "Connected public accounts, with source of specimens unproven.",
  "socError": "Linked accounts are not proof of collection.",
  "archiveHeading": "WAYBACK MACHINE · CATALOG HISTORY",
  "archivePrompt": "What can be concluded from the snapshots?",
  "archiveOptions": [
   "A removed current listing never existed.",
   "Archived pages establish dated offers, not collection, origin, sales or delivery.",
   "An archived listing certifies lawful export."
  ],
  "archiveButton": "VERIFY ARCHIVE",
  "archiveDone": "ARCHIVE VERIFIED",
  "archiveOk": "Dated offers preserved; independent origin evidence is still needed.",
  "archiveError": "An archived offer is not proof of a shipment.",
  "financeHeading": "FINANCIAL COOPERATION · LEGAL BASIS",
  "financePrompt": "How should the provider's response be interpreted?",
  "financeOptions": [
   "A payment to the shop proves trafficking from a visited country.",
   "Payments without item details prove all trade is legal.",
   "Authorized payments can establish commerce, but species and routes require separate documents."
  ],
  "financeButton": "VERIFY FINANCIAL FINDING",
  "financeDone": "FINDING VERIFIED",
  "financeOk": "Lawful scope and financial limitations recorded.",
  "financeError": "A settlement is not species, origin or crime evidence.",
  "mapHeading": "SPATIAL AND TEMPORAL TRIANGULATION",
  "mapIntro": "Select the supported interpretation. Dates shown are publication dates, not verified filming or collection dates.",
  "routeQuestion": "What does the geography support?",
  "routeOptions": [
   [
    "",
    "Choose"
   ],
   [
    "shipment",
    "Belém → Germany: confirmed ant shipment"
   ],
   [
    "presence",
    "Posts indicate visits, not transport of colonies"
   ],
   [
    "all",
    "Every visited country proves collection"
   ]
  ],
  "zoneQuestion": "How should Würzburg and video locations be classified?",
  "zoneOptions": [
   [
    "",
    "Choose"
   ],
   [
    "origin",
    "Würzburg is the natural origin of the ant colonies"
   ],
   [
    "commercial",
    "Würzburg is a shop; video places indicate visits, not extraction"
   ],
   [
    "collection",
    "All Chiang Mai is a confirmed collection area"
   ]
  ],
  "mapButton": "RECORD GEOINT",
  "mapSuccess": "Shop location, public presence and biological origin separated.",
  "mapError": "Do not turn posts or a shop location into a wildlife route.",
  "labels": [
   "PARÁ · BRAZIL / 12 MAR VIDEO",
   "CHIANG MAI · THAILAND / 09 JUN",
   "WÜRZBURG · GERMANY / SHOP"
  ],
  "negativeControl": "South Africa: travel footage with no matching listing in the reviewed sample.",
  "networkLabels": [
   "Konrad Falken",
   "Falken Field Notes",
   "KolonieWelt",
   "Provider / lawful response"
  ],
  "networkRoles": [
   "Person in public media",
   "Video channel and profiles",
   "Catalog and retail site",
   "Aggregated figures; no species"
  ],
  "sources": [
   {
    "id": "VID-801",
    "cat": "[O] PUBLIC VIDEOS",
    "title": "Expedition videos and publication dates",
    "date": "12 MAR · 09 JUN · 03 SEP 2025",
    "body": "Konrad Falken's Falken Field Notes channel published travel videos associated with Pará (Brazil), Chiang Mai (Thailand) and South Africa. They show travel and environments, not the collection or cross-border movement of ants. Filming dates are unverified.",
    "note": "PRESERVE: URL, owner, title, clip timestamp, publication date and contextual geolocation. Publication is not the occurrence date."
   },
   {
    "id": "SOC-802",
    "cat": "[S] SOCMINT / IDENTIFIERS",
    "title": "Shared profiles and commercial links",
    "date": "13 MAR · 10 JUN 2025",
    "body": "Falken Field Notes and the public @koloniewelt.field account link back to the KolonieWelt shop and share expedition posts. Captions refer to Atta laevigata and Polyrhachis dives. Shared identities connect accounts, not proof of animal source or completed sale.",
    "note": "ACCOUNT LINK: public cross-links are checkable. A geotag or species caption does not establish capture or possession."
   },
   {
    "id": "WB-803",
    "cat": "[N] WAYBACK / SHOP",
    "title": "Two historical ant listings",
    "date": "24 APR · 29 JUL 2025",
    "body": "The 24 April 2025 archived page offers Atta laevigata with 'Brasilien / Direkte Herkunft'; another dated 29 July offers Polyrhachis dives with Thailand in the description. KolonieWelt operates from Würzburg, Germany. A later unavailable listing does not prove a prior sale.",
    "note": "ARCHIVE: confirms what an offer said and when it was captured, not legal origin or delivery."
   },
   {
    "id": "FIN-804",
    "cat": "[T] PROVIDER / FORMAL RESPONSE",
    "title": "Legally scoped payment records",
    "date": "AUTHORIZED REQUEST · 2025",
    "body": "Under a lawful, authorized request, a payment provider returned aggregated settlements to KolonieWelt around the listing periods. The response does not identify ant species, buyers, specimens, import records or origin. No indiscriminate search of personal card accounts occurred.",
    "note": "FINANCIAL ASSESSMENT: payments are corroborative only; evaluate invoices, permits, customs and custody records proportionately."
   }
  ]
 },
 "es": {
  "missionTitle": "El Rastro de las Colonias",
  "missionSubtitle": "Comercio internacional de hormigas: viajes, perfiles sociales, anuncios archivados y pagos obtenidos legalmente.",
  "mentorLines": [
   "Ayla, una autoridad ambiental alemana pidió evaluar el origen de colonias anunciadas por KolonieWelt. Su propietario, Konrad Falken, publica viajes internacionales y opera una tienda especializada. Debemos contrastar cualquier sospecha de tráfico con pruebas y no con suposiciones.",
   "Cruza fechas de publicación, lugares identificables, perfiles sociales, versiones históricas del catálogo y datos financieros recibidos por vías legales. La tienda de Würzburg es un punto comercial, no el origen biológico de las especies. Entrega un informe con hechos y vacíos."
  ],
  "terminal": "TERMINAL · COMERCIO INTERNACIONAL DE HORMIGAS",
  "terminalFoot": "Conserva URL, fecha publicada, copia archivada, autoría, procedencia e integridad de las fuentes.",
  "mapTitle": "GEOINT · VIAJES, ORIGEN Y COMERCIO",
  "routeWarning": "Los lugares de las publicaciones no prueban captura, exportación o transporte de animales.",
  "boardTitle": "SOCMINT · RED DE ASOCIACIONES",
  "boardFoot": "Compartir marca y enlaces relaciona cuentas, pero no demuestra un delito.",
  "reportTitle": "EXPEDIENTE AY-008 · RASTRO DE LAS COLONIAS",
  "reportIntro": "Cruza viajes, cuentas, archivos web y pagos. No confundas anuncio, venta, procedencia, captura y envío.",
  "objectiveWinston": "Recibe de Winston la solicitud alemana.",
  "objectiveTerminal": "Examina cuatro fuentes y valida SOCMINT, Wayback y límites financieros.",
  "objectiveMap": "Distingue visitas, punto comercial y rutas hipotéticas.",
  "objectiveBoard": "Revisa persona–cuenta–viaje–especie–anuncio.",
  "objectiveReport": "Entrega el expediente tras registrar cuatro verificaciones.",
  "docClassification": "AY-008 · CRONOLOGÍA, INTEGRIDAD Y PROCEDENCIA",
  "legendConfirmed": "REGISTROS DISPONIBLES",
  "legendConfirmedText": "Vídeos públicos, perfiles vinculados, ofertas archivadas y respuesta financiera formal limitada.",
  "legendSuspected": "POR VERIFICAR",
  "legendSuspectedText": "Captura, origen biológico, exportación, venta efectiva y legalidad documental no demostradas.",
  "evidenceConfirmed": "Viajes publicados",
  "evidenceObserved": "Los vídeos sitúan públicamente a Falken en Pará, Tailandia y Sudáfrica. Publicación no demuestra fecha de filmación ni recolección.",
  "evidenceOpen": "Perfiles y tienda",
  "evidenceLead": "Falken Field Notes enlaza KolonieWelt; identificadores comunes conectan perfiles. No hay prueba concluyente de captura o transporte de colonias.",
  "evidenceRoute": "Ofertas recuperadas con Wayback",
  "evidenceRouteText": "Las capturas de 24/04 y 29/07/2025 muestran anuncios asociados a Brasil y Tailandia. 'Origen directo' es una declaración comercial, no una certificación independiente.",
  "evidenceGap": "Pagos y documentos pendientes",
  "evidenceGapText": "La operadora, consultada con autorización, confirma pagos agregados a la tienda, sin identificar especies. Se requieren, cuando proceda, facturas, licencias, documentos de aduana y transporte.",
  "question1": "1. ¿Qué relación respalda SOCMINT/Wayback?",
  "answers1": [
   "Los vídeos prueban recolección ilegal de las especies anunciadas.",
   "Las cuentas se vinculan con la tienda y las ofertas archivadas son posteriores a los viajes publicados, pero no prueban origen.",
   "El nombre de la tienda demuestra entrada ilegal en Alemania."
  ],
  "question2": "2. ¿Qué conclusión GEOINT es correcta?",
  "answers2": [
   "Se pueden mapear apariciones y el comercio alemán, pero ninguna ruta física de las hormigas está comprobada.",
   "Belém → Würzburg es una ruta confirmada para todas las especies.",
   "Sudáfrica confirma el origen de las colonias brasileñas."
  ],
  "question3": "3. ¿Cómo utilizar datos de una operadora de tarjetas?",
  "answers3": [
   "Solicitar datos personales sin fundamento porque existen anuncios.",
   "Interpretar un pago como prueba de especie, captura y exportación.",
   "Utilizar información con autorización, alcance delimitado y minimización; cruzarla con facturas, aduanas y transporte antes de atribuir delito."
  ],
  "locked": "Habla con Winston, revisa las cuatro fuentes, valida SOCMINT, Wayback y datos financieros, y completa GEOINT y la red.",
  "successToast": "Expediente enviado con cronología, fuentes, hipótesis y diligencias legales.",
  "finalHeading": "Un anuncio no es una venta. Un viaje no es una ruta de fauna.",
  "finalBody": "Ayla relacionó publicaciones, geolocalizaciones contextualizadas, perfiles, anuncios archivados y datos financieros obtenidos legalmente. El informe evita convertir correlaciones en prueba de tráfico y detalla las verificaciones necesarias.",
  "statusVerified": "REGISTRO DISPONIBLE",
  "statusHypothesis": "POR VERIFICAR",
  "socHeading": "SOCMINT · VÍNCULOS ENTRE CUENTAS",
  "socPrompt": "¿Qué permiten inferir los enlaces entre plataformas?",
  "socOptions": [
   "Los vídeos prueban que Falken recogió todas las hormigas anunciadas.",
   "El canal, los perfiles y la tienda se relacionan públicamente; captura y ventas individuales no probadas.",
   "Una etiqueta geográfica brasileña certifica todo el inventario."
  ],
  "socButton": "VALIDAR VÍNCULOS",
  "socDone": "VÍNCULOS VALIDADOS",
  "socOk": "Cuentas vinculadas, procedencia aún sin demostrar.",
  "socError": "Relación entre cuentas no equivale a prueba de captura.",
  "archiveHeading": "WAYBACK MACHINE · HISTORIAL DEL CATÁLOGO",
  "archivePrompt": "¿Qué permiten concluir las capturas históricas?",
  "archiveOptions": [
   "Si ya no hay anuncio, nunca existió.",
   "Las páginas archivadas muestran ofertas en fechas específicas; no demuestran origen, venta ni entrega.",
   "El archivo certifica una exportación legal."
  ],
  "archiveButton": "VALIDAR ARCHIVO",
  "archiveDone": "ARCHIVO VALIDADO",
  "archiveOk": "Ofertas fechadas conservadas; origen pendiente de verificación.",
  "archiveError": "Una oferta archivada no comprueba un envío.",
  "financeHeading": "COOPERACIÓN FINANCIERA · BASE LEGAL",
  "financePrompt": "¿Cómo interpretar la respuesta de la operadora?",
  "financeOptions": [
   "Un pago a la tienda prueba tráfico desde el país visitado.",
   "Los pagos sin especies demuestran que todo el comercio es legal.",
   "Los pagos autorizados confirman operaciones comerciales, pero no especie, origen ni transporte."
  ],
  "financeButton": "VALIDAR ANÁLISIS",
  "financeDone": "ANÁLISIS VALIDADO",
  "financeOk": "Alcance legal y límites registrados.",
  "financeError": "Un pago no demuestra especie, origen o delito.",
  "mapHeading": "TRIANGULACIÓN ESPACIAL Y TEMPORAL",
  "mapIntro": "Las fechas son de publicación, no necesariamente de grabación o captura de animales.",
  "routeQuestion": "¿Qué está geográficamente sustentado?",
  "routeOptions": [
   [
    "",
    "Seleccione"
   ],
   [
    "shipment",
    "Belém → Alemania: exportación comprobada"
   ],
   [
    "presence",
    "Las publicaciones indican visitas, no transporte de colonias"
   ],
   [
    "all",
    "Todos los viajes prueban recolección"
   ]
  ],
  "zoneQuestion": "¿Cómo clasificar Würzburg y los lugares de vídeo?",
  "zoneOptions": [
   [
    "",
    "Seleccione"
   ],
   [
    "origin",
    "Würzburg es el origen natural de las colonias"
   ],
   [
    "commercial",
    "Würzburg es tienda; los vídeos señalan visitas, no extracción"
   ],
   [
    "collection",
    "Toda Chiang Mai es una zona de captura demostrada"
   ]
  ],
  "mapButton": "REGISTRAR GEOINT",
  "mapSuccess": "Lugar comercial, presencia pública y origen biológico diferenciados.",
  "mapError": "No conviertas visitas o tiendas en rutas de fauna.",
  "labels": [
   "PARÁ · BRASIL / VÍDEO 12 MAR",
   "CHIANG MAI · TAILANDIA / 09 JUN",
   "WÜRZBURG · ALEMANIA / TIENDA"
  ],
  "negativeControl": "Sudáfrica: vídeo de viaje sin anuncio relacionado en la muestra.",
  "networkLabels": [
   "Konrad Falken",
   "Falken Field Notes",
   "KolonieWelt",
   "Operadora / respuesta legal"
  ],
  "networkRoles": [
   "Persona en publicaciones",
   "Canal y perfiles",
   "Catálogo y tienda",
   "Datos agregados; sin especies"
  ],
  "sources": [
   {
    "id": "VID-801",
    "cat": "[O] VÍDEOS PÚBLICOS",
    "title": "Expediciones y fechas publicadas",
    "date": "12 MAR · 09 JUN · 03 SEP 2025",
    "body": "El canal Falken Field Notes publicó vídeos asociados con Pará (Brasil), Chiang Mai (Tailandia) y Sudáfrica. Muestran viajes y paisajes, no la captura o exportación de hormigas. No se confirmó cuándo se grabaron.",
    "note": "CONSERVAR: URL, autor, título, momento del vídeo, publicación y contexto geográfico. Publicación no es fecha de ocurrencia."
   },
   {
    "id": "SOC-802",
    "cat": "[S] SOCMINT / IDENTIFICADORES",
    "title": "Perfiles y enlaces comerciales",
    "date": "13 MAR · 10 JUN 2025",
    "body": "El canal Falken Field Notes y el perfil público @koloniewelt.field remiten a KolonieWelt y comparten expediciones. Las descripciones mencionan Atta laevigata y Polyrhachis dives. La relación entre cuentas no demuestra captura o venta.",
    "note": "ASOCIACIÓN: enlaces públicos verificables; etiquetas y menciones de especies no son prueba de procedencia."
   },
   {
    "id": "WB-803",
    "cat": "[N] WAYBACK / TIENDA",
    "title": "Dos ofertas históricas",
    "date": "24 ABR · 29 JUL 2025",
    "body": "La captura del 24/04/2025 muestra Atta laevigata con la frase 'Brasilien / Direkte Herkunft'; la del 29/07 muestra Polyrhachis dives y menciona Tailandia. La tienda de KolonieWelt está en Würzburg, Alemania. Una oferta ahora no disponible no prueba venta.",
    "note": "ARCHIVO: demuestra texto y fecha de una oferta, no origen legal ni entrega."
   },
   {
    "id": "FIN-804",
    "cat": "[T] OPERADORA / RESPUESTA FORMAL",
    "title": "Pagos bajo autorización legal",
    "date": "SOLICITUD AUTORIZADA · 2025",
    "body": "Mediante una solicitud formal y autorizada, la operadora entrega pagos consolidados relacionados con KolonieWelt en los periodos investigados. No identifica especies, clientes, ejemplares ni importaciones. No se consultaron tarjetas personales de manera indiscriminada.",
    "note": "EVALUACIÓN: los pagos son indicios complementarios; corroborar facturas, permisos, aduanas y cadena de custodia."
   }
  ]
 }
};

function safe(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));}
function copy(lang){return locales[lang]||locales.en;}
function formatScientific(v){return safe(v).replace(/\b(Atta laevigata|Polyrhachis dives)\b/g,'<em>$1</em>');}
function decisionPanel(prefix,lang,state,heading,prompt,choices,button,done,ok,complete,kind){
 const name='m8-'+kind,checked=!!state?.[complete];
 return '<div class="m8-evidence m8-linguistic m8-'+kind+'"><div class="m8-evidence-heading">'+safe(heading)+'</div>'+
 (kind==='archive'?'<div class="m8-hanzi m8-records"><p>24/04/2025 · <em>Atta laevigata</em> · Brasilien / Direkte Herkunft</p><p>29/07/2025 · <em>Polyrhachis dives</em> · Thailand</p></div>':
 kind==='finance'?'<div class="m8-hanzi m8-records"><p>AY-008/25 · '+safe(lang==='pt'?'REQUISIÇÃO FORMAL AUTORIZADA':lang==='es'?'SOLICITUD FORMAL AUTORIZADA':'AUTHORIZED FORMAL REQUEST')+'</p><p>'+safe(lang==='pt'?'LIQUIDAÇÕES AGREGADAS · ESPÉCIE NÃO INFORMADA':lang==='es'?'PAGOS AGRUPADOS · ESPECIE NO IDENTIFICADA':'AGGREGATED SETTLEMENTS · SPECIES UNAVAILABLE')+'</p></div>':'')+
 '<fieldset><legend>'+safe(prompt)+'</legend>'+choices.map((v,i)=>'<label class="m8-answer"><input type="radio" name="'+name+'" value="'+i+'" '+(checked&&i===(kind==='finance'?2:1)?'checked':'')+' '+(checked?'disabled':'')+'><span>'+safe(v)+'</span></label>').join('')+'</fieldset><button type="button" class="primary-button" id="'+name+'-confirm" '+(checked?'disabled':'')+'>'+safe(checked?done:button)+'</button><p id="'+name+'-feedback" role="status">'+(checked?safe(ok):'')+'</p></div>';
}
function renderEvidence(index,lang,state){
 const t=copy(lang);
 if(index===0)return '<div class="m8-evidence m8-seizure"><div class="m8-evidence-heading">VID-801 · '+safe(t.statusVerified)+'</div><div class="m8-evidence-tiles"><span><strong>12/03</strong>'+safe(lang==='pt'?'Pará · Brasil':lang==='es'?'Pará · Brasil':'Pará · Brazil')+'</span><span><strong>09/06</strong>'+safe(lang==='pt'?'Chiang Mai · Tailândia':lang==='es'?'Chiang Mai · Tailandia':'Chiang Mai · Thailand')+'</span><span><strong>03/09</strong>'+safe(lang==='pt'?'África do Sul':lang==='es'?'Sudáfrica':'South Africa')+'</span></div><p class="m8-caution">'+safe(lang==='pt'?'DATAS DE PUBLICAÇÃO ≠ DATAS DE COLETA':lang==='es'?'PUBLICACIÓN ≠ RECOLECCIÓN':'UPLOAD DATES ≠ COLLECTION DATES')+'</p></div>';
 if(index===1)return '<div class="m8-evidence m8-warehouse"><div class="m8-evidence-heading">'+safe(t.socHeading)+'</div><div class="m8-people"><span>Falken Field Notes<small>YouTube</small></span><span>@koloniewelt.field<small>SOCMINT</small></span><span>KolonieWelt<small>koloniewelt.example</small></span></div></div>'+decisionPanel('m8',lang,state,t.socHeading,t.socPrompt,t.socOptions,t.socButton,t.socDone,t.socOk,'m8SocChecked','soc');
 if(index===2)return decisionPanel('m8',lang,state,t.archiveHeading,t.archivePrompt,t.archiveOptions,t.archiveButton,t.archiveDone,t.archiveOk,'m8ArchiveChecked','archive');
 if(index===3)return decisionPanel('m8',lang,state,t.financeHeading,t.financePrompt,t.financeOptions,t.financeButton,t.financeDone,t.financeOk,'m8FinanceChecked','finance');
 return '';
}
function renderMap(lang,state){
 const t=copy(lang),ok=!!state?.m8GeoChecked;
 const list=(options,selected)=>options.map(([value,title])=>'<option value="'+safe(value)+'" '+(selected===value?'selected':'')+'>'+safe(title)+'</option>').join('');
 return '<section class="m8-map-workspace"><header><span>AY-008 / GEOINT · SOCMINT · WAYBACK</span><h3>'+safe(t.mapHeading)+'</h3><p>'+safe(t.mapIntro)+'</p></header><div class="m8-route-display">'+t.labels.map((s,i)=>'<div class="m8-node '+(i===2?'m8-node-real':'')+'"><small>'+safe(i===2?t.statusVerified:t.statusHypothesis)+'</small><strong>'+safe(s)+'</strong></div>'+(i<2?'<div class="m8-route-line"><span>···</span>?</div>':'')).join('')+'</div><p class="m8-caution">'+safe(t.negativeControl)+'</p><div class="m8-map-questions"><label>'+safe(t.routeQuestion)+'<select id="m8-route" '+(ok?'disabled':'')+'>'+list(t.routeOptions,ok?'presence':'')+'</select></label><label>'+safe(t.zoneQuestion)+'<select id="m8-zone" '+(ok?'disabled':'')+'>'+list(t.zoneOptions,ok?'commercial':'')+'</select></label></div><div class="m8-map-result"><button type="button" id="m8-map-check" class="primary-button" '+(ok?'disabled':'')+'>'+safe(t.mapButton)+'</button><span id="m8-map-feedback" role="status">'+(ok?safe(t.mapSuccess):'')+'</span></div></section>';
}
function renderNetwork(lang,state){
 const t=copy(lang);
 return '<section class="m8-network"><h3>'+safe(t.boardTitle)+'</h3><div class="m8-network-grid">'+t.networkLabels.map((n,i)=>'<div><strong>'+safe(n)+'</strong><small>'+safe(t.networkRoles[i])+'</small></div>').join('')+'</div><p>'+formatScientific(t.evidenceGapText)+'</p><p class="m8-caution">'+safe(t.negativeControl)+'</p></section>';
}
function verifiedSoc(v){return Number(v)===1;}
function verifiedArchive(v){return Number(v)===1;}
function verifiedFinance(v){return Number(v)===2;}
function verifiedMap(route,zone){return route==='presence'&&zone==='commercial';}
window.AYLAMissionEight={locales,copy,answer:[1,0,2],renderEvidence,renderMap,renderNetwork,formatScientific,verifiedSoc,verifiedArchive,verifiedFinance,verifiedMap};
})();
