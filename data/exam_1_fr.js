/**
 * Examen blanc 1 (FR) — SME.01202 (UNIFR BMS 1, 60 questions)
 */
(function (global) {
  "use strict";

  var EXAM_DATA = {
  "meta": {
    "code": "SME.01202",
    "title": "Examen blanc 1 — SME.01202 (Systèmes Ia · 60 questions)",
    "institution": "Université de Fribourg (UNIFR) – BSc en sciences biomédicales (BMS 1)",
    "examId": "probeklausur_1",
    "totalQuestions": 60,
    "maxPoints": 60,
    "defaultDurationMinutes": 120,
    "officialDurationMinutes": 150,
    "modules": [
      {
        "key": "SystemPhysiologie",
        "label": "Introduction aux systèmes",
        "targetCount": 18
      },
      {
        "key": "Lokom",
        "label": "Locomotion",
        "targetCount": 15
      },
      {
        "key": "Zelle",
        "label": "Biologie cellulaire",
        "targetCount": 12
      },
      {
        "key": "Inform",
        "label": "Transmission et traitement de l'information",
        "targetCount": 10
      },
      {
        "key": "Haut",
        "label": "Peau",
        "targetCount": 5
      }
    ]
  },
  "questions": [
    {
      "id": 1,
      "module": "SystemPhysiologie",
      "topic": "Système cardiovasculaire : hémodynamique",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q01_hkl_druckprofil.png",
      "image_caption": "Profil hémodynamique cardiovasculaire (pression, section totale et vitesse d'écoulement).",
      "stem": "Analysez le profil hémodynamique cardiovasculaire illustré : pourquoi la vitesse d'écoulement réaugmente-t-elle après le minimum capillaire (~0,05 cm/s) pour atteindre environ 15 cm/s dans les veines caves, bien que la pression artérielle moyenne n'y soit plus que d'environ 4 mmHg ?",
      "options": [
        {
          "key": "A",
          "text": "Parce que la musculature lisse des veines caves génère un saut de pression jusqu'à 95 mmHg par un péristaltisme rythmique."
        },
        {
          "key": "B",
          "text": "Parce qu'à débit cardiaque total constant (I = A · v), la section totale diminue à nouveau drastiquement depuis ~4500 cm² dans les capillaires vers les veines."
        },
        {
          "key": "C",
          "text": "Parce que la viscosité sanguine dans les veines caves augmente d'un facteur 30 par hémoconcentration."
        },
        {
          "key": "D",
          "text": "Parce que la section totale de l'ensemble des veines caves est plus grande que celle de tous les capillaires systémiques réunis."
        },
        {
          "key": "E",
          "text": "Parce que les artérioles réajustent leur résistance à l'écoulement à 120 mmHg en aval des capillaires."
        }
      ],
      "correct": "B",
      "explanation": "D'après l'équation de continuité (débit I = section totale A × vitesse moyenne v), la vitesse v est inversement proportionnelle à la section totale. Dans les capillaires, v chute à ~0,05 cm/s en raison de la section totale maximale (~4500 cm²) ; en direction des veines et des veines caves, les vaisseaux confluent à nouveau pour former une section totale faible, si bien que v réaugmente malgré une pression très basse (~4 mmHg) (B correcte).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 17",
      "svg": null
    },
    {
      "id": 2,
      "module": "SystemPhysiologie",
      "topic": "Système cardiovasculaire : conduction de l'excitation",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Chez un patient, le nœud sinusal (nœud SA) est complètement défaillant en tant que pacemaker primaire. Quel pacemaker secondaire prend physiologiquement le relais de l'initiation de l'excitation cardiaque et à quelle fréquence propre typique le cœur bat-il alors ?",
      "options": [
        {
          "key": "A",
          "text": "Les fibres de Purkinje à environ 60 battements par minute."
        },
        {
          "key": "B",
          "text": "Le myocarde de travail des oreillettes à environ 75 battements par minute."
        },
        {
          "key": "C",
          "text": "Le nœud auriculo-ventriculaire (nœud AV) à environ 40 battements/min."
        },
        {
          "key": "D",
          "text": "Le faisceau de His dans le septum ventriculaire à environ 15 battements/min."
        },
        {
          "key": "E",
          "text": "Le myocarde de travail des ventricules à environ 80 battements par minute."
        }
      ],
      "correct": "C",
      "explanation": "La hiérarchie des centres pacemakers du cœur est la suivante : nœud sinusal (primaire, ~60/min), nœud AV (secondaire, ~40/min) et fibres de Purkinje (tertiaire, ~20/min). Normalement, le nœud SA, plus rapide, supprime les centres situés en aval (suppression par entraînement / overdrive suppression) ; lors de sa défaillance, le nœud AV prend le relais avec ~40/min. Les cellules du myocarde de travail ne possèdent aucune fonction pacemaker spontanée dans les conditions physiologiques (B, E incorrectes).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 5"
    },
    {
      "id": 3,
      "module": "SystemPhysiologie",
      "topic": "Système respiratoire : ventilation & espace mort",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Une participante respire au repos avec une fréquence respiratoire de 14/min, un volume courant (VT) de 450 mL et un volume d'espace mort anatomique (VD) de 150 mL. Quelle est sa ventilation alvéolaire (VA) ?",
      "options": [
        {
          "key": "A",
          "text": "2,1 L/min"
        },
        {
          "key": "B",
          "text": "8,4 L/min"
        },
        {
          "key": "C",
          "text": "6,3 L/min"
        },
        {
          "key": "D",
          "text": "4,2 L/min"
        },
        {
          "key": "E",
          "text": "3,0 L/min"
        }
      ],
      "correct": "D",
      "explanation": "La ventilation alvéolaire se calcule selon la formule V̇A = fréquence respiratoire × (VT − VD) = 14/min × (450 mL − 150 mL) = 14 × 300 mL/min = 4200 mL/min = 4,2 L/min. La valeur de 6,3 L/min (C) correspond au volume respiratoire minute total sans soustraction de l'espace mort (14 × 450 mL), et 2,1 L/min (A) correspondrait à la ventilation de l'espace mort (14 × 150 mL).",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 5"
    },
    {
      "id": 4,
      "module": "SystemPhysiologie",
      "topic": "Système respiratoire : transport d'O2 & intoxication au CO",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q04_hb_co_kurve.png",
      "image_caption": "Concentration en oxygène [O2] en fonction de la PO2 pour le sang normal, une anémie à 50 % et une intoxication au CO à 50 %.",
      "stem": "À l'aide du diagramme de liaison de l'O2 illustré, comparez les deux états pathologiques à une PO2 capillaire tissulaire de 40 mmHg : pourquoi l'intoxication au CO à 50 % provoque-t-elle une hypoxie tissulaire nettement plus sévère qu'une anémie à 50 %, bien que toutes deux atteignent un maximum identique d'environ 100 mL O2/L ?",
      "options": [
        {
          "key": "A",
          "text": "Parce que le CO fige l'hémoglobine dans la conformation T et déplace la P50 vers la droite à plus de 60 mmHg."
        },
        {
          "key": "B",
          "text": "Parce que le CO lié stabilise la conformation R (déplacement vers la gauche, allure hyperbolique) et inhibe la libération d'O2 vers les tissus à 40 mmHg."
        },
        {
          "key": "C",
          "text": "Parce que lors d'une anémie, l'oxygène dissous physiquement dans le plasma augmente d'un facteur dix."
        },
        {
          "key": "D",
          "text": "Parce que le CO abaisse la pression partielle alvéolaire en oxygène (PAO2) en dessous de 20 mmHg."
        },
        {
          "key": "E",
          "text": "Parce que lors d'une anémie à 50 %, la coopérativité sigmoïde est perdue et aucun O2 n'est libéré en dessous de 60 mmHg."
        }
      ],
      "correct": "B",
      "explanation": "Comme le montre le diagramme, en cas d'intoxication au CO à 50 %, la courbe a une allure hyperbolique et est déplacée vers la gauche : le CO lié bloque des sites de liaison et augmente simultanément l'affinité pour l'O2 des sous-unités restantes (état R). À PO2 = 40 mmHg, la quasi-totalité de l'O2 reste donc liée à la HbCO et ne peut presque pas être délivrée aux tissus, alors qu'en cas d'anémie pure (P50 normale ≈ 26 mmHg, sigmoïde), l'O2 est déchargé normalement (B correcte).",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 30",
      "svg": null
    },
    {
      "id": 5,
      "module": "SystemPhysiologie",
      "topic": "Système rénal : transport tubulaire & diurétiques",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quel mécanisme d'action explique l'effet diurétique du furosémide dans le néphron et quelle modification électrolytique favorise-t-il ?",
      "options": [
        {
          "key": "A",
          "text": "Inhibition du canal apical ENaC dans le canal collecteur ; entraîne une hyperkaliémie marquée."
        },
        {
          "key": "B",
          "text": "Blocage de la Na+-K+-ATPase basolatérale dans le tubule distal ; entraîne une hypercalcémie."
        },
        {
          "key": "C",
          "text": "Inhibition du cotransporteur SGLT2 dans le tubule proximal ; entraîne une acidose métabolique."
        },
        {
          "key": "D",
          "text": "Antagonisme au niveau du récepteur V2 dans le canal collecteur ; bloque l'insertion de l'aquaporine-2."
        },
        {
          "key": "E",
          "text": "Inhibition du cotransporteur NKCC2 dans la branche large ascendante de l'anse de Henle ; hypokaliémie."
        }
      ],
      "correct": "E",
      "explanation": "Les diurétiques de l'anse comme le furosémide (et le bumétanide) inhibent le cotransporteur apical Na+-K+-2Cl− (NKCC2) dans la branche large ascendante de l'anse de Henle (TAL). En raison de l'apport accru de Na+ au niveau du canal collecteur d'aval, une plus grande quantité de Na+ y est réabsorbée via ENaC et du K+ est sécrété en échange, ce qui favorise une hypokaliémie. L'amiloride inhibe ENaC et épargne le potassium (A incorrecte). Les inhibiteurs de SGLT2 sont des antidiabétiques (C incorrecte).",
      "source_ref": "4.03-4.04 - Système rénal 2 (David Hoogewijs).pdf, S. 19"
    },
    {
      "id": 6,
      "module": "SystemPhysiologie",
      "topic": "Système rénal : hémodynamique intrarénale",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q07_renal_druckprofil.png",
      "image_caption": "Profil de la pression hydrostatique intravasculaire le long des vaisseaux rénaux.",
      "stem": "Considérez les deux artérioles montées en série dans le profil de pression intrarénal (P_glom ≈ 55 mmHg, péritubulaire ≈ 18 mmHg). Quelle réponse vasculaire augmente simultanément la pression de filtration glomérulaire (P_glom) ET abaisse la pression hydrostatique dans les capillaires péritubulaires situés en aval ?",
      "options": [
        {
          "key": "A",
          "text": "Vasodilatation de l'artériole afférente (↓ R_aff) avec artériole efférente inchangée."
        },
        {
          "key": "B",
          "text": "Vasoconstriction de l'artériole afférente (↑ R_aff) combinée à une dilatation de l'artériole efférente (↓ R_eff)."
        },
        {
          "key": "C",
          "text": "Vasodilatation isolée de l'artériole efférente (↓ R_eff) à R_aff constante."
        },
        {
          "key": "D",
          "text": "Vasoconstriction de l'artériole efférente (↑ R_eff) avec artériole afférente inchangée."
        },
        {
          "key": "E",
          "text": "Vasoconstriction maximale et simultanée à la fois de R_aff et de la veine rénale."
        }
      ],
      "correct": "D",
      "explanation": "Une constriction de l'artériole efférente (↑ R_eff) retient le sang en amont de cette résistance et augmente ainsi P_glom (~55 → >60 mmHg), tandis qu'en aval (dans les capillaires péritubulaires), une chute de pression plus importante se produit et la pression péritubulaire diminue (< 18 mmHg, D correcte). Une dilatation de R_aff (A) augmente les deux pressions ; une constriction de R_aff ou une dilatation de R_eff abaisse P_glom (B, C incorrectes).",
      "source_ref": "4.03-4.04 - Système rénal 2 (David Hoogewijs).pdf, S. 8",
      "svg": null
    },
    {
      "id": 7,
      "module": "SystemPhysiologie",
      "topic": "Système digestif : sécrétions gastro-intestinales",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quel liquide digestif est produit par le foie, stocké dans la vésicule biliaire et ne contient aucune enzyme digestive propre, mais est essentiel pour l'émulsification des lipides ?",
      "options": [
        {
          "key": "A",
          "text": "Suc pancréatique"
        },
        {
          "key": "B",
          "text": "Suc gastrique"
        },
        {
          "key": "C",
          "text": "Bile"
        },
        {
          "key": "D",
          "text": "Suc intestinal"
        },
        {
          "key": "E",
          "text": "Salive"
        }
      ],
      "correct": "C",
      "explanation": "La bile est produite dans le foie, stockée et concentrée dans la vésicule biliaire, puis déversée dans le duodénum via le canal cholédoque. Elle contient des sels/acides biliaires pour l'émulsification des graisses alimentaires (augmentation de la surface d'attaque pour les lipases), mais aucune enzyme digestive. Le suc pancréatique (amylase, lipase, protéases), le suc gastrique (pepsinogène/pepsine, lipase gastrique), le suc intestinal (disaccharidases, peptidases) et la salive (α-amylase, lipase linguale) contiennent en revanche des enzymes.",
      "source_ref": "5.01-5.02 - Sytème digestif (Yann Ravussin).pdf, S. 53"
    },
    {
      "id": 8,
      "module": "SystemPhysiologie",
      "topic": "Système digestif : microbiote & fibres alimentaires",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "La cellulose végétale n'est pas hydrolysable par les enzymes digestives humaines dans l'intestin grêle. Quel rôle physiologique majeur les fibres alimentaires indigestibles (p. ex. cellulose, hémicellulose) jouent-elles dans le gros intestin ?",
      "options": [
        {
          "key": "A",
          "text": "La cellulose est directement clivée en glucose libre dans l'intestin grêle par les lactases de la bordure en brosse."
        },
        {
          "key": "B",
          "text": "Les fibres insolubles augmentent le volume fécal ; les fibres solubles sont fermentées en SCFA dans le côlon."
        },
        {
          "key": "C",
          "text": "La cellulose végétale est déjà dégradée dans la cavité buccale par l'α-amylase salivaire."
        },
        {
          "key": "D",
          "text": "Les fibres insolubles passent directement dans la lymphe au niveau de l'iléon via SGLT1 et les chylomicrons."
        },
        {
          "key": "E",
          "text": "L'absence d'apport en cellulose déclenche une sécrétion accrue de pepsine dans le duodénum."
        }
      ],
      "correct": "B",
      "explanation": "Les polysaccharides végétaux non digestibles (fibres alimentaires telles que la cellulose) traversent l'intestin grêle sans être digérés et constituent dans le côlon le substrat principal de la fermentation bactérienne par le microbiote. Cela produit notamment des acides gras à chaîne courte (Short-Chain Fatty Acids, SCFA), qui servent de source d'énergie aux colonocytes et ont des effets anti-inflammatoires et métaboliques. Une absorption directe via SGLT1 (A) ou une incorporation dans les chylomicrons (D) n'a pas lieu.",
      "source_ref": "5.03-5.04 - Sytème digestif (Yann Ravussin).pdf, S. 25"
    },
    {
      "id": 9,
      "module": "SystemPhysiologie",
      "topic": "Équilibre acide-base : diagramme de Van Slyke",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q10_van_slyke.png",
      "image_caption": "Diagramme de Van Slyke / Davenport avec le point normal N, les isobares de PCO2 et la ligne tampon.",
      "stem": "Analysez, dans le diagramme de Davenport / Van Slyke représenté, l'évolution d'une acidose respiratoire aiguë depuis le point normal N (pH 7,40, [HCO3−] 24 mmol/L, PCO2 40 mmHg) jusqu'à l'isobare PCO2 = 60 mmHg. Pourquoi [HCO3−] augmente-t-elle légèrement le long de la ligne tampon normale pour atteindre ~27–28 mmol/L ?",
      "options": [
        {
          "key": "A",
          "text": "Par la formation immédiatement déclenchée de nouveaux ions HCO3− dans les glomérules en quelques secondes."
        },
        {
          "key": "B",
          "text": "Par le tamponnement chimique des ions H+ issus de CO2 + H2O par des tampons non-bicarbonate tels que l'hémoglobine."
        },
        {
          "key": "C",
          "text": "Par un triplement réflexe de la ventilation alvéolaire lors de l'élévation de la PCO2."
        },
        {
          "key": "D",
          "text": "Par précipitation spontanée du calcium plasmatique avec diminution simultanée de la PCO2 artérielle à 20 mmHg."
        },
        {
          "key": "E",
          "text": "Par inhibition complète de l'anhydrase carbonique dans tous les érythrocytes et tubules rénaux."
        }
      ],
      "correct": "B",
      "explanation": "Lors d'une augmentation aiguë de la PCO2 (40 → 60 mmHg), la loi d'action de masse CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3− se déplace vers la droite. Les ions H+ produits sont immédiatement captés par les tampons non-bicarbonate (principalement la désoxyhémoglobine et les protéines intracellulaires), ce qui laisse un ion HCO3− dans le plasma pour chaque proton H+ tamponné, et le point se déplace vers le haut et la gauche le long de la ligne tampon normale (B correcte).",
      "source_ref": "4.05-4.06 - Système rénal 3 (David Hoogewijs).pdf, S. 19",
      "svg": null
    },
    {
      "id": 10,
      "module": "SystemPhysiologie",
      "topic": "Système endocrinien : transport & demi-vie",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelle affirmation concernant le transport sanguin, le stockage et les récepteurs des hormones humaines est FAUSSE ?",
      "options": [
        {
          "key": "A",
          "text": "Les hormones peptidiques hydrophiles sont fréquemment stockées dans des granules de sécrétion et libérées par exocytose."
        },
        {
          "key": "B",
          "text": "Les hormones stéroïdiennes et thyroïdiennes hydrophobes circulent principalement liées à des protéines de transport ; seule la fraction libre est active."
        },
        {
          "key": "C",
          "text": "Les catécholamines (p. ex. l'adrénaline) sont fortement lipophiles, diffusent librement à travers la membrane plasmique et agissent via des récepteurs nucléaires."
        },
        {
          "key": "D",
          "text": "Les hormones thyroïdiennes constituent une exception parmi les hormones lipophiles, car leur précurseur est stocké de manière extracellulaire dans le colloïde."
        },
        {
          "key": "E",
          "text": "Les hormones stéroïdiennes lipophiles sont synthétisées à la demande à partir du cholestérol et ne sont pas stockées en réserve dans des vésicules."
        }
      ],
      "correct": "C",
      "explanation": "L'affirmation C est fausse : les catécholamines (adrénaline, noradrénaline) sont des dérivés d'acides aminés hydrophiles, sont stockées dans les granules chromaffines, circulent sous forme libre avec une demi-vie courte et se lient à des récepteurs couplés aux protéines G (GPCR : récepteurs α- et β-adrénergiques) à la surface cellulaire, et NON à des récepteurs nucléaires (A, B, D, E correctes).",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 31",
      "subtype": "A-neg"
    },
    {
      "id": 11,
      "module": "SystemPhysiologie",
      "topic": "Système immunitaire : immunité innée vs adaptive",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelle caractéristique est propre au système immunitaire inné et le distingue du système immunitaire adaptatif (acquis) ?",
      "options": [
        {
          "key": "A",
          "text": "Reconnaissance rapide de PAMP conservés par des récepteurs codés dans la lignée germinale (PRR) en quelques minutes."
        },
        {
          "key": "B",
          "text": "Sélection clonale et prolifération de lymphocytes spécifiques d'un antigène sur plusieurs jours."
        },
        {
          "key": "C",
          "text": "Formation de cellules mémoires à longue durée de vie et haute spécificité par hypermutation somatique."
        },
        {
          "key": "D",
          "text": "Reconnaissance exclusive de peptides après présentation sur le CMH-I ou le CMH-II."
        },
        {
          "key": "E",
          "text": "Sécrétion d'anticorps neutralisants de haute affinité par des plasmocytes différenciés."
        }
      ],
      "correct": "A",
      "explanation": "Le système immunitaire inné réagit immédiatement (en quelques minutes à quelques heures) via des récepteurs de reconnaissance de motifs moléculaires (PRR) invariants, codés dans la lignée germinale, qui reconnaissent des motifs moléculaires associés aux pathogènes (PAMP) conservés. La sélection/expansion clonale (B), la mémoire immunitaire et l'hypermutation somatique (C), la reconnaissance spécifique du complexe peptide-CMH par les cellules T (D) ainsi que la sécrétion d'anticorps par les plasmocytes (E) sont des caractéristiques de l'immunité adaptative.",
      "source_ref": "7.01-7.02 - Einführung in das Immunsystem (Jens Stein).pdf, S. 9"
    },
    {
      "id": 12,
      "module": "SystemPhysiologie",
      "topic": "Neuroanatomie fonctionnelle : lobes corticaux",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q13_cortex_lappen.png",
      "image_caption": "Vue latérale de l'hémisphère cérébral gauche montrant les quatre lobes corticaux et les sillons principaux.",
      "stem": "En vous basant sur l'organisation fonctionnelle de l'hémisphère cérébral gauche illustrée, associez à une lésion circonscrite d'un lobe cortical le déficit fonctionnel typique correspondant :",
      "options": [
        {
          "key": "A",
          "text": "Lésion dans le lobe pariétal en arrière (caudal) du sillon central → perte controlatérale de la perception visuelle primaire."
        },
        {
          "key": "B",
          "text": "Lésion dans le lobe frontal en avant (rostral) du sillon central → perte de la voie auditive primaire dans A1."
        },
        {
          "key": "C",
          "text": "Lésion dans le lobe temporal en dessous (ventral) de la scissure de Sylvius → altération de l'audition (A1) et de la reconnaissance visuelle des objets."
        },
        {
          "key": "D",
          "text": "Lésion dans le lobe occipital au pôle caudal → paralysie isolée de la musculature de la main controlatérale (M1)."
        },
        {
          "key": "E",
          "text": "Lésion directement en avant du sillon central → perte complète de la sensibilité tactile somatosensorielle (S1)."
        }
      ],
      "correct": "C",
      "explanation": "Dans la subdivision schématique du cortex, le lobe temporal situé sous le sillon latéral (scissure de Sylvius) correspond au siège du cortex auditif primaire (A1) ainsi qu'à des aires de reconnaissance visuelle des objets d'ordre supérieur (C correcte). Lobe occipital = V1 vision (A/D incorrectes), lobe frontal rostral au sillon central = M1 motricité (B/E incorrectes), lobe pariétal caudal au sillon central = S1 somatosensoriel.",
      "source_ref": "8.03-8.04 - Neurophysiologie_part2 (Michael Schmid).pdf, S. 23",
      "svg": null
    },
    {
      "id": 13,
      "module": "Lokom",
      "topic": "Tissu conjonctif : cellules & inflammation",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles cellules mobiles (« infiltrantes ») du tissu conjonctif libèrent rapidement de l'histamine et de l'héparine à partir de leurs granulations lors de réactions allergiques et d'inflammations ?",
      "options": [
        {
          "key": "A",
          "text": "Fibrocytes au repos de la couche fibreuse (stratum fibrosum)."
        },
        {
          "key": "B",
          "text": "Mastocytes dans le tissu conjonctif."
        },
        {
          "key": "C",
          "text": "Plasmocytes sécrétant des anticorps."
        },
        {
          "key": "D",
          "text": "Ostéocytes emmurés dans les lamelles osseuses."
        },
        {
          "key": "E",
          "text": "Chondroblastes périchondraux dans le cartilage."
        }
      ],
      "correct": "B",
      "explanation": "Les mastocytes sont des cellules du tissu conjonctif qui, lors de leur activation (p. ex. par les IgE lors d'allergies ou par des stimuli inflammatoires), libèrent de l'histamine, de l'héparine et des médiateurs inflammatoires. Les fibrocytes sont des cellules fixes du tissu conjonctif au repos (A incorrecte), les plasmocytes produisent des anticorps (C incorrecte), et les ostéocytes ou chondroblastes sont des cellules des tissus de soutien (D, E incorrectes).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 20"
    },
    {
      "id": 14,
      "module": "Lokom",
      "topic": "Tissu conjonctif : coloration des fibres & histologie (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q15_elastische_fasern.png",
      "image_caption": "Coupe histologique d'alvéoles pulmonaires avec coloration spéciale des septa alvéolaires.",
      "stem": "Sur cette coupe histologique de poumon, certaines fibres des septa alvéolaires apparaissent sélectivement en violet foncé à noir. De quelles fibres et de quelle méthode de coloration s'agit-il ici ?",
      "options": [
        {
          "key": "A",
          "text": "Fibres élastiques révélées par la coloration résorcine-fuchsine."
        },
        {
          "key": "B",
          "text": "Fibres réticulaires (collagène de type III) révélées par l'imprégnation argentique de Gomori."
        },
        {
          "key": "C",
          "text": "Fibres de collagène de type I révélées par la coloration trichrome de Goldner."
        },
        {
          "key": "D",
          "text": "Corps de Nissl révélés par une coloration au violet de crésyl."
        },
        {
          "key": "E",
          "text": "Dépôts de glycogène révélés par la réaction du PAS."
        }
      ],
      "correct": "A",
      "explanation": "La coloration résorcine-fuchsine (selon Weigert) colore spécifiquement les fibres élastiques en violet foncé à noir, nettement visibles ici dans les septa alvéolaires du poumon (force de rappel élastique lors de l'expiration). La coloration de Gomori (B) met en évidence les fibres de réticuline en noir par des sels d'argent, mais présente une structure en réseau réticulaire typique ; Goldner (C) colore les fibres de collagène en vert vif.",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 35"
    },
    {
      "id": 15,
      "module": "Lokom",
      "topic": "Tissu conjonctif : matrice extracellulaire",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelle affirmation concernant la matrice extracellulaire (MEC) du tissu conjonctif est FAUSSE ?",
      "options": [
        {
          "key": "A",
          "text": "Les glycosaminoglycanes (GAG) sont des polysaccharides non ramifiés, chargés négativement, dotés d'une forte capacité de liaison de l'eau."
        },
        {
          "key": "B",
          "text": "La fibronectine est un filament cytosquelettique purement intracellulaire dépourvu de domaines de liaison pour les intégrines cellulaires ou le collagène."
        },
        {
          "key": "C",
          "text": "Les protéoglycanes sont constitués d'une protéine centrale (core protein) sur laquelle sont liées de manière covalente des chaînes de GAG."
        },
        {
          "key": "D",
          "text": "L'acide hyaluronique, en tant que GAG particulièrement grand et non sulfaté, forme d'immenses agrégats riches en eau dans la substance fondamentale."
        },
        {
          "key": "E",
          "text": "Via les intégrines, la matrice extracellulaire est couplée mécaniquement et au niveau de la signalisation au cytosquelette d'actine intracellulaire."
        }
      ],
      "correct": "B",
      "explanation": "L'affirmation B est fausse : la fibronectine est une glycoprotéine d'adhésion extracellulaire majeure de la MEC qui se lie via des motifs RGD aux intégrines cellulaires ainsi qu'au collagène et aux protéoglycanes, ancrant ainsi les cellules à la matrice (A, C, D, E correctes).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 38",
      "subtype": "A-neg"
    },
    {
      "id": 16,
      "module": "Lokom",
      "topic": "Tissus de soutien : cartilage élastique (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q17_elastischer_knorpel.png",
      "image_caption": "Préparation histologique d'un tissu de soutien après coloration spéciale (résorcine-fuchsine).",
      "stem": "Parmi les localisations anatomiques suivantes, où le tissu de soutien représenté histologiquement ne se trouve-t-il typiquement PAS ?",
      "options": [
        {
          "key": "A",
          "text": "Pavillon de l'oreille (pavillon auriculaire)"
        },
        {
          "key": "B",
          "text": "Épiglotte et base des plis vocaux"
        },
        {
          "key": "C",
          "text": "Trompe d'Eustache (trompe auditive)"
        },
        {
          "key": "D",
          "text": "Cartilage articulaire des diarthroses (articulations synoviales)"
        },
        {
          "key": "E",
          "text": "Petits anneaux cartilagineux des petites bronches"
        }
      ],
      "correct": "D",
      "explanation": "La préparation montre du cartilage élastique (coloration résorcine-fuchsine montrant un réseau dense de fibres élastiques violet-noir entre les chondrocytes situés dans leurs lacunes). Le cartilage élastique se trouve dans le pavillon de l'oreille, le conduit auditif externe, la trompe d'Eustache, l'épiglotte et les petites bronches. Le cartilage articulaire est en revanche constitué de cartilage hyalin dépourvu de périchondre.",
      "source_ref": "2.01-2.03 - Tissu de soutien-Stützgewebe 1 Cartilage-Knorpel (Franck Girard).pdf, S. 21"
    },
    {
      "id": 17,
      "module": "Lokom",
      "topic": "Tissus de soutien : croissance du cartilage",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles cellules sont directement responsables de la formation de nouvelle matrice cartilagineuse à la surface lors de la croissance par apposition (en épaisseur) du tissu cartilagineux ?",
      "options": [
        {
          "key": "A",
          "text": "Chondroclastes provenant de la circulation sanguine."
        },
        {
          "key": "B",
          "text": "Chondrocytes profonds au sein des groupes isogéniques."
        },
        {
          "key": "C",
          "text": "Ostéocytes voisins de la lamelle osseuse externe."
        },
        {
          "key": "D",
          "text": "Chondroblastes issus de la couche chondrogénique du périchondre."
        },
        {
          "key": "E",
          "text": "Fibrocytes de la couche fibreuse dense du périoste."
        }
      ],
      "correct": "D",
      "explanation": "La croissance appositionnelle (croissance en épaisseur depuis la périphérie) s'effectue à partir du périchondre : les cellules progénitrices mésenchymateuses ou chondrogéniques de la couche interne (couche chondrogénique / stratum chondrogenicum) se différencient en chondroblastes et déposent de la nouvelle matrice cartilagineuse à l'extérieur. La croissance interstitielle depuis l'intérieur s'effectue quant à elle par division de chondrocytes déjà logés dans des lacunes, formant des groupes isogéniques (B incorrecte).",
      "source_ref": "2.01-2.03 - Tissu de soutien-Stützgewebe 1 Cartilage-Knorpel (Franck Girard).pdf, S. 28"
    },
    {
      "id": 18,
      "module": "Lokom",
      "topic": "Tissus de soutien : cartilage hyalin & chondrone (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q19_knorpel_chondron.png",
      "image_caption": "Détail histologique de cartilage hyalin avec structures numérotées (1–5).",
      "stem": "Quel numéro dans la coupe de cartilage hyalin illustrée désigne la matrice interterritoriale (zone interterritoriale), riche en collagène et moins basophile ?",
      "options": [
        {
          "key": "A",
          "text": "Numéro 1"
        },
        {
          "key": "B",
          "text": "Numéro 2"
        },
        {
          "key": "C",
          "text": "Numéro 3"
        },
        {
          "key": "D",
          "text": "Numéro 4"
        },
        {
          "key": "E",
          "text": "Numéro 5"
        }
      ],
      "correct": "B",
      "explanation": "Dans le cartilage hyalin, les repères indiquent : 1 = groupe isogénique (clone cellulaire issu de la mitose d'un chondrocyte), 2 = matrice interterritoriale (zone plus claire située entre les chondrones avec une proportion plus élevée de collagène de type II), 3 = chondrocyte dans sa lacune, 4 = matrice territoriale (zone basophile riche en protéoglycanes entourant les lacunes), 5 = chondrone (unité fonctionnelle composée du ou des chondrocyte(s), de la lacune et de la capsule territoriale).",
      "source_ref": "2.01-2.03 - Tissu de soutien-Stützgewebe 1 Cartilage-Knorpel (Franck Girard).pdf, S. 20"
    },
    {
      "id": 19,
      "module": "Lokom",
      "topic": "Tissus de soutien : résorption osseuse & ostéoclastes",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quel type cellulaire creuse les lacunes dites de Howship lors du remodelage osseux, de quelle lignée cellulaire provient-il et quel pH y règne localement pendant la résorption ?",
      "options": [
        {
          "key": "A",
          "text": "Ostéoblaste ; cellule souche mésenchymateuse ; pH local ~7,8"
        },
        {
          "key": "B",
          "text": "Chondroclaste ; cellule progénitrice mésenchymateuse ; pH local ~8,2"
        },
        {
          "key": "C",
          "text": "Ostéocyte ; cellule souche hématopoïétique ; pH local ~7,4"
        },
        {
          "key": "D",
          "text": "Cellule ostéoprogénitrice ; crête neurale ; pH local ~6,0"
        },
        {
          "key": "E",
          "text": "Ostéoclaste ; lignée monocytes-macrophages ; pH local ~4,5"
        }
      ],
      "correct": "E",
      "explanation": "Les ostéoclastes sont de grandes cellules de résorption multinucléées (polyploïdes) formées par la fusion de précurseurs de la lignée hématopoïétique monocytes-macrophages. Dans la lacune de Howship scellée, ils pompent des protons (H+) et sécrètent des hydrolases lysosomales, abaissant le pH à environ 4,5, ce qui dissout à la fois la phase minérale inorganique d'hydroxyapatite et la matrice organique ostéoïde (collagène de type I).",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 13"
    },
    {
      "id": 20,
      "module": "Lokom",
      "topic": "Tissus de soutien : os lamellaire / ostéon (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q21_osteon_kompakta.png",
      "image_caption": "Coupe transversale d'une diaphyse d'os long usé (lame mince d'os compact).",
      "stem": "Quelle structure chemine au centre des lamelles osseuses concentriques illustrées, et comment les canaux centraux voisins communiquent-ils entre eux transversalement par rapport à l'axe longitudinal ?",
      "options": [
        {
          "key": "A",
          "text": "Au centre chemine le canal de Volkmann ; les connexions transversales sont formées par des fibres de Sharpey."
        },
        {
          "key": "B",
          "text": "Au centre se trouve la moelle osseuse rouge ; les nutriments diffusent uniquement par le périoste."
        },
        {
          "key": "C",
          "text": "Au centre se trouve une lacune cartilagineuse ; les connexions transversales se font par des desmosomes."
        },
        {
          "key": "D",
          "text": "Au centre chemine la ligne cimentante ; les connexions transversales passent dans la lamelle générale."
        },
        {
          "key": "E",
          "text": "Au centre chemine le canal de Havers ; les connexions transversales sont formées par les canaux de Volkmann."
        }
      ],
      "correct": "E",
      "explanation": "L'unité fondamentale de l'os lamellaire compact est l'ostéon (système de Havers) : 8 à 15 lamelles osseuses concentriques entourent un canal de Havers longitudinal contenant de l'endoste, des capillaires et des fibres nerveuses. Les canaux de Volkmann transversaux ou obliques relient les canaux de Havers entre eux ainsi qu'au périoste et à la cavité médullaire. Les ostéocytes situés dans les lacunes communiquent par leurs prolongements à travers les canalicules (canaliculi).",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 26"
    },
    {
      "id": 21,
      "module": "Lokom",
      "topic": "Tissu musculaire : musculature squelettique & ultrastructure",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Laquelle des affirmations suivantes concernant les modifications structurales d'un sarcomère de muscle squelettique lors d'une contraction isotonique N'EST PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "La largeur de la strie claire I diminue nettement en raison du glissement plus profond des filaments d'actine."
        },
        {
          "key": "B",
          "text": "La zone centrale H située à l'intérieur de la strie A se rétrécit pendant le raccourcissement."
        },
        {
          "key": "C",
          "text": "Les filaments d'actine et de myosine raccourcissent chacun activement leur propre longueur moléculaire d'environ 30 %."
        },
        {
          "key": "D",
          "text": "La largeur de la strie sombre A reste constante tout au long du cycle de contraction."
        },
        {
          "key": "E",
          "text": "La distance entre deux stries Z (lignes Z) adjacentes diminue proportionnellement au raccourcissement du sarcomère."
        }
      ],
      "correct": "C",
      "explanation": "L'affirmation C est fausse (théorie du glissement des myofilaments) : ni les filaments d'actine ni les filaments de myosine ne se raccourcissent eux-mêmes — ils glissent les uns le long des autres de manière dépendante de l'ATP ! Par conséquent, la largeur de la strie A (longueur des filaments épais de myosine) reste constante. La strie I et la zone H se rétrécissent, et la distance entre les stries Z (lignes Z) diminue, ce qui raccourcit le sarcomère dans son ensemble.",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 37",
      "subtype": "A-neg"
    },
    {
      "id": 22,
      "module": "Lokom",
      "topic": "Tissu musculaire : costamères & dystrophie musculaire",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelle protéine adaptatrice des costamères relie, dans le muscle squelettique, les filaments d'actine du cytosquelette au complexe glycoprotéique transmembranaire (dystroglycanes/sarcoglycanes) de la membrane basale et est défectueuse dans la dystrophie musculaire de Duchenne ?",
      "options": [
        {
          "key": "A",
          "text": "Troponine C"
        },
        {
          "key": "B",
          "text": "Nébuline"
        },
        {
          "key": "C",
          "text": "Connexine 43"
        },
        {
          "key": "D",
          "text": "Calmoduline"
        },
        {
          "key": "E",
          "text": "Dystrophine"
        }
      ],
      "correct": "E",
      "explanation": "La dystrophine est une grande protéine adaptatrice subsarcolémique appartenant au complexe dystrophine-glycoprotéines des costamères (elle ancre les stries Z à la membrane basale extracellulaire via l'actine). Une mutation récessive liée au chromosome X entraîne l'absence de dystrophine fonctionnelle dans la dystrophie musculaire de Duchenne (DMD), ce qui rend le sarcolemme vulnérable aux contraintes mécaniques, provoque un influx massif de Ca²⁺ et conduit à une nécrose progressive des fibres musculaires.",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 28"
    },
    {
      "id": 23,
      "module": "Zelle",
      "topic": "Méthodes en histologie : colorations (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q24_goldner_niere.png",
      "image_caption": "Coupe histologique du cortex rénal montrant un glomérule et des tubules (barre d'échelle : 50 µm).",
      "stem": "Quelle technique de coloration histologique a été utilisée sur la coupe de rein présentée, dans laquelle les noyaux cellulaires sont colorés en bleu-violet foncé, le cytoplasme en rouge-rose et les fibres de collagène de la matrice extracellulaire en vert brillant ?",
      "options": [
        {
          "key": "A",
          "text": "Coloration trichrome de Goldner (noyaux foncés, collagène vert)"
        },
        {
          "key": "B",
          "text": "Coloration standard Hématoxyline-Éosine (HE)"
        },
        {
          "key": "C",
          "text": "Coloration Azan (azocarmin, bleu d'aniline, orange G)"
        },
        {
          "key": "D",
          "text": "Réaction au PAS (Periodic Acid–Schiff pour les composés mucosubstances/glucidiques)"
        },
        {
          "key": "E",
          "text": "Coloration basophile de Nissl au violet de crésyl"
        }
      ],
      "correct": "A",
      "explanation": "La coloration trichrome de Goldner associe trois colorants : l'hématoxyline colore les noyaux cellulaires en bleu-violet/noir, la fuchsine acide colore le cytoplasme en rouge-rose et le vert lumière (vert brillant) colore spécifiquement les fibres de collagène de la MEC en vert. Dans la coloration Azan, le collagène apparaîtrait en bleu ; dans l'HE, il est rose clair ; et la coloration de Nissl colore les acides nucléiques (ARN/corps de Nissl) en violet de crésyl.",
      "source_ref": "2.01-2.02 - Méthodes en histologie (Franck Girard).pdf, S. 19"
    },
    {
      "id": 24,
      "module": "Zelle",
      "topic": "Méthodes en histologie : microscopie optique",
      "type": "A",
      "tp_integrated": true,
      "image": null,
      "image_caption": null,
      "stem": "Comment le pouvoir de résolution d'un microscope optique est-il défini et quel est son ordre de grandeur approximatif ?",
      "options": [
        {
          "key": "A",
          "text": "Il correspond au grossissement total maximal obtenu en multipliant l'oculaire par l'objectif (~1000×)."
        },
        {
          "key": "B",
          "text": "Il décrit la distance de travail libre entre la lentille frontale de l'objectif et la lamelle couvre-objet (~10 mm)."
        },
        {
          "key": "C",
          "text": "Il définit l'épaisseur optimale d'une coupe à la paraffine au microtome (environ 5 à 10 µm)."
        },
        {
          "key": "D",
          "text": "Il s'agit de la plus petite distance séparant deux points pouvant encore être distingués (environ 0,2 µm en lumière visible)."
        },
        {
          "key": "E",
          "text": "Il est d'environ 0,2 nm grâce à la longueur d'onde de la lumière et permet d'observer des lipides individuels."
        }
      ],
      "correct": "D",
      "explanation": "Le pouvoir de résolution (d_min ≈ 0,61 · λ / ON, selon la formule d'Abbe) est la distance minimale entre deux points distincts permettant encore de les percevoir comme séparés. Dans un microscope optique conventionnel, la limite est d'environ 0,2 à 0,25 µm en raison de la longueur d'onde de la lumière visible (400 à 700 nm) et de l'ouverture numérique maximale de l'objectif (ON ≈ 1,4 avec immersion d'huile).",
      "source_ref": "2.01-2.02 - Méthodes en histologie (Franck Girard).pdf, S. 3"
    },
    {
      "id": 25,
      "module": "Zelle",
      "topic": "Tissu épithélial : glandes exocrines & mode de sécrétion (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q26_talgdruese_hist.png",
      "image_caption": "Coupe HE de peau velue montrant une glande annexée à un follicule pileux.",
      "stem": "Quelle glande est visible dans la partie supérieure gauche de cette préparation cutanée à côté du follicule pileux, et par quel mode de sécrétion se caractérise-t-elle ?",
      "options": [
        {
          "key": "A",
          "text": "Glande sudoripare eccrine ; sécrétion mérocrine par exocytose sans perte de substance cellulaire"
        },
        {
          "key": "B",
          "text": "Follicules thyroïdiens endocrines ; libération des précurseurs directement dans le réseau capillaire"
        },
        {
          "key": "C",
          "text": "Glande sudoripare apocrine ; détachement de vésicules cytoplasmiques apicales dans la lumière"
        },
        {
          "key": "D",
          "text": "Glande de Brunner du duodénum ; sécrétion mérocrine d'un mucus alcalin"
        },
        {
          "key": "E",
          "text": "Glande sébacée (glandula sebacea) ; sécrétion holocrine par désintégration cellulaire complète"
        }
      ],
      "correct": "E",
      "explanation": "La préparation montre, à côté des follicules pileux coupés obliquement, les glandes sébacées alvéolaires/acineuses ramifiées typiques (unités pilosébacées) aux cellules claires, spumeuses et vacuolisées (riches en lipides). Lors de la sécrétion holocrine, la cellule entière se désintègre en un produit de sécrétion lipidique (sébum). Les glandes sudoripares mérocrines (eccrines), en revanche, sont des glandes tubuleuses contournées dépourvues d'association avec un poil.",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe II (Franck Girard).pdf, S. 37"
    },
    {
      "id": 26,
      "module": "Zelle",
      "topic": "Tissu épithélial : spécialisations & classification",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Laquelle des affirmations suivantes concernant la classification et les différenciations de surface des épithéliums est FAUSSE ?",
      "options": [
        {
          "key": "A",
          "text": "Toutes les cellules d'un épithélium pseudostratifié reposent directement sur la membrane basale, mais toutes n'atteignent pas la surface libre."
        },
        {
          "key": "B",
          "text": "Les stéréocils de l'épididyme sont de longs prolongements apicaux immobiles (à base d'actine) qui participent à la résorption."
        },
        {
          "key": "C",
          "text": "Les kinocils de l'appareil respiratoire contiennent des microtubules et se déplacent de manière coordonnée pour évacuer le mucus."
        },
        {
          "key": "D",
          "text": "Les épithéliums de revêtement sont vascularisés par un réseau particulièrement dense de capillaires sanguins intraépithéliaux propres."
        },
        {
          "key": "E",
          "text": "L'urothélium (épithélium transitionnel) possède des cellules superficielles « en parapluie » dotées d'une crusta riche en plaques (uroplakines) formant une barrière contre l'urine."
        }
      ],
      "correct": "D",
      "explanation": "Les épithéliums sont avasculaires — ils ne contiennent AUCUN vaisseau sanguin, mais sont alimentés en oxygène et nutriments par diffusion à travers la membrane basale à partir du tissu conjonctif sous-jacent (chorion / lamina propria). Toutes les autres propositions sont des faits d'histologie tout à fait corrects.",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 23"
    },
    {
      "id": 27,
      "module": "Zelle",
      "topic": "Membrane cellulaire : potentiel de repos & Nernst (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q28_membranpotential_k.png",
      "image_caption": "Enregistrement intracellulaire du potentiel de membrane au repos Vm lors d'une augmentation de [K⁺]e (4 → 20 mmol/L).",
      "stem": "Dans l'expérience illustrée, la concentration [K⁺]e augmente de 4 à 20 mmol/L. Pourquoi la dépolarisation réellement mesurée de la cellule n'est-elle que de ΔVm = +22 mV (−75 → −53 mV), alors que l'équation de Nernst pour le potassium pur prédit un déplacement de +43 mV ?",
      "options": [
        {
          "key": "A",
          "text": "Parce qu'à 20 mmol/L de [K⁺]e, une faible perméabilité de repos finie pour le Na⁺ (selon l'équation de GHK) atténue la dépolarisation"
        },
        {
          "key": "B",
          "text": "Parce que les ions K⁺ sont chargés positivement au potentiel de repos et hyperpolarisent donc l'intérieur de la cellule"
        },
        {
          "key": "C",
          "text": "Parce que la pompe Na⁺/K⁺-ATPase réexporte activement le K⁺ vers l'espace extracellulaire pendant l'échelon à 20 mmol/L"
        },
        {
          "key": "D",
          "text": "Parce que tous les canaux Na⁺ voltage-dépendants restent déjà ouverts au maximum à −75 mV"
        },
        {
          "key": "E",
          "text": "Parce que les ions Cl⁻ sont totalement imperméables à travers la membrane, ce qui empêche une variation de +43 mV"
        }
      ],
      "correct": "A",
      "explanation": "Dans le cas d'une électrode sélective pure au K⁺, Vm suivrait exactement la pente de Nernst (+61 mV pour une augmentation d'un facteur 10 → +43 mV pour un facteur 5). Une membrane cellulaire réelle possède, outre une perméabilité élevée au K⁺ (P_K), une perméabilité résiduelle faible mais mesurable au Na⁺ (P_Na / P_K ≈ 0,02 à 0,05). Selon l'équation de Goldman-Hodgkin-Katz (GHK), l'influx permanent de Na⁺ attire le potentiel vers E_Na (+60 mV), de sorte que le potentiel de repos réel (−75 mV) est plus dépolarisé que E_K (−90 mV) et que la dépolarisation induite par le K⁺ (+22 mV) est inférieure aux +43 mV prédits par Nernst.",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 58",
      "svg": null
    },
    {
      "id": 28,
      "module": "Zelle",
      "topic": "Membrane cellulaire : tonicité & transport de l'eau (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": null,
      "image_caption": null,
      "stem": "Qu'advient-il d'un érythrocyte humain (osmolalité intracellulaire ≈ 290 mOsm/kg H₂O) lorsqu'il est placé dans une solution de NaCl à 200 mM (en supposant une dissociation complète du NaCl et un coefficient de réflexion σ = 1) ?",
      "options": [
        {
          "key": "A",
          "text": "La solution est exactement isotonique (200 mOsm/L) ; le volume de l'érythrocyte reste constant."
        },
        {
          "key": "B",
          "text": "La solution est hypotonique ; l'eau pénètre dans la cellule, celle-ci gonfle fortement et finit par éclater (hémolyse)."
        },
        {
          "key": "C",
          "text": "La solution est hypertonique (~400 mOsm/L) ; l'eau sort par osmose et la cellule se crénèle (rétraction cellulaire)."
        },
        {
          "key": "D",
          "text": "Les ions Na⁺ et Cl⁻ diffusent librement dans la cellule jusqu'à ce que son osmolalité double."
        },
        {
          "key": "E",
          "text": "Seuls les ions K⁺ quittent la cellule par les aquaporines, tandis que l'eau ne franchit pas la membrane."
        }
      ],
      "correct": "C",
      "explanation": "Une solution de NaCl à 200 mM (0,2 M) se dissocie en ions Na⁺ et Cl⁻ et présente donc une osmolalité effective (tonicité) d'environ 2 × 200 = 400 mOsm/L. Comparée au cytoplasme (~290 à 300 mOsm/kg), elle est nettement hyperosmotique et hypertonique (étant donné que σ_NaCl ≈ 1). L'eau quitte la cellule par osmose le long du gradient osmotique (notamment via AQP-1), ce qui entraîne une perte de volume et la crénelation de l'érythrocyte.",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 41"
    },
    {
      "id": 29,
      "module": "Zelle",
      "topic": "Membrane cellulaire : voltage-clamp & bloqueurs de canaux (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q30_voltage_clamp_ttx_tea.png",
      "image_caption": "Enregistrement en voltage-clamp sur axone dans les conditions contrôles ainsi qu'en présence de TTX et de TEA.",
      "stem": "Considérez le tracé 4 (+ TEA) dans le protocole de voltage-clamp illustré. Pourquoi le courant entrant sodique isolé (I_Na) retombe-t-il rapidement vers la ligne zéro en environ 1 à 2 ms, alors que le potentiel de maintien reste maintenu sans changement à 0 mV ?",
      "options": [
        {
          "key": "A",
          "text": "Parce que la concentration intracellulaire de Na⁺ augmente pour dépasser 150 mmol/L en moins d'1 ms"
        },
        {
          "key": "B",
          "text": "Parce que le TEA bloque non seulement les canaux K⁺, mais aussi avec retard tous les canaux Na⁺ voltage-dépendants"
        },
        {
          "key": "C",
          "text": "Parce que la pompe Na⁺/K⁺-ATPase repompe activement la totalité de l'influx sodique à l'échelle de la milliseconde"
        },
        {
          "key": "D",
          "text": "Parce que le saut de potentiel à 0 mV revient à −65 mV avant même d'atteindre 1 ms"
        },
        {
          "key": "E",
          "text": "Parce que les canaux Na⁺ voltage-dépendants s'inactivent rapidement de manière dépendante du temps après une activation rapide"
        }
      ],
      "correct": "E",
      "explanation": "Les canaux Na⁺ voltage-dépendants (Nav) s'ouvrent rapidement lors d'une dépolarisation (porte d'activation m), mais se ferment en ~1 à 2 ms sous l'effet d'une porte d'inactivation h dépendante du potentiel et du temps, même si la membrane reste dépolarisée (état inactivé). Par conséquent, le courant entrant I_Na n'est que transitoire. Le TEA ne bloque sélectivement que les canaux K⁺ (supprimant le courant sortant tardif I_K) ; la pompe Na⁺/K⁺-ATPase est bien trop lente pour influencer la cinétique à l'échelle de la milliseconde.",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 78",
      "svg": null
    },
    {
      "id": 30,
      "module": "Zelle",
      "topic": "Membrane cellulaire : transport actif vs transport passif",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Lequel des transporteurs membranaires suivants ne requiert AUCUNE énergie métabolique directe ou indirecte (ATP) pour assurer son transport ?",
      "options": [
        {
          "key": "A",
          "text": "La pompe Na⁺/K⁺-ATPase de la membrane basolatérale des cellules épithéliales"
        },
        {
          "key": "B",
          "text": "La pompe SERCA (Ca²⁺-ATPase du réticulum sarcoplasmique)"
        },
        {
          "key": "C",
          "text": "Les transporteurs ABC (ATP-Binding Cassette, par exemple MDR1)"
        },
        {
          "key": "D",
          "text": "La pompe H⁺/K⁺-ATPase des cellules pariétales de l'estomac"
        },
        {
          "key": "E",
          "text": "L'aquaporine (par exemple AQP-1 / AQP-2)"
        }
      ],
      "correct": "E",
      "explanation": "Les aquaporines sont des canaux membranaires hydriques qui permettent le transport passif osmotique de l'eau le long d'un gradient de potentiel hydrique ou d'un gradient osmotique (diffusion facilitée sans hydrolyse d'ATP). À l'inverse, la Na⁺/K⁺-ATPase, la SERCA, la H⁺/K⁺-ATPase gastrique et les transporteurs ABC sont des transporteurs actifs primaires qui hydrolysent directement l'ATP.",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 20"
    },
    {
      "id": 31,
      "module": "Inform",
      "topic": "Cellules gliales : barrière hémato-encéphalique",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q32_blut_hirn_schranke.png",
      "image_caption": "Coupe transversale schématique de la barrière hémato-encéphalique d'un capillaire cérébral.",
      "stem": "Laquelle des affirmations suivantes concernant les structures présentées en coupe transversale de la barrière hémato-encéphalique et leur fonction de barrière est FAUSSE ?",
      "options": [
        {
          "key": "A",
          "text": "Les jonctions serrées (tight junctions à claudine-5/occludine) unissant les cellules endothéliales scellent presque entièrement la voie de transport paracellulaire."
        },
        {
          "key": "B",
          "text": "L'endothélium des capillaires cérébraux présente de nombreuses fenestrations larges et d'intenses vésicules de transcytose non spécifique."
        },
        {
          "key": "C",
          "text": "Les péricytes reposent directement sur la face externe de l'endothélium, enchâssés dans la lame basale commune."
        },
        {
          "key": "D",
          "text": "Les pieds vasculaires des astrocytes enveloppent le capillaire cérébral de l'extérieur et induisent ou régulent les propriétés de la barrière."
        },
        {
          "key": "E",
          "text": "Les petits gaz lipophiles ainsi que les substrats spécifiquement transportés (par exemple le glucose via GLUT1) pénètrent dans le SNC malgré la barrière."
        }
      ],
      "correct": "B",
      "explanation": "L'affirmation B est fausse : contrairement aux capillaires fenestrés périphériques (par exemple dans le rein ou les glandes endocrines), l'endothélium de la barrière hémato-encéphalique est continu et non fenestré, possède extrêmement peu de vésicules de transcytose et est scellé par des jonctions serrées (tight junctions continues à claudine-5 et occludine) pour empêcher l'entrée paracellulaire non contrôlée de toxines et d'agents pathogènes.",
      "source_ref": "1.02 - Gliazellen (Anne von Philipsborn).pdf, S. 13",
      "svg": null,
      "subtype": "A-neg"
    },
    {
      "id": 32,
      "module": "Inform",
      "topic": "Neurones : types morphologiques & localisation",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Laquelle des affirmations suivantes concernant les neurones pseudounipolaires des ganglions spinaux et la classification morphologique des neurones est FAUSSE ?",
      "options": [
        {
          "key": "A",
          "text": "Les neurones somatosensoriels afférents primaires des ganglions spinaux sont morphologiquement en grande majorité des neurones pseudounipolaires."
        },
        {
          "key": "B",
          "text": "Du péricaryon d'un neurone pseudounipolaire émerge un prolongement unique qui se divise en forme de T en une branche périphérique et une branche centrale."
        },
        {
          "key": "C",
          "text": "Les neurones bipolaires (dotés d'une seule dendrite et d'un seul axone) prédominent classiquement dans la rétine, l'épithélium olfactif et l'oreille interne."
        },
        {
          "key": "D",
          "text": "Les neurones multipolaires possèdent plusieurs dendrites ainsi qu'un axone et constituent le type morphologique le plus fréquent dans le SNC."
        },
        {
          "key": "E",
          "text": "Les ganglions spinaux abritent exclusivement des motoneurones multipolaires dont les longues dendrites innervent directement les muscles squelettiques."
        }
      ],
      "correct": "E",
      "explanation": "L'affirmation E est fausse : les ganglions spinaux (ganglions des racines dorsales) contiennent les corps cellulaires (péricaryons) des neurones sensitifs pseudounipolaires — les motoneurones α multipolaires siègent quant à eux dans la corne antérieure de la moelle épinière, et non dans les ganglions spinaux périphériques !",
      "source_ref": "1.03 - Ganglien und Nerven (Anne von Philipsborn).pdf, S. 7",
      "subtype": "A-neg"
    },
    {
      "id": 33,
      "module": "Inform",
      "topic": "Tissu nerveux : histologie des ganglions (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q34_spinalganglion_hist.png",
      "image_caption": "Coupe longitudinale histologique (imprégnation argentique de Bodian) d'un ganglion périphérique.",
      "stem": "Quelle combinaison décrit correctement l'organe présenté dans cette coupe imprégnée selon Bodian ainsi que les cellules gliales étroitement appliquées contre les corps cellulaires neuronaux ?",
      "options": [
        {
          "key": "A",
          "text": "Ganglion spinal avec péricaryons pseudounipolaires et cellules satellites (amphicytes)"
        },
        {
          "key": "B",
          "text": "Cortex cérébelleux (cervelet) avec grands neurones de Purkinje et cellules gliales de Bergmann"
        },
        {
          "key": "C",
          "text": "Myocarde de travail avec cardiomyocytes ramifiés et disques intercalaires denses"
        },
        {
          "key": "D",
          "text": "Corne antérieure de la moelle épinière avec oligodendrocytes et cellules épendymaires du canal"
        },
        {
          "key": "E",
          "text": "Cartilage hyalin de la trachée avec chondrones regroupés en petits groupes isogéniques"
        }
      ],
      "correct": "A",
      "explanation": "La préparation de Bodian montre une coupe longitudinale d'un ganglion spinal humain (capsule de tissu conjonctif, volumineux péricaryons arrondis étroitement regroupés appartenant à des neurones sensitifs pseudounipolaires, ainsi que des fibres nerveuses myélinisées traversantes). Les petits noyaux gliaux qui entourent immédiatement chaque corps cellulaire de neurone correspondent aux cellules satellites (cellules gliales satellites ou amphicytes, dérivées des crêtes neurales).",
      "source_ref": "1.03 - Ganglien und Nerven (Anne von Philipsborn).pdf, S. 9"
    },
    {
      "id": 34,
      "module": "Inform",
      "topic": "Neurophysiologie : neurotransmetteurs & récepteurs",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quel composé ou mécanisme bloque sélectivement au niveau postsynaptique les récepteurs nicotiniques de l'acétylcholine (nAChR) de la jonction neuromusculaire et induit une paralysie musculaire flasque ?",
      "options": [
        {
          "key": "A",
          "text": "L'atropine en tant qu'antagoniste compétitif des récepteurs muscariniques de l'ACh"
        },
        {
          "key": "B",
          "text": "Les benzodiazépines en tant que modulateurs allostériques positifs du récepteur GABA_A"
        },
        {
          "key": "C",
          "text": "La tétrodotoxine en tant que bloqueur hautement sélectif des canaux Na⁺ voltage-dépendants"
        },
        {
          "key": "D",
          "text": "Le curare (D-tubocurarine) en tant qu'antagoniste des récepteurs nicotiniques de l'ACh"
        },
        {
          "key": "E",
          "text": "L'APV en tant qu'antagoniste compétitif sélectif du récepteur glutamatergique NMDA"
        }
      ],
      "correct": "D",
      "explanation": "Le curare (D-tubocurarine) est un antagoniste compétitif des récepteurs ionotropes nicotiniques de l'acétylcholine (nAChR) de la plaque motrice ; il empêche la dépolarisation de la plaque motrice induite par l'ACh et provoque ainsi une paralysie musculaire flasque (sans affecter directement la conduction nerveuse axonale). L'atropine bloque les récepteurs muscariniques (mAChR) du système parasympathique.",
      "source_ref": "2.09-2.10 - Neurotransmittersysteme (Michael Schmid).pdf, S. 20"
    },
    {
      "id": 35,
      "module": "Inform",
      "topic": "Neurophysiologie : méthodes en neurosciences",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Laquelle des affirmations suivantes concernant les méthodes en neurosciences est la plus exacte ?",
      "options": [
        {
          "key": "A",
          "text": "L'IRMf mesure directement les potentiels d'action de synapses individuelles avec une résolution temporelle inférieure à 1 ms."
        },
        {
          "key": "B",
          "text": "En optogénétique, tous les neurones d'une région donnée sont dépolarisés de façon non spécifique à l'aide de microélectrodes."
        },
        {
          "key": "C",
          "text": "L'EEG offre une localisation spatiale d'une précision micrométrique, mais n'enregistre aucun rythme temporel."
        },
        {
          "key": "D",
          "text": "L'IRMf détecte l'activité neuronale de manière indirecte via le signal BOLD avec une bonne résolution spatiale mais une résolution temporelle lente."
        },
        {
          "key": "E",
          "text": "L'enregistrement en patch-clamp sur cellule unique mesure exclusivement le débit sanguin cérébral dans l'ensemble du cortex."
        }
      ],
      "correct": "D",
      "explanation": "L'IRMf détecte le signal BOLD (Blood Oxygen Level Dependent), c'est-à-dire les variations hémodynamiques (débit sanguin local / désoxyhémoglobine), comme corrélat indirect de l'activité neuronale ; elle offre une bonne résolution spatiale non invasive (échelle millimétrique), mais sa résolution temporelle est lente (secondes) en raison du délai de la réponse hémodynamique. L'EEG offre une excellente résolution temporelle (millisecondes) mais une résolution spatiale limitée.",
      "source_ref": "2.05-2.06 - Fortleitung des Aktionspotenzials (Michael Schmid).pdf, S. 33"
    },
    {
      "id": 36,
      "module": "Inform",
      "topic": "Neurophysiologie : transmission synaptique & potentiels postsynaptiques",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelle affirmation concernant la transmission du signal au niveau d'une synapse chimique excitatrice typique (par exemple une synapse glutamatergique du SNC) est correcte ?",
      "options": [
        {
          "key": "A",
          "text": "Au niveau présynaptique, un influx de Cl⁻ par des canaux ligand-dépendants déclenche l'exocytose vésiculaire du glutamate."
        },
        {
          "key": "B",
          "text": "Les synapses chimiques transmettent les signaux par des jonctions gap de façon bidirectionnelle et sans délai (< 0,1 ms)."
        },
        {
          "key": "C",
          "text": "L'influx présynaptique de Ca²⁺ déclenche l'exocytose ; les canaux cationiques postsynaptiques activés par le glutamate génèrent un PPSE."
        },
        {
          "key": "D",
          "text": "Un seul PPSE dendritique isolé suffit régulièrement à déclencher directement un potentiel d'action au niveau d'une synapse centrale du SNC."
        },
        {
          "key": "E",
          "text": "Les récepteurs métabotropes génèrent, via les protéines G, des variations de potentiel fondamentalement plus rapides que les canaux ionotropes."
        }
      ],
      "correct": "C",
      "explanation": "Au niveau de la synapse chimique, l'arrivée du potentiel d'action ouvre les canaux Ca²⁺ présynaptiques voltage-dépendants, ce qui déclenche l'exocytose des vésicules de neurotransmetteur. Au niveau postsynaptique, les récepteurs ionotropes du glutamate (AMPA/NMDA) ouvrent des canaux cationiques (influx de Na⁺/Ca²⁺), générant une dépolarisation locale appelée potentiel postsynaptique excitateur (PPSE). Un PPSE individuel (~1 mV) ne suffit généralement pas à lui seul pour atteindre le seuil ; une sommation temporelle ou spatiale est nécessaire.",
      "source_ref": "2.07-2.08 - Informationsübertragung an der Synapse (Michael Schmid).pdf, S. 28"
    },
    {
      "id": 37,
      "module": "Haut",
      "topic": "Histologie de la peau : peau à crêtes vs peau à champs (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q37_leistenhaut_hist.png",
      "image_caption": "Coupe HE d'un prélèvement de peau humaine (épiderme en haut, derme en bas).",
      "stem": "Quelle combinaison décrit correctement le type de peau illustré ici ainsi que ses caractéristiques structurales typiques ?",
      "options": [
        {
          "key": "A",
          "text": "Peau fine à champs ; elle comporte de nombreux follicules pileux, des glandes sébacées et une couche cornée mince."
        },
        {
          "key": "B",
          "text": "Épithélium transitionnel (urothélium) ; il possède des cellules de recouvrement apicales avec crusta, sans kératinisation."
        },
        {
          "key": "C",
          "text": "Épithélium pavimenteux pluristratifié non kératinisé d'une muqueuse (par exemple l'œsophage) dépourvu de papilles."
        },
        {
          "key": "D",
          "text": "Peau épaisse à crêtes ; elle possède une densité particulièrement élevée de follicules pileux et de glandes sébacées."
        },
        {
          "key": "E",
          "text": "Peau épaisse à crêtes (paume/plante) ; couche cornée très épaisse, stratum lucidum présent, glabre et dépourvue de glandes sébacées."
        }
      ],
      "correct": "E",
      "explanation": "La préparation montre une couche cornée extrêmement épaisse (stratum corneum massif) avec des crêtes épidermiques et des papilles dermiques très marquées — caractéristiques typiques de la peau glabre à crêtes (peau épaisse de la paume des mains et de la plante des pieds). Elle possède en outre un stratum lucidum net, ne contient NI poils NI glandes sébacées, mais présente de nombreuses glandes sudoripares mérocrines (eccrines).",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 9"
    },
    {
      "id": 38,
      "module": "Haut",
      "topic": "Cellules de l'épiderme : défense immunitaire & mécanoréception",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelle population cellulaire résidente de l'épiderme est issue de la moelle osseuse (lignée monocytaire-dendritique), est principalement localisée dans la couche épineuse (stratum spinosum) et assure la phagocytose ainsi que la présentation des antigènes aux lymphocytes T ?",
      "options": [
        {
          "key": "A",
          "text": "Les cellules de Langerhans (cellules immunitaires dendritiques épidermiques)"
        },
        {
          "key": "B",
          "text": "Les cellules de Merkel, cellules mécanoréceptrices de la couche basale"
        },
        {
          "key": "C",
          "text": "Les mélanocytes issus des crêtes neurales responsables de la pigmentation photoprotectrice"
        },
        {
          "key": "D",
          "text": "Les cornéocytes aplatis et anucléés de la couche cornée"
        },
        {
          "key": "E",
          "text": "Les corpuscules lamelleux de Pacini situés profondément dans l'hypoderme"
        }
      ],
      "correct": "A",
      "explanation": "Les cellules de Langerhans sont des cellules immunitaires dendritiques de l'épiderme (principalement situées dans le stratum spinosum). Après capture et apprêtement de l'antigène, elles migrent vers les ganglions lymphatiques drainants où elles présentent les peptides antigéniques aux lymphocytes T naïfs. Elles contiennent des granules de Birbeck caractéristiques en microscopie électronique et expriment les molécules du CMH de classe II.",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 28"
    },
    {
      "id": 39,
      "module": "Haut",
      "topic": "Épiderme : couches & kératinisation (ME)",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q39_epidermis_em.png",
      "image_caption": "Stratification verticale de l'épiderme, du stratum basale au stratum corneum.",
      "stem": "Laquelle des affirmations suivantes concernant la différenciation des kératinocytes le long des couches épidermiques illustrées (du stratum basale au stratum corneum) N'EST PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "Dans la couche basale (stratum basale), les cellules souches et basales mitotiquement actives reposent sur la lame basale par l'intermédiaire d'hémidesmosomes."
        },
        {
          "key": "B",
          "text": "Dans la couche épineuse (stratum spinosum), les cellules sont ancrées mécaniquement par de nombreux desmosomes et des faisceaux intracellulaires de filaments de cytokératine."
        },
        {
          "key": "C",
          "text": "Dans la couche granuleuse (stratum granulosum), on observe des grains de kératohyaline (profilaggrine/filaggrine) ainsi que de la loricrine et de l'involucrine destinées à l'enveloppe cellulaire cornée."
        },
        {
          "key": "D",
          "text": "Les corps d'Odland riches en lipides et les grains de kératohyaline ne sont synthétisés de novo qu'au niveau le plus apical par les cellules anucléées de la couche cornée."
        },
        {
          "key": "E",
          "text": "Dans la couche cornée (stratum corneum), les cornéocytes aplatis et anucléés constituent avec les lipides intercellulaires la barrière protectrice externe."
        }
      ],
      "correct": "D",
      "explanation": "L'affirmation D est fausse : la profilaggrine/filaggrine (grains de kératohyaline), la loricrine/involucrine et les corps d'Odland (kératinosomes / corps lamellaires) sont déjà synthétisés et sécrétés par exocytose dans le stratum granulosum — les cornéocytes de la couche cornée sont des cellules mortes anucléées qui ne possèdent plus de synthèse protéique ou lipidique active !",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 20",
      "svg": null,
      "subtype": "A-neg"
    },
    {
      "id": 40,
      "module": "SystemPhysiologie",
      "topic": "Physiologie intégrative : baroréflexe & système cardiovasculaire",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles réactions physiologiques surviennent dans le cadre du réflexe barorécepteur (baroréflexe) lorsque la pression artérielle AUGMENTE brutalement au niveau du sinus carotidien et de la crosse aortique ?",
      "statements": [
        {
          "key": "A",
          "text": "Augmentation de la fréquence des potentiels d'action dans les fibres nerveuses afférentes du sinus carotidien.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Augmentation de l'activité parasympathique (nerf vague) à destination du cœur, entraînant une diminution de la fréquence cardiaque.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Augmentation du tonus vasoconstricteur sympathique au niveau des artérioles systémiques.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Diminution de la fréquence cardiaque et de la contractilité en réponse de rétrocontrôle négatif.",
          "correct": true
        }
      ],
      "explanation": "Une hausse aiguë de la pression artérielle étire davantage les barorécepteurs du sinus carotidien et de la crosse aortique : la fréquence de décharge afférente augmente (A est vraie). Dans le tronc cérébral (bulbe), cela stimule le système parasympathique (nerf vague), diminuant la fréquence cardiaque (B est vraie). Parallèlement, l'efférence sympathique vers le cœur et les vaisseaux est inhibée, ce qui réduit la résistance périphérique totale (RPT) par vasodilatation (C est fausse, le tonus sympathique diminue). La baisse de la fréquence cardiaque et de la contractilité réduit le débit cardiaque et ramène la PAM vers sa valeur de consigne (D est vraie, rétrocontrôle négatif).",
      "source_ref": "9.01-9.02 - Hormonelle und neuronale Integration von Ganzkörperantworten (Zhihong Yang).pdf, S. 10"
    },
    {
      "id": 41,
      "module": "SystemPhysiologie",
      "topic": "Système cardiovasculaire : microcirculation et genèse des œdèmes",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quels facteurs favorisent la formation d'un œdème interstitiel selon l'équation de Starling et le drainage lymphatique ?",
      "statements": [
        {
          "key": "A",
          "text": "Une diminution de la pression hydrostatique capillaire avec constriction artériolaire concomitante.",
          "correct": false
        },
        {
          "key": "B",
          "text": "Une augmentation marquée de la pression oncotique (colloïdo-osmotique) du plasma sanguin (hyperalbuminémie).",
          "correct": false
        },
        {
          "key": "C",
          "text": "Une entrave ou une réduction du drainage par le système vasculaire lymphatique.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Une diminution de la perméabilité capillaire aux protéines plasmatiques.",
          "correct": false
        }
      ],
      "explanation": "Seule C est correcte (1/4) : Un drainage lymphatique diminué provoque une accumulation de liquide interstitiel et de protéines dans le compartiment interstitiel → œdème (C). À l'inverse, une diminution de la pression capillaire (A), une augmentation de la pression oncotique plasmatique (B) et une perméabilité réduite (D) s'opposent à la filtration nette et donc à la genèse de l'œdème.",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 21"
    },
    {
      "id": 42,
      "module": "SystemPhysiologie",
      "topic": "Respiration : fonction pulmonaire et spirométrie",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant les volumes pulmonaires, la spirométrie et le test de Tiffeneau sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Le volume résiduel (VR) reste dans les poumons après une expiration maximale et ne peut pas être mesuré directement avec un spiromètre à cloche simple.",
          "correct": true
        },
        {
          "key": "B",
          "text": "La capacité pulmonaire totale (CPT) correspond à la capacité vitale moins le volume résiduel.",
          "correct": false
        },
        {
          "key": "C",
          "text": "L'indice de Tiffeneau (VEMS / CVF) est d'environ 0,8 (80 %) chez les sujets sains sur le plan pulmonaire.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Après une expiration normale et calme, le volume d'air restant dans les poumons correspond au seul volume résiduel (VR).",
          "correct": false
        }
      ],
      "explanation": "Le volume résiduel (~1,5 L) ne peut pas être expiré, même lors d'une expiration maximale, et nécessite des méthodes de mesure indirectes telles que la dilution à l'hélium (A correcte). La capacité pulmonaire totale (CPT) est la SOMME de la capacité vitale et du volume résiduel (CPT = CV + VR ; B incorrecte). Dans le test de Tiffeneau, environ 80 % de la capacité vitale forcée sont normalement expirés dès la première seconde (C correcte). Après une expiration normale et calme, il reste dans les poumons la capacité résiduelle fonctionnelle (CRF = VRE + VR), et non pas seulement le VR (D incorrecte).",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 36"
    },
    {
      "id": 43,
      "module": "SystemPhysiologie",
      "topic": "Système rénal : équilibre hydrique et vasopressine (ADH)",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant la régulation de la réabsorption de l'eau dans le rein et l'action de la vasopressine (ADH) sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Environ deux tiers (~67 %) de l'eau filtrée par le glomérule sont réabsorbés de manière constitutive dans le tubule proximal (TP).",
          "correct": true
        },
        {
          "key": "B",
          "text": "L'ADH augmente, via les récepteurs V2, l'incorporation d'aquaporine-2 (AQP-2) dans la membrane apicale des cellules principales du canal collecteur.",
          "correct": true
        },
        {
          "key": "C",
          "text": "En l'absence d'ADH, la membrane apicale du canal collecteur est hautement perméable à l'eau, de sorte qu'il se forme une urine concentrée au maximum (1200 mOsm/kg).",
          "correct": false
        },
        {
          "key": "D",
          "text": "L'ingestion rapide de 2 litres d'eau pure abaisse l'osmolalité plasmatique et inhibe la sécrétion d'ADH.",
          "correct": true
        }
      ],
      "explanation": "Dans le tubule proximal, une fraction constante d'environ 67 % de l'eau filtrée est réabsorbée (A correcte). La régulation fine a lieu dans le canal collecteur sous l'action de l'ADH, qui stimule l'incorporation des canaux AQP-2 dans la membrane apicale (B correcte). En l'absence d'ADH, le canal collecteur est imperméable à l'eau et excrète une urine fortement diluée (~50 mOsm/kg) (C incorrecte). L'ingestion de 2 L d'eau pure induit une hypo-osmolalité, inhibe les osmorécepteurs hypothalamiques et supprime la libération d'ADH (D correcte).",
      "source_ref": "4.05-4.06 - Système rénal 3 (David Hoogewijs).pdf, S. 7"
    },
    {
      "id": 44,
      "module": "SystemPhysiologie",
      "topic": "Digestion : fonctions gastriques et de l'intestin grêle",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles fonctions se déroulent physiologiquement dans l'estomac ou sont associées à ses cellules ?",
      "statements": [
        {
          "key": "A",
          "text": "Sécrétion d'acide chlorhydrique (HCl) et de facteur intrinsèque par les cellules pariétales.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Activation du pepsinogène en pepsine sous l'effet du pH bas pour le clivage primaire des protéines.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Site principal de l'absorption complète du glucose, des acides aminés et des lipides par les villosités.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Clivage complet des disaccharides (lactose, saccharose) par des disaccharidases de la bordure en brosse du fundus gastrique.",
          "correct": false
        }
      ],
      "explanation": "Les cellules pariétales de l'estomac sécrètent du HCl (bactéricide et nécessaire à l'activation du pepsinogène en pepsine) ainsi que le facteur intrinsèque indispensable à l'absorption de la vitamine B12 (A, B correctes). L'absorption des nutriments (glucose, acides aminés, lipides) et le clivage final des disaccharides au niveau de la bordure en brosse (lactase, saccharase, maltase) ne se déroulent toutefois pas dans l'estomac, mais dans l'intestin grêle (C, D incorrectes).",
      "source_ref": "5.01-5.02 - Sytème digestif (Yann Ravussin).pdf, S. 47"
    },
    {
      "id": 45,
      "module": "SystemPhysiologie",
      "topic": "Système endocrinien : insuffisance surrénalienne et récepteurs",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant les hormones stéroïdes et l'insuffisance corticosurrénalienne primaire (maladie d'Addison) sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Dans la maladie d'Addison, le déficit en aldostérone entraîne typiquement une hyperkaliémie et une perte de sodium (hyponatrémie).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Dans la maladie d'Addison, le déficit en cortisol entraîne typiquement, en raison de l'absence de néoglucogenèse, une hyperglycémie marquée et une hypertension.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Les hormones stéroïdes se lient à des récepteurs intracellulaires (nucléaires) agissant comme des facteurs de transcription dépendants du ligand.",
          "correct": true
        },
        {
          "key": "D",
          "text": "En cas d'insuffisance hypophysaire (insuffisance secondaire), la sécrétion d'ACTH augmente nettement au-dessus des valeurs normales.",
          "correct": false
        }
      ],
      "explanation": "A et C sont correctes (2/4) : Dans l'insuffisance corticosurrénalienne primaire (maladie d'Addison), le déficit en aldostérone provoque une fuite de Na+ et une hyperkaliémie (A), tandis que le déficit en cortisol conduit à une hypoglycémie et une hypotension (B incorrecte). Les stéroïdes agissent via des récepteurs nucléaires (C). Dans l'insuffisance secondaire (hypophysaire), l'ACTH est diminuée, et non augmentée (D incorrecte).",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 41"
    },
    {
      "id": 46,
      "module": "Lokom",
      "topic": "Tissu conjonctif : tissus spécialisés et tissu adipeux brun",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles propriétés correspondent au tissu adipeux brun ?",
      "statements": [
        {
          "key": "A",
          "text": "Les adipocytes sont strictement univacuolaires (une seule volumineuse gouttelette lipidique) et ne contiennent presque pas de mitochondries.",
          "correct": false
        },
        {
          "key": "B",
          "text": "La protéine mitochondriale UCP1 (thermogénine) découple la phosphorylation oxydative de la synthèse d'ATP et produit de la chaleur.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Il est présent exclusivement à l'âge adulte au-delà de 60 ans et fait totalement défaut chez le nouveau-né.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Comparé au tissu adipeux blanc, il est pratiquement avasculaire et ne contient presque pas de fibres nerveuses sympathiques.",
          "correct": false
        }
      ],
      "explanation": "Seule B est correcte (1/4) : La protéine découplante UCP1 (thermogénine) permet la thermogenèse sans frisson dans le tissu adipeux brun (B). Les adipocytes bruns sont plurivacuolaires (multiloculaires) et riches en mitochondries (A incorrecte), abondants chez le nouveau-né (~5 % de la masse corporelle, C incorrecte), et fortement vascularisés et richement innervés par le système sympathique (D incorrecte).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 13"
    },
    {
      "id": 47,
      "module": "Lokom",
      "topic": "Tissus de soutien : cartilage et ossification",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant le tissu cartilagineux et le développement osseux (ossification) sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Chez l'adulte, le cartilage hyalin est dépourvu en son sein de vaisseaux sanguins, de vaisseaux lymphatiques et de nerfs.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Le nucléus pulpeux (nucleus pulposus) des disques intervertébraux est entouré d'un anneau fibreux (anulus fibrosus) constitué de cartilage fibreux.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Lors de l'ossification desmale (membraneuse), les ostéoblastes se différencient directement à partir de membranes mésenchymateuses (p. ex. voûte crânienne, clavicule).",
          "correct": true
        },
        {
          "key": "D",
          "text": "L'ostéogenèse imparfaite (« maladie des os de verre ») repose sur une anomalie du collagène de type II dans le cartilage articulaire hyalin.",
          "correct": false
        }
      ],
      "explanation": "Le cartilage mature est dépourvu de vaisseaux sanguins, de vaisseaux lymphatiques et de nerfs (A correcte ; nutrition par diffusion à partir du périchondre ou du liquide synovial). Dans le disque intervertébral, un anneau de fibrocartilage (anulus fibrosus) entoure le nucleus pulposus gélatineux (B correcte). La voûte crânienne, les os de la face et la clavicule se forment par ossification desmale directe sans ébauche cartilagineuse préalable (C correcte). L'ostéogenèse imparfaite est due à des mutations touchant le collagène de type I (matrice osseuse) et non de type II (D incorrecte).",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 55"
    },
    {
      "id": 48,
      "module": "Lokom",
      "topic": "Tissu musculaire : muscle cardiaque et disques intercalaires (TP)",
      "type": "K'",
      "tp_integrated": true,
      "image": "./assets/images/q48_glanzstreifen_em.png",
      "image_caption": "Micrographie électronique d'un disque intercalaire (strie scalariforme) entre deux cardiomyocytes (chiffres 1 à 4 et flèche rouge).",
      "stem": "Quelles affirmations s'appliquent à l'ultrastructure du muscle cardiaque illustrée et aux composants des disques intercalaires qui y sont indiqués ?",
      "statements": [
        {
          "key": "A",
          "text": "La composante transversale contient la fascia adhaerens (1, ancrage des filaments d'actine) et des desmosomes (2, stabilisation mécanique via la desmine).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Dans la composante longitudinale (flèche rouge) se trouvent des jonctions gap (nexus, principalement connexine 43) permettant une propagation rapide de l'excitation électrique.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Les disques intercalaires sont toujours situés exactement au milieu entre deux stries Z (lignes Z), au centre de la strie H.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Les cardiomyocytes forment des dyades (un tubule T + une citerne du réticulum sarcoplasmique au niveau de la strie Z) et possèdent le plus souvent un noyau cellulaire central.",
          "correct": true
        }
      ],
      "explanation": "Les disques intercalaires relient les cardiomyocytes mécaniquement et électriquement à la place ou au niveau des stries Z (lignes Z) (et non dans la strie H ; C incorrecte). Leur segment transversal contient des fasciae adhaerentes (1, ancrage de l'actine) et des desmosomes (2, ancrage de la desmine) (A correcte), tandis que leur segment longitudinal porte des jonctions gap (flèche rouge) assurant le couplage en syncytium fonctionnel (B correcte). De plus, 3 = mitochondries, 4 = myofibrille ; les cellules musculaires cardiaques possèdent des dyades et le plus souvent un seul noyau situé en position centrale (D correcte).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil2 (Elise Wattendorf).pdf, S. 52"
    },
    {
      "id": 49,
      "module": "Lokom",
      "topic": "Tissu musculaire : comparaison des types de muscles",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations comparant les muscles squelettique, cardiaque et lisse sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les cellules musculaires lisses (léiomyocytes) ne possèdent pas de sarcomères et ne présentent donc aucune striation transversale au microscope optique.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Dans le muscle squelettique, les nombreux noyaux cellulaires sont situés en périphérie, directement sous le sarcolemme.",
          "correct": true
        },
        {
          "key": "C",
          "text": "La régénération des fibres musculaires squelettiques après une lésion s'effectue à partir de cellules satellites quiescentes (myosatellitocytes) situées sous la membrane basale.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Dans le tissu musculaire cardiaque, les cardiomyocytes voisins sont en contact électrique par l'intermédiaire de jonctions gap (connexons).",
          "correct": true
        }
      ],
      "explanation": "Les cellules musculaires lisses sont fusiformes avec un noyau central, sans organisation en sarcomères et donc sans striation transversale (A correcte). Les fibres musculaires squelettiques sont des syncytiums plurinucléés avec des noyaux périphériques (B correcte) et se régénèrent grâce aux cellules satellites sous la membrane basale (C correcte). Les cardiomyocytes sont couplés électriquement par des jonctions gap dans les disques intercalaires et forment un syncytium fonctionnel (D correcte).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil2 (Elise Wattendorf).pdf, S. 9"
    },
    {
      "id": 50,
      "module": "Lokom",
      "topic": "Tissu conjonctif et tissus de soutien : collagène et cellules",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant la synthèse du collagène et les cellules spécialisées du tissu conjonctif sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Le collagène est synthétisé dans le REG sous forme de procollagène, stabilisé par hydroxylation de la proline et de la lysine, et assemblé en fibrilles seulement dans l'espace extracellulaire.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les fibres de collagène présentent en microscopie électronique une striation transversale caractéristique (périodicité de ~67 nm).",
          "correct": true
        },
        {
          "key": "C",
          "text": "Les fibroblastes possèdent un cytoplasme fortement basophile avec un REG abondant et un noyau cellulaire euchromatique actif.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Les péricytes sont situés à l'intérieur de la lumière capillaire, où ils remplacent les cellules endothéliales.",
          "correct": false
        }
      ],
      "explanation": "Le procollagène est produit dans le REG (incluant l'hydroxylation de la proline/lysine et la glycosylation), sécrété par exocytose, clivé en tropocollagène par des propeptidases et s'assemble dans l'espace extracellulaire en fibrilles présentant une striation périodique caractéristique (A, B correctes). Les fibroblastes actifs possèdent un REG abondant et un volumineux noyau euchromatique (C correcte). Les péricytes sont situés sur la face externe des cellules endothéliales des capillaires, enchâssés dans la lame basale, et non dans la lumière (D incorrecte).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 31"
    },
    {
      "id": 51,
      "module": "Zelle",
      "topic": "Membrane cellulaire : Na+-K+-ATPase et Gibbs-Donnan (TP)",
      "type": "K'",
      "tp_integrated": true,
      "image": null,
      "image_caption": null,
      "stem": "Que se passe-t-il lorsque la Na+-K+-ATPase d'une cellule animale est totalement inhibée par l'ouabaïne ?",
      "statements": [
        {
          "key": "A",
          "text": "La concentration intracellulaire de K+ diminue progressivement, tandis que la concentration intracellulaire de Na+ augmente.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Le potentiel de repos membranaire se dépolarise (devient moins négatif).",
          "correct": true
        },
        {
          "key": "C",
          "text": "En raison de la défaillance de la pompe, la cellule rétrécit fortement parce que des protéines intracellulaires imperméables chassent l'eau du cytoplasme vers l'extérieur.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Les processus de transport actif secondaire couplés au Na+ (p. ex. SGLT1) se poursuivent sans entrave et de manière durablement accélérée.",
          "correct": false
        }
      ],
      "explanation": "A et B sont correctes (2/4) : L'ouabaïne inhibe la Na+-K+-ATPase, entraînant l'effondrement des gradients ioniques (A) et la dépolarisation de Vm (B). Les protéines imperméables chargées négativement génèrent, par l'effet Gibbs-Donnan, un flux osmotique d'eau entrant → gonflement cellulaire et non rétrécissement (C incorrecte). Sans gradient de Na+, SGLT1 cesse également de fonctionner (D incorrecte).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 29"
    },
    {
      "id": 52,
      "module": "Zelle",
      "topic": "Membrane cellulaire : perméabilité et osmolarité (TP)",
      "type": "K'",
      "tp_integrated": true,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant la perméabilité d'une bicouche phospholipidique biologique typique sans transporteurs spécifiques sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les petits gaz non polaires comme le CO2 et l'O2 diffusent à travers la membrane avec une perméabilité très élevée (~10^−2 cm/s).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les ions chargés comme Na+ et K+ présentent, en l'absence de canaux ioniques, une perméabilité membranaire extrêmement faible (~10^−12 cm/s).",
          "correct": true
        },
        {
          "key": "C",
          "text": "Le glucose traverse une bicouche lipidique pure sans transporteurs GLUT beaucoup plus rapidement que l'éthanol ou l'urée.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Une augmentation de la teneur en cholestérol ou de la proportion d'acides gras saturés à longue chaîne diminue la fluidité membranaire et la perméabilité passive à l'eau.",
          "correct": true
        }
      ],
      "explanation": "Selon l'échelle de perméabilité, les petits gaz (O2, CO2) et les petites molécules lipophiles (éthanol) traversent très facilement la bicouche lipidique (A correcte), l'eau et l'urée occupent une position intermédiaire, tandis que les molécules polaires plus volumineuses (glucose ~10^−8 cm/s) et surtout les ions hydratés (Cl−, K+, Na+ ~10^−10 à 10^−12 cm/s) ne la traversent qu'extrêmement difficilement sans transporteurs (B correcte, C incorrecte). Le cholestérol et les acides gras saturés réduisent la fluidité membranaire et ainsi la diffusion de H2O (D correcte).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 38"
    },
    {
      "id": 53,
      "module": "Zelle",
      "topic": "Tissu épithélial : jonctions intercellulaires et polarité",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant les jonctions cellulaires dans les cellules épithéliales sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les jonctions serrées (Zonula occludens) sont situées au pôle apical, contiennent des claudines/occludines et délimitent l'espace paracellulaire en assurant des fonctions de barrière et de clôture.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les desmosomes (Macula adhaerens) ancrent directement les filaments épais de myosine via des connexons de jonctions gap, sans intervention de cadhérines.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Les hémidesmosomes relient exclusivement deux cellules épithéliales adjacentes au niveau de la membrane apicale, sans aucun contact avec la lame basale.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Les plasmodesmes sont des jonctions communicantes typiques entre entérocytes animaux.",
          "correct": false
        }
      ],
      "explanation": "Seule A est correcte (1/4) : Les jonctions serrées scellent l'espace paracellulaire au pôle apical et maintiennent la polarité apicale-basolatérale (A). Les desmosomes ancrent les cytokératines via des cadhérines desmosomales et la desmoplakine (B incorrecte) ; les hémidesmosomes ancrent les cellules à la lame basale via des intégrines (C incorrecte) ; les plasmodesmes sont spécifiques aux cellules végétales (D incorrecte).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 14"
    },
    {
      "id": 54,
      "module": "Zelle",
      "topic": "Tissu épithélial : modes de sécrétion et cellules caliciformes",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant les épithéliums glandulaires et les cellules caliciformes intra-épithéliales sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les cellules caliciformes sont des glandes exocrines unicellulaires de l'épithélium intestinal et respiratoire qui libèrent des mucines par exocytose (sécrétion mérocrine).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Lors de la réaction au PAS, le mucus (mucines) des cellules caliciformes prend une coloration rouge-violet intense.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Lors d'une métaplasie, les cornéocytes du stratum corneum se divisent de manière anarchique pour former un épithélium transitionnel pseudostratifié du bassinet rénal.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Les cellules myoépithéliales sont des cellules musculaires squelettiques qui contractent volontairement les adénomères des glandes exocrines par l'intermédiaire de plaques motrices.",
          "correct": false
        }
      ],
      "explanation": "A et B sont correctes (2/4) : Les cellules caliciformes sont des glandes muqueuses unicellulaires mérocrines (A) dont les glycoprotéines neutres/acides sont fortement PAS-positives (B). La métaplasie désigne la transformation réversible d'un tissu, par exemple d'un épithélium cilié respiratoire en épithélium pavimenteux pluristratifié chez les fumeurs (C incorrecte) ; les cellules myoépithéliales sont des cellules épithéliales contractiles et ne possèdent pas de plaques motrices de muscle squelettique (D incorrecte).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe II (Franck Girard).pdf, S. 32"
    },
    {
      "id": 55,
      "module": "Inform",
      "topic": "Neurophysiologie : potentiel d'action et conductances",
      "type": "K'",
      "tp_integrated": false,
      "image": "./assets/images/q55_aktionspotenzial_kanaele.png",
      "image_caption": "Potentiel d'action (Vm) et évolution temporelle des conductances membranaires g_Na⁺ et g_K⁺.",
      "stem": "Quelles affirmations concernant le potentiel d'action (Vm) illustré et les conductances g_Na⁺ et g_K⁺ sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Le pic de conductance sodique (g_Na⁺) est atteint dans le temps peu avant ou pendant la phase d'ascension vers le dépassement (overshoot, +30 mV).",
          "correct": true
        },
        {
          "key": "B",
          "text": "L'ouverture retardée et la fermeture plus lente des canaux potassiques (g_K⁺) persistent au-delà de la repolarisation et expliquent l'hyperpolarisation post-potentiel (−80 mV).",
          "correct": true
        },
        {
          "key": "C",
          "text": "Lors du franchissement du potentiel de seuil (−55 mV), l'influx initial de Na+ provoque l'ouverture d'autres canaux Na+ voltage-dépendants (rétrocontrôle positif).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Pendant l'ensemble du tracé (0 à 5 ms), g_K⁺ reste constamment supérieure à g_Na⁺, empêchant ainsi tout potentiel de membrane positif.",
          "correct": false
        }
      ],
      "explanation": "A, B et C sont correctes (3/4) : Pendant la phase ascendante rapide, g_Na⁺ prédomine largement (A, C), de sorte que Vm s'élève en direction de ENa (+30 mV, dépassement/overshoot). Ensuite, les canaux Na+ s'inactivent, tandis que les canaux K+ activés de façon retardée (g_K⁺) repolarisent la membrane au-delà de −70 mV jusqu'à −80 mV (B). D est incorrecte, car g_Na⁺ dépasse très largement g_K⁺ au cours de la phase ascendante.",
      "source_ref": "2.03-2.04 - Aktionspotenzial (Michael Schmid).pdf, S. 32",
      "svg": null
    },
    {
      "id": 56,
      "module": "Inform",
      "topic": "Neurophysiologie : conduction de l'excitation et myéline",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quels facteurs augmentent physiologiquement la vitesse de conduction d'un potentiel d'action le long d'un axone ?",
      "statements": [
        {
          "key": "A",
          "text": "Un diamètre axonal plus grand (résistance longitudinale interne plus faible).",
          "correct": true
        },
        {
          "key": "B",
          "text": "La myélinisation de l'axone (augmentation de la résistance membranaire et diminution de la capacité membranaire, conduction saltatoire).",
          "correct": true
        },
        {
          "key": "C",
          "text": "La perte de la gaine de myéline lors de maladies démyélinisantes (p. ex. sclérose en plaques).",
          "correct": false
        },
        {
          "key": "D",
          "text": "Le blocage des canaux Na+ voltage-dépendants au niveau des nœuds de Ranvier par la lidocaïne.",
          "correct": false
        }
      ],
      "explanation": "Tant un diamètre axonal plus important (résistance longitudinale interne r_i plus faible, constante d'espace λ plus grande) que la myélinisation par les oligodendrocytes (SNC) ou les cellules de Schwann (SNP) permettant une conduction saltatoire de nœud en nœud (espacement de 0,2 à 2,0 mm) augmentent considérablement la vitesse de propagation (A, B correctes). La démyélinisation (sclérose en plaques) ralentit ou bloque la conduction (C incorrecte), et la lidocaïne empêche la propagation des potentiels d'action en bloquant les canaux Na+ (D incorrecte).",
      "source_ref": "2.05-2.06 - Fortleitung des Aktionspotenzials (Michael Schmid).pdf, S. 15"
    },
    {
      "id": 57,
      "module": "Inform",
      "topic": "Neurophysiologie : synapses et systèmes de neurotransmetteurs",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant les synapses chimiques et électriques ainsi que le glutamate/GABA sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les synapses électriques reposent sur des jonctions gap (connexons), transmettent les signaux pratiquement sans délai (< 1 ms) et souvent de manière bidirectionnelle.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Le récepteur glutamatergique NMDA fonctionne comme un détecteur de coïncidence, car il est bloqué par le Mg2+ extracellulaire au potentiel de repos et nécessite à la fois du glutamate et une dépolarisation pour s'ouvrir.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Le GABA est le principal neurotransmetteur inhibiteur du SNC et ouvre des canaux Cl− au niveau du récepteur ionotrope GABAA (PPSI).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Le délai synaptique d'une synapse chimique est typiquement d'environ 1 à 5 ms et dépend de l'influx présynaptique de Ca2+ nécessaire à l'exocytose.",
          "correct": true
        }
      ],
      "explanation": "Les quatre affirmations (A, B, C, D) sont correctes (4/4) : Les synapses électriques formées par des jonctions gap sont quasi instantanées (A), alors que les synapses chimiques présentent un délai d'environ 1 à 5 ms dû à l'exocytose Ca2+-dépendante et à la diffusion (D). Les caractéristiques des récepteurs NMDA (B) et GABAA (C) sont également décrites avec exactitude.",
      "source_ref": "2.09-2.10 - Neurotransmittersysteme (Michael Schmid).pdf, S. 9"
    },
    {
      "id": 58,
      "module": "Inform",
      "topic": "Glie et transport axonal",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant les cellules gliales et le transport axonal sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les cellules microgliales dérivent, comme les oligodendrocytes, purement du neuroectoderme du tube neural et forment une myéline compacte.",
          "correct": false
        },
        {
          "key": "B",
          "text": "Une cellule de Schwann myélinisante dans le SNP entoure simultanément trente axones distincts grâce à une trentaine de prolongements.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Le transport axonal antérograde (du soma vers la synapse, vers l'extrémité + des microtubules) est principalement médié par des moteurs kinésine.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Les épendymocytes sont présents exclusivement dans les nerfs spinaux périphériques en tant que composants de l'épinèvre.",
          "correct": false
        }
      ],
      "explanation": "Seule C est correcte (1/4) : La kinésine transporte les vésicules et organites de manière antérograde le long des microtubules vers la synapse (C ; le transport rétrograde étant assuré par la dynéine). La microglie est d'origine mésodermique (A incorrecte) ; chaque cellule de Schwann myélinisante n'enveloppe qu'UN SEUL internœud axonal dans le SNP (B incorrecte) ; les épendymocytes tapissent les ventricules du SNC et le canal épendymaire (D incorrecte).",
      "source_ref": "1.04 - Synapsen und Axonaler Transport (Anne von Philipsborn).pdf, S. 19"
    },
    {
      "id": 59,
      "module": "Haut",
      "topic": "Annexes cutanées : glandes sudoripares (TP)",
      "type": "K'",
      "tp_integrated": true,
      "image": "./assets/images/q59_apokrine_schweissdruese.png",
      "image_caption": "Coupe histologique d'un peloton glandulaire à la transition derme profond / hypoderme.",
      "stem": "Quelles affirmations concernant la glande sudoripare apocrine (Glandula sudoripara apocrina) représentée ici histologiquement et les autres glandes cutanées sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les glandes sudoripares apocrines possèdent une lumière remarquablement large, bordée par un épithélium cubique à cylindrique simple, et sont entourées de cellules myoépithéliales.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Leur canal excréteur débouche systématiquement dans un follicule pileux ; chez l'être humain, elles sont donc principalement localisées dans les régions axillaire, périanale et périgénitale (ainsi que sous forme de glandes de Moll au niveau de la paupière).",
          "correct": true
        },
        {
          "key": "C",
          "text": "À l'inverse, les glandes sudoripares eccrines (mérocrines) sont particulièrement denses dans la peau à crêtes (paumes des mains et plantes des pieds) et s'ouvrent directement à la surface de la peau.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Les glandes sudoripares eccrines représentent une part bien plus importante dans la thermorégulation humaine par refroidissement évaporatif que les glandes apocrines.",
          "correct": true
        }
      ],
      "explanation": "Les quatre affirmations (A, B, C, D) sont correctes (4/4) : Les glandes apocrines (odoriférantes) présentent une large lumière bordée de cellules myoépithéliales (A) et débouchent de façon localisée dans les follicules pileux (B). En revanche, les très nombreuses glandes eccrines débouchent directement à la surface de l'épiderme (C) et assurent l'essentiel de la thermorégulation (D).",
      "source_ref": "1.01-1.06 - Peau-Haut II.pdf, S. 13"
    },
    {
      "id": 60,
      "module": "Haut",
      "topic": "Derme, hypoderme et récepteurs cutanés",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Quelles affirmations concernant l'organisation du derme, de l'hypoderme et des mécanorécepteurs cutanés sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Le stratum papillare (derme papillaire) est constitué de tissu conjonctif lâche, tandis que le stratum reticulare (derme réticulaire) sous-jacent est formé de tissu conjonctif dense non orienté (en réseau, principalement du collagène I et des fibres élastiques).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les corpuscules de Meissner sont situés profondément dans l'hypoderme et sont exclusivement constitués de fuseaux neuromusculaires striés plurinucléés.",
          "correct": false
        },
        {
          "key": "C",
          "text": "La sensibilité à la douleur et à la température de la peau est principalement transmise par des terminaisons nerveuses libres (fibres C amyéliniques et fibres Aδ de fin calibre).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Les mélanocytes sont physiologiquement présents en grand nombre dans le tissu adipeux blanc sous-cutané de l'hypoderme, mais absents du stratum basale de l'épiderme.",
          "correct": false
        }
      ],
      "explanation": "A et C sont correctes (2/4) : Le derme se subdivise en un derme papillaire lâche (stratum papillare) et un derme réticulaire dense en réseau (stratum reticulare) (A). La douleur et la température sont véhiculées par des terminaisons nerveuses libres (C). Les corpuscules de Meissner sont des mécanorécepteurs spécialisés logés dans les papilles dermiques de la peau à crêtes (B incorrecte) ; les mélanocytes résident dans le stratum basale de l'épiderme (D incorrecte).",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 40"
    }
  ]
};
  global.SME01202_EXAM_1_FR = EXAM_DATA;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = EXAM_DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
