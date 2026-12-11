/**
 * Examen blanc 2 (FR) — SME.01202 (UNIFR BMS 1, 50 questions)
 */
(function (global) {
  "use strict";

  var EXAM_DATA = {
  "meta": {
    "code": "SME.01202",
    "examId": "probeklausur_2",
    "title": "Examen blanc 2 — SME.01202 (Systèmes Ia · Calibration d'examens antérieurs)",
    "institution": "Université de Fribourg (UNIFR) – BSc en sciences biomédicales (BMS 1)",
    "totalQuestions": 50,
    "maxPoints": 50,
    "defaultDurationMinutes": 100,
    "officialDurationMinutes": 125,
    "modules": [
      {
        "key": "SystemPhysiologie",
        "label": "Introduction aux systèmes",
        "targetCount": 15
      },
      {
        "key": "Lokom",
        "label": "Locomotion",
        "targetCount": 13
      },
      {
        "key": "Zelle",
        "label": "Biologie de la cellule",
        "targetCount": 10
      },
      {
        "key": "Inform",
        "label": "Transmission & traitement de l'information",
        "targetCount": 8
      },
      {
        "key": "Haut",
        "label": "Peau",
        "targetCount": 4
      }
    ],
    "errorTypes": [
      "Mécanisme & transfert",
      "Piège / exclusion",
      "Quantitatif & courbes",
      "Histologie & ultrastructure",
      "Clinique & physiopathologie"
    ],
    "calibrationNotes": [
      {
        "title": "Davantage de questions quantitatives de transfert et de calcul (part d'examens antérieurs ~20 %)",
        "detail": "Par rapport à l'examen blanc 1, des calculs concrets et des relations aux interfaces ont été ajoutés : compartiments liquidiens de l'organisme (40 % LIC / 15 % LIS / 5 % plasma), Hagen-Poiseuille (r^4), équation de continuité, PAM/pression différentielle, hyperbole créatinine-DFG, équilibre de Gibbs-Donnan et osmolalité vs tonicité."
      },
      {
        "title": "Questions ciblées de négation et d'exclusion (11 questions de type A sur 32)",
        "detail": "Les véritables examens de l'UNIFR interrogent fréquemment sur le détail erroné (« Laquelle des affirmations suivantes NE correspond PAS / est FAUSSE ? » / « la moins »). L'examen blanc 2 intègre 11 questions d'exclusion équilibrées en longueur (p. ex. absence de vaisseaux sanguins dans l'épithélium, absence de corps de Nissl dans le cône d'émergence de l'axone, myélinisation 1:1 par les cellules de Schwann, absence de périchondre dans le cartilage fibreux)."
      },
      {
        "title": "Profils de réponses de type K' strictement équilibrés (1/4 à 4/4 Vrai)",
        "detail": "Dans l'examen blanc 1, les questions de type K' comportaient principalement 3 affirmations vraies. Dans l'examen blanc 2, les 18 questions de type K' sont réparties uniformément sur 1/4, 2/4, 3/4 et 4/4 affirmations vraies, éliminant ainsi les déductions basées sur des régularités statistiques."
      },
      {
        "title": "Délimitation thématique stricte par rapport à l'examen blanc 1 & élimination du biais de longueur",
        "detail": "L'ensemble des 50 questions évalue de nouveaux mécanismes, des cas cliniques (p. ex. administration aiguë de cortisone, Marfan, scorbut, amiloride, analogie de Kartagener / déficit en dynéine, albinisme) et des sous-thèmes. Les distracteurs ont été harmonisés avec la réponse correcte en termes de structure syntaxique et de longueur de texte."
      }
    ]
  },
  "questions": [
    {
      "id": 1,
      "module": "SystemPhysiologie",
      "topic": "Compartiments liquidiens de l'organisme & électrolytes",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitatif & courbes",
      "stem": "Analysez le schéma des compartiments ci-contre (TBW = 42 L pour 70 kg) : quel volume correspond au compartiment intracellulaire (LIC), à l'interstitium (LIS) et au plasma sanguin, et quel cation prédomine dans le LIC ?",
      "options": [
        {
          "key": "A",
          "text": "LIC ≈ 28 L, LIS ≈ 10,5 L, plasma ≈ 3,5 L ; le cation prédominant dans le LIC est le K+ (~140–150 mmol/L)"
        },
        {
          "key": "B",
          "text": "LIC ≈ 14 L, LIS ≈ 21,0 L, plasma ≈ 7,0 L ; le cation prédominant dans le LIC est le Na+ (~140 mmol/L)"
        },
        {
          "key": "C",
          "text": "LIC ≈ 28 L, LIS ≈ 7,0 L, plasma ≈ 7,0 L ; le cation prédominant dans le LIC est le Ca2+ (~140 mmol/L)"
        },
        {
          "key": "D",
          "text": "LIC ≈ 21 L, LIS ≈ 17,5 L, plasma ≈ 3,5 L ; le cation prédominant dans le LIC est le K+ (~140 mmol/L)"
        },
        {
          "key": "E",
          "text": "LIC ≈ 28 L, LIS ≈ 3,5 L, plasma ≈ 10,5 L ; le cation prédominant dans le LIC est le Mg2+ (~140 mmol/L)"
        }
      ],
      "correct": "A",
      "explanation": "Pour un poids corporel de 70 kg, l'eau corporelle totale (TBW) représente 60 % du poids (42 L). Les 2/3 (40 % du poids = 28 L) correspondent au liquide intracellulaire (LIC) et 1/3 (20 % du poids = 14 L) au liquide extracellulaire (LEC). Le LEC se divise dans un rapport de 3:1 entre l'interstitium (15 % du poids = 10,5 L) et le plasma (5 % du poids = 3,5 L). Dans le LIC, le K+ prédomine (~140–150 mmol/L), tandis que le Na+ (~140 mmol/L) et le Cl− prédominent dans le milieu extracellulaire.",
      "source_ref": "1.01-1.02 - Einführung der Humanen Physiologie (Zhihong Yang).pdf, S. 13",
      "image": null,
      "image_caption": "Compartiments liquidiens de l'organisme pour 70 kg de poids corporel (42 L d'eau corporelle totale, TBW).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 440\" width=\"760\" height=\"440\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"438\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Compartiments liquidiens de l'organisme et distribution ionique typique</text>\n    <text x=\"380\" y=\"72\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">Eau corporelle totale (TBW) pour 70 kg de poids = 42 L (60 % du poids)</text>\n    <!-- Stacked Proportional Bar -->\n    <rect x=\"60\" y=\"92\" width=\"426\" height=\"92\" rx=\"6\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.2\"/>\n    <rect x=\"492\" y=\"92\" width=\"160\" height=\"92\" rx=\"6\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"2.2\"/>\n    <rect x=\"658\" y=\"92\" width=\"54\" height=\"92\" rx=\"6\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.2\"/>\n\n    <text x=\"273\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#2E5A88\">LIC = 28.0 L</text>\n    <text x=\"273\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">40 % du poids · (2/3 TBW)</text>\n    <text x=\"273\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Intracellulaire</text>\n\n    <text x=\"572\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#348753\">LIS = 10.5 L</text>\n    <text x=\"572\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">15 % du poids</text>\n    <text x=\"572\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Interstitium</text>\n\n    <text x=\"685\" y=\"128\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">3.5 L</text>\n    <text x=\"685\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">5 %</text>\n    <text x=\"685\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Plasma</text>\n\n    <!-- Bracket ECF -->\n    <path d=\"M 492,196 L 492,206 L 712,206 L 712,196\" fill=\"none\" stroke=\"#1A1A19\" stroke-width=\"1.8\"/>\n    <text x=\"602\" y=\"226\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">LEC total = 14.0 L (20 % du poids · 1/3 TBW)</text>\n\n    <!-- Electrolyte & Protein Table Boxes -->\n    <rect x=\"60\" y=\"255\" width=\"210\" height=\"145\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#2E5A88\"/>\n    <text x=\"165\" y=\"280\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E5A88\">Électrolytes du LIC</text>\n    <text x=\"76\" y=\"306\" font-size=\"12\" fill=\"#1A1A19\">• K⁺: ~140–150 mmol/L</text>\n    <text x=\"76\" y=\"328\" font-size=\"12\" fill=\"#1A1A19\">• Na⁺: ~10–15 mmol/L</text>\n    <text x=\"76\" y=\"350\" font-size=\"12\" fill=\"#1A1A19\">• Mg²⁺ &amp; phosphates org. élevés</text>\n    <text x=\"76\" y=\"372\" font-size=\"12\" fill=\"#1A1A19\">• Protéines intracellulaires élevées</text>\n\n    <rect x=\"285\" y=\"255\" width=\"210\" height=\"145\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#348753\"/>\n    <text x=\"390\" y=\"280\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#348753\">Interstitium (LIS)</text>\n    <text x=\"301\" y=\"306\" font-size=\"12\" fill=\"#1A1A19\">• Na⁺: ~142 mmol/L</text>\n    <text x=\"301\" y=\"328\" font-size=\"12\" fill=\"#1A1A19\">• K⁺: ~4.0 mmol/L</text>\n    <text x=\"301\" y=\"350\" font-size=\"12\" fill=\"#1A1A19\">• Cl⁻ / HCO₃⁻ élevés</text>\n    <text x=\"301\" y=\"372\" font-size=\"12\" fill=\"#1A1A19\">• Protéines basses (~20 g/L)</text>\n\n    <rect x=\"510\" y=\"255\" width=\"202\" height=\"145\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#B83B3B\"/>\n    <text x=\"611\" y=\"280\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">Plasma sanguin</text>\n    <text x=\"526\" y=\"306\" font-size=\"12\" fill=\"#1A1A19\">• Na⁺: ~142 mmol/L</text>\n    <text x=\"526\" y=\"328\" font-size=\"12\" fill=\"#1A1A19\">• K⁺: ~4.0 mmol/L</text>\n    <text x=\"526\" y=\"350\" font-size=\"12\" fill=\"#1A1A19\">• Cl⁻ ~105 · HCO₃⁻ ~24 mM</text>\n    <text x=\"526\" y=\"372\" font-size=\"12\" fill=\"#1A1A19\">• Protéines plasmatiques ~70 g/L</text></svg>"
    },
    {
      "id": 2,
      "module": "SystemPhysiologie",
      "topic": "Hémodynamique : équation de continuité & Hagen-Poiseuille",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitatif & courbes",
      "stem": "D'après la relation de Hagen-Poiseuille illustrée, le rayon interne d'un segment vasculaire à écoulement laminaire diminue de moitié (r2 = r1 / 2) par vasoconstriction artériolaire, à longueur l et viscosité η constantes. De quel facteur la résistance à l'écoulement R augmente-t-elle ?",
      "options": [
        {
          "key": "A",
          "text": "Elle augmente d'un facteur 2 (doublement)"
        },
        {
          "key": "B",
          "text": "Elle augmente d'un facteur 4 (quadruplement)"
        },
        {
          "key": "C",
          "text": "Elle augmente d'un facteur 8 (octuplement)"
        },
        {
          "key": "D",
          "text": "Elle augmente d'un facteur 16 (multiplication par seize)"
        },
        {
          "key": "E",
          "text": "Elle augmente d'un facteur 32 (multiplication par trente-deux)"
        }
      ],
      "correct": "D",
      "explanation": "Selon la loi de Hagen-Poiseuille, la résistance vasculaire à l'écoulement R = (8 · η · l) / (π · r^4) est inversement proportionnelle à la quatrième puissance du rayon vasculaire (r^4). Si le rayon est divisé par 2 (1/2), la résistance augmente de 1 / (1/2)^4 = 2^4 = 16. C'est pourquoi les artérioles régulent de manière particulièrement efficace la résistance périphérique totale (RPT) et le débit sanguin local par d'infimes variations de leur rayon.",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 18",
      "image": null,
      "image_caption": "Modèle de Hagen-Poiseuille lors de la réduction de moitié du rayon vasculaire (r2 = r1 / 2).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 400\" width=\"760\" height=\"400\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"398\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Relation de Hagen-Poiseuille lors de la division du rayon par deux</text>\n    <!-- Vessel 1: radius r1 -->\n    <text x=\"60\" y=\"84\" font-size=\"14\" font-weight=\"700\" fill=\"#2E5A88\">Vaisseau 1 : rayon initial r₁</text>\n    <rect x=\"60\" y=\"100\" width=\"380\" height=\"100\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.5\"/>\n    <line x1=\"80\" y1=\"150\" x2=\"420\" y2=\"150\" stroke=\"#CEC8BA\" stroke-dasharray=\"5 4\"/>\n    <line x1=\"110\" y1=\"150\" x2=\"110\" y2=\"102\" stroke=\"#1A1A19\" stroke-width=\"2\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"120\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">r₁</text>\n    <!-- Laminar flow arrows -->\n    <line x1=\"175\" y1=\"120\" x2=\"310\" y2=\"120\" stroke=\"#2E5A88\" stroke-width=\"2.2\" marker-end=\"url(#arr-blue)\"/>\n    <line x1=\"175\" y1=\"150\" x2=\"395\" y2=\"150\" stroke=\"#2E5A88\" stroke-width=\"3\" marker-end=\"url(#arr-blue)\"/>\n    <line x1=\"175\" y1=\"180\" x2=\"310\" y2=\"180\" stroke=\"#2E5A88\" stroke-width=\"2.2\" marker-end=\"url(#arr-blue)\"/>\n\n    <!-- Vessel 2: radius r2 = r1/2 -->\n    <text x=\"60\" y=\"254\" font-size=\"14\" font-weight=\"700\" fill=\"#B83B3B\">Vaisseau 2 : constriction r₂ = r₁ / 2 (mêmes longueur l et viscosité η)</text>\n    <rect x=\"60\" y=\"274\" width=\"380\" height=\"50\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.5\"/>\n    <line x1=\"80\" y1=\"299\" x2=\"420\" y2=\"299\" stroke=\"#CEC8BA\" stroke-dasharray=\"5 4\"/>\n    <line x1=\"110\" y1=\"299\" x2=\"110\" y2=\"275\" stroke=\"#1A1A19\" stroke-width=\"2\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"120\" y=\"294\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">r₂ = ½·r₁</text>\n    <line x1=\"195\" y1=\"299\" x2=\"320\" y2=\"299\" stroke=\"#B83B3B\" stroke-width=\"2.6\" marker-end=\"url(#arr-red)\"/>\n\n    <!-- Equation & consequence box -->\n    <rect x=\"468\" y=\"100\" width=\"252\" height=\"240\" rx=\"10\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/>\n    <text x=\"594\" y=\"132\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">Loi de Hagen-Poiseuille</text>\n    <text x=\"594\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#2E5A88\">R = (8 · η · l) / (π · r⁴)</text>\n    <line x1=\"490\" y1=\"186\" x2=\"698\" y2=\"186\" stroke=\"#CEC8BA\"/>\n    <text x=\"488\" y=\"214\" font-size=\"12\" fill=\"#1A1A19\">• Écoulement laminaire dans un tube</text>\n    <text x=\"488\" y=\"238\" font-size=\"12\" fill=\"#1A1A19\">• Constantes : viscosité η &amp; longueur l</text>\n    <text x=\"488\" y=\"262\" font-size=\"12\" fill=\"#1A1A19\">• Rayon r₂ = 0.5 · r₁</text>\n    <text x=\"488\" y=\"296\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">R₂ / R₁ = (r₁ / r₂)⁴ = (2)⁴</text>\n    <text x=\"488\" y=\"318\" font-size=\"11\" fill=\"#5E5D57\">→ La division de r par 2 s'élève à la puissance 4</text></svg>"
    },
    {
      "id": 3,
      "module": "SystemPhysiologie",
      "topic": "Régulation cardiaque autonome & innervation",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes concernant l'innervation autonome et la régulation du cœur humain n'est PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "Les nerfs cardiaques sympathiques libèrent de la noradrénaline et augmentent à la fois la fréquence cardiaque et la contractilité via les récepteurs β1-adrénergiques."
        },
        {
          "key": "B",
          "text": "Le nerf vague (parasympathique) innerve principalement le nœud sinusal, les oreillettes et le nœud auriculo-ventriculaire (nœud AV), mais très peu le myocarde ventriculaire."
        },
        {
          "key": "C",
          "text": "Les catécholamines accélèrent pendant la diastole la recapture du Ca2+ dans le réticulum sarcoplasmique par la pompe SERCA."
        },
        {
          "key": "D",
          "text": "Une forte activation du nerf vague diminue la fréquence de décharge du nœud sinusal via l'acétylcholine sur les récepteurs muscariniques."
        },
        {
          "key": "E",
          "text": "Le système parasympathique diminue la force contractile du myocarde ventriculaire de façon directe et plus puissante que le système sympathique ne peut l'augmenter."
        }
      ],
      "correct": "E",
      "explanation": "L'affirmation E est fausse : le nerf vague (parasympathique) innerve fortement le nœud sinusal (chronotropie négative), le nœud AV (dromotropie négative) et les oreillettes, mais pratiquement pas le myocarde de travail ventriculaire. La contractilité ventriculaire (inotropie) est donc quasi exclusivement augmentée par le système sympathique (noradrénaline/adrénaline via les récepteurs β1) (A–D sont toutes correctes).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 10"
    },
    {
      "id": 4,
      "module": "SystemPhysiologie",
      "topic": "Pression artérielle : pression pulsée & PAM",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Quantitatif & courbes",
      "stem": "À partir de la courbe de pression artérielle représentée (P_syst = 135 mmHg, P_diast = 75 mmHg), calculez la pression différentielle (pression pulsée, PP) ainsi qu'approximativement la pression artérielle moyenne (PAM) :",
      "options": [
        {
          "key": "A",
          "text": "Pression différentielle = 60 mmHg ; PAM ≈ 95 mmHg"
        },
        {
          "key": "B",
          "text": "Pression différentielle = 60 mmHg ; PAM ≈ 105 mmHg"
        },
        {
          "key": "C",
          "text": "Pression différentielle = 75 mmHg ; PAM ≈ 95 mmHg"
        },
        {
          "key": "D",
          "text": "Pression différentielle = 60 mmHg ; PAM ≈ 115 mmHg"
        },
        {
          "key": "E",
          "text": "Pression différentielle = 45 mmHg ; PAM ≈ 90 mmHg"
        }
      ],
      "correct": "A",
      "explanation": "La pression différentielle (ou pulsée) correspond à P_syst − P_diast = 135 − 75 = 60 mmHg. Comme la diastole occupe environ les deux tiers du cycle cardiaque au repos, on approxime la pression artérielle moyenne (PAM) par la formule : PAM ≈ P_diast + 1/3 · PP = 75 + (1/3 × 60) = 95 mmHg (et non la moyenne arithmétique de 105 mmHg, B étant fausse).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 16",
      "image": null,
      "image_caption": "Courbe de pression artérielle systémique (135 / 75 mmHg) avec ligne de PAM et onde dicrote.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 440\" width=\"760\" height=\"440\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"438\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Courbe de pression artérielle systémique (135 / 75 mmHg)</text><line x1=\"90\" y1=\"341.1\" x2=\"695\" y2=\"341.1\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"345.1\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">60</text><line x1=\"90\" y1=\"299.2\" x2=\"695\" y2=\"299.2\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"303.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">75</text><line x1=\"90\" y1=\"243.4\" x2=\"695\" y2=\"243.4\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"247.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">95</text><line x1=\"90\" y1=\"187.6\" x2=\"695\" y2=\"187.6\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"191.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">115</text><line x1=\"90\" y1=\"131.8\" x2=\"695\" y2=\"131.8\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"135.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">135</text>\n    <line x1=\"90\" y1=\"365\" x2=\"705\" y2=\"365\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"90\" y1=\"365\" x2=\"90\" y2=\"70\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"395\" y=\"416\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Temps (cycles cardiaques · 1 battement ≈ 0.85 s)</text>\n    <text x=\"26\" y=\"220\" transform=\"rotate(-90 26 220)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Pression artérielle (mmHg)</text>\n\n    <!-- MAP dashed line -->\n    <line x1=\"90\" y1=\"243.4\" x2=\"695\" y2=\"243.4\" stroke=\"#348753\" stroke-width=\"2.2\" stroke-dasharray=\"7 4\"/>\n    <rect x=\"445\" y=\"54\" width=\"248\" height=\"26\" rx=\"5\" fill=\"#EAF3ED\" stroke=\"#348753\"/>\n    <text x=\"569\" y=\"71\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#348753\">PAM ≈ P_diast + 1/3 · pression différentielle</text>\n\n    <polyline points=\"100,299.2 145,131.8 175,184.8 192,218.3 205,201.6 270,274.1 330,299.2 375,131.8 405,184.8 422,218.3 435,201.6 500,274.1 560,299.2 605,131.8 635,184.8 652,218.3 665,201.6\" fill=\"none\" stroke=\"#B83B3B\" stroke-width=\"3.2\"/>\n    <circle cx=\"145\" cy=\"131.8\" r=\"5\" fill=\"#B83B3B\"/>\n    <text x=\"145\" y=\"119.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">P_syst = 135 mmHg</text>\n\n    <circle cx=\"330\" cy=\"299.2\" r=\"5\" fill=\"#2E5A88\"/>\n    <text x=\"330\" y=\"319.2\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#2E5A88\">P_diast = 75 mmHg</text>\n\n    <circle cx=\"422\" cy=\"218.3\" r=\"4.5\" fill=\"#1A1A19\"/>\n    <text x=\"432\" y=\"194.3\" font-size=\"11\" font-weight=\"600\" fill=\"#1A1A19\">Incisor dicrote (fermeture valvulaire)</text>\n\n    <!-- Pulse pressure bracket -->\n    <line x1=\"255\" y1=\"131.8\" x2=\"255\" y2=\"299.2\" stroke=\"#B87A1E\" stroke-width=\"2\" marker-start=\"url(#arr-amber)\" marker-end=\"url(#arr-amber)\"/>\n    <text x=\"264\" y=\"215.5\" font-size=\"12\" font-weight=\"700\" fill=\"#B87A1E\">Pression différentielle (PP)</text></svg>"
    },
    {
      "id": 5,
      "module": "SystemPhysiologie",
      "topic": "Respiration : déterminants de la PaO2 artérielle",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitatif & courbes",
      "stem": "Laquelle des situations suivantes est la plus susceptible d'entraîner une diminution marquée de la pression partielle artérielle en oxygène (PaO2) chez l'être humain ?",
      "options": [
        {
          "key": "A",
          "text": "Une anémie ferriprive chronique sévère ([Hb] = 70 g/L) avec une fonction pulmonaire normale"
        },
        {
          "key": "B",
          "text": "Une intoxication aiguë au monoxyde de carbone (50 % HbCO) avec une ventilation alvéolaire normale"
        },
        {
          "key": "C",
          "text": "Un séjour en haute altitude avec une pression barométrique atmosphérique de 500 mmHg"
        },
        {
          "key": "D",
          "text": "Une hyperventilation volontaire au repos en normoxie au niveau de la mer"
        },
        {
          "key": "E",
          "text": "Un déficit isolé en 2,3-bisphosphoglycérate (2,3-BPG) dans les érythrocytes"
        }
      ],
      "correct": "C",
      "explanation": "La PaO2 dépend directement de la PO2 alvéolaire et inspiratoire. À une pression barométrique de 500 mmHg, la pression partielle d'O2 inspiré chute (PiO2 = 0,21 × (500 − 47) ≈ 95 mmHg au lieu de ~150 mmHg), provoquant un effondrement de la PAO2 et de la PaO2 (C est correcte). En cas d'anémie (A) ou d'intoxication au CO (B), la concentration totale d'oxygène [O2] diminue, mais la PaO2 physiquement dissoute reste normale.",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 25"
    },
    {
      "id": 6,
      "module": "SystemPhysiologie",
      "topic": "Respiration : transport du CO2 & déplacement chlorure-bicarbonate",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "D'après le schéma ci-contre, sous quelle forme principale le CO2 issu des tissus est-il transporté dans le sang, et quel mécanisme membranaire érythrocytaire permet son exportation vers le plasma ?",
      "options": [
        {
          "key": "A",
          "text": "Majoritairement dissous sous forme physique dans le plasma (~85 %), stabilisé par les albumines et les globulines"
        },
        {
          "key": "B",
          "text": "Majoritairement lié de manière directe à l'atome de Fe2+ des groupements hème de l'hémoglobine (~70 %)"
        },
        {
          "key": "C",
          "text": "Majoritairement sous forme de bicarbonate (~70 %), formé par l'anhydrase carbonique érythrocytaire et échangé contre du Cl−"
        },
        {
          "key": "D",
          "text": "Majoritairement sous forme de CO2 neutre dissous dans le cœur lipidique des chylomicrons (~65 %)"
        },
        {
          "key": "E",
          "text": "Majoritairement sous forme de carbaminohémoglobine (~80 %) après fixation enzymatique au fer héminique"
        }
      ],
      "correct": "C",
      "explanation": "Environ 70 % du CO2 est transporté sous forme de bicarbonate (HCO3−) : dans l'érythrocyte, l'anhydrase carbonique (AC) catalyse la réaction CO2 + H2O → H2CO3 → H+ + HCO3−. Le HCO3− est ensuite exporté hors du globule rouge par l'échangeur anionique Cl−/HCO3− (protéine bande 3, phénomène de Hamburger), tandis que le H+ produit est tamponné par la désoxyhémoglobine (effet Haldane). Les carbamino-composés (fixés aux NH2 de la globine, pas au Fe2+ héminique, B/E fausses) et le CO2 dissous représentent des fractions bien moindres.",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 28",
      "image": null,
      "image_caption": "Transport du CO2 dans le sang, anhydrase carbonique et déplacement Cl−/HCO3− (phénomène de Hamburger).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 440\" width=\"760\" height=\"440\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"438\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Transport du CO₂ dans le sang, anhydrase carbonique et déplacement Cl⁻/HCO₃⁻</text>\n    <!-- Tissu -->\n    <rect x=\"38\" y=\"88\" width=\"136\" height=\"290\" rx=\"10\" fill=\"#FDF5E6\" stroke=\"#B87A1E\" stroke-width=\"2\"/>\n    <text x=\"106\" y=\"122\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#B87A1E\">Tissu</text>\n    <text x=\"106\" y=\"144\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">Métabolisme</text>\n    <text x=\"106\" y=\"218\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\">CO₂</text>\n\n    <!-- Plasma -->\n    <rect x=\"186\" y=\"88\" width=\"144\" height=\"292\" rx=\"10\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\" stroke-width=\"2\"/>\n    <text x=\"258\" y=\"122\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#1A1A19\">Plasma sanguin</text>\n    <text x=\"258\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">env. 7 % de CO₂ dissous</text>\n    <text x=\"254\" y=\"256\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E5A88\">HCO₃⁻ (~70 %)</text>\n    <text x=\"254\" y=\"344\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Cl⁻</text>\n\n    <!-- Érythrocyte -->\n    <rect x=\"346\" y=\"72\" width=\"380\" height=\"316\" rx=\"28\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.6\"/>\n    <text x=\"536\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#B83B3B\">Érythrocyte</text>\n\n    <!-- CO2 arrow tissue -> plasma -> RBC -->\n    <line x1=\"132\" y1=\"212\" x2=\"386\" y2=\"212\" stroke=\"#1A1A19\" stroke-width=\"2.4\" marker-end=\"url(#arr-ink)\"/>\n\n    <!-- CA reaction -->\n    <text x=\"394\" y=\"217\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">CO₂ + H₂O</text>\n    <line x1=\"472\" y1=\"212\" x2=\"522\" y2=\"212\" stroke=\"#1A1A19\" stroke-width=\"2\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"497\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#348753\">Anhydrase carbonique</text>\n    <text x=\"530\" y=\"217\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">H₂CO₃ → H⁺ + HCO₃⁻</text>\n\n    <!-- Hemoglobin buffering -->\n    <line x1=\"590\" y1=\"226\" x2=\"590\" y2=\"278\" stroke=\"#B83B3B\" stroke-width=\"2\" marker-end=\"url(#arr-red)\"/>\n    <rect x=\"490\" y=\"284\" width=\"205\" height=\"42\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#B83B3B\"/>\n    <text x=\"592\" y=\"310\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">H⁺ + HbO₂ → HHb + O₂</text>\n    <text x=\"592\" y=\"344\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Couplage Bohr / Haldane</text>\n\n    <!-- Carbamino -->\n    <rect x=\"408\" y=\"124\" width=\"275\" height=\"34\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\"/>\n    <text x=\"545\" y=\"146\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">CO₂ + globine-NH₂ → carbamino-Hb (~23 %)</text>\n\n    <!-- Bande 3 Cl-/HCO3- exchanger -->\n    <rect x=\"322\" y=\"256\" width=\"48\" height=\"78\" rx=\"8\" fill=\"#2E5A88\" stroke=\"#1A1A19\" stroke-width=\"1.5\"/>\n    <text x=\"346\" y=\"300\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#FFFFFF\">Bande 3</text>\n    <line x1=\"550\" y1=\"230\" x2=\"376\" y2=\"272\" stroke=\"#2E5A88\" stroke-width=\"2.4\" marker-end=\"url(#arr-blue)\"/>\n    <line x1=\"318\" y1=\"274\" x2=\"286\" y2=\"274\" stroke=\"#2E5A88\" stroke-width=\"2.4\" marker-end=\"url(#arr-blue)\"/>\n    <line x1=\"280\" y1=\"322\" x2=\"318\" y2=\"322\" stroke=\"#1A1A19\" stroke-width=\"2.2\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"376\" y1=\"322\" x2=\"432\" y2=\"322\" stroke=\"#1A1A19\" stroke-width=\"2.2\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"346\" y=\"414\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#2E5A88\">Phénomène de Hamburger : échange Cl⁻ / HCO₃⁻ via la protéine bande 3</text></svg>"
    },
    {
      "id": 7,
      "module": "SystemPhysiologie",
      "topic": "Système rénal : DFG & hyperbole créatinine-DFG",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitatif & courbes",
      "stem": "D'après la courbe hyperbolique DFG-créatinine représentée, le débit de filtration glomérulaire (DFG) d'un patient chute de façon chronique de 120 mL/min à 30 mL/min pour une production endogène inchangée. Comment varie la créatininémie à l'état d'équilibre (steady state) ?",
      "options": [
        {
          "key": "A",
          "text": "Elle chute à environ un quart de sa valeur initiale car le volume de filtration glomérulaire diminue nettement."
        },
        {
          "key": "B",
          "text": "Elle reste inchangée car les tubules rénaux compensent entièrement la réduction du DFG."
        },
        {
          "key": "C",
          "text": "Elle augmente de façon linéaire d'exactement 25 % au-dessus de la valeur normale car moins de créatinine est filtrée."
        },
        {
          "key": "D",
          "text": "Elle est multipliée environ par quatre en raison de la relation hyperbolique inverse entre DFG et créatininémie."
        },
        {
          "key": "E",
          "text": "Elle double exactement car le transport tubulaire maximal (Tm) de la créatinine est atteint."
        }
      ],
      "correct": "D",
      "explanation": "À l'état d'équilibre (steady state), l'excrétion urinaire de créatinine équilibre sa production métabolique constante : Excrétion ≈ DFG × [créatinine]_plasma. Si le DFG est divisé par quatre (de 120 à 30 mL/min), la [créatinine]_plasma doit être multipliée par quatre à l'équilibre (relation hyperbolique DFG ∝ 1/[créatinine]). La créatinine n'est pas limitée par un transport tubulaire saturable Tm comme le glucose (E fausse).",
      "source_ref": "4.01-4.02 - Système rénal 1 (David Hoogewijs).pdf, S. 6",
      "image": null,
      "image_caption": "Relation hyperbolique entre le DFG et la créatinine plasmatique à l'état d'équilibre.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 440\" width=\"760\" height=\"440\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"438\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Relation hyperbolique entre DFG et créatinine plasmatique</text><line x1=\"95.0\" y1=\"365\" x2=\"95.0\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"95.0\" y1=\"80\" x2=\"95.0\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"95.0\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">0</text><line x1=\"219.3\" y1=\"365\" x2=\"219.3\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"219.3\" y1=\"80\" x2=\"219.3\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"219.3\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">30</text><line x1=\"343.6\" y1=\"365\" x2=\"343.6\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"343.6\" y1=\"80\" x2=\"343.6\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"343.6\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">60</text><line x1=\"467.9\" y1=\"365\" x2=\"467.9\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"467.9\" y1=\"80\" x2=\"467.9\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"467.9\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">90</text><line x1=\"592.1\" y1=\"365\" x2=\"592.1\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"592.1\" y1=\"80\" x2=\"592.1\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"592.1\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">120</text><line x1=\"89\" y1=\"365.0\" x2=\"95\" y2=\"365.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"365.0\" x2=\"675\" y2=\"365.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"369.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">0.0</text><line x1=\"89\" y1=\"309.0\" x2=\"95\" y2=\"309.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"309.0\" x2=\"675\" y2=\"309.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"313.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">1.0</text><line x1=\"89\" y1=\"253.0\" x2=\"95\" y2=\"253.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"253.0\" x2=\"675\" y2=\"253.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"257.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">2.0</text><line x1=\"89\" y1=\"197.0\" x2=\"95\" y2=\"197.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"197.0\" x2=\"675\" y2=\"197.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"201.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">3.0</text><line x1=\"89\" y1=\"141.0\" x2=\"95\" y2=\"141.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"141.0\" x2=\"675\" y2=\"141.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"145.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">4.0</text><line x1=\"89\" y1=\"85.0\" x2=\"95\" y2=\"85.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"85.0\" x2=\"675\" y2=\"85.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"89.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">5.0</text>\n    <line x1=\"95\" y1=\"365\" x2=\"685\" y2=\"365\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"95\" y1=\"365\" x2=\"95\" y2=\"70\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"385\" y=\"418\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Débit de filtration glomérulaire DFG (mL/min)</text>\n    <text x=\"26\" y=\"220\" transform=\"rotate(-90 26 220)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Créatinine plasmatique (mg/dL · norme ~1.0)</text>\n\n    <polyline points=\"198.6,96.2 211.0,125.0 223.4,148.2 235.9,167.4 248.3,183.4 260.7,197.0 273.1,208.7 285.6,218.9 298.0,227.9 310.4,235.8 322.9,242.8 335.3,249.1 347.7,254.8 360.1,260.0 372.6,264.7 385.0,269.0 397.4,272.9 409.9,276.6 422.3,279.9 434.7,283.0 447.1,285.9 459.6,288.6 472.0,291.2 484.4,293.5 496.9,295.7 509.3,297.8 521.7,299.8 534.1,301.6 546.6,303.3 559.0,305.0 571.4,306.6 583.9,308.1 596.3,309.5 608.7,310.8 621.1,312.1 633.6,313.3 646.0,314.5\" fill=\"none\" stroke=\"#2E5A88\" stroke-width=\"3.5\"/>\n\n    <circle cx=\"592.1\" cy=\"309.0\" r=\"5.5\" fill=\"#348753\"/>\n    <text x=\"592.1\" y=\"295.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">Norme (120 mL/min → 1.0 mg/dL)</text>\n\n    <circle cx=\"343.6\" cy=\"253.0\" r=\"5.5\" fill=\"#B87A1E\"/>\n    <text x=\"357.6\" y=\"247.0\" font-size=\"12\" font-weight=\"700\" fill=\"#B87A1E\">60 mL/min → 2.0 mg/dL (2×)</text>\n\n    <circle cx=\"219.3\" cy=\"141.0\" r=\"5.5\" fill=\"#B83B3B\"/>\n    <text x=\"233.3\" y=\"145.0\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">30 mL/min → 4.0 mg/dL (4×)</text>\n\n    <rect x=\"420\" y=\"102\" width=\"248\" height=\"44\" rx=\"6\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <text x=\"544\" y=\"122\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">État d'équilibre : excrétion = production</text>\n    <text x=\"544\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" fill=\"#2E5A88\">DFG × [créatinine]_plasma ≈ constante</text></svg>"
    },
    {
      "id": 8,
      "module": "SystemPhysiologie",
      "topic": "Transport tubulaire rénal : glucose, HCO3− & amiloride",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Quel mécanisme de transport s'applique rigoureusement au segment du néphron humain mentionné ?",
      "options": [
        {
          "key": "A",
          "text": "L'amiloride produit son effet diurétique dans le tubule proximal par inhibition compétitive du cotransporteur apical SGLT2."
        },
        {
          "key": "B",
          "text": "Dans le canal collecteur, le diurétique d'épargne potassique amiloride bloque le canal épithélial à sodium luminal (ENaC)."
        },
        {
          "key": "C",
          "text": "La réabsorption du glucose dans le tubule proximal s'effectue passivement au pôle apical via GLUT2 et activement au pôle basolatéral via SGLT2."
        },
        {
          "key": "D",
          "text": "Le bicarbonate (HCO3−) traverse directement la membrane apicale du tubule proximal grâce au transporteur basolatéral NBCe1 sans sécrétion de H+."
        },
        {
          "key": "E",
          "text": "Le Na+ est réabsorbé sur l'ensemble du néphron exclusivement par voie paracellulaire sans action de la Na+/K+-ATPase basolatérale."
        }
      ],
      "correct": "B",
      "explanation": "L'amiloride bloque directement les canaux sodiques apicaux (luminaux) ENaC situés dans les cellules principales du canal collecteur ; la réduction de l'influx de Na+ diminue le gradient électrochimique favorisant la sécrétion de K+, d'où son effet d'épargne potassique (B correcte). Dans le tubule proximal, l'entrée apicale de glucose est active secondaire via SGLT2/1 et la sortie basolatérale se fait par diffusion facilitée via GLUT2 (C inversée). La réabsorption de HCO3− est indirecte (sécrétion de H+ via NHE3 + anhydrase carbonique, puis export basolatéral via NBCe1, D fausse).",
      "source_ref": "4.03-4.04 - Système rénal 2 (David Hoogewijs).pdf, S. 22"
    },
    {
      "id": 9,
      "module": "SystemPhysiologie",
      "topic": "Endocrinologie : axe hypothalamo-hypophyso-surrénalien & glucocorticoïdes exogènes",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Clinique & physiopathologie",
      "stem": "Analysez le schéma de rétrocontrôle de l'axe hypothalamo-hypophyso-surrénalien ci-contre : un patient reçoit de fortes doses de glucocorticoïdes exogènes pour une affection inflammatoire aiguë. Quelles modifications présentent le CRH, l'ACTH et le cortisol endogènes ?",
      "options": [
        {
          "key": "A",
          "text": "Le CRH augmente, l'ACTH augmente et la sécrétion endogène de cortisol par la corticosurrénale s'accroît nettement."
        },
        {
          "key": "B",
          "text": "Le CRH diminue, l'ACTH diminue et la sécrétion endogène de cortisol par la corticosurrénale est supprimée."
        },
        {
          "key": "C",
          "text": "Le CRH diminue, l'ACTH augmente fortement par compensation et l'aldostérone est complètement inhibée."
        },
        {
          "key": "D",
          "text": "Le CRH reste inchangé, tandis que l'ACTH continue de s'élever par rétrocontrôle positif."
        },
        {
          "key": "E",
          "text": "L'ACTH s'élève, car les glucocorticoïdes synthétiques stimulent de façon directe l'hypophyse."
        }
      ],
      "correct": "B",
      "explanation": "Les glucocorticoïdes exogènes se lient aux récepteurs aux glucocorticoïdes dans l'hypothalamus et l'adénohypophyse, déclenchant un rétrocontrôle négatif puissant : la sécrétion de CRH et d'ACTH s'effondre, supprimant la stimulation de la zona fasciculata corticosurrénalienne et provoquant une inhibition majeure de la sécrétion de cortisol endogène (B correcte). Un sevrage brutal expose le patient à une insuffisance corticosurrénalienne aiguë secondaire.",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 131",
      "image": null,
      "image_caption": "Axe hypothalamo-hypophyso-surrénalien (HPA) sous corticothérapie exogène.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 430\" width=\"760\" height=\"430\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"428\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Axe hypothalamo-hypophyso-surrénalien et rétrocontrôle négatif</text>\n    <!-- Main boxes -->\n    <rect x=\"65\" y=\"105\" width=\"175\" height=\"68\" rx=\"10\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.2\"/>\n    <text x=\"152\" y=\"135\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#2E5A88\">Hypothalamus</text>\n    <text x=\"152\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">Sécrétion de CRH</text>\n\n    <rect x=\"295\" y=\"105\" width=\"175\" height=\"68\" rx=\"10\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"2.2\"/>\n    <text x=\"382\" y=\"135\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#348753\">Adénohypophyse</text>\n    <text x=\"382\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">Sécrétion d'ACTH</text>\n\n    <rect x=\"525\" y=\"105\" width=\"185\" height=\"68\" rx=\"10\" fill=\"#FDF5E6\" stroke=\"#B87A1E\" stroke-width=\"2.2\"/>\n    <text x=\"617\" y=\"135\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#B87A1E\">Corticosurrénale (Z. fasciculata)</text>\n    <text x=\"617\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">Cortisol endogène</text>\n\n    <!-- Forward stimulatory arrows -->\n    <line x1=\"240\" y1=\"139\" x2=\"290\" y2=\"139\" stroke=\"#348753\" stroke-width=\"2.5\" marker-end=\"url(#arr-green)\"/>\n    <text x=\"265\" y=\"128\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">(+)</text>\n    <line x1=\"470\" y1=\"139\" x2=\"520\" y2=\"139\" stroke=\"#348753\" stroke-width=\"2.5\" marker-end=\"url(#arr-green)\"/>\n    <text x=\"495\" y=\"128\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">(+)</text>\n\n    <!-- Endogenous Cortisol feedback -->\n    <path d=\"M 617,105 L 617,68 L 152,68 L 152,100\" fill=\"none\" stroke=\"#5E5D57\" stroke-width=\"2\" stroke-dasharray=\"5 3\" marker-end=\"url(#arr-ink)\"/>\n    <path d=\"M 382,68 L 382,100\" fill=\"none\" stroke=\"#5E5D57\" stroke-width=\"2\" stroke-dasharray=\"5 3\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"382\" y=\"58\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5E5D57\">Rétrocontrôle négatif physiologique (−)</text>\n\n    <!-- Exogenous Glucocorticoid Therapy Box -->\n    <rect x=\"235\" y=\"286\" width=\"295\" height=\"66\" rx=\"10\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.5\"/>\n    <text x=\"382\" y=\"314\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#B83B3B\">Glucocorticoïde exogène à haute dose</text>\n    <text x=\"382\" y=\"335\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">(p. ex. corticothérapie aiguë)</text>\n\n    <!-- Negative feedback arrows from exogenous drug -->\n    <path d=\"M 275,286 L 152,178\" fill=\"none\" stroke=\"#B83B3B\" stroke-width=\"2.8\" marker-end=\"url(#arr-red)\"/>\n    <text x=\"116\" y=\"246\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">(−) Inhibition</text>\n    <line x1=\"382\" y1=\"286\" x2=\"382\" y2=\"178\" stroke=\"#B83B3B\" stroke-width=\"2.8\" marker-end=\"url(#arr-red)\"/>\n    <text x=\"394\" y=\"246\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">(−) Inhibition</text>\n\n    <rect x=\"44\" y=\"370\" width=\"672\" height=\"38\" rx=\"6\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <text x=\"380\" y=\"394\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Quelles modifications présentent le CRH, l'ACTH et le cortisol endogènes ? (Choix A–E)</text></svg>"
    },
    {
      "id": 10,
      "module": "SystemPhysiologie",
      "topic": "Système immunitaire : CMH-I, CMH-II & sous-populations de lymphocytes T",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes concernant la reconnaissance antigénique par les lymphocytes T et l'expression des molécules du CMH (MHC) n'est PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "Les cellules T cytotoxiques CD8+ reconnaissent des peptides antigéniques présentés à la surface cellulaire par les molécules du CMH de classe I."
        },
        {
          "key": "B",
          "text": "Les cellules T auxiliaires (helper) CD4+ reconnaissent des peptides présentés par les molécules du CMH de classe II sur les cellules présentatrices d'antigène professionnelles."
        },
        {
          "key": "C",
          "text": "Les molécules du CMH de classe I sont exprimées physiologiquement par la quasi-totalité des cellules nucléées de l'organisme."
        },
        {
          "key": "D",
          "text": "Le récepteur des cellules T (TCR) transmet le signal intracellulaire d'activation par l'intermédiaire du complexe moléculaire CD3 associé."
        },
        {
          "key": "E",
          "text": "Les érythrocytes humains matures expriment une très forte densité membranaire de CMH de classe II afin d'activer les lymphocytes T CD8+."
        }
      ],
      "correct": "E",
      "explanation": "L'affirmation E est doublement fausse : les érythrocytes matures sont dépourvus de noyau et n'expriment ni CMH-I ni CMH-II ; de plus, le CMH-II interagit spécifiquement avec les cellules T CD4+ auxiliaires et non avec les CD8+. Les autres propositions (A : CD8+ ↔ CMH-I ; B : CD4+ ↔ CMH-II sur cellules dendritiques/macrophages/lymphocytes B ; C : CMH-I sur la quasi-totalité des cellules nucléées ; D : complexe de transduction CD3) sont rigoureusement exactes.",
      "source_ref": "7.01-7.02 - Einführung in das Immunsystem (Jens Stein).pdf, S. 27"
    },
    {
      "id": 11,
      "module": "Lokom",
      "topic": "Tissu conjonctif spécialisé : gelée de Wharton",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelle caractéristique décrit le plus fidèlement l'histologie du tissu conjonctif muqueux du cordon ombilical (gelée de Wharton) ?",
      "options": [
        {
          "key": "A",
          "text": "Très riche en substance fondamentale hautement hydratée (en particulier en acide hyaluronique), avec une faible densité cellulaire et de rares fibres de collagène"
        },
        {
          "key": "B",
          "text": "Des faisceaux de fibres de collagène de type I denses, réguliers et strictement parallèles, avec une substance fondamentale quasi indétectable"
        },
        {
          "key": "C",
          "text": "Une prédominance d'adipocytes multiloculaires présentant de nombreuses mitochondries positives pour la protéine thermogénine UCP1"
        },
        {
          "key": "D",
          "text": "Une matrice cartilagineuse basophile avasculaire formée de chondroïtine-sulfate et de collagène de type II abritant des groupes isogéniques"
        },
        {
          "key": "E",
          "text": "Un réseau très dense de lames élastiques ondulées dépourvu de fibroblastes, superposable à celui de la média de l'aorte"
        }
      ],
      "correct": "A",
      "explanation": "La gelée de Wharton du cordon ombilical est le modèle classique du tissu conjonctif muqueux : elle présente une faible densité de fibroblastes fusiformes ou étoilés et de fines fibres collagènes clairsemées, au sein d'une substance fondamentale particulièrement abondante et gorgée d'eau (riche en glycosaminoglycanes, notamment l'acide hyaluronique), assurant la résistance à l'écrasement mécanique des vaisseaux ombilicaux. B correspond au TC dense régulier (tendon), C au tissu adipeux brun, D au cartilage hyalin et E au TC élastique.",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 5"
    },
    {
      "id": 12,
      "module": "Lokom",
      "topic": "Types de collagène & pathologies du collagène",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes concernant les collagènes, leur biosynthèse ou les pathologies associées est FAUSSE ?",
      "options": [
        {
          "key": "A",
          "text": "La carence en vitamine C (scorbut) compromet l'hydroxylation des résidus proline et lysine, ce qui déstabilise la triple hélice de collagène."
        },
        {
          "key": "B",
          "text": "Le collagène de type I s'assemble en fibrilles épaisses hautement résistantes à la traction et prédomine dans les os, les tendons et le derme."
        },
        {
          "key": "C",
          "text": "Le collagène de type III forme de fines fibres de réticuline argyrophiles dans le stroma des organes lymphoïdes, colorables par les sels d'argent."
        },
        {
          "key": "D",
          "text": "Le collagène de type IV constitue, en tant que collagène structural fibrillaire, les épais faisceaux de fibres des tendons et du fibrocartilage."
        },
        {
          "key": "E",
          "text": "L'ostéogenèse imparfaite résulte classiquement d'une mutation affectant les gènes codant les chaînes du collagène de type I."
        }
      ],
      "correct": "D",
      "explanation": "L'affirmation D est fausse : le collagène de type IV est un collagène non fibrillaire s'organisant en réseau bidimensionnel pour former la charpente de la lamina densa des membranes basales. Dans les tendons et le cartilage fibreux, c'est le collagène fibrillaire de type I qui est prédominant. La vitamine C sert de cofacteur aux prolyl- et lysyl-hydroxylases (scorbut, A vraie) ; l'ostéogenèse imparfaite touche le collagène I (E vraie) ; les fibres de réticuline sont composées de collagène III (C vraie).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 24"
    },
    {
      "id": 13,
      "module": "Lokom",
      "topic": "Fibres élastiques : fibrilline & syndrome de Marfan",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Clinique & physiopathologie",
      "stem": "Quel élément structural sert d'échafaudage indispensable au dépôt ordonné de tropoélastine lors de la genèse des fibres élastiques, et quelle pathologie clinique est classiquement engendrée par une mutation de son gène ?",
      "options": [
        {
          "key": "A",
          "text": "Les microfibrilles de fibrilline-1 ; une mutation cause le syndrome de Marfan (p. ex. fragilité de la média aortique, ectopie cristallinienne, grande taille)"
        },
        {
          "key": "B",
          "text": "Les filaments de laminine-5 ; une mutation cause l'ostéogenèse imparfaite caractérisée par des fractures osseuses spontanées"
        },
        {
          "key": "C",
          "text": "Le complexe de la dystrophine membranaire ; une mutation cause le syndrome d'Ehlers-Danlos avec hyperlaxité épidermique"
        },
        {
          "key": "D",
          "text": "Les filaments intermédiaires de desmine ; une mutation cause le scorbut par défaut de pontage covalent de l'élastine"
        },
        {
          "key": "E",
          "text": "Les monomères d'aggrécanne ; une mutation cause l'arthrose précoce par dégradation prématurée des fibres de réticuline"
        }
      ],
      "correct": "A",
      "explanation": "Les fibres élastiques sont constituées d'une matrice centrale amorphe d'élastine entourée d'un réseau périphérique de microfibrilles de fibrilline-1, qui jouent le rôle d'échafaudage directeur (scaffold) lors de l'élastogenèse. Les mutations du gène FBN1 codant la fibrilline-1 provoquent le syndrome de Marfan, associant fragilité de la média aortique (risque de dissection/anévrisme), luxation du cristallin et atteintes musculo-squelettiques (A correcte). L'ostéogenèse imparfaite implique le collagène I (B fausse).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 24"
    },
    {
      "id": 14,
      "module": "Lokom",
      "topic": "Variétés de cartilage, périchondre & disque intervertébral",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes concernant l'organisation, la vascularisation ou la localisation des différentes variétés de cartilage n'est PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "Le cartilage hyalin articulaire ne possède aucun périchondre sur sa surface libre et dépend entièrement du liquide synovial pour sa nutrition."
        },
        {
          "key": "B",
          "text": "Le cartilage fibreux (fibrocartilage) associe des faisceaux de collagène de type I à une matrice cartilagineuse et compose la symphyse pubienne, les ménisques et l'anulus fibrosus."
        },
        {
          "key": "C",
          "text": "Lors d'une hernie discale, le nucleus pulposus gélatineux fait issue à travers une fissure de l'anneau fibrocartilagineux."
        },
        {
          "key": "D",
          "text": "Le tissu cartilagineux est avasculaire chez l'adulte, ce qui limite considérablement ses capacités de régénération après une lésion."
        },
        {
          "key": "E",
          "text": "Le cartilage fibreux est constamment délimité par un périchondre à deux couches qui lui confère une croissance appositionnelle rapide."
        }
      ],
      "correct": "E",
      "explanation": "L'affirmation E est fausse : le cartilage fibreux (anulus fibrosus, ménisques, symphyse pubienne) ainsi que le cartilage articulaire sont totalement DÉPOURVUS de périchondre ! Seuls les autres cartilages hyalins (anneaux trachéaux, cartilages costaux) et le cartilage élastique sont entourés d'un périchondre (composé d'une couche fibreuse externe et d'une couche chondrogénique interne). Les autres affirmations (A–D) sont rigoureusement exactes.",
      "source_ref": "2.01-2.03 - Tissu de soutien-Stützgewebe 1 Cartilage-Knorpel (Franck Girard).pdf, S. 22"
    },
    {
      "id": 15,
      "module": "Lokom",
      "topic": "Architecture osseuse : périoste & fibres de Sharpey",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelles sont la fonction biologique et la localisation des fibres de Sharpey (fibres perforantes) au sein du tissu osseux ?",
      "options": [
        {
          "key": "A",
          "text": "Des réseaux de fibres élastiques dans l'endoste maintenant la perméabilité des sinusoïdes de la moelle osseuse pendant le remodelage"
        },
        {
          "key": "B",
          "text": "Des faisceaux de fibres de collagène issues du périoste qui pénètrent profondément dans les lamelles osseuses externes pour les ancrer solidement"
        },
        {
          "key": "C",
          "text": "Des expansions cytoplasmiques digitiformes de la bordure en brosse des ostéoclastes dédiées à la sécrétion d'ions H+ et d'enzymes lytiques"
        },
        {
          "key": "D",
          "text": "Des résidus de travées cartilagineuses calcifiées au sein du cartilage de conjugaison servant de guide à l'os réticulaire"
        },
        {
          "key": "E",
          "text": "Des fibres nerveuses sympathiques myélinisées qui cheminent le long des canaux de Volkmann vers la cavité médullaire"
        }
      ],
      "correct": "B",
      "explanation": "Les fibres de Sharpey (fibrae perforantes) sont de puissants faisceaux de fibres de collagène de type I issus de la couche fibreuse externe du périoste (ainsi que des tendons et ligaments à leurs sites d'insertion) qui s'enfoncent profondément dans les lamelles osseuses circonférentielles externes, ancrant mécaniquement et très solidement le périoste à la corticale osseuse sous-jacente.",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 4"
    },
    {
      "id": 16,
      "module": "Lokom",
      "topic": "Ossification & plaque de croissance épiphysaire",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Ordonnez correctement la succession des zones histologiques d'une plaque de croissance (cartilage de conjugaison actif) représentée sur le schéma, depuis l'épiphyse jusqu'à la diaphyse :",
      "options": [
        {
          "key": "A",
          "text": "Zone de réserve → zone de prolifération (cartilage sérié) → zone d'hypertrophie → zone de calcification → zone d'ossification"
        },
        {
          "key": "B",
          "text": "Zone de prolifération → zone de réserve → zone d'ossification → zone d'hypertrophie → zone de calcification"
        },
        {
          "key": "C",
          "text": "Zone d'ossification → zone de calcification → zone d'hypertrophie → zone de prolifération → zone de réserve"
        },
        {
          "key": "D",
          "text": "Zone d'hypertrophie → zone de réserve → zone de prolifération → zone périchondrale → zone d'ossification membraneuse"
        },
        {
          "key": "E",
          "text": "Zone de réserve → zone de calcification → zone de prolifération → zone d'hypertrophie → virole osseuse périostique"
        }
      ],
      "correct": "A",
      "explanation": "Au cours de l'ossification endochondrale au niveau du cartilage de conjugaison, la croissance longitudinale s'opère de l'épiphyse vers la diaphyse selon une séquence rigoureuse : 1. Zone de réserve (cartilage hyalin quiescent), 2. Zone de prolifération mitotique où les chondrocytes s'alignent en colonnes (cartilage sérié), 3. Zone d'hypertrophie cellulaire avec synthèse accrue de phosphatase alcaline et apoptose des chondrocytes, 4. Zone de calcification de la matrice cartilagineuse, et 5. Zone d'ossification où capillaires et cellules ostéoprogénitrices pénètrent pour déposer l'ostéoïde sur les travées cartilagineuses résiduelles.",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 47",
      "image": null,
      "image_caption": "Zones histologiques de la plaque de croissance lors de l'ossification endochondrale.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 420\" width=\"760\" height=\"420\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"418\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Zones histologiques de la plaque de croissance lors de l'ossification endochondrale</text><rect x=\"110\" y=\"72\" width=\"585\" height=\"54\" rx=\"6\" fill=\"#FAF8F4\" stroke=\"#5E5D57\" stroke-width=\"1.8\"/><text x=\"130\" y=\"96\" font-size=\"14\" font-weight=\"700\" fill=\"#5E5D57\">1. Zone de réserve</text><text x=\"130\" y=\"116\" font-size=\"12\" fill=\"#1A1A19\">Chondrocytes quiescents dans le cartilage hyalin (épiphysaire)</text><rect x=\"110\" y=\"126\" width=\"585\" height=\"62\" rx=\"6\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"1.8\"/><text x=\"130\" y=\"150\" font-size=\"14\" font-weight=\"700\" fill=\"#2E5A88\">2. Zone de prolifération</text><text x=\"130\" y=\"170\" font-size=\"12\" fill=\"#1A1A19\">Mitoses actives → empilement en rouleaux (cartilage sérié)</text><rect x=\"110\" y=\"188\" width=\"585\" height=\"62\" rx=\"6\" fill=\"#FDF5E6\" stroke=\"#B87A1E\" stroke-width=\"1.8\"/><text x=\"130\" y=\"212\" font-size=\"14\" font-weight=\"700\" fill=\"#B87A1E\">3. Zone d'hypertrophie</text><text x=\"130\" y=\"232\" font-size=\"12\" fill=\"#1A1A19\">Chondrocytes hypertrophiés · compression matricielle · apoptose</text><rect x=\"110\" y=\"250\" width=\"585\" height=\"56\" rx=\"6\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"1.8\"/><text x=\"130\" y=\"274\" font-size=\"14\" font-weight=\"700\" fill=\"#348753\">4. Zone de calcification</text><text x=\"130\" y=\"294\" font-size=\"12\" fill=\"#1A1A19\">Minéralisation des cloisons cartilagineuses par les sels de Ca²⁺</text><rect x=\"110\" y=\"306\" width=\"585\" height=\"66\" rx=\"6\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"1.8\"/><text x=\"130\" y=\"330\" font-size=\"14\" font-weight=\"700\" fill=\"#B83B3B\">5. Zone d'ossification</text><text x=\"130\" y=\"350\" font-size=\"12\" fill=\"#1A1A19\">Bourgeonnement de capillaires + ostéoprogéniteurs → ostéoïde sur travées directrices</text>\n    <line x1=\"66\" y1=\"76\" x2=\"66\" y2=\"366\" stroke=\"#1A1A19\" stroke-width=\"2.5\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"66\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Épiphyse</text>\n    <text x=\"66\" y=\"390\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">Diaphyse</text>\n    <text x=\"34\" y=\"220\" transform=\"rotate(-90 34 220)\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#5E5D57\">Direction de croissance</text></svg>"
    },
    {
      "id": 17,
      "module": "Lokom",
      "topic": "Muscle lisse : couplage électromécanique & ultrastructure",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Comment une augmentation de la concentration intracellulaire de Ca2+ déclenche-t-elle la contraction dans la cellule musculaire lisse, contrairement au muscle strié squelettique, et quelles invaginations membranaires y remplacent fonctionnellement les tubules T ?",
      "options": [
        {
          "key": "A",
          "text": "Le Ca2+ se lie directement à la troponine C ; des tubules T profonds situés à la jonction A/I forment des triades avec le réticulum sarcoplasmique."
        },
        {
          "key": "B",
          "text": "Le Ca2+ active la kinase de la titine au niveau des stries Z sarcomériques ; des disques intercalaires assurent le couplage mécanique."
        },
        {
          "key": "C",
          "text": "Le Ca2+ inhibe la myosine-ATPase par l'intermédiaire de la caldesmone, ce qui lève le blocage au niveau des corps denses."
        },
        {
          "key": "D",
          "text": "Le Ca2+ active la MLCK via la calmoduline et déplace la caldesmone ; les cavéoles remplacent fonctionnellement les tubules T."
        },
        {
          "key": "E",
          "text": "Le Ca2+ est libéré de façon purement mécanique par le couplage DHPR-RyR1 au niveau de dyades, sans aucun influx calcique extracellulaire."
        }
      ],
      "correct": "D",
      "explanation": "Les cellules musculaires lisses ne comportent ni sarcomères alignés, ni complexe troponine, ni tubules transverses (tubules T). Le Ca2+ pénétrant dans le cytosol se lie à la calmoduline ; ce complexe Ca2+-calmoduline stimule la kinase des chaînes légères de la myosine (MLCK), provoquant la phosphorylation régulatrice des têtes de myosine et le détachement de la caldesmone de l'actine. À la place des tubules T, la membrane plasmique forme de multiples invaginations en oméga appelées cavéoles, situées à proximité immédiate des citernes du réticulum sarcoplasmique ; les myofilaments s'ancrent sur des corps denses (dense bodies).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil2 (Elise Wattendorf).pdf, S. 22"
    },
    {
      "id": 18,
      "module": "Lokom",
      "topic": "Musculature squelettique : types de fibres (type I vs type II)",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Mittel",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes comparant les fibres musculaires squelettiques de type I (rouges) et de type IIb (blanches) est FAUSSE ?",
      "options": [
        {
          "key": "A",
          "text": "Les fibres de type I produisent leur ATP principalement par phosphorylation oxydative et possèdent une très grande abondance de mitochondries."
        },
        {
          "key": "B",
          "text": "La teneur élevée en myoglobine et le réseau capillaire dense confèrent aux fibres de type I leur couleur sombre et rougeâtre."
        },
        {
          "key": "C",
          "text": "Les fibres de type IIb présentent une densité mitochondriale nettement plus élevée et une fatigabilité plus faible que les fibres de type I."
        },
        {
          "key": "D",
          "text": "Les fibres de type IIb disposent d'importantes réserves de glycogène pour des efforts maximaux rapides et de courte durée."
        },
        {
          "key": "E",
          "text": "Les fibres de type I se contractent lentement, mais sont nettement plus résistantes à la fatigue que les fibres de type IIb."
        }
      ],
      "correct": "C",
      "explanation": "L'affirmation C est fausse : les fibres de type IIb (fibres blanches, rapides, glycolytiques) sont au contraire pauvres en mitochondries et très rapidement fatigables. Elles obtiennent leur ATP principalement par la glycolyse anaérobie rapide. À l'inverse, ce sont les fibres de type I (rouges, lentes, oxydatives) qui possèdent une très haute densité mitochondriale, un lit capillaire dense et beaucoup de myoglobine, ce qui les rend extrêmement résistantes à la fatigue (ex. muscles posturaux du tronc).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 49"
    },
    {
      "id": 19,
      "module": "Zelle",
      "topic": "Préparation histologique, fixation & colorations",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes concernant les techniques de préparation et de coloration histologiques n'est PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "La fixation chimique (p. ex. au formaldéhyde ou au glutaraldéhyde) stoppe l'autolyse post-mortem et la putréfaction par réticulation des protéines."
        },
        {
          "key": "B",
          "text": "Lors de l'inclusion classique dans la paraffine, les lipides neutres sont dissous par les bains d'alcool et de xylène, de sorte que les adipocytes apparaissent optiquement vides sur une coupe HE."
        },
        {
          "key": "C",
          "text": "La réaction au PAS (Periodic Acid–Schiff) colore intensément en rouge magenta les glucides complexes tels que le glycogène, les mucopolysaccharides et les membranes basales."
        },
        {
          "key": "D",
          "text": "Pour la visualisation directe des lipides neutres non dissous, les coupes par congélation (cryostat) associées à des colorants lipophiles comme le rouge Soudan sont particulièrement adaptées."
        },
        {
          "key": "E",
          "text": "L'inclusion de routine dans la paraffine conserve toutes les gouttelettes lipidiques cellulaires mieux que les coupes au cryostat, de sorte que les lipides restent colorés en bleu-violet intense en HE."
        }
      ],
      "correct": "E",
      "explanation": "L'affirmation E est fausse : la déshydratation alcoolique et l'intermédiaire au xylène lors de l'inclusion dans la paraffine dissolvent complètement les lipides neutres. Les adipocytes apparaissent donc sous forme d'« alvéoles optiquement vides » en coloration hématoxyline-éosine (HE). Si l'on souhaite mettre en évidence des graisses neutres (p. ex. pour le diagnostic de stéatose hépatique), il est impératif d'utiliser des coupes par congélation (cryostat) sans solvants organiques lipophiles, associées à des colorants lipophiles (Soudan III / rouge Soudan / Oil Red O).",
      "source_ref": "2.01-2.02 - Méthodes en histologie (Franck Girard).pdf, S. 6"
    },
    {
      "id": 20,
      "module": "Zelle",
      "topic": "Épithéliums de revêtement : caractéristiques fondamentales & classification",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes concernant les épithéliums de revêtement humains n'est PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "Les épithéliums de revêtement tapissent une surface libre externe ou interne et reposent sur une lame basale."
        },
        {
          "key": "B",
          "text": "Leurs cellules sont étroitement unies par des jonctions cellulaires développées et ne présentent pratiquement aucun espace intercellulaire."
        },
        {
          "key": "C",
          "text": "Ils possèdent généralement une capacité de renouvellement élevée grâce à des cellules souches ou basales mitotiquement actives."
        },
        {
          "key": "D",
          "text": "Les épithéliums de revêtement sont parcourus dans toutes les régions de l'organisme par leur propre réseau dense de capillaires sanguins intra-épithéliaux."
        },
        {
          "key": "E",
          "text": "Ils peuvent contenir des terminaisons nerveuses libres et sont nourris par diffusion à partir du tissu conjonctif sous-jacent."
        }
      ],
      "correct": "D",
      "explanation": "L'affirmation D est un point d'examen classique et est fausse : les épithéliums sont fondamentalement AVASCULAIRES (dépourvus de vaisseaux sanguins propres). Leur nutrition et leur apport en oxygène s'effectuent exclusivement par diffusion à partir des capillaires du tissu conjonctif sous-jacent (TC), à travers la membrane basale. En revanche, ils peuvent contenir des terminaisons nerveuses libres (sensibilité) et possèdent une couche germinative basale à renouvellement rapide.",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 19"
    },
    {
      "id": 21,
      "module": "Zelle",
      "topic": "Types d'épithéliums : urothélium vs épithélium pseudostratifié",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelle combinaison de structure histologique et de fonction distingue sans ambiguïté l'épithélium transitionnel (urothélium) des voies urinaires excrétrices d'un épithélium pavimenteux pluristratifié ?",
      "options": [
        {
          "key": "A",
          "text": "Toutes les cellules de l'urothélium possèdent des kinocils apicaux avec des microtubules en 9×2+2 pour la progression de l'urine."
        },
        {
          "key": "B",
          "text": "De grandes cellules couvrantes luminales (cellules en parapluie) portent des plaques d'uroplakine apicales (crusta) et adaptent dynamiquement la hauteur de l'épithélium à l'état de distension."
        },
        {
          "key": "C",
          "text": "La couche cellulaire superficielle de l'urothélium est toujours constituée de squames kératinisées énucléées comme dans le stratum corneum."
        },
        {
          "key": "D",
          "text": "L'urothélium ne possède pas de lame basale, mais se poursuit directement et sans transition dans les cellules musculaires lisses."
        },
        {
          "key": "E",
          "text": "Dans l'urothélium, seules des cellules caliciformes isolées forment un film de mucus imperméable à l'eau à la place des jonctions serrées."
        }
      ],
      "correct": "B",
      "explanation": "L'urothélium (épithélium transitionnel des calices, du bassinet rénal, des uretères et de la vessie) présente de grandes cellules superficielles apicales (« cellules ombrelles » ou cellules en parapluie / Deckzellen), souvent binucléées. Celles-ci possèdent une membrane apicale épaissie renforcée de plaques d'uroplakine (crusta) et de puissantes jonctions serrées (zonula occludens) formant une barrière étanche contre l'urine hypertonique et cytotoxique. En outre, la hauteur de l'épithélium s'adapte de manière plastique à la réplétion de l'organe (remplissage vésical).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 36"
    },
    {
      "id": 22,
      "module": "Zelle",
      "topic": "Différenciations épithéliales apicales : microvillosités, stéréocils & kinocils",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Un patient souffre d'infections respiratoires récidivantes dues à une clairance mucociliaire altérée et d'infertilité par immobilité du flagelle des spermatozoïdes. Un déficit génétique de quel système de protéine motrice et de cytosquelette explique conjointement ces deux symptômes ?",
      "options": [
        {
          "key": "A",
          "text": "Un déficit des faisceaux d'actine (villine/fimbrine) dans les microvillosités de la bordure en brosse de l'intestin grêle"
        },
        {
          "key": "B",
          "text": "Un déficit de l'α-actinine dans les stéréocils du canal épididymaire (ductus epididymidis)"
        },
        {
          "key": "C",
          "text": "Un déficit de la protéine motrice axonémale dynéine dans les microtubules en 9×2+2 des kinocils et des flagelles"
        },
        {
          "key": "D",
          "text": "Un déficit de la cytokératine dans les filaments intermédiaires des desmosomes épidermiques"
        },
        {
          "key": "E",
          "text": "Un déficit de la clathrine dans les vésicules d'endocytose des cellules absorbantes"
        }
      ],
      "correct": "C",
      "explanation": "Le tableau clinique correspond au syndrome de Kartagener (dyskinésie ciliaire primitive). Les kinocils respiratoires (épithélium respiratoire pseudostratifié) et le flagelle des spermatozoïdes possèdent un axonème identique composé de 9 doublets de microtubules périphériques et d'une paire centrale (structure en 9×2+2). Le mouvement actif est produit par les bras de dynéine ciliaire (une ATPase). En cas de mutation des chaînes de dynéine, les cils et le flagelle restent immobiles, ce qui entraîne bronchiectasies, sinusites récidivantes et infertilité masculine. Les microvillosités et les stéréocils sont en revanche basés sur des microfilaments d'actine immobiles.",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 33"
    },
    {
      "id": 23,
      "module": "Zelle",
      "topic": "Équilibre de Gibbs-Donnan & distribution ionique",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitatif & courbes",
      "stem": "Deux compartiments (A et B) de volumes identiques sont séparés par une membrane semi-perméable (perméable à Na+, Cl- et H2O, mais totalement imperméable aux macromolécules A-). Au départ, le compartiment A contient [Na+] = 160 mmol/L et [A-] = 120 mmol/L de macro-anions non diffusibles. L'électroneutralité initiale de chaque côté est assurée par Na+ et Cl-. Quelle affirmation concernant l'état d'équilibre de Donnan final est quantitativement et qualitativement exacte ?",
      "options": [
        {
          "key": "A",
          "text": "Dans le compartiment A, [Cl-] devient plus élevé que dans le compartiment B pour compenser les charges des protéines."
        },
        {
          "key": "B",
          "text": "À l'équilibre, le produit [Na+]A · [Cl-]A est exactement égal au produit [Na+]B · [Cl-]B."
        },
        {
          "key": "C",
          "text": "À l'équilibre, [Na+]A est inférieur à [Na+]B, car le sodium diffuse passivement selon son gradient de concentration jusqu'à égalité parfaite."
        },
        {
          "key": "D",
          "text": "La concentration totale de particules osmotiquement actives devient plus faible dans le compartiment A que dans le compartiment B."
        },
        {
          "key": "E",
          "text": "Le potentiel de Donnan à travers la membrane est exactement de 0 mV à l'équilibre."
        }
      ],
      "correct": "B",
      "explanation": "L'affirmation B est la règle fondamentale exacte de l'équilibre de Gibbs-Donnan : pour tous les ions perméables et univalents, le produit des concentrations des deux côtés de la membrane doit être identique à l'équilibre : [Na+]A · [Cl-]A = [Na+]B · [Cl-]B. Comme le compartiment A renferme des anions protéiques polyvalents non diffusibles (A-), des cations perméables supplémentaires (Na+) sont retenus dans le compartiment A par attraction électrostatique ([Na+]A > [Na+]B), tandis que les anions perméables sont repoussés ([Cl-]A < [Cl-]B). Cela crée une différence de potentiel électrique transmembranaire négative du côté A (potentiel de Donnan) et une osmolalité totale plus élevée en A (effet osmotique colloïdal de Donnan).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 29",
      "image": null,
      "image_caption": "Équilibre de Gibbs-Donnan : distribution asymétrique des ions diffusibles (Na+, Cl-) à travers une membrane semi-perméable en présence de macro-anions protéiques non diffusibles (A-).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 430\" width=\"760\" height=\"430\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"428\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Équilibre de Gibbs-Donnan à travers une membrane semi-perméable</text>\n    <!-- Compartment A -->\n    <rect x=\"65\" y=\"88\" width=\"275\" height=\"230\" rx=\"10\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.4\"/>\n    <text x=\"202\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#2E5A88\">Compartiment A</text>\n    <text x=\"202\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">(avec protéines imperméables)</text>\n    <text x=\"105\" y=\"182\" font-size=\"14\" font-weight=\"700\" fill=\"#B83B3B\">• A⁻ (imperméable) : 120 mmol/L</text>\n    <text x=\"105\" y=\"212\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">• Na⁺ (perméable) : 160 mmol/L</text>\n    <text x=\"105\" y=\"242\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">• Cl⁻ (perméable) : 40 mmol/L</text>\n    <text x=\"202\" y=\"288\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#2E5A88\">Somme cations = Somme anions (160)</text>\n\n    <!-- Membrane semi-perméablee -->\n    <line x1=\"380\" y1=\"82\" x2=\"380\" y2=\"324\" stroke=\"#1A1A19\" stroke-width=\"5\" stroke-dasharray=\"10 6\"/>\n    <text x=\"380\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Membrane semi-perméable</text>\n    <text x=\"380\" y=\"344\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Na⁺, Cl⁻ &amp; H₂O perméables · A⁻ imperméable</text>\n\n    <!-- Compartment B -->\n    <rect x=\"420\" y=\"88\" width=\"275\" height=\"230\" rx=\"10\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"2.4\"/>\n    <text x=\"557\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#348753\">Compartiment B</text>\n    <text x=\"557\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">(sans protéines à l'équilibre)</text>\n    <text x=\"460\" y=\"182\" font-size=\"14\" font-weight=\"700\" fill=\"#5E5D57\">• A⁻ : 0 mmol/L</text>\n    <text x=\"460\" y=\"214\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">• [Na⁺]B = x mmol/L</text>\n    <text x=\"460\" y=\"244\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">• [Cl⁻]B = x mmol/L</text>\n    <text x=\"557\" y=\"288\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#348753\">Électroneutralité : [Na⁺]B = [Cl⁻]B</text>\n\n    <!-- Bottom equations -->\n    <rect x=\"65\" y=\"362\" width=\"630\" height=\"46\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <text x=\"380\" y=\"390\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">Équilibre de Donnan : [Na⁺]A · [Cl⁻]A = [Na⁺]B · [Cl⁻]B</text></svg>"
    },
    {
      "id": 24,
      "module": "Zelle",
      "topic": "Transport membranaire : diffusion simple vs facilitée (GLUT)",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Quantitatif & courbes",
      "stem": "Quelle propriété cinétique et fonctionnelle distingue de façon caractéristique la diffusion facilitée (p. ex. le transport du D-glucose par les transporteurs uniporteurs GLUT) de la diffusion simple des substances lipophiles à travers la bicouche phospholipidique ?",
      "options": [
        {
          "key": "A",
          "text": "La diffusion facilitée nécessite une hydrolyse directe d'ATP par cycle de transport, tandis que la diffusion simple est passive."
        },
        {
          "key": "B",
          "text": "Le taux de transport de la diffusion facilitée suit une cinétique de saturation (Vmax, Km) et présente une stéréospécificité compétitive."
        },
        {
          "key": "C",
          "text": "La diffusion facilitée peut transporter des substrats contre un gradient de concentration transmembranaire plus de 100 fois supérieur sans source d'énergie."
        },
        {
          "key": "D",
          "text": "La diffusion simple présente une saturation marquée dès les faibles concentrations de substrat en raison d'un nombre limité de lipides."
        },
        {
          "key": "E",
          "text": "Les transporteurs GLUT transportent indifféremment et avec la même vitesse le L-glucose et le D-glucose."
        }
      ],
      "correct": "B",
      "explanation": "L'affirmation B est exacte : la diffusion facilitée médiée par transporteur (carrier uniporter tel que GLUT1-GLUT4) est passive (le long du gradient électrochimique, sans hydrolyse d'ATP), mais elle présente les caractéristiques typiques d'une cinétique enzymatique de Michaelis-Menten : saturation à haute concentration en substrat en raison du nombre limité de molécules transporteuses (vitesse maximale Vmax), constante de demi-saturation (Km) et stéréospécificité marquée (GLUT transporte le D-glucose, mais pas le L-glucose). La diffusion simple selon la loi de Fick, en revanche, est linéaire, non saturable et sans spécificité stéréochimique.",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 12",
      "image": null,
      "image_caption": "Cinétique de transport : diffusion simple (linéaire, loi de Fick) vs diffusion facilitée médiée par transporteur (GLUT, saturable selon Michaelis-Menten).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 430\" width=\"760\" height=\"430\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"428\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Comparaison cinétique : diffusion lipidique simple vs diffusion médiée par GLUT</text>\n    <line x1=\"95\" y1=\"355\" x2=\"685\" y2=\"355\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"95\" y1=\"355\" x2=\"95\" y2=\"70\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"390\" y=\"402\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Concentration extracellulaire du substrat [S] (mmol/L)</text>\n    <text x=\"26\" y=\"215\" transform=\"rotate(-90 26 215)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Vitesse de transport v (unités rel.)</text>\n\n    <!-- Vmax asymptote -->\n    <line x1=\"95\" y1=\"129.8\" x2=\"675\" y2=\"129.8\" stroke=\"#2E5A88\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/>\n    <text x=\"670\" y=\"121.8\" text-anchor=\"end\" font-size=\"12\" font-weight=\"700\" fill=\"#2E5A88\">V_max (saturation du transporteur)</text>\n\n    <!-- Km marker -->\n    <line x1=\"167.5\" y1=\"242.4\" x2=\"167.5\" y2=\"355\" stroke=\"#5E5D57\" stroke-dasharray=\"4 3\"/>\n    <line x1=\"95\" y1=\"242.4\" x2=\"167.5\" y2=\"242.4\" stroke=\"#5E5D57\" stroke-dasharray=\"4 3\"/>\n    <circle cx=\"167.5\" cy=\"242.4\" r=\"4.5\" fill=\"#2E5A88\"/>\n    <text x=\"88\" y=\"246.4\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#2E5A88\">½ V_max</text>\n    <text x=\"167.5\" y=\"375\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2E5A88\">K_m</text>\n\n    <polyline points=\"95.0,355.0 109.5,317.5 124.0,290.6 138.5,270.5 153.0,254.9 167.5,242.4 182.0,232.1 196.5,223.6 211.0,216.4 225.5,210.2 240.0,204.8 254.5,200.1 269.0,196.0 283.5,192.3 298.0,189.0 312.5,186.1 327.0,183.4 341.5,180.9 356.0,178.7 370.5,176.7 385.0,174.8 399.5,173.1 414.0,171.5 428.5,170.0 443.0,168.6 457.5,167.3 472.0,166.1 486.5,164.9 501.0,163.9 515.5,162.9 530.0,161.9 544.5,161.0 559.0,160.2 573.5,159.4 588.0,158.6 602.5,157.9 617.0,157.2 631.5,156.6 646.0,155.9 660.5,155.3 675.0,154.8\" fill=\"none\" stroke=\"#2E5A88\" stroke-width=\"3.2\"/>\n    <polyline points=\"95.0,355.0 675.0,217.2\" fill=\"none\" stroke=\"#B87A1E\" stroke-width=\"3\"/>\n\n    <text x=\"390\" y=\"182\" font-size=\"13\" font-weight=\"700\" fill=\"#2E5A88\">Diffusion facilitée (transporteur GLUT)</text>\n    <text x=\"390\" y=\"199\" font-size=\"11\" fill=\"#5E5D57\">passive, sans ATP · saturable · stéréospécifique</text>\n\n    <text x=\"430\" y=\"302\" font-size=\"13\" font-weight=\"700\" fill=\"#B87A1E\">Diffusion lipidique simple (loi de Fick)</text>\n    <text x=\"430\" y=\"319\" font-size=\"11\" fill=\"#5E5D57\">proportionnelle au gradient ΔC · non saturable</text></svg>"
    },
    {
      "id": 25,
      "module": "Inform",
      "topic": "Ultrastructure neuronale : corps de Nissl & polarité",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Mittel",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes concernant l'ultrastructure, les organites et la polarité d'un neurone multipolaire multipolaire typique est FAUSSE ?",
      "options": [
        {
          "key": "A",
          "text": "Les corps de Nissl (substance tigroïde) correspondent en microscopie électronique à des empilements denses de réticulum endoplasmique rugueux (rER) avec des ribosomes libres."
        },
        {
          "key": "B",
          "text": "Le cône d'émergence de l'axone (colliculus axonal) est dépourvu de corps de Nissl et d'appareils de Golgi."
        },
        {
          "key": "C",
          "text": "Les corps de Nissl s'étendent loin dans le segment terminal de l'axone pour assurer la synthèse continue locale des neurotransmetteurs."
        },
        {
          "key": "D",
          "text": "Les dendrites contiennent des ribosomes et du rER dans leurs segments proximaux, mais pas d'appareil de Golgi développé."
        },
        {
          "key": "E",
          "text": "Le segment initial de l'axone possède une densité particulièrement élevée en canaux Na+ voltage-dépendants et représente le site de genèse du potentiel d'action (PA)."
        }
      ],
      "correct": "D",
      "explanation": "L'affirmation C est fausse : l'axone et le cône d'émergence axonale sont totalement dépourvus de corps de Nissl (rER) et d'appareil de Golgi. La synthèse protéique s'effectue dans le péricaryon (corps cellulaire) et dans les troncs dendritiques proximaux ; les protéines, vésicules et enzymes nécessaires dans la synapse terminale doivent être acheminées le long du cytosquelette microtubulaire par transport axonal antérograde (médié par la kinésine).",
      "source_ref": "1.01 - Einleitung, Neurone (Anne von Philipsborn).pdf, S. 21"
    },
    {
      "id": 26,
      "module": "Inform",
      "topic": "Cellules gliales : cellule de Schwann vs oligodendrocyte vs microglie",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes comparant l'origine embryologique et la fonction des cellules gliales du système nerveux central (SNC) et périphérique (SNP) n'est PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "Dans le SNP, une cellule de Schwann myélinisante n'entoure toujours qu'un seul internœud (segment internodal) d'un unique axone."
        },
        {
          "key": "B",
          "text": "Dans le SNC, un seul oligodendrocyte myélinise de multiples axones adjacents par de nombreux prolongements cellulaires lamellaires."
        },
        {
          "key": "C",
          "text": "Les cellules de Schwann et les cellules satellites des ganglions sensitifs dérivent de la crête neurale neuroectodermique."
        },
        {
          "key": "D",
          "text": "La microglie dérive de précurseurs mésodermiques du sac vitellin (lignée monocytaire/macrophagique) et représente les immunocompétents résidents du SNC."
        },
        {
          "key": "E",
          "text": "Les oligodendrocytes et les cellules de Schwann dérivent tous deux de macrophages mésodermiques et constituent la barrière hémato-encéphalique."
        }
      ],
      "correct": "E",
      "explanation": "L'affirmation E est fausse : les oligodendrocytes (SNC) proviennent du tube neural (neuroectoderme) et les cellules de Schwann (SNP) proviennent de la crête neurale. La seule cellule gliale d'origine mésodermique est la microglie (macrophages résidents du SNC provenant d'îlots sanguins du sac vitellin). La barrière hémato-encéphalique (BHE) est quant à elle constituée de cellules endothéliales à jonctions serrées continues, entourées d'une membrane basale et des pieds astrocytaires périvasculaires, et non d'oligodendrocytes.",
      "source_ref": "1.02 - Gliazellen (Anne von Philipsborn).pdf, S. 7"
    },
    {
      "id": 27,
      "module": "Inform",
      "topic": "Nerf périphérique : gaines conjonctives & barrière hémato-nerveuse",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Mittel",
      "error_type": "Piège / exclusion",
      "stem": "Quelle gaine conjonctive d'un nerf périphérique est constituée de cellules épithélioïdes jointives reliées par des jonctions serrées (zonula occludens) et forme ainsi la barrière fonctionnelle hémato-nerveuse ?",
      "options": [
        {
          "key": "A",
          "text": "L'endonèvre (tissu conjonctif lâche et fibres de réticuline entourant directement chaque fibre nerveuse individuelle)"
        },
        {
          "key": "B",
          "text": "Le périnèvre (couche lamellaire concentrique de cellules périneurales formant la barrière de diffusion)"
        },
        {
          "key": "C",
          "text": "L'épinèvre (tissu conjonctif dense non orienté entourant la totalité du tronc nerveux et contenant les gros vaisseaux)"
        },
        {
          "key": "D",
          "text": "La dure-mère (pachy-méninge crânienne)"
        },
        {
          "key": "E",
          "text": "La lame basale de la cellule de Schwann"
        }
      ],
      "correct": "C",
      "explanation": "L'affirmation B est exacte : le périnèvre (perineurium) entoure chaque faisceau de fibres nerveuses (fascicule nerveux). Il est constitué de plusieurs couches concentriques de myofibroblastes modifiés et aplaties (cellules périneurales). Ces cellules sont reliées par des jonctions serrées étanches (zonula occludens) et reposent sur une lame basale, formant ainsi la barrière hémato-nerveuse (contrôle du micromilieu endoneural et protection contre les toxines). L'endonèvre est le tissu conjonctif intrafasciculaire lâche, tandis que l'épinèvre est la gaine conjonctive dense externe qui regroupe tous les fascicules.",
      "source_ref": "1.03 - Ganglien und Nerven (Anne von Philipsborn).pdf, S. 11"
    },
    {
      "id": 28,
      "module": "Inform",
      "topic": "Potentiel d'action : période réfractaire absolue vs relative",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Quel mécanisme moléculaire explique la survenue de la période réfractaire absolue immédiatement après la phase ascendante d'un potentiel d'action (PA) neuronal ?",
      "options": [
        {
          "key": "A",
          "text": "L'inactivation complète des canaux sodiques voltage-dépendants (fermeture de la porte d'inactivation h), qui ne peuvent pas être réactivés par un stimulus."
        },
        {
          "key": "B",
          "text": "L'ouverture simultanée de tous les canaux chlore GABAergiques postsynaptiques"
        },
        {
          "key": "C",
          "text": "Une déplétion complète du sodium intracellulaire, arrêtant temporairement la pompe Na+/K+"
        },
        {
          "key": "D",
          "text": "La fermeture de tous les canaux potassium retardés (canaux K+ delayed rectifier)"
        },
        {
          "key": "E",
          "text": "L'entrée massive d'ions magnésium qui bloquent de façon permanente les récepteurs AMPA"
        }
      ],
      "correct": "A",
      "explanation": "L'affirmation A est exacte : au cours de la phase ascendante et du dépassement (overshoot) du potentiel d'action (PA), la porte d'inactivation (porte h) des canaux Na+ voltage-dépendants se referme spontanément sous l'effet de la dépolarisation. Dans cet état inactivé, aucun nouveau potentiel d'action ne peut être déclenché, quelle que soit l'intensité de la stimulation (période réfractaire absolue). Ce n'est qu'après une repolarisation suffisante de la membrane que les canaux Na+ repassent dans leur état fermé activable (levée d'inactivation), permettant la période réfractaire relative (où un seuil d'excitation plus élevé et des PA d'amplitude réduite sont observés en raison de la conductance K+ encore augmentée).",
      "source_ref": "2.03-2.04 - Aktionspotenzial (Michael Schmid).pdf, S. 29"
    },
    {
      "id": 29,
      "module": "Inform",
      "topic": "Récepteurs du glutamate : AMPA vs NMDA (détecteur de coïncidence)",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Pourquoi le récepteur glutamatergique NMDA est-il qualifié de « détecteur de coïncidence » moléculaire lors de la transmission synaptique dans le SNC ?",
      "options": [
        {
          "key": "A",
          "text": "Parce qu'il ne s'ouvre que lorsque deux molécules de glycine se lient en même temps à deux sous-unités AMPA distinctes."
        },
        {
          "key": "B",
          "text": "Parce qu'il nécessite à la fois la liaison du glutamate et une dépolarisation postsynaptique préalable (souvent fournie par les récepteurs AMPA) pour lever le blocage de son pore par le Mg2+."
        },
        {
          "key": "C",
          "text": "Parce qu'il ne conduit les ions sodium que lorsque la température corporelle s'élève au-delà de 39 °C."
        },
        {
          "key": "D",
          "text": "Parce qu'il n'est perméable qu'aux anions chlorure et hyperpolarise la membrane lorsque le GABA est co-libéré."
        },
        {
          "key": "E",
          "text": "Parce qu'il nécessite la liaison synchrone de noradrénaline et de dopamine sur son domaine extracellulaire."
        }
      ],
      "correct": "D",
      "explanation": "L'affirmation B est exacte : au potentiel de repos négatif (p. ex. −65 à −70 mV), le pore du canal NMDA est physiquement obstrué par un ion magnésium extracellulaire (Mg2+), de sorte que la simple liaison du glutamate n'induit aucun flux ionique notable. Ce n'est que lorsqu'une dépolarisation postsynaptique suffisante est produite (typiquement par l'entrée de Na+ via les récepteurs AMPA voisins ouverts par le glutamate) que l'ion Mg2+ électropositif est expulsé du pore par répulsion électrostatique. Le canal NMDA devient alors hautement perméable aux ions Ca2+ et Na+, ce qui déclenche des cascades de signalisation intracellulaires (bases de la plasticité synaptique et de la potentialisation à long terme, LTP).",
      "source_ref": "2.09-2.10 - Neurotransmittersysteme (Michael Schmid).pdf, S. 9",
      "image": null,
      "image_caption": "Coopération synaptique : activation des récepteurs AMPA (dépolarisation) et expulsion du Mg2+ du récepteur NMDA permettant l'afflux de Ca2+.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 420\" width=\"760\" height=\"420\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"418\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Coopération des récepteurs glutamatergiques AMPA et NMDA</text>\n    <!-- Postsynaptic membrane -->\n    <rect x=\"44\" y=\"185\" width=\"672\" height=\"30\" rx=\"6\" fill=\"#E8E3D8\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/>\n    <text x=\"54\" y=\"74\" font-size=\"12\" font-weight=\"700\" fill=\"#5E5D57\">Fente synaptique (glutamate libéré)</text>\n    <text x=\"54\" y=\"316\" font-size=\"12\" font-weight=\"700\" fill=\"#5E5D57\">Cytosol postsynaptique</text>\n\n    <!-- Left: AMPA Receptor -->\n    <rect x=\"115\" y=\"152\" width=\"120\" height=\"96\" rx=\"12\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"2.4\"/>\n    <rect x=\"163\" y=\"152\" width=\"24\" height=\"96\" fill=\"#FFFFFF\" stroke=\"#348753\" stroke-width=\"1.5\"/>\n    <text x=\"175\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#348753\">Récepteur AMPA</text>\n    <text x=\"175\" y=\"120\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">Bloqué par CNQX</text>\n    <circle cx=\"128\" cy=\"144\" r=\"9\" fill=\"#B87A1E\"/>\n    <text x=\"128\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">Glu</text>\n    <line x1=\"175\" y1=\"120\" x2=\"175\" y2=\"275\" stroke=\"#348753\" stroke-width=\"2.8\" marker-end=\"url(#arr-green)\"/>\n    <text x=\"175\" y=\"294\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#348753\">Afflux de Na⁺ → Dépolarisation</text>\n\n    <!-- Middle: NMDA at resting potential (-65 mV) -->\n    <rect x=\"325\" y=\"152\" width=\"130\" height=\"96\" rx=\"12\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.4\"/>\n    <rect x=\"378\" y=\"152\" width=\"24\" height=\"96\" fill=\"#FFFFFF\" stroke=\"#B83B3B\" stroke-width=\"1.5\"/>\n    <text x=\"390\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#B83B3B\">NMDA à −65 mV</text>\n    <text x=\"390\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">Glutamate lié</text>\n    <circle cx=\"348\" cy=\"144\" r=\"9\" fill=\"#B87A1E\"/>\n    <text x=\"348\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">Glu</text>\n    <circle cx=\"390\" cy=\"198\" r=\"13\" fill=\"#B83B3B\"/>\n    <text x=\"390\" y=\"202\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">Mg²⁺</text>\n    <text x=\"390\" y=\"274\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">Pore bloqué par Mg²⁺ !</text>\n    <text x=\"390\" y=\"292\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Flux ionique quasi nul</text>\n\n    <!-- Right: NMDA depolarized -->\n    <rect x=\"540\" y=\"152\" width=\"135\" height=\"96\" rx=\"12\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.4\"/>\n    <rect x=\"595\" y=\"152\" width=\"24\" height=\"96\" fill=\"#FFFFFF\" stroke=\"#2E5A88\" stroke-width=\"1.5\"/>\n    <text x=\"607\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#2E5A88\">NMDA dépolarisé</text>\n    <text x=\"607\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">Bloqué par APV</text>\n    <circle cx=\"562\" cy=\"144\" r=\"9\" fill=\"#B87A1E\"/>\n    <text x=\"562\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">Glu</text>\n    <!-- Mg2+ pushed out -->\n    <circle cx=\"645\" cy=\"154\" r=\"10\" fill=\"#B83B3B\"/>\n    <text x=\"645\" y=\"158\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#FFFFFF\">Mg²⁺</text>\n    <line x1=\"622\" y1=\"184\" x2=\"638\" y2=\"164\" stroke=\"#B83B3B\" stroke-width=\"2\" marker-end=\"url(#arr-red)\"/>\n    <!-- Ca2+ & Na+ entry -->\n    <line x1=\"607\" y1=\"142\" x2=\"607\" y2=\"275\" stroke=\"#2E5A88\" stroke-width=\"2.8\" marker-end=\"url(#arr-blue)\"/>\n    <text x=\"607\" y=\"294\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E5A88\">Afflux de Ca²⁺ &amp; Na⁺</text>\n\n    <!-- Bottom explanation bar -->\n    <rect x=\"60\" y=\"330\" width=\"640\" height=\"58\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <text x=\"380\" y=\"354\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Détecteur de coïncidence : liaison du glutamate + dépolarisation postsynaptique requises</text>\n    <text x=\"380\" y=\"374\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">→ La dépolarisation par l'AMPA expulse le Mg²⁺ du pore NMDA et déclenche l'entrée de Ca²⁺</text></svg>"
    },
    {
      "id": 30,
      "module": "Haut",
      "topic": "Barrière épidermique : enveloppe cornée (cornified envelope) & corps d'Odland",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelle modification cellulaire et biochimique au cours de la transition du stratum spinosum au stratum corneum contribue de façon déterminante à la formation de la barrière de perméabilité mécanique et lipidique de l'épiderme ?",
      "options": [
        {
          "key": "A",
          "text": "La sécrétion de collagène de type II et d'acide hyaluronique par les mélanocytes pour réticuler les desmosomes"
        },
        {
          "key": "B",
          "text": "La division mitotique continue des cornéocytes matures dans le stratum corneum avec sécrétion de mucus"
        },
        {
          "key": "C",
          "text": "La réticulation de la loricrine et de l'involucrine sur la membrane plasmique et l'exocytose de lipides à partir des corps d'Odland"
        },
        {
          "key": "D",
          "text": "La dissolution de tous les filaments de kératine par des protéases ainsi que l'incorporation de sulfate de chondroïtine"
        },
        {
          "key": "E",
          "text": "L'excrétion apocrine de mélanosomes dans les anses capillaires des papilles dermiques"
        }
      ],
      "correct": "C",
      "explanation": "L'affirmation C est exacte : dans le stratum granulosum, les kératinocytes synthétisent notamment l'involucrine et la loricrine, qui sont réticulées par des transglutaminases à la face interne de la membrane cellulaire pour constituer l'enveloppe cornée (cornified envelope, coquille protéique rigide). Parallèlement, les kératinosomes (corps d'Odland ou granules lamellaires) expulsent par exocytose leur contenu riche en lipides (céramides, cholestérol, acides gras libres) dans les espaces intercellulaires. Ces bicouches lipidiques intercornéocytaires forment la barrière hydrofuge étanche de la peau (« modèle briques et mortier »).",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 20"
    },
    {
      "id": 31,
      "module": "Haut",
      "topic": "Follicule pileux : vascularisation, cellules souches & cycle pilaire",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Laquelle des affirmations suivantes concernant la structure et le cycle du follicule pileux humain n'est PAS correcte ?",
      "options": [
        {
          "key": "A",
          "text": "Pendant la phase anagène (phase de croissance, env. 2 à 6 ans pour le cuir chevelu), les cellules matricielles du bulbe pilaire se divisent activement."
        },
        {
          "key": "B",
          "text": "La courte phase catagène (phase de régression, env. 2 à 3 semaines) est suivie par la phase télogène (phase de repos, env. 2 à 4 mois)."
        },
        {
          "key": "C",
          "text": "Dans la région du renflement (« bulge »), située sous l'abouchement de la glande sébacée, résident des cellules souches épithéliales multipotentes du follicule pileux."
        },
        {
          "key": "D",
          "text": "Le muscle arrecteur du poil (m. arrector pili) est constitué de tissu musculaire lisse et s'insère sous la glande sébacée sur la gaine conjonctive du follicule."
        },
        {
          "key": "E",
          "text": "Des anses capillaires sanguines assurant la nutrition du poil pénètrent profondément jusqu'au sein de la tige pilaire libre située au-dessus de l'épiderme."
        }
      ],
      "correct": "E",
      "explanation": "L'affirmation E est fausse : les vaisseaux sanguins nourriciers se situent exclusivement dans la papille dermique conjonctive très vascularisée, enchâssée à la base du bulbe pilaire (dans le derme profond/hypoderme). La tige pilaire externe (tige libre) est constituée de cellules mortes, totalement énucléées et kératinisées ; elle ne contient aucun capillaire sanguin.",
      "source_ref": "1.01-1.06 - Peau-Haut II.pdf, S. 16"
    },
    {
      "id": 32,
      "module": "Haut",
      "topic": "Mélanogenèse, albinisme & tumeurs épidermiques",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Clinique & physiopathologie",
      "stem": "Quelle affirmation décrit de manière histopathologiquement correcte la différence entre l'albinisme oculo-cutané et les néoplasies cutanées (carcinome basocellulaire vs mélanome malin) ?",
      "options": [
        {
          "key": "A",
          "text": "Dans l'albinisme, les mélanocytes sont totalement absents du stratum basale car ils n'ont jamais migré depuis le tube neural."
        },
        {
          "key": "B",
          "text": "Dans l'albinisme, le nombre de mélanocytes est normal mais la synthèse de mélanine est déficiente ; les carcinomes basocellulaires (~90 % des tumeurs cutanées) ne métastasent que très rarement."
        },
        {
          "key": "C",
          "text": "Le carcinome basocellulaire dérive des mélanocytes dermiques et présente le taux de métastatisation le plus élevé de toutes les tumeurs cutanées."
        },
        {
          "key": "D",
          "text": "Un mélanocyte du stratum basale approvisionne en pigment au maximum 1 à 2 kératinocytes basaux par phagocytose."
        },
        {
          "key": "E",
          "text": "Le mélanome malin se développe à partir des cellules myo-épithéliales apocrines et représente plus de 90 % de l'ensemble des tumeurs cutanées."
        }
      ],
      "correct": "B",
      "explanation": "L'affirmation B est exacte : dans l'albinisme oculo-cutané classique, le nombre de mélanocytes dans l'épiderme est rigoureusement normal (au sein de l'unité épidermique de mélanisation, ~1 mélanocyte pour 36 kératinocytes) ; le défaut est enzymatique (p. ex. mutation du gène de la tyrosinase conduisant à une absence de pigment mélanique). Sur le plan oncologique : le carcinome basocellulaire dérive des cellules basales pluripotentes de l'épiderme/des follicules, constitue la tumeur cutanée maligne la plus fréquente (~80-90 %) et se caractérise par une malignité purement locale (métastases exceptionnelles, < 0,1 %). Le mélanome malin, quant à lui, dérive des mélanocytes et possède un potentiel métastatique particulièrement élevé.",
      "source_ref": "1.01-1.06 - Peau-Haut II.pdf, S. 28"
    },
    {
      "id": 33,
      "module": "SystemPhysiologie",
      "topic": "Systèmes de rétrocontrôle : rétrocontrôle positif & système rénine-angiotensine-aldostérone (SRAA)",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Quelles affirmations concernant les boucles de régulation physiologiques (rétrocontrôle positif et système rénine-angiotensine-aldostérone) sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Lors du réflexe de Ferguson pendant l'accouchement, l'étirement du col utérin amplifie par voie réflexe la libération d'ocytocine, ce qui intensifie encore les contractions utérines (rétrocontrôle positif).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les boucles de rétrocontrôle positif stabilisent durablement la pression artérielle autour d'une valeur de consigne constante en amortissant immédiatement chaque écart.",
          "correct": false
        },
        {
          "key": "C",
          "text": "L'enzyme de conversion de l'angiotensine (ECA) clive l'angiotensine I en angiotensine II, qui exerce une vasoconstriction via les récepteurs AT1.",
          "correct": true
        },
        {
          "key": "D",
          "text": "L'angiotensine II stimule la sécrétion d'aldostérone par le cortex surrénalien, ce qui accroît la rétention rénale de Na+ et d'eau.",
          "correct": true
        }
      ],
      "explanation": "A, C et D sont correctes (3/4) : l'ocytocine lors du travail obstétrical est l'exemple type de rétrocontrôle positif dans les manuels : la pression de la tête foetale sur le col utérin déclenche des signaux neuronaux vers l'hypothalamus → libération d'ocytocine → contractions utérines renforcées → étirement accru du col (boucle auto-amplificatrice jusqu'à la délivrance). B est fausse : c'est le rétrocontrôle NÉGATIF (negative feedback, comme le baroréflexe) qui stabilise les paramètres homéostatiques autour d'une consigne ; un rétrocontrôle positif sans interruption externe conduirait à une instabilité et à un emballement. C et D décrivent avec précision l'axe classique du SRAA : rénine (clive l'angiotensinogène en Ang I) → ECA (angiotensin converting enzyme, Ang I → Ang II) → Ang II entraîne une vasoconstriction directe (AT1) et la libération d'aldostérone dans la zone glomérulée de la corticosurrénale (rétention de Na+ et d'eau au niveau rénal).",
      "source_ref": "1.01-1.02 - Einführung der Humanen Physiologie (Zhihong Yang).pdf, S. 26"
    },
    {
      "id": 34,
      "module": "SystemPhysiologie",
      "topic": "Rein : multiplication à contre-courant & concentration de l'urine",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Quantitatif & courbes",
      "stem": "Quelles affirmations concernant le principe de contre-courant dans l'anse de Henle et la concentration de l'urine dans le rein humain sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "La branche descendante fine de l'anse de Henle (DTL) présente une perméabilité élevée à l'eau grâce à l'aquaporine 1 (AQP1), de sorte que l'eau suit le gradient osmotique vers l'interstitium médullaire.",
          "correct": true
        },
        {
          "key": "B",
          "text": "La branche ascendante large (TAL) possède une très grande abondance de canaux aqueux luminaux AQP2 et excrète donc passivement la majeure partie de l'eau libre vers la médulla.",
          "correct": false
        },
        {
          "key": "C",
          "text": "En présence d'une action maximale de la vasopressine (ADH), l'osmolalité de l'urine définitive peut s'élever jusqu'à environ 1200 mOsm/kg.",
          "correct": true
        },
        {
          "key": "D",
          "text": "En l'absence de vasopressine (ADH), des canaux AQP2 supplémentaires sont insérés dans la membrane apicale du canal collecteur, ce qui produit un faible volume d'urine très concentrée.",
          "correct": false
        }
      ],
      "explanation": "A et C sont correctes (2/4) : la branche descendante (DTL) est hautement perméable à l'eau grâce à AQP1 (A correcte), ce qui concentre le fluide tubulaire jusqu'à environ 1200 mOsm/kg à la pointe de l'anse. B est fausse : la branche ascendante large (TAL) est au contraire rigoureusement imperméable à l'eau (absence d'aquaporines) ; elle réabsorbe activement des solutés via le cotransporteur apical NKCC2 (« élément diluant » du néphron, le fluide tubulaire devenant hypotonique, ~100 mOsm/kg). C est correcte : sous stimulation maximale par l'ADH/AVP, l'urine définitive peut être concentrée jusqu'à l'osmolalité maximale de la médulla profonde (~1200 mOsm/kg). D est fausse : sans ADH, les canaux AQP2 sont retirés de la membrane apicale du canal collecteur par endocytose ; l'épithélium reste imperméable à l'eau et un grand volume d'urine hypotonique et très diluée (~50 mOsm/kg) est éliminé (diurèse aqueuse, comme dans le diabète insipide).",
      "source_ref": "4.05-4.06 - Système rénal 3 (David Hoogewijs).pdf, S. 11",
      "image": null,
      "image_caption": "Multiplication à contre-courant dans l'anse de Henle (DTL, TAL) et action de l'ADH au niveau du canal collecteur.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 420\" width=\"760\" height=\"420\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"418\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Multiplication à contre-courant dans l'anse de Henle et action de l'ADH dans le canal collecteur</text>\n    <!-- Cortex / Medulla bands -->\n    <rect x=\"44\" y=\"64\" width=\"672\" height=\"104\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <rect x=\"44\" y=\"168\" width=\"672\" height=\"225\" fill=\"#F2EFE7\" stroke=\"#CEC8BA\"/>\n    <text x=\"54\" y=\"88\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Cortex rénal</text>\n    <text x=\"54\" y=\"104\" font-size=\"11\" fill=\"#5E5D57\">(~300 mOsm/kg)</text>\n    <text x=\"54\" y=\"188\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Médulla rénale</text>\n    <text x=\"54\" y=\"204\" font-size=\"11\" fill=\"#5E5D57\">(300 → 1200 mOsm)</text>\n\n    <!-- Henle loop U-shape -->\n    <path d=\"M 190,105 L 190,315 Q 190,362 245,362 Q 300,362 300,315 L 300,105 L 515,105 L 515,355\"\n          fill=\"none\" stroke=\"#2E5A88\" stroke-width=\"24\" stroke-linecap=\"round\" opacity=\"0.22\"/>\n    <path d=\"M 190,105 L 190,315 Q 190,362 245,362 Q 300,362 300,315 L 300,105\"\n          fill=\"none\" stroke=\"#2E5A88\" stroke-width=\"2.5\"/>\n    <line x1=\"515\" y1=\"105\" x2=\"515\" y2=\"355\" stroke=\"#348753\" stroke-width=\"2.5\"/>\n\n    <!-- DTL -->\n    <text x=\"115\" y=\"232\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#2E5A88\">Branche descendante (DTL)</text>\n    <text x=\"115\" y=\"248\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">AQP1 : sortie d'H₂O</text>\n    <line x1=\"178\" y1=\"238\" x2=\"152\" y2=\"238\" stroke=\"#2E5A88\" stroke-width=\"2.2\" marker-end=\"url(#arr-blue)\"/>\n    <text x=\"245\" y=\"344\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2E5A88\">~1200 mOsm/kg</text>\n\n    <!-- TAL -->\n    <text x=\"398\" y=\"220\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">Branche ascendante (TAL)</text>\n    <text x=\"398\" y=\"236\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">Imperméable à l'H₂O</text>\n    <text x=\"398\" y=\"252\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">NKCC2 : sortie de NaCl</text>\n    <line x1=\"312\" y1=\"232\" x2=\"342\" y2=\"232\" stroke=\"#B83B3B\" stroke-width=\"2.2\" marker-end=\"url(#arr-red)\"/>\n    <text x=\"315\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">~100 mOsm/kg (hypotonique)</text>\n\n    <!-- Collecting duct -->\n    <text x=\"615\" y=\"138\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#348753\">Canal collecteur</text>\n    <text x=\"622\" y=\"220\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">Avec ADH : AQP2 insérées</text>\n    <line x1=\"528\" y1=\"226\" x2=\"564\" y2=\"226\" stroke=\"#348753\" stroke-width=\"2.2\" marker-end=\"url(#arr-green)\"/>\n    <text x=\"622\" y=\"244\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">→ Urine finale ~1200 mOsm/kg</text>\n    <text x=\"622\" y=\"294\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Sans ADH : absence d'AQP2</text>\n    <text x=\"622\" y=\"310\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">→ Urine finale ~50 mOsm/kg</text></svg>"
    },
    {
      "id": 35,
      "module": "SystemPhysiologie",
      "topic": "Digestion : intestin céphalique, salive et pancréas exocrine",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Mécanisme & transfert",
      "stem": "Quelles affirmations concernant les fonctions de l'intestin céphalique (cavité buccale / glandes salivaires) et du pancréas exocrine dans le duodénum sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "La salive sert à humidifier le bol alimentaire pour la déglutition et contient à la fois des molécules antimicrobiennes et de l'α-amylase pour le début du clivage de l'amidon.",
          "correct": true
        },
        {
          "key": "B",
          "text": "La réabsorption quantitative des acides aminés, des monosaccharides et des acides gras a déjà lieu physiologiquement en majeure partie dans l'intestin céphalique.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Le suc pancréatique exocrine est fortement acide chlorhydrique (pH ~1,5) afin de maintenir l'activité des pepsines gastriques jusqu'à l'iléon.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Le pancréas exocrine sécrète des enzymes digestives directement sous forme d'endopeptidases pleinement actives dans la circulation sanguine via des jonctions gap.",
          "correct": false
        }
      ],
      "explanation": "Seule A est correcte (1/4) : Dans l'intestin céphalique a lieu l'humidification du bol alimentaire incluant des facteurs antimicrobiens et de l'α-amylase (A correcte). L'absorption n'a lieu que dans l'intestin grêle (B incorrecte). Le suc pancréatique est riche en bicarbonate (alcalin) pour la neutralisation du chyme gastrique (C incorrecte) et est sécrété via le canal excréteur dans le duodénum (et non dans le sang), souvent sous forme de zymogènes inactifs (p. ex. trypsinogène) (D incorrecte).",
      "source_ref": "5.01-5.02 - Sytème digestif (Yann Ravussin).pdf, S. 55"
    },
    {
      "id": 36,
      "module": "SystemPhysiologie",
      "topic": "Endocrinologie : classes de récepteurs, protéines de transport et axe thyroïdien",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Clinique & physiopathologie",
      "stem": "Quelles affirmations concernant les récepteurs hormonaux, la liaison aux protéines plasmatiques et le diagnostic endocrinien sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Le récepteur de l'insuline appartient à la classe des récepteurs à activité tyrosine kinase à la surface cellulaire.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les œstrogènes peuvent augmenter la synthèse hépatique des protéines de liaison (p. ex. TBG, SHBG, CBG), ce qui fait augmenter la concentration hormonale totale dans le sang, bien que la fraction libre biologiquement active reste constante.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Pour les hormones ayant une demi-vie très courte (p. ex. catécholamines, quelques minutes), une valeur basale isolée reflète toujours fidèlement le statut hormonal chronique sur plusieurs semaines.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Les antagonistes ne se lient pas au récepteur hormonal, mais augmentent toujours la synthèse hormonale endogène directement en se liant aux promoteurs de l'ADN.",
          "correct": false
        }
      ],
      "explanation": "A et B sont correctes (2/4) : L'insuline agit par l'intermédiaire de récepteurs à activité tyrosine kinase (A). L'augmentation des protéines porteuses sous l'effet des œstrogènes accroît la concentration totale tout en maintenant l'hormone libre inchangée (B). Des demi-vies courtes ne reflètent qu'un instantané ponctuel (C incorrecte), et les antagonistes se lient de manière compétitive ou allostérique au récepteur en bloquant son activation (D incorrecte).",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 134"
    },
    {
      "id": 37,
      "module": "SystemPhysiologie",
      "topic": "Neuroanatomie : plans de coupe et divisions de l'encéphale",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelles affirmations concernant les plans anatomiques de coupe de l'encéphale et l'organisation de ses principales divisions sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Une coupe coronale (frontale) divise l'encéphale en une moitié rostrale (antérieure) et une moitié caudale (postérieure).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Une coupe sagittale est verticale et sépare l'encéphale en une partie gauche et une partie droite.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Le diencéphale englobe comme composantes majeures le thalamus et l'hypothalamus.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Chez l'être humain debout, l'axe anatomique de référence (névraxe) ne présente aucune courbure entre la moelle épinière / le tronc cérébral et le cerveau antérieur, restant parfaitement rectiligne.",
          "correct": false
        }
      ],
      "explanation": "A, B et C sont correctes (3/4) : Les trois plans de coupe orthogonaux sont coronal (rostral/caudal), sagittal (gauche/droite) et horizontal (dorsal/ventral) (A, B). Le prosencéphale se divise en télencéphale et diencéphale (thalamus + hypothalamus, C). En raison de la bipédie chez l'Homme, le névraxe s'incurve à la jonction entre le tronc cérébral et le cerveau antérieur, ce qui entraîne une rotation des termes d'orientation dorsal/ventral par rapport à rostral/caudal (D incorrecte).",
      "source_ref": "8.03-8.04 - Neurophysiologie_part2 (Michael Schmid).pdf, S. 10"
    },
    {
      "id": 38,
      "module": "Lokom",
      "topic": "Tissu conjonctif réticulaire et tissu conjonctif dense",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelles affirmations concernant le tissu conjonctif réticulaire et les types de tissu conjonctif dense sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Le tissu conjonctif réticulaire forme le stroma tridimensionnel des organes hématopoïétiques (moelle osseuse) et lymphatiques (ganglions lymphatiques, rate).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Dans les tendons et les ligaments, les faisceaux de fibres de collagène de type I sont alignés en parallèle (TC en parallèle ou dense uni-tendu) afin d'absorber les forces de traction selon un axe principal.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Dans le derme réticulaire (stratum reticulare), toutes les fibres de collagène ont une disposition strictement parallèle dans un plan unique afin d'empêcher les forces de cisaillement.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Le tissu conjonctif élastique est composé exclusivement de fibres de réticuline sans élastine et n'est présent dans l'organisme que dans la moelle osseuse.",
          "correct": false
        }
      ],
      "explanation": "A et B sont correctes (2/4) : Le TC réticulaire (collagène III) forme le stroma des organes lymphatiques et hématopoïétiques (A) ; les tendons et ligaments sont constitués de TC dense en parallèle (uni-tendu) (B). Dans le derme réticulaire se trouve au contraire un TC dense en réseau (bi-tendu, non parallèle) assurant une résistance multidirectionnelle à la traction (C incorrecte), et le TC élastique (aorte, ligaments jaunes) contient d'abondantes fibres et lames élastiques (D incorrecte).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 3"
    },
    {
      "id": 39,
      "module": "Lokom",
      "topic": "Cellules mésenchymateuses, fibroblastes et myofibroblastes",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Clinique & physiopathologie",
      "stem": "Quelles affirmations concernant les cellules du tissu conjonctif (cellules mésenchymateuses, fibroblastes et myofibroblastes) sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les myofibroblastes sont activés lors de lésions tissulaires et possèdent des filaments d'actine contractiles (α-SMA) permettant de rapprocher les berges de la plaie.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les fibroblastes actifs se caractérisent en microscopie électronique par un réticulum endoplasmique rugueux très développé et un noyau riche en euchromatine.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Les cellules mésenchymateuses embryonnaires sont des cellules précurseurs pluripotentes donnant naissance notamment aux fibroblastes, chondroblastes et ostéoblastes.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Tous les types de tissus conjonctifs présentent par définition une densité cellulaire extrêmement élevée sans matrice extracellulaire et toujours une grande abondance de collagène de type II.",
          "correct": false
        }
      ],
      "explanation": "A, B et C sont correctes (3/4) : Les myofibroblastes associent les propriétés des fibroblastes et des cellules musculaires lisses lors de la cicatrisation et de la fibrose (A). Les fibroblastes synthétiquement actifs possèdent beaucoup de rER et un noyau clair riche en euchromatine (B). Les cellules mésenchymateuses sont à l'origine embryonnaire des tissus conjonctifs et de soutien (C). À l'inverse, le tissu conjonctif est caractérisé par une MEC abondante et une répartition cellulaire généralement lâche ; le collagène II est typique du cartilage (D incorrecte).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 23"
    },
    {
      "id": 40,
      "module": "Lokom",
      "topic": "Résorption osseuse, ostéoïde et types d'os",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Quelles affirmations concernant la matrice osseuse, la résorption osseuse et les types d'os sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les ostéoclastes créent dans la zone de résorption scellée (lacune de Howship) un milieu acide d'environ pH 4,5 pour dissoudre l'hydroxyapatite, avant que des enzymes protéolytiques ne dégradent la composante organique.",
          "correct": true
        },
        {
          "key": "B",
          "text": "L'os fibrillaire (os réticulaire ou non lamellaire) présente des fibrilles de collagène entrecroisées sans ordre précis ; il se forme rapidement au cours du développement embryonnaire et de la consolidation des fractures, puis est remanié en os lamellaire.",
          "correct": true
        },
        {
          "key": "C",
          "text": "L'ostéoïde sécrété par les ostéoblastes, encore non minéralisé, est principalement composé de collagène de type I et de protéines matricielles non collagéniques.",
          "correct": true
        },
        {
          "key": "D",
          "text": "La parathormone (PTH) sécrétée par les glandes parathyroïdes augmente à long terme la calcémie en activant la résorption osseuse, tandis que la calcitonine issue de la thyroïde a un effet hypocalcémiant opposé.",
          "correct": true
        }
      ],
      "explanation": "Toutes les quatre affirmations (A, B, C, D) sont correctes (4/4) : Les ostéoclastes acidifient la lacune de Howship jusqu'à un pH ~4,5 (dissolution des cristaux de phosphate de calcium) et sécrètent des hydrolases/cathepsines pour la matrice organique (A). L'os fibrillaire se forme rapidement avec des fibres désorganisées et une moindre résistance mécanique (B). L'ostéoïde est constitué principalement de collagène de type I avant sa minéralisation (C). La PTH a une action hypercalcémiante, la calcitonine une action hypocalcémiante (D).",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 15"
    },
    {
      "id": 41,
      "module": "Lokom",
      "topic": "Couplage excitation-contraction : triades vs diades",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Quelles affirmations concernant la comparaison des tubules T et du réticulum sarcoplasmique (SR) entre musculature squelettique et cardiaque sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Dans le muscle squelettique, un tubule T et deux citernes terminales adjacentes du SR forment une triade à la jonction entre les stries A et I.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Dans les cardiomyocytes, les tubules T sont situés pour la plupart au niveau des lignes Z et forment une diade avec une seule citerne du SR.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Dans le muscle squelettique, le déclenchement de la contraction nécessite obligatoirement un important influx extracellulaire de Ca2+ par les canaux de type L comme élément déclencheur direct, car le DHPR et le RyR1 sont spatialement séparés.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Dans le myocarde, un faible influx de Ca2+ par les canaux Ca2+ voltage-dépendants déclenche une libération de Ca2+ induite par le Ca2+ (CICR) à partir du SR.",
          "correct": true
        }
      ],
      "explanation": "A, B et D sont correctes (3/4) : Dans le muscle squelettique, les triades se situent à la jonction des stries A et I, le récepteur aux dihydropyridines (DHPR) étant couplé mécaniquement au RyR1 — le muscle squelettique peut donc se contracter à court terme même en l'absence de Ca2+ extracellulaire (C incorrecte !). Dans le myocarde, les tubules T forment des diades avec le SR au niveau des lignes Z (B), et le mécanisme repose sur la libération de Ca2+ induite par le Ca2+ (CICR, D).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil2 (Elise Wattendorf).pdf, S. 51"
    },
    {
      "id": 42,
      "module": "Lokom",
      "topic": "Régénération et croissance du tissu musculaire",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelles affirmations concernant les capacités de croissance et de régénération des trois types de tissus musculaires sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Après un infarctus du myocarde, les cardiomyocytes survivants se divisent rapidement et remplacent intégralement le tissu nécrotique par du muscle cardiaque fonctionnel néoformé.",
          "correct": false
        },
        {
          "key": "B",
          "text": "Entre le sarcolemme et la lame basale des fibres musculaires squelettiques se trouvent des cellules satellites mononucléées (myosatellitocytes) qui sont activées pour la régénération lors d'une lésion.",
          "correct": true
        },
        {
          "key": "C",
          "text": "À l'âge adulte, les cellules musculaires lisses sont totalement dépourvues de capacité mitotique et se régénèrent exclusivement à partir de cellules satellites immigrées.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Les fibres musculaires squelettiques matures contiennent chacune un unique noyau central adjacent aux disques intercalaires.",
          "correct": false
        }
      ],
      "explanation": "Seule B est correcte (1/4) : Le muscle squelettique possède des cellules souches adultes (cellules satellites entre sarcolemme et membrane basale, B). Les cardiomyocytes ne régénèrent pratiquement pas — les nécroses cicatrisent sous forme de tissu conjonctif fibreux (A incorrecte). En revanche, les cellules musculaires lisses possèdent la plus grande capacité mitotique et régénérative de tous les types musculaires sans dépendre de cellules satellites (C incorrecte). Les fibres musculaires squelettiques sont des syncytiums multinucléés à noyaux périphériques, sans disques intercalaires (D incorrecte).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 46"
    },
    {
      "id": 43,
      "module": "Zelle",
      "topic": "Méthodes microscopiques : MET, MEB et fluorescence",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelles affirmations concernant les différentes méthodes d'examen microscopique en biologie cellulaire et en histologie sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "La microscopie électronique à transmission (MET) traverse des coupes ultraminces et rend visibles les ultrastructures intracellulaires telles que les crêtes mitochondriales ou les vésicules synaptiques.",
          "correct": true
        },
        {
          "key": "B",
          "text": "La microscopie électronique à balayage (MEB) examine par transparence des cellules vivantes non colorées en contraste de phase depuis l'intérieur sans aucun revêtement métallique.",
          "correct": false
        },
        {
          "key": "C",
          "text": "La microscopie de fluorescence et la microscopie confocale permettent la mise en évidence spécifique de protéines définies à l'aide d'anticorps marqués par fluorescence ou de la GFP.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Les méthodes de microscopie électronique (MET et MEB) peuvent être utilisées en routine pour l'observation au long cours de cellules humaines vivantes non fixées en culture.",
          "correct": false
        }
      ],
      "explanation": "A et C sont correctes (2/4) : La MET analyse des coupes ultraminces fixées (résolution de l'ordre du nanomètre, A), et la microscopie de fluorescence / confocale localise des molécules cibles spécifiques (C). La MEB balaye une surface recouverte de métal sous vide (B incorrecte), et ces deux techniques de microscopie électronique sont incompatibles avec des cellules vivantes (D incorrecte).",
      "source_ref": "2.01-2.02 - Méthodes en histologie (Franck Girard).pdf, S. 3"
    },
    {
      "id": 44,
      "module": "Zelle",
      "topic": "Glandes exocrines : adénomères séreux vs muqueux et myoépithélium",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelles affirmations concernant la distinction entre adénomères glandulaires séreux et muqueux ainsi que les cellules myo-épithéliales sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les adénomères séreux (acini) possèdent une lumière étroite, un noyau cellulaire arrondi dans le tiers basal à moyen du cytoplasme et un cytoplasme fortement basophile et riche en protéines.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les cellules glandulaires muqueuses apparaissent claires à spumeuses sur une coupe standard colorée à l'HE et présentent un noyau aplati refoulé directement contre la base cellulaire.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Dans les glandes salivaires mixtes (p. ex. glande sous-mandibulaire), des cellules séreuses coiffent fréquemment les tubules muqueux sous forme de croissants de Giannuzzi (ou de von Ebner).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Les cellules myo-épithéliales sont situées en dehors de la lame basale dans le tissu conjonctif lâche environnant et se rattachent fonctionnellement aux fibroblastes.",
          "correct": false
        }
      ],
      "explanation": "A, B et C sont correctes (3/4) : Les glandes séreuses produisent une sécrétion fluide et riche en enzymes (abondant rER → noyau arrondi, lumière étroite, A), tandis que les glandes muqueuses stockent des mucines visqueuses (cytoplasme clair, noyau aplati basal, B). Les glandes mixtes forment des croissants séreux autour de tubules muqueux (C). En revanche, les cellules myo-épithéliales se trouvent À L'INTÉRIEUR de la lame basale (d'origine épithéliale, intercalées entre les cellules sécrétrices et la lame basale), et non dans le tissu conjonctif (D incorrecte).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe II (Franck Girard).pdf, S. 19"
    },
    {
      "id": 45,
      "module": "Zelle",
      "topic": "Osmolarité, tonicité et régulation du volume cellulaire (TP)",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Quantitatif & courbes",
      "stem": "Quelles affirmations concernant l'effet de différentes solutions sur le volume des érythrocytes humains (osmolalité intracellulaire ≈ 290 mOsm/kg) sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Une solution aqueuse de 200 mmol/L de NaCl présente une osmolarité théorique d'environ 400 mOsm/L, agit comme une solution hypertonique et entraîne un rétrécissement osmotique des érythrocytes.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Une solution pure d'urée à 300 mmol/L prévient durablement toute hémolyse, car l'urée ne peut absolument pas franchir la membrane érythrocytaire en raison de sa taille.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Chez une patiente atteinte de sphérocytose héréditaire (érythrocytes sphériques présentant un rapport surface/volume réduit), l'hémolyse survient plus précocement dans des solutions de NaCl légèrement hypotoniques que chez des sujets sains (résistance osmotique diminuée).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Pour le remplissage vasculaire aigu après une hémorragie massive, l'eau distillée pure constitue la solution isotonique standard de premier choix.",
          "correct": false
        }
      ],
      "explanation": "A et C sont correctes (2/4) : 200 mmol/L de NaCl se dissocient en ~400 mOsm/L d'ions non perméants → fortement hypertonique → crénelure / rétrécissement cellulaire (A). Une solution d'urée à 300 mmol/L est certes iso-osmolaire (~300 mOsm/L), mais fonctionnellement hypotonique, car l'urée diffuse rapidement dans l'érythrocyte et entraîne un appel d'eau → hémolyse (B incorrecte). Les sphérocytes éclatent plus vite en milieu NaCl légèrement hypotonique (C correcte). L'eau distillée provoque une hémolyse massive (D incorrecte).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 35"
    },
    {
      "id": 46,
      "module": "Zelle",
      "topic": "Transporteurs membranaires : primaires vs secondaires actifs et passifs",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Mécanisme & transfert",
      "stem": "Quelles affirmations concernant la classification et l'énergétique des transporteurs membranaires cellulaires sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "La Ca2+-ATPase du réticulum sarcoplasmique (SERCA) est une pompe primaire active qui réaccumule le Ca2+ dans la lumière du SR par hydrolyse directe d'ATP.",
          "correct": true
        },
        {
          "key": "B",
          "text": "L'échangeur Na+/Ca2+ (NCX) utilise, en tant qu'antiporteur secondaire actif, le gradient entrant de Na+ pour assurer l'exportation de Ca2+ hors de la cellule.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Les aquaporines sont des canaux hydriques dont le transport net d'eau dépend directement du clivage d'une molécule d'ATP par molécule d'eau transportée.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Le cotransporteur SGLT2 dans le rein transporte le glucose sous forme de symporteur secondaire actif conjointement avec le Na+ contre le gradient de glucose.",
          "correct": true
        }
      ],
      "explanation": "A, B et D sont correctes (3/4) : La SERCA fonctionne par transport actif primaire dépendant de l'ATP (A). Le NCX utilise en transport actif secondaire le gradient de Na+ généré par la pompe Na+/K+-ATPase sous forme d'antiport (B). SGLT2 couple l'influx de Na+ à l'importation de glucose en symport (D). Les aquaporines sont en revanche des pores passifs qui conduisent l'eau exclusivement le long d'un gradient osmotique sans ATP (C incorrecte).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 20"
    },
    {
      "id": 47,
      "module": "Inform",
      "topic": "Inhibition postsynaptique : PPSI, inhibition par dérivation (shunting) et sommation",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Mécanisme & transfert",
      "stem": "Quelles affirmations concernant les synapses inhibitrices, l'inhibition par dérivation (shunting inhibition) et l'intégration synaptique sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Au niveau d'un récepteur ionotrope GABAA ou d'un récepteur de la glycine, l'ouverture des canaux Cl− entraîne généralement un influx de Cl− et donc une hyperpolarisation (PPSI).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Lors de l'inhibition par dérivation (shunting inhibition) à proximité du soma, l'ouverture de canaux Cl− réduit localement la résistance membranaire, court-circuitant et atténuant ainsi un PPSE provenant des dendrites.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Lors de la sommation spatiale, plusieurs afférences synaptiques actives simultanément en des sites distincts du neurone s'additionnent au niveau du cône axonique.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Lors de la sommation temporelle, une fibre présynaptique unique décharge de manière répétée à haute fréquence, de sorte que les PPSE consécutifs se superposent.",
          "correct": true
        }
      ],
      "explanation": "Toutes les quatre affirmations (A, B, C, D) sont correctes (4/4) : Le GABA et la glycine ouvrent des canaux Cl− (PPSI, A). Lorsqu'une synapse inhibitrice est intercalée entre une entrée excitatrice dendritique et le cône axonique, l'augmentation locale de conductance crée une fuite de courant (« shunting », B). La sommation spatiale (C) et la sommation temporelle (D) constituent les deux modalités fondamentales d'intégration des PPSE pour atteindre le seuil de déclenchement du potentiel d'action.",
      "source_ref": "2.07-2.08 - Informationsübertragung an der Synapse (Michael Schmid).pdf, S. 34"
    },
    {
      "id": 48,
      "module": "Inform",
      "topic": "Systèmes de neurotransmetteurs modulateurs diffus",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Piège / exclusion",
      "stem": "Quelles affirmations concernant les systèmes de neurotransmetteurs modulateurs diffus de l'encéphale sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les neurones noradrénergiques du locus coeruleus dans le tronc cérébral projettent de manière très ramifiée vers de vastes régions du SNC et modulent la vigilance et l'attention.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les neurones sérotoninergiques trouvent leur origine principale exclusivement dans le cortex moteur primaire (M1) et innervent directement la musculature squelettique.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Le glutamate et le GABA forment exclusivement des noyaux modulateurs diffus à longue portée, n'agissent jamais au niveau de synapses point à point rapides et n'activent que des récepteurs nucléaires.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Les neurones dopaminergiques de la corne postérieure de la moelle épinière génèrent directement, en tant que neurotransmetteurs principaux, des PPSE rapides au niveau de la plaque motrice.",
          "correct": false
        }
      ],
      "explanation": "Seule A est correcte (1/4) : Le locus coeruleus (pont) est la source principale du système modulateur diffus à noradrénaline pour l'éveil et l'attention (A). Les corps cellulaires sérotoninergiques sont situés dans les noyaux du raphé du tronc cérébral (B incorrecte). Le glutamate et le GABA assurent la transmission synaptique rapide point par point (C incorrecte), et les voies dopaminergiques proviennent principalement de la substance noire et de l'ATV — à la jonction neuromusculaire, le neurotransmetteur est l'acétylcholine (D incorrecte).",
      "source_ref": "2.09-2.10 - Neurotransmittersysteme (Michael Schmid).pdf, S. 24"
    },
    {
      "id": 49,
      "module": "Inform",
      "topic": "Théorie du câble (λ, τ), myéline et optogénétique",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Quantitatif & courbes",
      "stem": "Quelles affirmations concernant la constante d'espace membranaire passive λ, la myélinisation et l'optogénétique en neurophysiologie sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "La constante d'espace λ représente la distance le long d'une dendrite ou d'un axone au terme de laquelle une dépolarisation stationnaire s'est atténuée jusqu'à environ 37 % (1/e) de sa valeur initiale.",
          "correct": true
        },
        {
          "key": "B",
          "text": "La gaine de myéline augmente la résistance membranaire rm et accroît ainsi la constante d'espace λ, permettant au potentiel de se propager passivement plus loin jusqu'au nœud de Ranvier suivant.",
          "correct": true
        },
        {
          "key": "C",
          "text": "En optogénétique, des types cellulaires génétiquement définis sont équipés de canaux ioniques ou de pompes photosensibles (p. ex. canalrhodopsine-2 ou halorhodopsine) afin de les activer ou de les inhiber spécifiquement par la lumière.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Contrairement à la stimulation électrique non spécifique par macroélectrode, l'optogénétique permet le contrôle cellule-spécifique de populations neuronales définies avec une précision de l'ordre de la milliseconde.",
          "correct": true
        }
      ],
      "explanation": "Toutes les quatre affirmations (A, B, C, D) sont correctes (4/4) : Au point x = λ, ΔV diminue à 1/e ≈ 37 % (A). La myéline isole électriquement l'internœud (↑ rm, ↓ cm) et augmente λ (B). L'optogénétique utilise des opsines photosensibles (canalrhodopsine pour l'activation, halorhodopsine pour l'inhibition) sous le contrôle de promoteurs spécifiques, assurant une haute spécificité cellulaire et temporelle (C, D).",
      "source_ref": "2.05-2.06 - Fortleitung des Aktionspotenzials (Michael Schmid).pdf, S. 25",
      "image": null,
      "image_caption": "Décroissance électrotonique du potentiel le long de fibres amyéliniques vs myélinisées (constante d'espace λ).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 430\" width=\"760\" height=\"430\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"428\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Propagation électrotonique et constante d'espace λ = √(r_m / r_i)</text>\n    <line x1=\"95\" y1=\"355\" x2=\"685\" y2=\"355\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"95\" y1=\"355\" x2=\"95\" y2=\"70\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"82\" y=\"106.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">100 %</text>\n    <text x=\"82\" y=\"265.6\" text-anchor=\"end\" font-size=\"12\" font-weight=\"700\" fill=\"#B87A1E\">37 %</text>\n    <text x=\"82\" y=\"359.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">0 %</text>\n    <text x=\"390\" y=\"405\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Distance x le long de la membrane (mm)</text>\n    <text x=\"26\" y=\"215\" transform=\"rotate(-90 26 215)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Dépolarisation relative ΔV / ΔV₀</text>\n\n    <!-- 37% horizontal line -->\n    <line x1=\"95\" y1=\"261.6\" x2=\"675\" y2=\"261.6\" stroke=\"#B87A1E\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n    <text x=\"550\" y=\"253.6\" font-size=\"12\" font-weight=\"700\" fill=\"#B87A1E\">1/e ≈ 37 % (définition de λ)</text>\n\n    <polyline points=\"95.0,102.6 106.6,112.1 118.2,121.3 129.8,130.1 141.4,138.6 153.0,146.8 164.6,154.6 176.2,162.2 187.8,169.5 199.4,176.5 211.0,183.2 222.6,189.7 234.2,195.9 245.8,201.9 257.4,207.7 269.0,213.3 280.6,218.6 292.2,223.8 303.8,228.7 315.4,233.5 327.0,238.1 338.6,242.5 350.2,246.7 361.8,250.8 373.4,254.7 385.0,258.5 396.6,262.2 408.2,265.7 419.8,269.0 431.4,272.3 443.0,275.4 454.6,278.4 466.2,281.3 477.8,284.1 489.4,286.7 501.0,289.3 512.6,291.8 524.2,294.2 535.8,296.5 547.4,298.7 559.0,300.8 570.6,302.9 582.2,304.8 593.8,306.7 605.4,308.5 617.0,310.3 628.6,312.0 640.2,313.6 651.8,315.2 663.4,316.7 675.0,318.1\" fill=\"none\" stroke=\"#348753\" stroke-width=\"3.2\"/>\n    <polyline points=\"95.0,102.6 106.6,132.3 118.2,158.4 129.8,181.5 141.4,201.9 153.0,219.9 164.6,235.8 176.2,249.8 187.8,262.2 199.4,273.1 211.0,282.7 222.6,291.2 234.2,298.7 245.8,305.3 257.4,311.1 269.0,316.3 280.6,320.8 292.2,324.9 303.8,328.4 315.4,331.5 327.0,334.3 338.6,336.7 350.2,338.9 361.8,340.8 373.4,342.4 385.0,343.9 396.6,345.2 408.2,346.4 419.8,347.4 431.4,348.3 443.0,349.1 454.6,349.8 466.2,350.4 477.8,350.9 489.4,351.4 501.0,351.8 512.6,352.2 524.2,352.5 535.8,352.8 547.4,353.1 559.0,353.3 570.6,353.5 582.2,353.7 593.8,353.8 605.4,354.0 617.0,354.1 628.6,354.2 640.2,354.3 651.8,354.4 663.4,354.4 675.0,354.5\" fill=\"none\" stroke=\"#B83B3B\" stroke-width=\"3\"/>\n\n    <!-- Drop lines for lambda 1 & lambda 2 -->\n    <circle cx=\"187.8\" cy=\"261.6\" r=\"5\" fill=\"#B83B3B\"/>\n    <line x1=\"187.8\" y1=\"261.6\" x2=\"187.8\" y2=\"355\" stroke=\"#B83B3B\" stroke-dasharray=\"4 3\"/>\n    <text x=\"187.8\" y=\"376\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">λ_amyél (court)</text>\n\n    <circle cx=\"396.6\" cy=\"261.6\" r=\"5\" fill=\"#348753\"/>\n    <line x1=\"396.6\" y1=\"261.6\" x2=\"396.6\" y2=\"355\" stroke=\"#348753\" stroke-dasharray=\"4 3\"/>\n    <text x=\"396.6\" y=\"376\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">λ_myél (grand : ↑ r_m)</text>\n\n    <text x=\"330\" y=\"124\" font-size=\"13\" font-weight=\"700\" fill=\"#348753\">Axone myélinisé (résistance membranaire r_m élevée)</text>\n    <text x=\"204\" y=\"316\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">Fibre amyélinique</text></svg>"
    },
    {
      "id": 50,
      "module": "Haut",
      "topic": "Glandes cutanées : glandes sudoripares eccrines et glande mammaire",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & ultrastructure",
      "stem": "Quelles affirmations concernant les glandes sudoripares mérocrines (eccrines) et la glande mammaire en lactation sont correctes ?",
      "statements": [
        {
          "key": "A",
          "text": "Les glandes sudoripares eccrines sont des glandes tubuleuses pelotonnées simples (non ramifiées), présentes sur la quasi-totalité du corps y compris la peau à crêtes (paumes et plantes), et s'abouchent directement à la surface cutanée.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Les cellules myo-épithéliales contractiles sont totalement absentes des glandes sudoripares eccrines, l'émission de sueur s'effectuant passivement par filtration osmotique depuis l'hypoderme.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Dans la glande mammaire en lactation, les gouttelettes lipidiques du lait sont émises par sécrétion apocrine, tandis que les protéines du lait (caséines), le lactose et les ions sont libérés par sécrétion mérocrine via exocytose.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Les glandes sudoripares eccrines débouchent systématiquement avec les glandes sébacées dans le canal folliculaire du poil et libèrent leur corps cellulaire entier selon un mode holocrine.",
          "correct": false
        }
      ],
      "explanation": "A et C sont correctes (2/4) : Les glandes sudoripares eccrines s'ouvrent directement à la surface de l'épiderme, indépendamment des follicules pileux (A), et possèdent, en plus des cellules sécrétrices claires et sombres, de véritables cellules myo-épithéliales contractiles (B incorrecte). La glande mammaire associe une sécrétion apocrine pour les lipides et une exocytose mérocrine pour les protéines et le lactose (C correcte). L'excrétion holocrine dans le canal du follicule pileux caractérise les glandes sébacées (D incorrecte).",
      "source_ref": "1.01-1.06 - Peau-Haut II.pdf, S. 33"
    }
  ]
};

  global.SME01202_EXAM_2_FR = EXAM_DATA;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = EXAM_DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
