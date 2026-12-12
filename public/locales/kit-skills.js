import { versionControl } from "./version-control.js";

// Translated procedure fields in the same order as playbooks.js. Source links are shared.
export const skillCopy = {
  "version-control": versionControl,
  "architecture": {
    "it": [
      "Progettare la modifica più semplice",
      "Prima di scegliere strumenti o cambiare la struttura del progetto.",
      "Leggi istruzioni, dipendenze, test e modifiche in corso. Segui la prima azione dall’ingresso al risultato e identifica chi controlla ogni dato. Su un progetto esistente esegui prima il flusso attuale. Identifica chi lo usa e i formati salvati. Conserva una prova ripetibile e i comportamenti da preservare.",
      "Rispetta le convenzioni. Separa le regole del prodotto da interfaccia e servizi esterni. Preferisci una pagina statica, un programma locale o un solo servizio finché un vincolo non richiede altro. Annota compromesso, costo, rischio e via di ritorno. Mantieni modifiche piccole, versionate e revisionabili. Preserva il lavoro altrui. Valuta separatamente ambiente di esecuzione, persistenza, rete e condivisione. Identifica il ruolo effettivo di ogni servizio. Salvare in locale non richiede di per sé API.",
      "Ripercorri l’azione. Un collaboratore deve poter partire da una copia pulita, seguire un comando o passo documentato e annullare la modifica senza perdere il lavoro esistente."
    ],
    "es": [
      "Diseñar el cambio mínimo",
      "Antes de elegir herramientas o cambiar la estructura del proyecto.",
      "Lee instrucciones, dependencias, pruebas y cambios pendientes. Sigue la primera acción y localiza al responsable de cada dato. En un proyecto existente ejecuta primero el flujo actual. Identifica quién lo usa y los formatos guardados. Conserva una prueba repetible y los comportamientos esperados.",
      "Respeta las convenciones. Separa reglas, interfaz y servicios externos. Prefiere una página estática, un programa local o un servicio hasta que una restricción exija más. Anota coste, riesgo, alternativa y reversión. Mantén cambios pequeños, versionados y revisables. Conserva el trabajo ajeno. Decide por separado ejecución, persistencia, red y uso compartido. Identifica la función real de cada servicio. Guardar en local por sí solo no exige una API.",
      "Repite la acción. Otra persona debe poder iniciar una copia limpia con un paso documentado y revertir el cambio sin perder trabajo."
    ],
    "pt-BR": [
      "Projetar a menor mudança útil",
      "Antes de escolher ferramentas ou mudar a estrutura do projeto.",
      "Leia instruções, dependências, testes e mudanças pendentes. Siga a primeira ação e identifique quem controla cada dado. Em um projeto existente execute o fluxo atual primeiro. Identifique quem o usa e os formatos salvos. Guarde um teste repetível e os comportamentos a preservar.",
      "Respeite as convenções. Separe regras, interface e serviços externos. Prefira uma página estática, um programa local ou um serviço até que um requisito exija mais. Registre custo, risco, alternativa e reversão. Faça mudanças pequenas, versionadas e revisáveis. Preserve o trabalho alheio. Decida separadamente execução, persistência, rede e compartilhamento. Identifique o papel real de cada serviço. Salvar localmente por si só não exige API.",
      "Repita a ação. Outra pessoa deve conseguir iniciar uma cópia limpa com uma etapa documentada e desfazer a alteração sem perder trabalho."
    ],
    "fr": [
      "Concevoir le changement minimal",
      "Avant de choisir les outils ou de modifier la structure du projet.",
      "Lis les consignes, dépendances, tests et changements en cours. Suis la première action et repère qui contrôle chaque donnée. Dans un projet existant exécute d’abord le parcours actuel. Identifie ses utilisateurs et les formats enregistrés. Garde un test reproductible et les comportements à préserver.",
      "Respecte les conventions. Sépare règles métier, interface et services externes. Préfère une page statique, un programme local ou un service tant qu’aucune contrainte n’exige plus. Note compromis, coût, risque et retour arrière. Garde des changements courts, versionnés et faciles à relire. Préserve le travail existant. Distingue exécution, stockage durable, réseau et partage. Vérifie le rôle réel de chaque service. Un stockage local seul ne requiert pas d’API.",
      "Refais le parcours. Une autre personne doit pouvoir démarrer une copie propre avec une étape documentée et annuler la modification sans perte."
    ]
  },
  "workflow": {
    "it": [
      "Prima azione utile",
      "Per trasformare un’idea vaga in un risultato osservabile.",
      "Descrivi una persona, un dato fittizio, un’azione e il risultato nelle sue parole. Indica un errore e una funzione da rinviare. Controlla verbi ed esclusioni prima di riusare un esempio. A un negozio possono bastare galleria e contatto. Chiarisci chi compie l’azione e cosa non deve mai succedere.",
      "Usa l’ingresso naturale della piattaforma scelta. Mostra un risultato utile con la minima infrastruttura. Per le modifiche definisci cosa deve restare al riavvio e cosa deve accadere al secondo tentativo.",
      "Parti da zero e prova anche l’eccezione. Per le scritture simula una conferma persa su una copia di prova. Dopo la ripetizione confronta lo stato con l’atteso. Registra i passi per il principiante."
    ],
    "es": [
      "Primera acción útil",
      "Para convertir una idea vaga en un resultado visible.",
      "Describe persona, dato ficticio, acción y resultado en sus palabras. Elige un error y algo aplazable. Comprueba verbos y exclusiones antes de reutilizar un ejemplo. Una tienda puede necesitar solo galería y contacto. Aclara quién actúa y qué no debe ocurrir.",
      "Usa la entrada natural de la plataforma con infraestructura mínima. Define qué sobrevive al reinicio y al segundo intento.",
      "Prueba desde cero y con errores. Para escrituras simula confirmación perdida en una copia. Compara el nuevo estado con el esperado. Anota los pasos para el principiante."
    ],
    "pt-BR": [
      "Primeira ação útil",
      "Para transformar uma ideia vaga em resultado visível.",
      "Descreva pessoa, dado fictício, ação e resultado nas palavras dela. Escolha um erro e algo adiável. Confira verbos e exclusões antes de reutilizar um exemplo. Uma loja pode precisar só de galeria e contato. Esclareça quem age e o que nunca deve ocorrer.",
      "Use a entrada natural da plataforma com infraestrutura mínima. Defina o que sobrevive ao reinício e à segunda tentativa.",
      "Teste do zero e com erros. Para gravações simule confirmação perdida numa cópia. Compare o novo estado com o esperado. Anote os passos para o iniciante."
    ],
    "fr": [
      "Première action utile",
      "Pour rendre une idée vague observable.",
      "Décris une personne, une donnée fictive, une action et le résultat dans ses mots. Choisis une erreur et un ajout à reporter. Vérifie verbes et exclusions avant de reprendre un exemple. Une boutique peut avoir besoin seulement d’une galerie et d’un contact. Précise qui agit et ce qui doit rester impossible.",
      "Utilise l’entrée naturelle de la plateforme avec le minimum d’infrastructure. Définis ce qui persiste au redémarrage et au second essai.",
      "Teste depuis zéro et avec erreur. Pour les écritures simule une confirmation perdue sur une copie. Compare le nouvel état aux attentes. Note les étapes pour le débutant."
    ]
  },
  "security": {
    "it": [
      "Sicurezza e confini di fiducia",
      "Prima di trattare input, credenziali o azioni private su qualsiasi piattaforma.",
      "Mappa dati protetti, attori, input esterni, operazioni privilegiate e confini di fiducia. Tratta file importati, risposte AI e testo esterno come dati non fidati.",
      "Nega per impostazione iniziale al livello fidato. Convalida tipo, dimensioni e campi. Codifica per la destinazione. Usa archivi sicuri per segreti, trasporto cifrato, privilegi minimi e ambienti distinti. Limita tentativi, dipendenze e log. Sul web con cookie verifica origine e protezione CSRF sulle modifiche. Usa cookie sicuri, CSP e cache privata.",
      "Verifica permessi e dinieghi per azione, incluso un altro proprietario. Esamina log ed eseguibili per escludere segreti. Controlla aggiornamenti, rotazione, uscita e cache. Registra i rischi residui prima del rilascio."
    ],
    "es": [
      "Seguridad y límites de confianza",
      "Antes de tratar entradas, credenciales u operaciones privadas en cualquier plataforma.",
      "Localiza datos protegidos, actores, entradas y privilegios. Trata archivos y respuestas de IA como datos no fiables.",
      "Deniega por defecto en la capa fiable. Valida tipo, tamaño y campos. Codifica para el destino. Protege secretos, cifra el transporte y separa entornos con privilegios mínimos. Limita intentos, dependencias y registros. En web con cookies revisa origen, CSRF, cookies seguras, CSP y caché privada.",
      "Comprueba permisos y denegaciones incluyendo otro propietario. Busca secretos en registros y artefactos. Revisa actualizaciones, rotación, cierre de sesión y caché. Registra riesgos pendientes."
    ],
    "pt-BR": [
      "Segurança e limites de confiança",
      "Antes de tratar entradas, credenciais ou ações privadas em qualquer plataforma.",
      "Mapeie dados protegidos, atores, entradas e privilégios. Trate arquivos e respostas de IA como dados não confiáveis.",
      "Negue por padrão na camada confiável. Valide tipo, tamanho e campos. Codifique para o destino. Proteja segredos, criptografe o transporte e separe ambientes com privilégios mínimos. Limite tentativas, dependências e registros. Na web com cookies confira origem, CSRF, cookies seguros, CSP e cache privado.",
      "Teste permissões e recusas com outro proprietário. Procure segredos em registros e artefatos. Confira atualizações, rotação, saída e cache. Registre riscos pendentes."
    ],
    "fr": [
      "Sécurité et limites de confiance",
      "Avant de traiter entrées, identifiants ou opérations privées sur toute plateforme.",
      "Recense données protégées, acteurs, entrées et privilèges. Traite fichiers et réponses IA comme données non fiables.",
      "Refuse par défaut dans la couche de confiance. Valide type, taille et champs. Encode selon la destination. Protège les secrets, chiffre le transport et sépare les environnements avec droits minimaux. Limite essais, dépendances et journaux. Sur le web avec cookies vérifie origine, CSRF, cookies sécurisés, CSP et cache privé.",
      "Teste autorisations et refus avec un autre propriétaire. Recherche les secrets dans journaux et livrables. Contrôle mises à jour, rotation, déconnexion et cache. Note les risques résiduels."
    ]
  },
  "experience": {
    "it": [
      "Usabilità e accessibilità",
      "Per un’attività rivolta alle persone su qualsiasi piattaforma.",
      "Individua azione principale, metodi di input, tecnologie assistive e schermi supportati.",
      "Usa semantica nativa, etichette chiare, focus prevedibile, contrasto leggibile e una via di recupero. Gestisci caricamento, assenza di dati, errore, successo e uso offline se pertinenti. Affianca testo al colore. Rendi evidente l’azione principale. Per pagine pubbliche controlla titolo, visibilità desiderata nelle ricerche, anteprima condivisa, orari e come il titolare aggiorna i testi.",
      "Completa e correggi il compito con tastiera e lettore di schermo dove disponibili. Sul web verifica zoom al 200% e 320 pixel CSS. Verifica il ritorno del focus nei menu e dialoghi presenti. Annota i dispositivi non provati. Per un contatto apri il secondo articolo da telefono. Senza inviare o chiamare, controlla il destinatario e, se previsto, l’articolo selezionato nella bozza."
    ],
    "es": [
      "Usabilidad y accesibilidad",
      "Para una tarea de usuario en cualquier plataforma.",
      "Identifica acción principal, métodos de entrada, ayudas y pantallas compatibles.",
      "Usa semántica nativa, etiquetas claras, foco predecible, contraste y recuperación. Contempla carga, vacío, error, éxito y uso sin conexión si procede. Acompaña el color con texto. Destaca la acción principal. En páginas públicas comprueba título, visibilidad deseada en búsquedas, vista al compartir, horarios y cómo actualiza el contenido el responsable.",
      "Completa y corrige con teclado y lector de pantalla cuando sea posible. En web prueba zoom al 200% y 320 píxeles CSS. Comprueba el foco de menús y diálogos existentes. Anota dispositivos pendientes. Para un contacto abre el segundo artículo en el móvil. Sin enviar ni llamar verifica el destinatario y, si corresponde, el artículo elegido en el borrador."
    ],
    "pt-BR": [
      "Usabilidade e acessibilidade",
      "Para uma tarefa de usuário em qualquer plataforma.",
      "Identifique ação principal, métodos de entrada, tecnologias assistivas e telas compatíveis.",
      "Use semântica nativa, rótulos claros, foco previsível, contraste e recuperação. Inclua carregamento, vazio, erro, sucesso e uso offline se necessário. Combine cor e texto. Destaque a ação principal. Em páginas públicas confira título, visibilidade desejada na busca, prévia ao compartilhar, horários e como o responsável atualiza o conteúdo.",
      "Conclua e corrija com teclado e leitor de tela quando possível. Na web teste zoom de 200% e 320 pixels CSS. Confira o foco de menus e diálogos existentes. Anote dispositivos pendentes. Para um contato abra o segundo item no celular. Sem enviar nem ligar confira o destinatário e, se aplicável, o item selecionado no rascunho."
    ],
    "fr": [
      "Ergonomie et accessibilité",
      "Pour un parcours utilisateur sur toute plateforme.",
      "Identifie action principale, modes de saisie, aides techniques et écrans pris en charge.",
      "Utilise sémantique native, libellés clairs, focus prévisible, contraste et récupération. Prévois chargement, vide, erreur, succès et usage hors ligne si pertinent. Complète les couleurs par du texte. Mets en évidence l’action principale. Sur les pages publiques vérifie titre, visibilité souhaitée dans les recherches, aperçu du partage, horaires et mise à jour par le responsable.",
      "Termine et corrige avec clavier et lecteur d’écran si possible. Sur le web teste zoom à 200% et 320 pixels CSS. Vérifie le retour du focus des menus et dialogues présents. Note les appareils non testés. Pour un contact ouvre le deuxième article sur mobile. Sans envoyer ni appeler vérifie la destination et, le cas échéant, l’article choisi dans le brouillon."
    ]
  },
  "testing": {
    "it": [
      "Test di regressione ed evidenze",
      "Per una nuova funzione, un difetto o una riorganizzazione del codice.",
      "Trova il comando di test e lo stato iniziale. Definisci ingresso, atteso e un’eccezione prima della modifica. Per un difetto riproducilo prima su una copia di prova. Conserva il primo errore. Riduci l’esempio e individua il primo scostamento dall’ultima versione funzionante. Se non riesci a riprodurlo, indica quali prove mancano.",
      "Prova le regole in isolamento, dati e permessi attraverso il vero punto di accesso, poi un percorso completo. Automatizza gli errori ricorrenti. Isola tempo, dati ed effetti esterni. Esegui i test interessati, i controlli statici e la verifica finale del progetto quando pertinente. Correggi la causa con una modifica reversibile. Ricontrolla le funzioni collegate. Segnala le simulazioni. Un’anteprima simulata non dimostra persistenza, concorrenza o applicazione reale dei permessi.",
      "In VERIFICATION.md registra versione, ambiente, comandi, esito osservato e casi non provati. Il test di regressione deve rilevare il difetto originale e passare dopo la correzione. Conserva l’atteso."
    ],
    "es": [
      "Pruebas de regresión y evidencias",
      "Para funciones nuevas, errores o refactorización.",
      "Identifica el comando de prueba y el estado inicial. Define entrada, resultado esperado y una excepción. Reproduce el fallo en una copia de prueba. Conserva el primer fallo. Reduce el ejemplo y localiza la primera diferencia con la última versión funcional. Si no se reproduce, indica qué evidencia falta.",
      "Prueba reglas aisladas, datos y permisos en el acceso real y luego un recorrido completo. Automatiza fallos recurrentes. Aísla tiempo, datos y efectos externos. Ejecuta las pruebas afectadas, análisis estático y la verificación de entrega pertinente. Corrige la causa con un cambio reversible. Revisa funciones relacionadas. Señala las simulaciones. Una vista simulada no demuestra persistencia, concurrencia ni permisos efectivos.",
      "En VERIFICATION.md registra versión, entorno, comandos, resultado observado y casos pendientes. La prueba debe detectar el fallo original y pasar tras la corrección. Conserva lo esperado."
    ],
    "pt-BR": [
      "Testes de regressão e evidências",
      "Para novas funções, defeitos ou refatoração.",
      "Identifique o comando de teste e o estado inicial. Defina entrada, resultado esperado e uma exceção. Reproduza a falha em uma cópia de teste. Guarde a primeira falha. Reduza o exemplo e localize a primeira divergência da última versão funcional. Se não conseguir reproduzir, indique o que falta observar.",
      "Teste regras isoladas, dados e permissões no acesso real e depois um fluxo completo. Automatize falhas recorrentes. Isole tempo, dados e efeitos externos. Execute testes afetados, análise estática e a verificação de entrega pertinente. Corrija a causa com uma mudança reversível. Confira funções relacionadas. Identifique as simulações. Uma prévia simulada não comprova persistência, concorrência nem permissões reais.",
      "Em VERIFICATION.md registre versão, ambiente, comandos, resultado observado e casos pendentes. O teste deve detectar a falha original e passar após a correção. Preserve o esperado."
    ],
    "fr": [
      "Tests de régression et preuves",
      "Pour une nouvelle fonction, un défaut ou une refonte.",
      "Identifie la commande de test et l’état initial. Définis entrée, résultat attendu et exception. Reproduis le défaut dans une copie de test. Conserve le premier échec. Réduis le cas et trouve le premier écart avec la dernière version fonctionnelle. Si le problème ne se reproduit pas, précise ce qui manque.",
      "Teste les règles seules, les données et permissions au point d’accès réel puis un parcours complet. Automatise les erreurs récurrentes. Isole temps, données et effets externes. Lance les tests concernés, les contrôles statiques et la vérification de livraison adaptée. Corrige la cause avec un changement réversible. Revérifie les fonctions liées. Signale les simulations. Un aperçu simulé ne prouve ni persistance, ni concurrence, ni droits effectifs.",
      "Dans VERIFICATION.md note version, environnement, commandes, observations et cas non testés. Le test doit détecter le défaut initial et réussir après correction. Conserve le résultat attendu."
    ]
  },
  "performance": {
    "it": [
      "Prestazioni e risorse",
      "Per attività lente, servizi a consumo o prima del rilascio.",
      "Scegli azione, dispositivo realistico, quantità tipica e massima prevista di dati. Motiva un obiettivo di tempo e risorse. Definisci una misura iniziale ripetibile.",
      "Misura a freddo e a caldo. Separa interfaccia, CPU, memoria, byte di rete, chiamate ai dati e attese esterne. Sul web valuta LCP, INP e CLS dove misurabili, distinguendo dati reali e laboratorio. Intervieni prima sul ritardo maggiore misurato. Limita la cache e invalida le voci private al cambio dei permessi. Per servizi a consumo stima il mese normale e quello di punta. Includi canoni, spazio, richieste, trasferimenti e tentativi ripetuti. Cita data del listino e ipotesi. Concorda limite e alternativa. Distingui avvisi e blocchi effettivi. Per una quota rigida prenota le unità in modo atomico prima di ogni tentativo a pagamento.",
      "Ripeti con gli stessi dati. Riporta campione, mediana, latenza di coda se significativa, memoria e costo prima e dopo. Confronta risultati e permessi. Segnala obiettivi mancati. Esegui carichi solo in ambienti di prova autorizzati. Per quote rigide simula due richieste simultanee per l’ultima unità. Solo una raggiunge il fornitore simulato. I tentativi restano bloccati fino al rinnovo. Verifica la ripresa."
    ],
    "es": [
      "Rendimiento y recursos",
      "Para tareas lentas, servicios de pago por uso o antes de publicar.",
      "Elige acción, dispositivo, volumen habitual y máximo. Justifica objetivos de tiempo y recursos. Establece una medición inicial repetible.",
      "Mide en frío y caliente. Separa interfaz, CPU, memoria, bytes de red, consultas y esperas externas. En web observa LCP, INP y CLS cuando sea posible. Distingue laboratorio y uso real. Optimiza la mayor demora medida. Limita la caché y borra entradas privadas al cambiar permisos. En servicios por consumo estima un mes normal y otro de máxima demanda. Incluye cuotas, almacenamiento, solicitudes, transferencias y reintentos. Cita fecha de precios y supuestos. Acuerda límite y alternativa. Distingue avisos y límites efectivos. Para una cuota estricta reserva unidades de forma atómica antes de cada intento facturable.",
      "Repite con los mismos datos. Registra muestra, mediana, latencia de cola si procede, memoria y coste antes y después. Compara resultados y permisos. Señala objetivos incumplidos. Prueba carga solo en entornos autorizados. Para cuotas estrictas simula dos solicitudes simultáneas por la última unidad. Solo una llega al proveedor simulado. Los reintentos se bloquean hasta la renovación. Comprueba la reanudación."
    ],
    "pt-BR": [
      "Desempenho e recursos",
      "Para tarefas lentas, serviços cobrados por uso ou antes do lançamento.",
      "Escolha ação, dispositivo, volume típico e máximo. Justifique metas de tempo e recursos. Registre uma medição inicial repetível.",
      "Meça a frio e a quente. Separe interface, CPU, memória, bytes de rede, consultas e esperas externas. Na web observe LCP, INP e CLS quando possível. Diferencie laboratório e uso real. Otimize a maior demora medida. Limite o cache e limpe entradas privadas ao mudar permissões. Em serviços por uso estime um mês normal e um de pico. Inclua mensalidades, armazenamento, chamadas, transferências e novas tentativas. Cite data dos preços e premissas. Combine limite e alternativa. Diferencie alertas de bloqueios efetivos. Para um limite rígido, reserve unidades de forma atômica antes de cada tentativa cobrada.",
      "Repita com os mesmos dados. Registre amostra, mediana, latência de cauda se aplicável, memória e custo antes e depois. Compare resultados e permissões. Indique metas perdidas. Só teste carga em ambientes autorizados. Se houver limite rígido, simule dois pedidos simultâneos para a última unidade. Só um chega ao provedor simulado. Novas tentativas ficam bloqueadas até a renovação. Confira a retomada."
    ],
    "fr": [
      "Performances et ressources",
      "Pour une tâche lente, un service facturé à l’usage ou avant une première publication.",
      "Choisis action, appareil, volume habituel et maximal. Justifie les objectifs de durée et de ressources. Établis une mesure initiale reproductible.",
      "Mesure à froid et à chaud. Sépare interface, CPU, mémoire, octets réseau, requêtes et attentes externes. Sur le web observe LCP, INP et CLS si possible. Distingue mesures réelles et laboratoire. Optimise le plus grand retard mesuré. Limite le cache et invalide les entrées privées lors des changements de droits. Pour les services à l’usage estime un mois normal et un mois de pointe. Inclus abonnements, stockage, requêtes, transferts et nouvelles tentatives. Cite date du tarif et hypothèses. Conviens d’un plafond et d’une solution de repli. Distingue alertes et blocages effectifs. Pour un quota strict, réserve les unités de façon atomique avant chaque tentative facturable.",
      "Répète avec les mêmes données. Note échantillon, médiane, latences élevées si pertinentes, mémoire et coût avant et après. Compare résultats et droits. Signale les objectifs manqués. Réserve les tests de charge aux environnements autorisés. Pour un quota strict, simule deux demandes simultanées pour la dernière unité. Une seule atteint le fournisseur simulé. Les nouvelles tentatives restent bloquées jusqu’au renouvellement. Vérifie la reprise."
    ]
  },
  "localization": {
    "it": [
      "Internazionalizzazione e traduzioni",
      "Per più lingue, formati regionali o fusi orari.",
      "Distingui lingue, ripiego, mercato, valuta, calendario, fuso e contenuti da non tradurre. Conserva i valori originali indipendentemente da come appaiono.",
      "Usa Unicode, frasi complete, variabili nominate e regole locali per i plurali. Includi notifiche, errori e nomi accessibili. Conserva lo stato cambiando lingua. Gestisci direzione e layout logico per scritture miste. Controlla chiavi e segnaposto nella verifica automatica.",
      "Prova zero, uno e molti, chiavi mancanti, testi lunghi e da destra a sinistra, arrotondamenti, date civili e cambio dell’ora. Cambiare lingua conserva identità del record, valore e permessi."
    ],
    "es": [
      "Internacionalización y traducción",
      "Para idiomas, formatos regionales o zonas horarias.",
      "Distingue idiomas, idioma de reserva, mercado, moneda, calendario, zona y contenido original. Separa valores y formato.",
      "Usa Unicode, frases completas, variables con nombre y plurales locales. Incluye avisos, errores y nombres accesibles. Conserva el estado al cambiar idioma. Adapta dirección y diseño a escrituras mixtas. Comprueba claves y variables en CI.",
      "Prueba cero, uno y varios, claves ausentes, texto largo y de derecha a izquierda, redondeo, fechas civiles y cambio de hora. Conserva identidad, valores y permisos."
    ],
    "pt-BR": [
      "Internacionalização e tradução",
      "Para idiomas, formatos regionais ou fusos horários.",
      "Distinga idiomas, idioma alternativo, mercado, moeda, calendário, fuso e conteúdo original. Separe valores e formato.",
      "Use Unicode, frases completas, variáveis nomeadas e plurais locais. Inclua avisos, erros e nomes acessíveis. Preserve o estado ao mudar idioma. Adapte direção e layout a escritas mistas. Verifique chaves e variáveis na integração contínua.",
      "Teste zero, um e vários, chaves ausentes, texto longo e da direita para a esquerda, arredondamento, datas civis e mudança de hora. Preserve identidade, valores e permissões."
    ],
    "fr": [
      "Internationalisation et traduction",
      "Pour les langues, formats régionaux ou fuseaux horaires.",
      "Distingue langues, repli, marché, devise, calendrier, fuseau et contenu original. Sépare valeurs et affichage.",
      "Utilise Unicode, phrases complètes, variables nommées et pluriels locaux. Inclus notifications, erreurs et noms accessibles. Préserve l’état au changement de langue. Adapte sens et disposition aux écritures mixtes. Vérifie clés et variables en intégration continue.",
      "Teste zéro, un et plusieurs, clés manquantes, textes longs et de droite à gauche, arrondis, dates civiles et changement d’heure. Préserve identité, valeurs et droits."
    ]
  },
  "identity": {
    "it": [
      "Accesso e recupero dell’account",
      "Per gestire accesso, verifica delle sessioni o recupero con il sistema di identità del progetto.",
      "Identifica libreria di accesso, durata della sessione, recupero e ruoli privilegiati.",
      "Usa sessioni server verificate per operazioni private, link monouso in scadenza e MFA per ruoli privilegiati. Tieni le credenziali fuori dai log.",
      "Esci e riapri un dato privato. Riusa un link di recupero già consumato nella casella di test. Entrambe le operazioni devono essere negate."
    ],
    "es": [
      "Inicio de sesión y recuperación de cuenta",
      "Para implementar el acceso, comprobar sesiones o recuperar cuentas con el sistema de identidad del proyecto.",
      "Identifica biblioteca de acceso, duración de sesión, recuperación y roles privilegiados.",
      "Usa sesiones verificadas en el servidor, enlaces de recuperación de un uso con caducidad y MFA para roles privilegiados. Mantén secretos fuera de los registros.",
      "Cierra sesión y vuelve a abrir un registro privado. Reutiliza un enlace de recuperación consumido en el buzón de prueba. Ambos intentos deben rechazarse."
    ],
    "pt-BR": [
      "Login e recuperação de conta",
      "Para implementar login, verificação de sessões ou recuperação no sistema de identidade do projeto.",
      "Identifique biblioteca de login, duração da sessão, recuperação e papéis privilegiados.",
      "Use sessões verificadas no servidor, links de recuperação de uso único com expiração e MFA nos papéis privilegiados. Mantenha segredos fora dos logs.",
      "Saia e reabra um registro privado. Reutilize um link de recuperação já consumido na caixa de teste. Os dois acessos devem ser negados."
    ],
    "fr": [
      "Connexion et récupération de compte",
      "Pour mettre en œuvre connexion, vérification des sessions ou récupération avec le système d’identité du projet.",
      "Identifie bibliothèque de connexion, durée de session, récupération et rôles privilégiés.",
      "Utilise des sessions vérifiées côté serveur, des liens à usage unique et expirables ainsi que le MFA pour les rôles privilégiés. Garde les secrets hors des journaux.",
      "Déconnecte-toi et rouvre une donnée privée. Réutilise un lien de récupération consommé dans la boîte de test. Les deux accès doivent être refusés."
    ]
  },
  "ownership": {
    "it": [
      "Appartenenza e revoca in spazi separati",
      "Per clienti o team che condividono l’app con dati isolati.",
      "Conferma se il prodotto ha un solo gruppo condiviso, più spazi isolati con una sola appartenenza attiva per utente oppure utenti presenti in più spazi. Per il gruppo unico applica i ruoli e la proprietà effettiva dei record. Per spazi isolati assegna ogni risorsa privata a uno spazio e collega identità verificata, spazio e ruolo. Rendi univoca la coppia utente-spazio e, se richiesto, limita a uno gli spazi attivi per utente.",
      "Ricava l’identità dalla sessione verificata e controlla appartenenza attuale e permesso per ogni operazione protetta. L’URL indica lo spazio richiesto. Applica il perimetro a elenchi, ricerche, inviti, file, chiavi di cache e attività effettivamente presenti. Controlla le esportazioni in coda all’esecuzione e al download. Consenti la revoca al ruolo designato e invalida le cache interessate.",
      "Rispetta il momento della revoca in PRODUCT_SPEC.md. Nel gruppo unico revoca un membro e verifica che un altro conservi l’accesso. Con appartenenza esclusiva una seconda assegnazione fallisce e la prima resta valida. Con appartenenze multiple fai aprire Acme e Birch ad Alex, poi revoca solo Acme. Al momento concordato Acme nega l’accesso e Birch resta disponibile. Prova separatamente ogni accesso reale."
    ],
    "es": [
      "Pertenencia y revocación entre espacios",
      "Para clientes o equipos que comparten la aplicación con datos aislados.",
      "Confirma si existe un solo grupo compartido, varios espacios aislados con una pertenencia activa por usuario o usuarios en varios espacios. En un grupo único aplica sus roles y la propiedad real de los registros. En espacios aislados asigna cada recurso privado a un espacio y relaciona identidad verificada, espacio y rol. Haz único el par usuario-espacio y, si corresponde, limita cada usuario a un espacio activo.",
      "Obtén la identidad de la sesión verificada y comprueba pertenencia actual y permisos en cada operación protegida. La URL indica el espacio solicitado. Aplica ese alcance a listados, búsquedas, invitaciones, archivos, claves de caché y tareas presentes en el producto. Comprueba las exportaciones en cola al ejecutarlas y al descargarlas. Permite revocar al rol designado e invalida las cachés afectadas.",
      "Respeta el momento de revocación en PRODUCT_SPEC.md. En un grupo revoca un miembro y verifica que otro conserva acceso. En pertenencia exclusiva una segunda asignación falla sin afectar a la primera. En pertenencias múltiples Alex abre Acme y Birch. Revoca solo Acme. En el momento acordado Acme deniega acceso y Birch sigue disponible. Prueba cada vía real."
    ],
    "pt-BR": [
      "Vínculo e revogação entre espaços",
      "Para clientes ou equipes que compartilham o aplicativo com dados isolados.",
      "Confirme se há um único grupo compartilhado, vários espaços isolados com uma associação ativa por usuário ou usuários em vários espaços. Para um só grupo, aplique seus papéis e a propriedade real dos registros. Para espaços isolados, atribua cada recurso privado a um espaço e relacione identidade verificada, espaço e papel. Garanta a unicidade do par usuário-espaço e, quando exigido, limite a um os espaços ativos por usuário.",
      "Derive a identidade da sessão verificada e confira a associação atual e a permissão em cada operação protegida. A URL indica o espaço solicitado. Aplique o mesmo escopo a listas, pesquisas, convites, arquivos, chaves de cache e tarefas existentes no produto. Verifique exportações em fila na execução e no download. Permita a revogação pelo papel designado e invalide os caches afetados.",
      "Respeite o momento da revogação em PRODUCT_SPEC.md. Em um grupo revogue um membro e verifique que outro mantém acesso. Com associação exclusiva a segunda atribuição falha e a primeira segue válida. Com associações múltiplas Alex abre Acme e Birch. Revogue só Acme. No momento combinado Acme nega acesso e Birch continua disponível. Teste cada acesso real."
    ],
    "fr": [
      "Adhésion et révocation entre espaces",
      "Pour des clients ou équipes partageant l’application avec des données isolées.",
      "Confirme si le produit regroupe un seul groupe partagé, plusieurs espaces isolés avec une adhésion active par personne ou des utilisateurs présents dans plusieurs espaces. Pour un seul groupe, applique ses rôles et les droits de propriété réels. Pour des espaces isolés, rattache chaque ressource privée à un espace et relie identité vérifiée, espace et rôle. Impose l’unicité du couple utilisateur-espace et, si nécessaire, une seule adhésion active par personne.",
      "Dérive l’identité de la session vérifiée et contrôle l’adhésion actuelle et les permissions à chaque opération protégée. L’URL indique l’espace demandé. Applique ce périmètre aux listes, recherches, invitations, fichiers, clés de cache et tâches présents dans le produit. Vérifie les exports en attente à l’exécution et au téléchargement. Réserve la révocation au rôle désigné et invalide les caches concernés.",
      "Respecte le moment de révocation dans PRODUCT_SPEC.md. Dans un groupe révoque un membre et vérifie qu’un autre conserve son accès. En cas d’adhésion exclusive la seconde affectation échoue et la première reste valide. Pour plusieurs adhésions Alex ouvre Acme et Birch. Révoque uniquement Acme. Au moment convenu Acme refuse l’accès et Birch reste accessible. Teste chaque voie réelle."
    ]
  },
  "api": {
    "it": [
      "Contratti API e attività asincrone",
      "Per operazioni remote, eventi o code.",
      "Elenca chiamante, risorsa, cliente, campi ammessi, versione ed errori previsti. Conserva la compatibilità con i client distribuiti.",
      "Valida richieste e risposte. Autorizza oggetto e azione anche all’esecuzione di un lavoro e alla consegna. Limita dimensione, frequenza, attesa e coda per cliente. Deduplica scritture per cliente e operazione. Ritenta solo errori transitori con ripetizione sicura, pause crescenti e limite. Escludi segreti dagli errori.",
      "Prova duplicati e risposte tardive se possibili. Se esistono code cambia permessi durante l’attesa. Verifica un solo effetto autorizzato, nessuna sovrascrittura obsoleta o consegna privata dopo la revoca effettiva secondo PRODUCT_SPEC.md e un errore rintracciabile."
    ],
    "es": [
      "Contratos de API y tareas asíncronas",
      "Para operaciones remotas, eventos o colas.",
      "Identifica solicitante, recurso, cliente, campos, versión y errores. Conserva compatibilidad.",
      "Valida entrada y salida. Autoriza objeto y acción también al ejecutar y entregar. Limita tamaño, frecuencia, espera y cola por cliente. Deduplica por cliente y operación. Reintenta solo fallos temporales con repetición segura, espera creciente y límite. Excluye secretos de los errores.",
      "Prueba duplicados y respuestas tardías si procede. Con colas cambia permisos durante la espera. Verifica un efecto autorizado, sin sobrescritura obsoleta ni entrega privada tras la revocación efectiva según PRODUCT_SPEC.md y un error rastreable."
    ],
    "pt-BR": [
      "Contratos de API e tarefas assíncronas",
      "Para operações remotas, eventos ou filas.",
      "Identifique solicitante, recurso, cliente, campos, versão e erros. Preserve compatibilidade.",
      "Valide entrada e saída. Autorize objeto e ação também na execução e entrega. Limite tamanho, frequência, espera e fila por cliente. Elimine duplicatas por cliente e operação. Repita apenas falhas temporárias com repetição segura, espera crescente e limite. Remova segredos dos erros.",
      "Teste duplicações e respostas tardias quando possível. Com filas mude permissões durante a espera. Confira um efeito autorizado, sem sobrescrita obsoleta ou entrega privada após a revogação efetiva segundo PRODUCT_SPEC.md e um erro rastreável."
    ],
    "fr": [
      "Contrats d’API et tâches asynchrones",
      "Pour opérations distantes, événements ou files.",
      "Identifie appelant, ressource, client, champs, version et erreurs. Préserve la compatibilité.",
      "Valide entrées et sorties. Autorise objet et action aussi à l’exécution et à la livraison. Limite taille, fréquence, délai et file par client. Déduplique par client et opération. Réessaie les erreurs transitoires seulement si la répétition est sûre avec délai croissant et limite. Élimine les secrets des erreurs.",
      "Teste doublons et réponses tardives si possible. En cas de file d’attente modifie les droits pendant l’attente. Vérifie un seul effet autorisé, aucune écriture obsolète ni livraison privée après révocation effective selon PRODUCT_SPEC.md et une erreur traçable."
    ]
  },
  "records": {
    "it": [
      "Dati e modifiche allo schema",
      "Per modificare dati persistenti, relazioni o vincoli nell’archivio esistente.",
      "Individua archivio, vincoli e storico delle migrazioni. Per date, importi o prenotazioni, documenta il tipo memorizzato, la precisione e il significato del fuso prima di cambiare lo schema.",
      "Usa le migrazioni e lo strato di accesso nativi. Applica titolarità, ID stabili, unicità e modifiche atomiche. Prova con dati fittizi esistenti e la versione precedente dell’app.",
      "Ripeti due volte la scrittura e controlla il conteggio. Torna alla versione precedente in staging e leggi un dato vecchio."
    ],
    "es": [
      "Registros y cambios de datos",
      "Para cambiar datos persistentes, relaciones o restricciones en el almacenamiento existente.",
      "Identifica el almacén, las restricciones y el historial de migraciones. Para fechas, importes o reservas, documenta el tipo almacenado, la precisión y el significado de la zona horaria antes de cambiar el esquema.",
      "Usa migraciones y acceso a datos propios del proyecto. Aplica titularidad, ID estables, unicidad y cambios atómicos. Ensaya con datos ficticios existentes y la versión anterior.",
      "Repite dos veces la escritura y verifica el recuento. Revierte la aplicación en pruebas y lee un registro antiguo."
    ],
    "pt-BR": [
      "Registros e mudanças nos dados",
      "Para alterar dados persistentes, relacionamentos ou restrições no armazenamento existente.",
      "Identifique o banco, as restrições e o histórico de migrações. Para datas, valores ou reservas, documente o tipo armazenado, a precisão e o significado do fuso antes de alterar o esquema.",
      "Use migrações e acesso nativos do projeto. Garanta titularidade, IDs estáveis, unicidade e mudanças atômicas. Teste com dados fictícios existentes e a versão anterior.",
      "Repita duas vezes a gravação e confira a contagem. Reverta o app em homologação e leia um registro antigo."
    ],
    "fr": [
      "Données et modifications du schéma",
      "Pour modifier les données persistantes, les relations ou les contraintes du stockage existant.",
      "Identifie le stockage, les contraintes et l’historique des migrations. Pour les dates, les montants ou les réservations, documente le type enregistré, la précision et le sens du fuseau avant de modifier le schéma.",
      "Utilise les migrations et l’accès aux données du projet. Applique propriété, identifiants stables, unicité et atomicité. Essaie avec les données fictives existantes et la version précédente.",
      "Relance deux fois l’écriture et vérifie le nombre. Rétablis la version précédente en préproduction et lis une ancienne donnée."
    ]
  },
  "data-access": {
    "it": [
      "Accesso ai dati sicuro ed efficiente",
      "Per leggere, scrivere o interrogare dati persistenti.",
      "Conferma motore, versione, client e garanzie di coerenza. Segui la sezione pertinente di data-store.md. Riproduci la query più frequente e il cliente più grande con dati fittizi realistici.",
      "Autorizza al confine fidato. Limita credenziali e campi. Parametrizza i valori, ammetti solo operatori e ordinamenti previsti e isola i clienti. Limita la pagina, ordina con chiave univoca e usa un cursore dove adatto. Accorpa letture N+1. Transazioni brevi, tentativi e connessioni limitati considerando tutte le repliche.",
      "Confronta piano nativo o metriche di lettura prima e dopo ogni indice. Misura righe o byte letti, p95 con campione sufficiente, costo di scrittura e spazio. Prova parità di ordinamento, scritture concorrenti, revoca e ripristino."
    ],
    "es": [
      "Acceso seguro y eficiente a datos",
      "Al leer, escribir o consultar datos persistentes.",
      "Confirma motor, versión, cliente y consistencia. Sigue el apartado de data-store.md. Simula la consulta más habitual y el cliente más grande.",
      "Autoriza en el límite de confianza. Limita permisos y campos. Parametriza valores, permite solo operadores y ordenamientos previstos y aísla clientes. Limita páginas con orden único y cursor si procede. Agrupa lecturas N+1. Acorta transacciones y limita reintentos y conexiones entre réplicas.",
      "Compara plan o métricas antes y después de cada índice. Mide filas o bytes leídos, p95 con muestras suficientes, coste de escritura y espacio. Prueba empates, escrituras concurrentes, revocación y restauración."
    ],
    "pt-BR": [
      "Acesso seguro e eficiente a dados",
      "Ao ler, gravar ou consultar dados persistentes.",
      "Confirme mecanismo, versão, cliente e consistência. Siga a seção de data-store.md. Simule a consulta mais frequente e o maior cliente.",
      "Autorize no limite confiável. Limite permissões e campos. Parametrize valores, aceite só operadores e ordenações previstos e isole clientes. Limite páginas com ordem única e cursor se adequado. Agrupe leituras N+1. Encurte transações e limite tentativas e conexões entre réplicas.",
      "Compare plano ou métricas antes e depois de cada índice. Meça linhas ou bytes lidos, p95 com amostras suficientes, custo de escrita e espaço. Teste empates, escritas concorrentes, revogação e restauração."
    ],
    "fr": [
      "Accès sûr et efficace aux données",
      "Pour lire, écrire ou interroger des données persistantes.",
      "Confirme moteur, version, client et cohérence. Suis la section de data-store.md. Simule la requête la plus fréquente et le plus gros client.",
      "Autorise dans la couche de confiance. Limite droits et champs. Paramètre les valeurs, autorise seulement les opérateurs et tris prévus et isole les clients. Borne les pages avec ordre unique et curseur si adapté. Regroupe les lectures N+1. Transactions courtes, essais et connexions limités sur toutes les répliques.",
      "Compare plan ou métriques avant et après chaque index. Mesure lignes ou octets lus, p95 si assez de mesures, coût des écritures et espace. Teste égalités, écritures concurrentes, révocation et reprise."
    ]
  },
  "rls": {
    "it": [
      "Sicurezza di riga PostgreSQL",
      "Per PostgreSQL e Supabase Data API, solo dopo la scelta.",
      "Censisci tabelle esposte, viste, funzioni, concessioni e ruoli effettivi. Escludi proprietà, privilegi elevati e bypass per il ruolo applicativo. Valuta l’applicazione delle policy anche al proprietario.",
      "Nega per impostazione iniziale. Verifica policy di lettura e scrittura su righe esistenti e nuove. Per Supabase Data API usa identità Auth e appartenenza verificate. Per SQL da server fidato limita identità e cliente alla stessa transazione e connessione. Indicizza le verifiche di policy.",
      "Usa il driver con privilegi ridotti. Prova contesto assente, lettore e redattore. Se pertinente prova ID locali uguali tra clienti. Al momento della revoca in PRODUCT_SPEC.md verifica diniego e accesso ai dati ancora consentiti. Se supportato ripeti riusando la connessione dopo commit e rollback."
    ],
    "es": [
      "Seguridad por fila PostgreSQL",
      "Para PostgreSQL y Supabase Data API cuando se elijan.",
      "Revisa tablas, vistas, funciones, permisos y roles. Excluye propietario, privilegios elevados y bypass del uso normal. Evalúa aplicar reglas al propietario.",
      "Deniega por defecto. Comprueba lectura y escritura de filas nuevas y existentes. Supabase Data API requiere identidad Auth y pertenencia verificadas. En servidor limita identidad y cliente a una transacción y conexión. Indexa consultas de reglas.",
      "Usa el controlador restringido. Prueba contexto ausente, lector y editor. Si procede usa IDs locales iguales entre clientes. Al hacerse efectiva la revocación de PRODUCT_SPEC.md verifica denegación y acceso a los datos aún permitidos. Si se admite repite al reutilizar conexiones tras confirmar y revertir."
    ],
    "pt-BR": [
      "Segurança por linha PostgreSQL",
      "Para PostgreSQL e Supabase Data API quando escolhidos.",
      "Confira tabelas, visões, funções, permissões e papéis. Exclua proprietário, privilégios elevados e bypass do uso normal. Avalie aplicar regras ao proprietário.",
      "Negue por padrão. Confira leitura e escrita de linhas novas e existentes. Supabase Data API exige identidade Auth e vínculo verificados. No servidor limite identidade e cliente à mesma transação e conexão. Indexe as consultas das regras.",
      "Use o driver restrito. Teste contexto ausente, leitor e editor. Se pertinente use IDs locais iguais entre clientes. No momento da revogação em PRODUCT_SPEC.md confira negação e acesso aos dados ainda permitidos. Se possível repita reutilizando conexão após commit e rollback."
    ],
    "fr": [
      "Sécurité des lignes PostgreSQL",
      "Pour PostgreSQL et Supabase Data API une fois choisis.",
      "Examine tables, vues, fonctions, droits et rôles. Écarte propriétaire, privilèges élevés et contournement pour le rôle courant. Évalue les règles pour le propriétaire.",
      "Refuse par défaut. Vérifie lecture et écriture des lignes existantes et nouvelles. Supabase Data API exige identité Auth et appartenance vérifiées. Côté serveur limite identité et client à une transaction et connexion. Indexe les recherches des règles.",
      "Utilise le pilote restreint. Teste contexte absent, lecteur et éditeur. Si pertinent utilise des identifiants locaux identiques entre clients. Au moment de la révocation selon PRODUCT_SPEC.md vérifie refus et accès aux données encore autorisées. Si possible répète avec réutilisation après validation et annulation."
    ]
  },
  "neon": {
    "it": [
      "Verifica delle connessioni Neon",
      "Solo quando il progetto usa esplicitamente Neon.",
      "Verifica progetto, regione, limiti di calcolo e contenuto dei rami. Isola dati fittizi.",
      "Separa accesso applicativo in pool e privilegi di migrazione. Verifica TLS, limita le connessioni fra le repliche e pianifica la rotazione. Controlla dati ereditati dai rami e finestra di ripristino.",
      "Il ruolo applicativo non deve poter cambiare lo schema. Alterna due utenti su una connessione in pool e verifica che lo stato non persista fra richieste. Prova riconnessione e ripristino."
    ],
    "es": [
      "Revisión de Neon",
      "Solo si se eligió Neon.",
      "Verifica proyecto, región, límites y ramas. Aísla datos ficticios.",
      "Separa conexiones de aplicación y permisos de migración. Verifica TLS, limita conexiones entre réplicas y planifica rotación. Revisa datos heredados y restauración.",
      "El rol de aplicación no debe alterar el esquema. Alterna usuarios en una conexión y comprueba aislamiento, reconexión y restauración."
    ],
    "pt-BR": [
      "Revisão do Neon",
      "Só quando Neon foi escolhido.",
      "Verifique projeto, região, limites e ramificações. Isole dados fictícios.",
      "Separe conexões do aplicativo e permissões de migração. Verifique TLS, limite conexões entre réplicas e planeje rotação. Confira dados herdados e restauração.",
      "O papel do aplicativo não deve alterar o esquema. Alterne usuários em uma conexão e confira isolamento, reconexão e restauração."
    ],
    "fr": [
      "Contrôle de Neon",
      "Uniquement si Neon est choisi.",
      "Vérifie projet, région, limites et branches. Isole les données fictives.",
      "Sépare connexions applicatives et droits de migration. Vérifie TLS, limite les connexions entre répliques et prévois la rotation. Examine données héritées et restauration.",
      "Le rôle applicatif ne doit pas modifier le schéma. Alterne deux utilisateurs sur une connexion et teste isolation, reconnexion et restauration."
    ]
  },
  "indexeddb": {
    "it": [
      "IndexedDB per un’app su un solo dispositivo",
      "Per raccolte private su un solo dispositivo, senza condivisione via server o recupero dell’account.",
      "Assegna un ID stabile ai dati. Definisci uno store con versione e indici per le ricerche effettive. Prepara una migrazione prima di incrementare la versione.",
      "Raggruppa le scritture correlate in una transazione readwrite. Conferma il salvataggio solo a transazione conclusa. Se superi la quota, mostra come riprovare o esportare. Esporta JSON con versione, convalida tipi e dimensioni all’importazione e aggiorna o inserisci per ID. Chi accede al profilo del browser può leggere i dati.",
      "Salva offline, chiudi e riapri il browser. Importa lo stesso backup fittizio due volte in un profilo vuoto. Confronta ID, conteggi e valori. Cancella i dati del sito nel profilo di prova, verifica il ripristino e misura la latenza con dati realistici."
    ],
    "es": [
      "IndexedDB para una aplicación de un solo dispositivo",
      "Para colecciones privadas en un solo dispositivo, sin compartir por servidor ni recuperar una cuenta.",
      "Asigna un ID estable a cada registro. Define un almacén versionado e índices para las consultas reales. Prepara una migración antes de aumentar la versión.",
      "Agrupa las escrituras relacionadas en una transacción readwrite. Confirma el guardado solo al completarla. Si se agota la cuota, ofrece reintentar o exportar. Exporta JSON versionado, valida tipos y tamaños al importar e inserta o actualiza por ID. Quien acceda al perfil del navegador puede leer sus datos.",
      "Guarda sin conexión, cierra y vuelve a abrir el navegador. Importa dos veces la misma copia ficticia en un perfil limpio. Compara ID, recuentos y valores. Borra los datos del sitio en el perfil de prueba, comprueba la restauración y mide la latencia con datos realistas."
    ],
    "pt-BR": [
      "IndexedDB para um app em um único dispositivo",
      "Para coleções privadas em um dispositivo, sem compartilhamento pelo servidor nem recuperação de conta.",
      "Dê um ID estável a cada registro. Defina um armazenamento versionado e índices para consultas reais. Planeje uma migração antes de aumentar a versão.",
      "Agrupe gravações relacionadas em uma transação readwrite. Confirme o salvamento só após a conclusão. Se a cota acabar, ofereça nova tentativa ou exportação. Exporte JSON com versão, valide tipos e tamanhos na importação e insira ou atualize pelo ID. Quem acessar o perfil do navegador pode ler os dados.",
      "Salve offline, feche e reabra o navegador. Importe o mesmo backup fictício duas vezes em um perfil limpo. Compare IDs, contagens e valores. Limpe os dados do site no perfil descartável, teste a restauração e meça a latência com uma coleção realista."
    ],
    "fr": [
      "IndexedDB pour une application sur un seul appareil",
      "Pour les collections privées sur un appareil, sans partage côté serveur ni récupération de compte.",
      "Attribue un identifiant stable à chaque donnée. Définis un magasin d’objets versionné et des index pour les recherches réelles. Prépare une migration avant d’incrémenter la version.",
      "Regroupe les écritures liées dans une transaction readwrite. Signale le succès uniquement après sa fin. En cas de dépassement du quota, propose de réessayer ou d’exporter. Exporte un JSON versionné, valide les types et tailles à l’import et insère ou mets à jour par identifiant. Toute personne ayant accès à ce profil de navigateur peut lire ses données.",
      "Enregistre hors ligne, ferme et rouvre le navigateur. Importe deux fois la même sauvegarde fictive dans un profil vierge. Compare identifiants, quantités et valeurs. Efface les données du site dans le profil jetable, teste la restauration et mesure la latence sur une collection réaliste."
    ]
  },
  "files": {
    "it": [
      "File privati",
      "Per caricamenti privati, download, anteprime e link firmati a file del prodotto.",
      "Identifica archivio privato e limiti di dimensione e conservazione.",
      "Autorizza upload, download e anteprime rispetto al titolare o spazio corrente. Per upload diretti verifica una copia immutabile o una versione precisa e distribuisci quegli stessi byte. L’URL firmato può essere riutilizzabile fino alla scadenza. Per revoca alla richiesta successiva usa un download autenticato e controlla la cache.",
      "Apri un file fittizio come titolare, revoca l’accesso e riprova con gli stessi link e anteprima. Verifica scadenza o rifiuto concordati. Carica due revisioni fittizie tramite il normale flusso di caricamento. I byte scaricati devono corrispondere alla revisione approvata."
    ],
    "es": [
      "Archivos privados",
      "Para cargas privadas, descargas, vistas previas y enlaces firmados a archivos del producto.",
      "Identifica el almacenamiento privado y sus límites de tamaño y retención.",
      "Autoriza cada carga, descarga y vista previa según el titular o espacio actual. Para cargas directas comprueba una copia inmutable o versión fija y entrega esos mismos bytes. La URL firmada puede reutilizarse hasta su vencimiento. Para revocar en la siguiente solicitud usa descarga autenticada y controla la caché.",
      "Obtén un archivo ficticio como titular, revoca el acceso y prueba los mismos enlaces y vista previa. Comprueba rechazo o vencimiento según lo acordado. Carga dos revisiones ficticias mediante el flujo normal. Los bytes descargados deben coincidir con la revisión aprobada."
    ],
    "pt-BR": [
      "Arquivos privados",
      "Para uploads privados, downloads, prévias e links assinados de arquivos do produto.",
      "Identifique o armazenamento privado e limites de tamanho e retenção.",
      "Autorize cada upload, download e prévia para o titular ou espaço atual. Para uploads diretos verifique uma cópia imutável ou versão fixa e distribua esses mesmos bytes. A URL assinada pode ser reutilizável até expirar. Para revogar na próxima requisição use download autenticado e controle o cache.",
      "Abra um arquivo fictício como titular, revogue o acesso e tente a mesma prévia e link. Confira recusa ou expiração conforme combinado. Envie duas revisões fictícias pelo fluxo normal. Os bytes baixados devem corresponder à revisão aprovada."
    ],
    "fr": [
      "Fichiers privés",
      "Pour les envois privés, téléchargements, aperçus et liens signés vers les fichiers du produit.",
      "Identifie le stockage privé et ses limites de taille et de conservation.",
      "Autorise chaque envoi, téléchargement et aperçu selon le titulaire ou l’espace actuel. Pour les envois directs, vérifie une copie immuable ou une version précise et sers ces mêmes octets. L’URL signée peut être réutilisable jusqu’à expiration. Pour une révocation à la requête suivante, utilise un téléchargement authentifié et maîtrise les caches.",
      "Ouvre un fichier fictif en tant que titulaire, révoque l’accès puis essaie le même aperçu et le même lien. Vérifie le refus ou l’expiration convenus. Envoie deux révisions fictives par le parcours habituel. Les octets téléchargés doivent correspondre à la révision approuvée."
    ]
  },
  "privacy": {
    "it": [
      "Dati personali, esportazione e cancellazione",
      "Per valutare dati personali, tracciamento, conservazione e diritti applicabili prima di attivare una funzione per persone reali.",
      "Segui il primo flusso attraverso browser, hosting, log e fornitori. Registra cosa riceve ciascuno, a quale scopo, per quanto tempo e in quali mercati. Usa la scheda per gli obblighi applicabili e le decisioni aperte.",
      "Scegli un canale proporzionato ai dati per le richieste di esercizio dei diritti e verifica l’identità del richiedente. Se conservi record, limita ogni esportazione alla persona o allo spazio autorizzato, documenta le eccezioni alla cancellazione e segui le copie presso archivi, fornitori e backup. Per uno strumento temporaneo, osserva rete e memoria prima di dichiarare quali dati restano sul dispositivo.",
      "Simula una richiesta con dati fittizi. Cerca dati di altre persone nell’eventuale esportazione, ripeti una cancellazione se prevista e annota cosa rimane e perché. Con il revisore prova le decisioni applicabili su incidenti e tracciamento."
    ],
    "es": [
      "Datos personales, exportación y supresión",
      "Para evaluar datos personales, seguimiento, conservación y derechos aplicables antes de activar una función para personas reales.",
      "Sigue el primer flujo a través del navegador, alojamiento, registros y proveedores. Anota qué recibe cada parte, con qué fin, durante cuánto tiempo y en qué mercados. Usa la ficha para las obligaciones aplicables y las decisiones pendientes.",
      "Elige un canal para ejercer los derechos adecuado a los datos y verifica la identidad de quien lo usa. Si guardas registros, limita la exportación a la persona o al espacio autorizado, documenta las excepciones a la supresión y sigue las copias en almacenes, proveedores y respaldos. Para una herramienta temporal, inspecciona la red y el almacenamiento antes de afirmar qué datos permanecen en el dispositivo.",
      "Simula una solicitud con datos ficticios. Busca datos ajenos en la exportación, si existe, repite la supresión si procede y anota qué queda y por qué. Ensaya con la persona responsable las decisiones sobre incidentes y seguimiento que correspondan."
    ],
    "pt-BR": [
      "Dados pessoais, exportação e exclusão",
      "Para avaliar dados pessoais, rastreamento, retenção e direitos aplicáveis antes de ativar uma função para usuários reais.",
      "Acompanhe o primeiro fluxo pelo navegador, hospedagem, logs e provedores. Registre o que cada parte recebe, com qual finalidade, por quanto tempo e em quais mercados. Use a ficha para as obrigações aplicáveis e decisões pendentes.",
      "Escolha um canal de exercício de direitos proporcional aos dados e verifique a identidade de quem solicita. Se houver registros, limite as exportações à pessoa ou ao espaço autorizado, documente exceções à exclusão e acompanhe as cópias em bancos, provedores e backups. Para uma ferramenta temporária, inspecione a rede e o armazenamento antes de afirmar quais dados ficam no dispositivo.",
      "Simule uma solicitação com dados fictícios. Confira se a exportação contém dados alheios, repita a exclusão quando prevista e anote o que permanece e por quê. Ensaie com a pessoa responsável as decisões aplicáveis sobre incidentes e rastreamento."
    ],
    "fr": [
      "Données personnelles, export et effacement",
      "Pour évaluer les données personnelles, le suivi, la conservation et les droits applicables avant d’activer une fonction auprès de personnes réelles.",
      "Suis le premier parcours dans le navigateur, l’hébergement, les journaux et les services tiers. Note ce que chaque partie reçoit, à quelle fin, pour combien de temps et sur quels marchés. Utilise la fiche pour les obligations applicables et les décisions ouvertes.",
      "Choisis un canal d’exercice des droits proportionné aux données et vérifie l’identité du demandeur. Si des enregistrements sont conservés, limite l’export à la personne ou à l’espace autorisé, documente les exceptions à l’effacement et suis les copies dans les bases, chez les prestataires et dans les sauvegardes. Pour un outil éphémère, observe le réseau et le stockage avant d’affirmer ce qui reste sur l’appareil.",
      "Simule une demande avec des données fictives. Vérifie que l’export éventuel ne contient pas les données d’autrui, répète l’effacement si prévu et note ce qui reste et pourquoi. Répète avec le responsable les décisions applicables aux incidents et au suivi."
    ]
  },
  "payments": {
    "it": [
      "Checkout ospitato",
      "Per collegare ordini o diritti di accesso a un pagamento con il fornitore di checkout scelto.",
      "Usa il fornitore approvato e la sandbox con credenziali separate.",
      "Verifica la firma con gli input richiesti dal fornitore scelto. PayPal usa l’ID webhook registrato e gli header di trasmissione, Square l’URL di notifica configurato e il corpo originale, Stripe il segreto dell’endpoint e il corpo originale. Confronta pagamento corrente, esercente, importo e valuta con l’ordine. Prima di confermare la ricezione salva insieme transizione e lavoro di evasione con chiave univoca. Riusa la chiave ai nuovi tentativi.",
      "Invia un duplicato e un evento precedente in sandbox. Interrompi e riprendi l’evasione. Verifica una sola consegna con l’ordine dell’esercente, nessun accesso a pagamento per l’ordine in attesa e la regola concordata in caso di rimborso."
    ],
    "es": [
      "Pago alojado",
      "Para asociar pedidos o permisos de acceso con un pago en el proveedor de cobro elegido.",
      "Usa el proveedor aprobado y un entorno de prueba con credenciales separadas.",
      "Verifica la firma con los datos del proveedor elegido. PayPal usa el ID de webhook registrado y las cabeceras de transmisión, Square la URL de notificación configurada y el cuerpo original, Stripe el secreto del endpoint y el cuerpo original. Coteja pago actual, comercio, importe y moneda con el pedido. Guarda juntos la transición y una tarea de entrega con clave única antes de confirmar la recepción. Reutiliza la clave al reintentar.",
      "Envía un duplicado y un evento anterior en pruebas. Interrumpe y reanuda la entrega. Concilia un solo envío con el pedido del comercio, comprueba que un pago pendiente no da acceso y que el reembolso aplica la regla acordada."
    ],
    "pt-BR": [
      "Checkout hospedado",
      "Para vincular pedidos ou direitos de acesso a um pagamento no provedor escolhido.",
      "Use o provedor aprovado e o ambiente de teste com credenciais separadas.",
      "Verifique a assinatura com os dados exigidos pelo provedor escolhido. O PayPal usa o ID registrado do webhook e cabeçalhos de transmissão, o Square usa a URL configurada e o corpo original, e o Stripe usa o segredo do endpoint e o corpo original. Compare o pagamento atual, o comerciante, o valor e a moeda com o pedido. Grave juntos a transição e uma tarefa de entrega com chave única antes de confirmar o recebimento. Reuse a chave ao tentar de novo.",
      "Envie uma notificação duplicada e uma mais antiga no ambiente de teste. Interrompa e retome a entrega. Confira uma entrega no pedido do comerciante, nenhum acesso pago enquanto pendente e a regra acordada no reembolso."
    ],
    "fr": [
      "Paiement hébergé",
      "Pour relier une commande ou un droit d’accès au paiement chez le prestataire choisi.",
      "Utilise le fournisseur approuvé et un environnement de test avec des secrets séparés.",
      "Vérifie la signature avec les données exigées par le prestataire choisi. PayPal utilise l’ID de webhook enregistré et les en-têtes de transmission, Square l’URL de notification configurée et le corps brut, Stripe le secret du point de terminaison et le corps brut. Rapproche le paiement actuel, le marchand, le montant et la devise de la commande. Enregistre ensemble la transition et une tâche de livraison à clé unique avant l’accusé de réception. Réutilise la clé lors des reprises.",
      "Envoie un doublon et un événement antérieur en test. Interromps puis reprends la livraison. Vérifie une livraison dans la commande du marchand, aucun accès payant pendant l’attente et l’application de la règle de remboursement convenue."
    ]
  },
  "recovery": {
    "it": [
      "Ripristina e riprova",
      "Per stabilire gli obiettivi di recupero o provare il ripristino dell’archivio esistente.",
      "Scegli il backup dell’archivio approvato e concorda indisponibilità e dati persi accettabili.",
      "Proteggi backup indipendenti. Prima di ripristinare una copia usa e getta con gli strumenti nativi, isolala dai servizi reali. Se presenti, sospendi le code e simula email, webhook e pagamenti. Riapplica le eliminazioni prima di riaprire.",
      "Confronta dati fittizi prima e dopo, riprova un salvataggio e misura il tempo di recupero. Se usi code, confronta con il fornitore simulato un’attività completata e una in attesa. Riavvia in isolamento. Si esegue solo quella in attesa, una volta, senza effetti reali."
    ],
    "es": [
      "Restaurar y reintentar",
      "Para definir objetivos de recuperación o ensayar la restauración del almacenamiento existente.",
      "Elige la copia del almacenamiento aprobado y acuerda inactividad y pérdida aceptables.",
      "Protege las copias independientes. Antes de restaurar una copia desechable con herramientas nativas, aíslala de los servicios reales. Si procede, pausa las colas y simula correos, webhooks y pagos. Reaplica las eliminaciones antes de reabrir.",
      "Compara registros ficticios antes y después, reintenta un guardado y mide la recuperación. Si hay colas, contrasta una tarea terminada y otra pendiente con el proveedor simulado. Reanuda en aislamiento. Solo se ejecuta la pendiente, una vez y sin efectos reales."
    ],
    "pt-BR": [
      "Restaure e tente novamente",
      "Para definir metas de recuperação ou ensaiar a restauração do armazenamento existente.",
      "Escolha o backup do armazenamento aprovado e combine indisponibilidade e perda aceitáveis.",
      "Proteja backups independentes. Antes de restaurar uma cópia descartável com ferramentas nativas, isole o ambiente dos serviços reais. Se houver, pause as filas e simule e-mails, webhooks e pagamentos. Reaplique as exclusões antes de reabrir.",
      "Compare dados fictícios antes e depois, repita um salvamento e meça a recuperação. Se houver filas, confira com o provedor simulado uma tarefa concluída e outra pendente. Retome em isolamento. Só a pendente é executada, uma vez, sem efeitos reais."
    ],
    "fr": [
      "Restaurer puis réessayer",
      "Pour fixer des objectifs de reprise ou tester la restauration du stockage existant.",
      "Choisis la méthode de sauvegarde du stockage approuvé et conviens de la perte et de l’arrêt admissibles.",
      "Protège les sauvegardes indépendantes. Avant de restaurer une copie jetable avec les outils du projet, isole-la des services réels. Si nécessaire, suspends les files et simule e-mails, webhooks et paiements. Réapplique les suppressions avant de rouvrir.",
      "Compare les données fictives avant et après, réessaie un enregistrement et mesure le temps de restauration. Pour les files, compare une tâche terminée et une en attente avec le fournisseur simulé. Relance en isolation. Seule la tâche en attente s’exécute, une fois, sans effet réel."
    ]
  },
  "hosting": {
    "it": [
      "Pubblica sull’host approvato",
      "Per pubblicare un sito o servizio sull’host scelto o provarne il ripristino.",
      "Trova procedura di distribuzione e rollback, ambiente, budget e responsabile.",
      "Controlla progetto, regione e impostazioni di anteprima e produzione dell’host scelto. Separa le credenziali, configura readiness e allarmi sugli errori. Se cambiano i dati applica la migrazione revisionata una volta e mantieni la versione precedente compatibile con lo schema esteso. Annota limite d’uso e destinatario degli avvisi.",
      "Apri l’anteprima HTTPS e completa il primo compito. In staging ripristina la revisione precedente dell’app e leggi un record esistente se l’app conserva dati. Conferma revisione e destinatario di un avviso di prova. Dopo il rilascio autorizzato controlla URL e revisione online in una nuova sessione. Ripeti un passo in sola lettura senza dati reali. Se fallisce, segui i criteri di ripristino concordati e ricontrolla."
    ],
    "es": [
      "Desplegar en el proveedor aprobado",
      "Para publicar un sitio o servicio en el alojamiento elegido o ensayar la reversión.",
      "Busca el proceso de despliegue y reversión, entorno, presupuesto y responsable.",
      "Revisa proyecto, región y configuración de vista previa y producción en el proveedor elegido. Aísla credenciales y configura disponibilidad y alertas de errores. Si cambian datos aplica la migración revisada una vez y conserva la versión anterior compatible con el esquema ampliado. Anota límite de uso y destinatario de avisos.",
      "Abre la vista previa HTTPS y completa la primera tarea. Restaura en pruebas la revisión anterior de la aplicación y lee un registro existente si guarda datos. Confirma revisión y destinatario de una alerta de prueba. Tras la publicación autorizada verifica URL y versión en producción en una sesión nueva. Repite un paso de solo lectura sin datos reales. Si falla, aplica los criterios de reversión acordados y comprueba de nuevo."
    ],
    "pt-BR": [
      "Publique no host aprovado",
      "Para publicar um site ou serviço na hospedagem escolhida ou testar a reversão.",
      "Encontre processo de deploy e rollback, ambiente, orçamento e responsável.",
      "Confira projeto, região e configurações de prévia e produção da hospedagem escolhida. Isole credenciais e configure prontidão e alertas de erro. Se os dados mudarem, aplique a migração revisada uma vez e mantenha a versão anterior compatível com o esquema ampliado. Anote limite de uso e destinatário de alertas.",
      "Abra a prévia HTTPS e complete a primeira tarefa. Em homologação restaure a revisão anterior do app e leia um registro existente caso o app armazene dados. Confirme a revisão e quem recebe um alerta de teste. Após a publicação autorizada, confira URL e versão em produção em nova sessão. Repita um passo somente de leitura sem dados reais. Se falhar, siga os critérios de reversão acordados e confira de novo."
    ],
    "fr": [
      "Déployer sur l’hébergeur approuvé",
      "Pour publier un site ou service chez l’hébergeur choisi ou tester un retour arrière.",
      "Retrouve procédure de déploiement et de retour arrière, environnement, budget et responsable.",
      "Vérifie projet, région et paramètres des environnements de prévisualisation et de production du fournisseur choisi. Isole les secrets et configure les contrôles de disponibilité et les alertes d’erreur. En cas de changement des données, applique une fois la migration relue en conservant la compatibilité de la version précédente. Note plafond d’usage et destinataire des alertes.",
      "Ouvre l’aperçu HTTPS et termine la première tâche. Rétablis en préproduction la révision précédente de l’application et lis une fiche existante si l’application stocke des données. Confirme la révision et le destinataire d’une alerte de test. Après publication autorisée, vérifie l’URL et la version en production dans une nouvelle session. Répète une étape en lecture seule sans données réelles. En cas d’échec, suis les critères de retour arrière convenus et vérifie à nouveau."
    ]
  },
  "operations": {
    "it": [
      "Rilascio e manutenzione",
      "Prima della distribuzione o della modifica di un servizio attivo.",
      "Registra versione, build riproducibile, dipendenze bloccate, controlli, configurazione e referente. Definisci segnale di guasto e condizione per tornare indietro.",
      "Separa credenziali di prova e produzione. Pubblica l’artefatto verificato con privilegi minimi. Osserva errori, latenza, traffico, saturazione e costi per servizio senza dati sensibili nei log. Controlla compatibilità delle migrazioni. Definisci frequenza degli aggiornamenti e procedura di incidente. Per strumenti locali documenta invece installazione, aggiornamento e ritorno alla versione precedente. Prima della consegna annota destinatari, rischi aperti, ultima versione verificata e chi la mantiene.",
      "Per un servizio simula un guasto innocuo in prova. Verifica segnalazione e diagnosi, ripristina la versione e misura il recupero. Per software locale verifica installazione pulita e recupero dei dati precedenti. Una seconda persona deve poter ripetere il compito chiave con le istruzioni consegnate."
    ],
    "es": [
      "Entrega y mantenimiento",
      "Antes de distribuir o cambiar un servicio activo.",
      "Registra versión, compilación reproducible, dependencias fijadas, controles, configuración y responsable. Define señal de fallo y umbral de reversión.",
      "Separa credenciales de prueba y producción. Publica el artefacto probado con privilegios mínimos. Observa errores, latencia, tráfico, saturación y coste sin datos sensibles. Comprueba migraciones. Define actualizaciones y respuesta a incidentes. En herramientas locales documenta instalación, actualización y vuelta atrás. Antes de compartir registra destinatarios, riesgos pendientes, última versión verificada y responsable del mantenimiento.",
      "En un servicio simula un fallo inocuo en pruebas. Verifica aviso y diagnóstico, restaura la versión y mide la recuperación. Para software local comprueba instalación limpia y recuperación de datos anteriores. Otra persona debe poder repetir la tarea clave con las instrucciones."
    ],
    "pt-BR": [
      "Entrega e manutenção",
      "Antes de distribuir ou alterar um serviço ativo.",
      "Registre versão, compilação reproduzível, dependências fixadas, controles, configuração e responsável. Defina sinal de falha e limite de reversão.",
      "Separe credenciais de teste e produção. Publique o artefato testado com privilégios mínimos. Monitore erros, latência, tráfego, saturação e custo sem dados sensíveis. Verifique migrações. Defina atualizações e resposta a incidentes. Para ferramentas locais documente instalação, atualização e reversão. Antes de compartilhar registre destinatários, riscos abertos, última versão verificada e responsável pela manutenção.",
      "Para um serviço simule falha inofensiva em testes. Confira alerta e diagnóstico, reverta e meça o tempo de recuperação. Em software local teste instalação limpa e recuperação dos dados anteriores. Outra pessoa deve conseguir repetir a tarefa principal com as instruções."
    ],
    "fr": [
      "Livraison et maintenance",
      "Avant distribution ou modification d’un service en ligne.",
      "Note version, construction reproductible, dépendances figées, contrôles, configuration et responsable. Définis le signal de panne et le seuil de retour arrière.",
      "Sépare les secrets de test et production. Livre la version testée avec droits minimaux. Observe erreurs, latence, trafic, saturation et coût sans données sensibles. Vérifie les migrations. Définis mises à jour et gestion des incidents. Pour les outils locaux documente installation, mise à jour et retour en arrière. Avant partage note destinataires, risques ouverts, dernière version vérifiée et responsable de la maintenance.",
      "Pour un service simule une panne sans danger en préproduction. Vérifie alerte et diagnostic, restaure la version et mesure le délai de reprise. Pour un outil local teste installation propre et récupération des données antérieures. Une autre personne doit pouvoir répéter la tâche avec les consignes."
    ]
  }
};
