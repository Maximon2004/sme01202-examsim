/**
 * Probeklausur 2 — SME.01202 (Morphologische und funktionelle Grundlagen: Systeme Ia)
 * 50 Multiple-Choice-Fragen (50 Punkte), kalibriert auf UNIFR-Altklausuren
 *
 * Strikte Abgrenzung zu Probeklausur 1 (0 Überschneidungen).
 *
 * Visuals: 12 vollständig beschriftete, selbsterklärende SVG-Diagramme.
 */
(function (global) {
  "use strict";

  var EXAM_DATA = {
  "meta": {
    "code": "SME.01202",
    "examId": "probeklausur_2",
    "title": "Probeklausur 2 — SME.01202 (Systeme Ia · Altklausur-Kalibrierung)",
    "institution": "Universität Freiburg (UNIFR) – BSc Biomedizinische Wissenschaften (BMS 1)",
    "totalQuestions": 50,
    "maxPoints": 50,
    "defaultDurationMinutes": 100,
    "officialDurationMinutes": 125,
    "modules": [
      {
        "key": "SystemPhysiologie",
        "label": "Einführung zu den Systemen",
        "targetCount": 15
      },
      {
        "key": "Lokom",
        "label": "Lokomotion",
        "targetCount": 13
      },
      {
        "key": "Zelle",
        "label": "Biologie der Zelle",
        "targetCount": 10
      },
      {
        "key": "Inform",
        "label": "Informationsübertragung & -verarbeitung",
        "targetCount": 8
      },
      {
        "key": "Haut",
        "label": "Haut",
        "targetCount": 4
      }
    ],
    "errorTypes": [
      "Mechanismus & Transfer",
      "Fangfrage / Ausschluss",
      "Quantitativ & Kurven",
      "Histologie & Ultrastruktur",
      "Klinik & Pathophysiologie"
    ],
    "calibrationNotes": [
      {
        "title": "Mehr quantitative Transfer- und Rechenfragen (Altklausur-Anteil ~20 %)",
        "detail": "Gegenüber Probeklausur 1 wurden konkrete Berechnungen und Grenzflächen-Beziehungen ergänzt: Körperflüssigkeitskompartimente (40 % ICF / 15 % ISF / 5 % Plasma), Hagen-Poiseuille (r^4), Kontinuitätsgleichung, MAP/Pulsdruck, Kreatinin-GFR-Hyperbel, Gibbs-Donnan-Gleichgewicht und Osmolalität vs. Tonizität."
      },
      {
        "title": "Gezielte Negations- und Ausschlussfragen (11 von 32 Typ-A-Fragen)",
        "detail": "Echte UNIFR-Klausuren fragen häufig nach dem einen falschen Detail („Welche Aussage trifft NICHT zu?“ / „am wenigsten“). Probeklausur 2 baut 11 längenbalancierte Ausschlussfragen ein (z. B. fehlende Blutgefässe im Epithel, Nissl-Freiheit des Axonhügels, Schwann-Zell-1:1-Myelinisierung, fehlendes Perichondrium im Faserknorpel)."
      },
      {
        "title": "Streng ausbalancierte Typ-K'-Antwortprofile (1/4 bis 4/4 Wahr)",
        "detail": "In Probeklausur 1 dominierten K'-Fragen mit 3 wahren Aussagen. In Probeklausur 2 sind die 18 Typ-K'-Aufgaben gleichmässig über 1/4, 2/4, 3/4 und 4/4 wahre Aussagen verteilt, sodass Raten über Häufigkeitsmuster ausgeschaltet ist."
      },
      {
        "title": "Strikte Themen-Abgrenzung zu Probeklausur 1 & Anti-Längenbias",
        "detail": "Alle 50 Aufgaben prüfen neue Mechanismen, klinische Fallkonstellationen (z. B. akute Cortison-Gabe, Marfan, Skorbut, Amilorid, Kartagener-Analogie / Dynein-Defekt, Albinismus) und Unterthemen. Distraktoren wurden in Satzbau und Textlänge an die korrekte Antwort angeglichen."
      }
    ]
  },
  "questions": [
    {
      "id": 1,
      "module": "SystemPhysiologie",
      "topic": "Körperflüssigkeitskompartimente & Elektrolyte",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Analysieren Sie das abgebildete Kompartiment-Schema (TBW = 42 L bei 70 kg): Welches Volumen entfällt auf Intrazellulärraum (ICF), Interstitium (ISF) und Blutplasma, und welches Kation dominiert im ICF?",
      "options": [
        {
          "key": "A",
          "text": "ICF ≈ 28 L, ISF ≈ 10.5 L, Plasma ≈ 3.5 L; dominierendes Kation im ICF ist K+ (~140–150 mmol/L)"
        },
        {
          "key": "B",
          "text": "ICF ≈ 14 L, ISF ≈ 21.0 L, Plasma ≈ 7.0 L; dominierendes Kation im ICF ist Na+ (~140 mmol/L)"
        },
        {
          "key": "C",
          "text": "ICF ≈ 28 L, ISF ≈ 7.0 L, Plasma ≈ 7.0 L; dominierendes Kation im ICF ist Ca2+ (~140 mmol/L)"
        },
        {
          "key": "D",
          "text": "ICF ≈ 21 L, ISF ≈ 17.5 L, Plasma ≈ 3.5 L; dominierendes Kation im ICF ist K+ (~140 mmol/L)"
        },
        {
          "key": "E",
          "text": "ICF ≈ 28 L, ISF ≈ 3.5 L, Plasma ≈ 10.5 L; dominierendes Kation im ICF ist Mg2+ (~140 mmol/L)"
        }
      ],
      "correct": "A",
      "explanation": "Bei 70 kg Körpergewicht beträgt das TBW 60 % (42 L). Davon sind 2/3 (40 % KG = 28 L) Intrazellulärflüssigkeit (ICF) und 1/3 (20 % KG = 14 L) Extrazellulärflüssigkeit (ECF). Die ECF teilt sich im Verhältnis 3:1 in Interstitium (15 % KG = 10.5 L) und Plasma (5 % KG = 3.5 L). Intrazellulär dominiert K+ (~140–150 mmol/L), während extrazellulär Na+ (~140 mmol/L) und Cl− überwiegen.",
      "source_ref": "1.01-1.02 - Einführung der Humanen Physiologie (Zhihong Yang).pdf, S. 13",
      "image": null,
      "image_caption": "Körperflüssigkeitskompartimente bei 70 kg Körpergewicht (42 L TBW).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 440\" width=\"760\" height=\"440\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"438\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Körperflüssigkeitskompartimente und typische Ionenverteilung</text>\n    <text x=\"380\" y=\"72\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">Gesamtkörperwasser (TBW) bei 70 kg Körpergewicht = 42 L (60 % KG)</text>\n    <!-- Stacked Proportional Bar -->\n    <rect x=\"60\" y=\"92\" width=\"426\" height=\"92\" rx=\"6\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.2\"/>\n    <rect x=\"492\" y=\"92\" width=\"160\" height=\"92\" rx=\"6\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"2.2\"/>\n    <rect x=\"658\" y=\"92\" width=\"54\" height=\"92\" rx=\"6\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.2\"/>\n\n    <text x=\"273\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#2E5A88\">ICF = 28.0 L</text>\n    <text x=\"273\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">40 % KG · (2/3 TBW)</text>\n    <text x=\"273\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Intrazellulär</text>\n\n    <text x=\"572\" y=\"128\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#348753\">ISF = 10.5 L</text>\n    <text x=\"572\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">15 % KG</text>\n    <text x=\"572\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Interstitium</text>\n\n    <text x=\"685\" y=\"128\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">3.5 L</text>\n    <text x=\"685\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">5 %</text>\n    <text x=\"685\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Plasma</text>\n\n    <!-- Bracket ECF -->\n    <path d=\"M 492,196 L 492,206 L 712,206 L 712,196\" fill=\"none\" stroke=\"#1A1A19\" stroke-width=\"1.8\"/>\n    <text x=\"602\" y=\"226\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">ECF gesamt = 14.0 L (20 % KG · 1/3 TBW)</text>\n\n    <!-- Electrolyte & Protein Table Boxes -->\n    <rect x=\"60\" y=\"255\" width=\"210\" height=\"145\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#2E5A88\"/>\n    <text x=\"165\" y=\"280\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E5A88\">ICF-Elektrolyte</text>\n    <text x=\"76\" y=\"306\" font-size=\"12\" fill=\"#1A1A19\">• K⁺: ~140–150 mmol/L</text>\n    <text x=\"76\" y=\"328\" font-size=\"12\" fill=\"#1A1A19\">• Na⁺: ~10–15 mmol/L</text>\n    <text x=\"76\" y=\"350\" font-size=\"12\" fill=\"#1A1A19\">• Mg²⁺ &amp; org. Phosphate hoch</text>\n    <text x=\"76\" y=\"372\" font-size=\"12\" fill=\"#1A1A19\">• Intrazelluläre Proteine hoch</text>\n\n    <rect x=\"285\" y=\"255\" width=\"210\" height=\"145\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#348753\"/>\n    <text x=\"390\" y=\"280\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#348753\">Interstitium (ISF)</text>\n    <text x=\"301\" y=\"306\" font-size=\"12\" fill=\"#1A1A19\">• Na⁺: ~142 mmol/L</text>\n    <text x=\"301\" y=\"328\" font-size=\"12\" fill=\"#1A1A19\">• K⁺: ~4.0 mmol/L</text>\n    <text x=\"301\" y=\"350\" font-size=\"12\" fill=\"#1A1A19\">• Cl⁻ / HCO₃⁻ hoch</text>\n    <text x=\"301\" y=\"372\" font-size=\"12\" fill=\"#1A1A19\">• Proteine niedrig (~20 g/L)</text>\n\n    <rect x=\"510\" y=\"255\" width=\"202\" height=\"145\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#B83B3B\"/>\n    <text x=\"611\" y=\"280\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">Blutplasma</text>\n    <text x=\"526\" y=\"306\" font-size=\"12\" fill=\"#1A1A19\">• Na⁺: ~142 mmol/L</text>\n    <text x=\"526\" y=\"328\" font-size=\"12\" fill=\"#1A1A19\">• K⁺: ~4.0 mmol/L</text>\n    <text x=\"526\" y=\"350\" font-size=\"12\" fill=\"#1A1A19\">• Cl⁻ ~105 · HCO₃⁻ ~24 mM</text>\n    <text x=\"526\" y=\"372\" font-size=\"12\" fill=\"#1A1A19\">• Plasmaproteine ~70 g/L</text></svg>"
    },
    {
      "id": 2,
      "module": "SystemPhysiologie",
      "topic": "Hämodynamik: Kontinuitätsgleichung & Hagen-Poiseuille",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Anhand der abgebildeten Hagen-Poiseuille-Beziehung verringert sich der Innenradius eines laminaren Gefässabschnitts durch Arteriolen-Konstriktion auf die Hälfte (r2 = r1 / 2) bei konstanter Länge l und Viskosität η. Um welchen Faktor steigt der Strömungswiderstand R?",
      "options": [
        {
          "key": "A",
          "text": "Er steigt um den Faktor 2 (Verdopplung)"
        },
        {
          "key": "B",
          "text": "Er steigt um den Faktor 4 (Verfierfachung)"
        },
        {
          "key": "C",
          "text": "Er steigt um den Faktor 8 (Verachtfachung)"
        },
        {
          "key": "D",
          "text": "Er steigt um den Faktor 16 (Versechzehnfachung)"
        },
        {
          "key": "E",
          "text": "Er steigt um den Faktor 32 (Verdreissigfachung)"
        }
      ],
      "correct": "D",
      "explanation": "Nach dem Hagen-Poiseuille-Gesetz ist der Strömungswiderstand R = (8 · η · l) / (π · r^4) umgekehrt proportional zur vierten Potenz des Gefässradius (r^4). Wird der Radius halbiert (1/2), steigt der Widerstand um 1 / (1/2)^4 = 2^4 = 16. Deshalb regulieren Arteriolen über kleine Radiusänderungen äusserst effektiv den totalen peripheren Widerstand (TPR) und die lokale Organdurchblutung.",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 18",
      "image": null,
      "image_caption": "Hagen-Poiseuille-Modell bei Halbierung des Gefässradius (r2 = r1 / 2).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 400\" width=\"760\" height=\"400\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"398\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Hagen-Poiseuille-Beziehung bei Halbierung des Gefässradius</text>\n    <!-- Vessel 1: radius r1 -->\n    <text x=\"60\" y=\"84\" font-size=\"14\" font-weight=\"700\" fill=\"#2E5A88\">Gefäss 1: Ausgangsradius r₁</text>\n    <rect x=\"60\" y=\"100\" width=\"380\" height=\"100\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.5\"/>\n    <line x1=\"80\" y1=\"150\" x2=\"420\" y2=\"150\" stroke=\"#CEC8BA\" stroke-dasharray=\"5 4\"/>\n    <line x1=\"110\" y1=\"150\" x2=\"110\" y2=\"102\" stroke=\"#1A1A19\" stroke-width=\"2\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"120\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">r₁</text>\n    <!-- Laminar flow arrows -->\n    <line x1=\"175\" y1=\"120\" x2=\"310\" y2=\"120\" stroke=\"#2E5A88\" stroke-width=\"2.2\" marker-end=\"url(#arr-blue)\"/>\n    <line x1=\"175\" y1=\"150\" x2=\"395\" y2=\"150\" stroke=\"#2E5A88\" stroke-width=\"3\" marker-end=\"url(#arr-blue)\"/>\n    <line x1=\"175\" y1=\"180\" x2=\"310\" y2=\"180\" stroke=\"#2E5A88\" stroke-width=\"2.2\" marker-end=\"url(#arr-blue)\"/>\n\n    <!-- Vessel 2: radius r2 = r1/2 -->\n    <text x=\"60\" y=\"254\" font-size=\"14\" font-weight=\"700\" fill=\"#B83B3B\">Gefäss 2: Konstriktion r₂ = r₁ / 2 (gleiche Länge l, Viskosität η)</text>\n    <rect x=\"60\" y=\"274\" width=\"380\" height=\"50\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.5\"/>\n    <line x1=\"80\" y1=\"299\" x2=\"420\" y2=\"299\" stroke=\"#CEC8BA\" stroke-dasharray=\"5 4\"/>\n    <line x1=\"110\" y1=\"299\" x2=\"110\" y2=\"275\" stroke=\"#1A1A19\" stroke-width=\"2\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"120\" y=\"294\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">r₂ = ½·r₁</text>\n    <line x1=\"195\" y1=\"299\" x2=\"320\" y2=\"299\" stroke=\"#B83B3B\" stroke-width=\"2.6\" marker-end=\"url(#arr-red)\"/>\n\n    <!-- Equation & consequence box -->\n    <rect x=\"468\" y=\"100\" width=\"252\" height=\"240\" rx=\"10\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/>\n    <text x=\"594\" y=\"132\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">Hagen-Poiseuille-Gesetz</text>\n    <text x=\"594\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#2E5A88\">R = (8 · η · l) / (π · r⁴)</text>\n    <line x1=\"490\" y1=\"186\" x2=\"698\" y2=\"186\" stroke=\"#CEC8BA\"/>\n    <text x=\"488\" y=\"214\" font-size=\"12\" fill=\"#1A1A19\">• Laminare Strömung im Rohr</text>\n    <text x=\"488\" y=\"238\" font-size=\"12\" fill=\"#1A1A19\">• Konstant: Viskosität η &amp; Länge l</text>\n    <text x=\"488\" y=\"262\" font-size=\"12\" fill=\"#1A1A19\">• Radius r₂ = 0.5 · r₁</text>\n    <text x=\"488\" y=\"296\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">R₂ / R₁ = (r₁ / r₂)⁴ = (2)⁴</text>\n    <text x=\"488\" y=\"318\" font-size=\"11\" fill=\"#5E5D57\">→ Halbierung von r wirkt in der 4. Potenz</text></svg>"
    },
    {
      "id": 3,
      "module": "SystemPhysiologie",
      "topic": "Autonome Herzregulation & Innervation",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zur autonomen Innervation und Regulation des menschlichen Herzens trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Sympathische Herznerven setzen Noradrenalin frei und steigern über β1-Adrenozeptoren sowohl Herzfrequenz als auch Kontraktilität."
        },
        {
          "key": "B",
          "text": "Der N. vagus (Parasympathikus) innerviert vorwiegend Sinusknoten, Vorhöfe und AV-Knoten, kaum jedoch das Ventrikelmyokard."
        },
        {
          "key": "C",
          "text": "Katecholamine beschleunigen während der Diastole die Ca2+-Wiederaufnahme in das sarkoplasmatische Retikulum über SERCA."
        },
        {
          "key": "D",
          "text": "Eine starke Aktivierung des N. vagus senkt die Schrittmacherfrequenz des Sinusknotens über Acetylcholin an muskarinischen Rezeptoren."
        },
        {
          "key": "E",
          "text": "Der Parasympathikus senkt die Kontraktionskraft des Ventrikelmyokards direkt und stärker als der Sympathikus sie steigern kann."
        }
      ],
      "correct": "E",
      "explanation": "Aussage E ist falsch: Der N. vagus (Parasympathikus) innerviert stark den SA-Knoten (negative Chronotropie), den AV-Knoten (negative Dromotropie) und die Vorhöfe, aber praktisch kaum das Arbeitsmyokard der Herzkammern (Ventrikel). Die Ventrikelkontraktilität (Inotropie) wird daher überwiegend durch den Sympathikus (Noradrenalin/Adrenalin an β1-Rezeptoren) gesteigert (A–D sind alle korrekt).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 10"
    },
    {
      "id": 4,
      "module": "SystemPhysiologie",
      "topic": "Arterieller Blutdruck: Pulsdruck & MAP",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Quantitativ & Kurven",
      "stem": "Berechnen Sie anhand der dargestellten arteriellen Druckkurve (P_syst = 135 mmHg, P_diast = 75 mmHg) den Pulsdruck (PP) sowie näherungsweise den mittleren arteriellen Blutdruck (MAP):",
      "options": [
        {
          "key": "A",
          "text": "Pulsdruck = 60 mmHg; MAP ≈ 95 mmHg"
        },
        {
          "key": "B",
          "text": "Pulsdruck = 60 mmHg; MAP ≈ 105 mmHg"
        },
        {
          "key": "C",
          "text": "Pulsdruck = 75 mmHg; MAP ≈ 95 mmHg"
        },
        {
          "key": "D",
          "text": "Pulsdruck = 60 mmHg; MAP ≈ 115 mmHg"
        },
        {
          "key": "E",
          "text": "Pulsdruck = 45 mmHg; MAP ≈ 90 mmHg"
        }
      ],
      "correct": "A",
      "explanation": "Der Pulsdruck (Blutdruckamplitude) entspricht P_syst − P_diast = 135 − 75 = 60 mmHg. Da die Diastole bei normaler Ruhefrequenz etwa zwei Drittel des Herzzyklus einnimmt, nähert man den mittleren arteriellen Druck (MAP) durch MAP ≈ P_diast + 1/3 · Pulsdruck = 75 + (1/3 × 60) = 95 mmHg (nicht das arithmetische Mittel 105 mmHg, B falsch).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 16",
      "image": null,
      "image_caption": "Systemische arterielle Blutdruckkurve (135 / 75 mmHg) mit MAP-Linie und Inzisur.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 440\" width=\"760\" height=\"440\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"438\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Systemische arterielle Blutdruckkurve (135 / 75 mmHg)</text><line x1=\"90\" y1=\"341.1\" x2=\"695\" y2=\"341.1\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"345.1\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">60</text><line x1=\"90\" y1=\"299.2\" x2=\"695\" y2=\"299.2\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"303.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">75</text><line x1=\"90\" y1=\"243.4\" x2=\"695\" y2=\"243.4\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"247.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">95</text><line x1=\"90\" y1=\"187.6\" x2=\"695\" y2=\"187.6\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"191.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">115</text><line x1=\"90\" y1=\"131.8\" x2=\"695\" y2=\"131.8\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"135.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">135</text>\n    <line x1=\"90\" y1=\"365\" x2=\"705\" y2=\"365\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"90\" y1=\"365\" x2=\"90\" y2=\"70\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"395\" y=\"416\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Zeit (Herzzyklen · 1 Schlag ≈ 0.85 s)</text>\n    <text x=\"26\" y=\"220\" transform=\"rotate(-90 26 220)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Arterieller Druck (mmHg)</text>\n\n    <!-- MAP dashed line -->\n    <line x1=\"90\" y1=\"243.4\" x2=\"695\" y2=\"243.4\" stroke=\"#348753\" stroke-width=\"2.2\" stroke-dasharray=\"7 4\"/>\n    <rect x=\"445\" y=\"54\" width=\"248\" height=\"26\" rx=\"5\" fill=\"#EAF3ED\" stroke=\"#348753\"/>\n    <text x=\"569\" y=\"71\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#348753\">MAP ≈ P_diast + 1/3 · Pulsdruck</text>\n\n    <polyline points=\"100,299.2 145,131.8 175,184.8 192,218.3 205,201.6 270,274.1 330,299.2 375,131.8 405,184.8 422,218.3 435,201.6 500,274.1 560,299.2 605,131.8 635,184.8 652,218.3 665,201.6\" fill=\"none\" stroke=\"#B83B3B\" stroke-width=\"3.2\"/>\n    <circle cx=\"145\" cy=\"131.8\" r=\"5\" fill=\"#B83B3B\"/>\n    <text x=\"145\" y=\"119.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">P_syst = 135 mmHg</text>\n\n    <circle cx=\"330\" cy=\"299.2\" r=\"5\" fill=\"#2E5A88\"/>\n    <text x=\"330\" y=\"319.2\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#2E5A88\">P_diast = 75 mmHg</text>\n\n    <circle cx=\"422\" cy=\"218.3\" r=\"4.5\" fill=\"#1A1A19\"/>\n    <text x=\"432\" y=\"194.3\" font-size=\"11\" font-weight=\"600\" fill=\"#1A1A19\">Inzisur (Klappenschluss)</text>\n\n    <!-- Pulse pressure bracket -->\n    <line x1=\"255\" y1=\"131.8\" x2=\"255\" y2=\"299.2\" stroke=\"#B87A1E\" stroke-width=\"2\" marker-start=\"url(#arr-amber)\" marker-end=\"url(#arr-amber)\"/>\n    <text x=\"264\" y=\"215.5\" font-size=\"12\" font-weight=\"700\" fill=\"#B87A1E\">Pulsdruck (PP)</text></svg>"
    },
    {
      "id": 5,
      "module": "SystemPhysiologie",
      "topic": "Respiration: Determinanten des arteriellen PaO2",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Welcher der folgenden Zustände führt bei einem Menschen am wahrscheinlichsten zu einer deutlichen Abnahme des arteriellen Sauerstoffpartialdrucks (PaO2)?",
      "options": [
        {
          "key": "A",
          "text": "Schwere chronische Eisenmangelanämie ([Hb] = 70 g/L) bei intakter Lunge"
        },
        {
          "key": "B",
          "text": "Akute Kohlenmonoxidvergiftung (50 % HbCO) bei normaler alveolärer Belüftung"
        },
        {
          "key": "C",
          "text": "Aufenthalt in grosser Höhe mit einem barometrischen Luftdruck von 500 mmHg"
        },
        {
          "key": "D",
          "text": "Willkürliche Hyperventilation in Ruhe unter Normoxie auf Meereshöhe"
        },
        {
          "key": "E",
          "text": "Isolierter Mangel an 2,3-Bisphosphoglycerat (2,3-BPG) in den Erythrozyten"
        }
      ],
      "correct": "C",
      "explanation": "PaO2 hängt direkt vom inspiratorischen/alveolären PO2 ab. Bei einem barometrischen Luftdruck von 500 mmHg sinkt der inspiratorische Sauerstoffpartialdruck (PiO2 = 0.21 × (500 − 47) ≈ 95 mmHg statt ~150 mmHg), wodurch PAO2 und PaO2 stark abfallen (C richtig). Bei Anämie (A) und CO-Vergiftung (B) sinkt zwar [O2], der physikalisch gelöste PaO2 bleibt jedoch normal.",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 25"
    },
    {
      "id": 6,
      "module": "SystemPhysiologie",
      "topic": "Respiration: CO2-Transport & Chlorid-Bicarbonat-Shift",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Welcher Hauptanteil des aus dem Gewebe stammenden CO2 wird gemäss dem abgebildeten Schema transportiert, und welcher Membranmechanismus im Erythrozyten ermöglicht den Export ins Plasma?",
      "options": [
        {
          "key": "A",
          "text": "Überwiegend physikalisch im Plasma gelöst (~85 %), stabilisiert durch Albumine und Globuline"
        },
        {
          "key": "B",
          "text": "Überwiegend direkt an das Fe2+-Atom der Häm-Gruppen des Hämoglobins gebunden (~70 %)"
        },
        {
          "key": "C",
          "text": "Überwiegend als Bicarbonat (~70 %), über erythroztytäre Carboanhydrase im Cl−-Austausch gebildet"
        },
        {
          "key": "D",
          "text": "Überwiegend als ungeladenes CO2 im Lipidkern der Chylomikronen (~65 %) transportiert"
        },
        {
          "key": "E",
          "text": "Überwiegend als Carbaminohämoglobin (~80 %) nach enzymatischer Bindung ans Häm-Eisen"
        }
      ],
      "correct": "C",
      "explanation": "Rund 70 % des CO2 werden als Bicarbonat (HCO3−) transportiert: Im Erythrozyten katalysiert die Carboanhydrase (CA) rasch CO2 + H2O → H2CO3 → H+ + HCO3−. HCO3− verlässt den Erythrozyten über den Cl−/HCO3−-Austauscher (Hamburger-Shift), während H+ durch desoxygeniertes Hb abgepuffert wird (Haldane-Effekt). Carbaminoverbindungen (an NH2-Gruppen von Globin, nicht am Häm-Fe2+, B/E falsch) und physikalisch gelöstes CO2 machen kleinere Anteile aus.",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 28",
      "image": null,
      "image_caption": "CO2-Transport im Blut, Carboanhydrase und Cl−/HCO3−-Shift (Hamburger-Shift).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 440\" width=\"760\" height=\"440\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"438\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">CO₂-Transport im Blut, Carboanhydrase und Chlorid-Bicarbonat-Shift</text>\n    <!-- Gewebe -->\n    <rect x=\"38\" y=\"88\" width=\"136\" height=\"290\" rx=\"10\" fill=\"#FDF5E6\" stroke=\"#B87A1E\" stroke-width=\"2\"/>\n    <text x=\"106\" y=\"122\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#B87A1E\">Gewebe</text>\n    <text x=\"106\" y=\"144\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">Metabolismus</text>\n    <text x=\"106\" y=\"218\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\">CO₂</text>\n\n    <!-- Plasma -->\n    <rect x=\"186\" y=\"88\" width=\"144\" height=\"292\" rx=\"10\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\" stroke-width=\"2\"/>\n    <text x=\"258\" y=\"122\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#1A1A19\">Blutplasma</text>\n    <text x=\"258\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">ca. 7 % CO₂ gelöst</text>\n    <text x=\"254\" y=\"256\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E5A88\">HCO₃⁻ (~70 %)</text>\n    <text x=\"254\" y=\"344\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Cl⁻</text>\n\n    <!-- Erythrozyt -->\n    <rect x=\"346\" y=\"72\" width=\"380\" height=\"316\" rx=\"28\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.6\"/>\n    <text x=\"536\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#B83B3B\">Erythrozyt</text>\n\n    <!-- CO2 arrow tissue -> plasma -> RBC -->\n    <line x1=\"132\" y1=\"212\" x2=\"386\" y2=\"212\" stroke=\"#1A1A19\" stroke-width=\"2.4\" marker-end=\"url(#arr-ink)\"/>\n\n    <!-- CA reaction -->\n    <text x=\"394\" y=\"217\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">CO₂ + H₂O</text>\n    <line x1=\"472\" y1=\"212\" x2=\"522\" y2=\"212\" stroke=\"#1A1A19\" stroke-width=\"2\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"497\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#348753\">Carboanhydrase</text>\n    <text x=\"530\" y=\"217\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">H₂CO₃ → H⁺ + HCO₃⁻</text>\n\n    <!-- Hemoglobin buffering -->\n    <line x1=\"590\" y1=\"226\" x2=\"590\" y2=\"278\" stroke=\"#B83B3B\" stroke-width=\"2\" marker-end=\"url(#arr-red)\"/>\n    <rect x=\"490\" y=\"284\" width=\"205\" height=\"42\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#B83B3B\"/>\n    <text x=\"592\" y=\"310\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">H⁺ + HbO₂ → HHb + O₂</text>\n    <text x=\"592\" y=\"344\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Bohr- / Haldane-Kopplung</text>\n\n    <!-- Carbamino -->\n    <rect x=\"408\" y=\"124\" width=\"275\" height=\"34\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\"/>\n    <text x=\"545\" y=\"146\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">CO₂ + Globin-NH₂ → Carbamino-Hb (~23 %)</text>\n\n    <!-- Band 3 Cl-/HCO3- exchanger -->\n    <rect x=\"322\" y=\"256\" width=\"48\" height=\"78\" rx=\"8\" fill=\"#2E5A88\" stroke=\"#1A1A19\" stroke-width=\"1.5\"/>\n    <text x=\"346\" y=\"300\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#FFFFFF\">Band 3</text>\n    <line x1=\"550\" y1=\"230\" x2=\"376\" y2=\"272\" stroke=\"#2E5A88\" stroke-width=\"2.4\" marker-end=\"url(#arr-blue)\"/>\n    <line x1=\"318\" y1=\"274\" x2=\"286\" y2=\"274\" stroke=\"#2E5A88\" stroke-width=\"2.4\" marker-end=\"url(#arr-blue)\"/>\n    <line x1=\"280\" y1=\"322\" x2=\"318\" y2=\"322\" stroke=\"#1A1A19\" stroke-width=\"2.2\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"376\" y1=\"322\" x2=\"432\" y2=\"322\" stroke=\"#1A1A19\" stroke-width=\"2.2\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"346\" y=\"414\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#2E5A88\">Hamburger-Shift: Cl⁻ / HCO₃⁻-Austausch über Band-3-Protein</text></svg>"
    },
    {
      "id": 7,
      "module": "SystemPhysiologie",
      "topic": "Renales System: GFR & Plasma-Kreatinin-Hyperbel",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Anhand der abgebildeten GFR-Kreatinin-Hyperbel sinkt die glomeruläre Filtrationsrate (GFR) eines Patienten chronisch von 120 mL/min auf 30 mL/min bei konstanter endogener Produktion. Wie verändert sich im Steady State die Plasma-Kreatininkonzentration?",
      "options": [
        {
          "key": "A",
          "text": "Sie sinkt auf etwa ein Viertel des Ausgangswertes, da deutlich weniger Primärharn entsteht."
        },
        {
          "key": "B",
          "text": "Sie bleibt unverändert, weil die Nierentubuli den Rückgang der GFR komplett kompensieren."
        },
        {
          "key": "C",
          "text": "Sie steigt linear um genau 25 % über den Normalwert an, da weniger filtriert wird."
        },
        {
          "key": "D",
          "text": "Sie vervierfacht sich ungefähr wegen der hyperbolischen Beziehung zwischen GFR und Plasmawert."
        },
        {
          "key": "E",
          "text": "Sie verdoppelt sich genau, weil das maximale tubuläre Transportmaximum (Tm) erreicht wird."
        }
      ],
      "correct": "D",
      "explanation": "Im Steady State muss die ausgeschiedene Kreatininmenge pro Zeit gleich der konstanten Produktionsrate sein: Ausscheidung ≈ GFR × [Kreatinin]_Plasma. Da GFR auf ein Viertel fällt (120 → 30 mL/min), steigt [Kreatinin]_Plasma im Gleichgewicht um das Vierfache an (hyperbolische Beziehung GFR ∝ 1/[Kreatinin]). Kreatinin unterliegt keinem klassischen Tm-Mechanismus wie Glukose (E falsch).",
      "source_ref": "4.01-4.02 - Système rénal 1 (David Hoogewijs).pdf, S. 6",
      "image": null,
      "image_caption": "Hyperbolischer Zusammenhang zwischen GFR und Plasma-Kreatinin im Steady State.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 440\" width=\"760\" height=\"440\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"438\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Hyperbolischer Zusammenhang zwischen GFR und Plasma-Kreatinin</text><line x1=\"95.0\" y1=\"365\" x2=\"95.0\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"95.0\" y1=\"80\" x2=\"95.0\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"95.0\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">0</text><line x1=\"219.3\" y1=\"365\" x2=\"219.3\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"219.3\" y1=\"80\" x2=\"219.3\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"219.3\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">30</text><line x1=\"343.6\" y1=\"365\" x2=\"343.6\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"343.6\" y1=\"80\" x2=\"343.6\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"343.6\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">60</text><line x1=\"467.9\" y1=\"365\" x2=\"467.9\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"467.9\" y1=\"80\" x2=\"467.9\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"467.9\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">90</text><line x1=\"592.1\" y1=\"365\" x2=\"592.1\" y2=\"371\" stroke=\"#1A1A19\"/><line x1=\"592.1\" y1=\"80\" x2=\"592.1\" y2=\"365\" stroke=\"#ECE8DF\"/><text x=\"592.1\" y=\"388\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">120</text><line x1=\"89\" y1=\"365.0\" x2=\"95\" y2=\"365.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"365.0\" x2=\"675\" y2=\"365.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"369.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">0.0</text><line x1=\"89\" y1=\"309.0\" x2=\"95\" y2=\"309.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"309.0\" x2=\"675\" y2=\"309.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"313.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">1.0</text><line x1=\"89\" y1=\"253.0\" x2=\"95\" y2=\"253.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"253.0\" x2=\"675\" y2=\"253.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"257.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">2.0</text><line x1=\"89\" y1=\"197.0\" x2=\"95\" y2=\"197.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"197.0\" x2=\"675\" y2=\"197.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"201.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">3.0</text><line x1=\"89\" y1=\"141.0\" x2=\"95\" y2=\"141.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"141.0\" x2=\"675\" y2=\"141.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"145.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">4.0</text><line x1=\"89\" y1=\"85.0\" x2=\"95\" y2=\"85.0\" stroke=\"#1A1A19\"/><line x1=\"95\" y1=\"85.0\" x2=\"675\" y2=\"85.0\" stroke=\"#ECE8DF\"/><text x=\"82\" y=\"89.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">5.0</text>\n    <line x1=\"95\" y1=\"365\" x2=\"685\" y2=\"365\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"95\" y1=\"365\" x2=\"95\" y2=\"70\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"385\" y=\"418\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Glomeruläre Filtrationsrate GFR (mL/min)</text>\n    <text x=\"26\" y=\"220\" transform=\"rotate(-90 26 220)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Plasma-Kreatinin (mg/dL · Norm ~1.0)</text>\n\n    <polyline points=\"198.6,96.2 211.0,125.0 223.4,148.2 235.9,167.4 248.3,183.4 260.7,197.0 273.1,208.7 285.6,218.9 298.0,227.9 310.4,235.8 322.9,242.8 335.3,249.1 347.7,254.8 360.1,260.0 372.6,264.7 385.0,269.0 397.4,272.9 409.9,276.6 422.3,279.9 434.7,283.0 447.1,285.9 459.6,288.6 472.0,291.2 484.4,293.5 496.9,295.7 509.3,297.8 521.7,299.8 534.1,301.6 546.6,303.3 559.0,305.0 571.4,306.6 583.9,308.1 596.3,309.5 608.7,310.8 621.1,312.1 633.6,313.3 646.0,314.5\" fill=\"none\" stroke=\"#2E5A88\" stroke-width=\"3.5\"/>\n\n    <circle cx=\"592.1\" cy=\"309.0\" r=\"5.5\" fill=\"#348753\"/>\n    <text x=\"592.1\" y=\"295.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">Norm (120 mL/min → 1.0 mg/dL)</text>\n\n    <circle cx=\"343.6\" cy=\"253.0\" r=\"5.5\" fill=\"#B87A1E\"/>\n    <text x=\"357.6\" y=\"247.0\" font-size=\"12\" font-weight=\"700\" fill=\"#B87A1E\">60 mL/min → 2.0 mg/dL (2×)</text>\n\n    <circle cx=\"219.3\" cy=\"141.0\" r=\"5.5\" fill=\"#B83B3B\"/>\n    <text x=\"233.3\" y=\"145.0\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">30 mL/min → 4.0 mg/dL (4×)</text>\n\n    <rect x=\"420\" y=\"102\" width=\"248\" height=\"44\" rx=\"6\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <text x=\"544\" y=\"122\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Steady State: Ausscheidung = Produktion</text>\n    <text x=\"544\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" fill=\"#2E5A88\">GFR × [Kreatinin]_Plasma ≈ konstant</text></svg>"
    },
    {
      "id": 8,
      "module": "SystemPhysiologie",
      "topic": "Renaler Tubulustransport: Glukose, HCO3− & Amilorid",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Welcher Transportmechanismus trifft auf den jeweils genannten Abschnitt des menschlichen Nephrons exakt zu?",
      "options": [
        {
          "key": "A",
          "text": "Amilorid wirkt diuretisch im proximalen Tubulus durch kompetitive Hemmung des apikalen SGLT2-Kotransporters."
        },
        {
          "key": "B",
          "text": "Im Sammelrohr blockiert das kaliumsparende Diuretikum Amilorid den luminalen epithelialen Na+-Kanal (ENaC)."
        },
        {
          "key": "C",
          "text": "Die Glukose-Rückresorption im proximalen Tubulus erfolgt apikal passiv über GLUT2 und basolateral aktiv über SGLT2."
        },
        {
          "key": "D",
          "text": "Bicarbonat (HCO3−) im Primärharn passiert die apikale Membran des proximalen Tubulus direkt über basolaterales NBCe1 ohne H+-Sekretion."
        },
        {
          "key": "E",
          "text": "Na+ wird im gesamten Nephron ausschliesslich parazellulär ohne Beteiligung der basolateralen Na+-K+-ATPase rückresorbiert."
        }
      ],
      "correct": "B",
      "explanation": "Amilorid blockiert direkt die luminalen (apikalen) Na+-Kanäle (ENaC) der Hauptzellen im Sammelrohr; weil weniger Na+ einströmt, sinkt die treibende Kraft für die K+-Sekretion (kaliumsparend, B richtig). Im proximalen Tubulus erfolgt der apikale Glukose-Einstrom sekundär aktiv über SGLT2/1 und der basolaterale Austritt über GLUT (C vertauscht). HCO3− wird indirekt über H+-Sekretion via NHE3 + Carboanhydrase rückresorbiert und basolateral über NBCe1 exportiert (D falsch).",
      "source_ref": "4.03-4.04 - Système rénal 2 (David Hoogewijs).pdf, S. 22"
    },
    {
      "id": 9,
      "module": "SystemPhysiologie",
      "topic": "Endokrinologie: HPA-Achse & exogene Glukokortikoide",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Klinik & Pathophysiologie",
      "stem": "Analysieren Sie das abgebildete HPA-Feedback-Schema: Ein Patient erhält wegen einer akuten Entzündungsreaktion hochdosiertes exogenes Glukokortikoid. Welche Veränderung zeigen endogenes CRH, ACTH und Cortisol?",
      "options": [
        {
          "key": "A",
          "text": "CRH steigt, ACTH steigt und die endogene Cortisolsekretion der Nebennierenrinde nimmt stark zu."
        },
        {
          "key": "B",
          "text": "CRH sinkt, ACTH sinkt und die endogene Cortisolsekretion der Nebennierenrinde wird supprimiert."
        },
        {
          "key": "C",
          "text": "CRH sinkt, ACTH steigt kompensatorisch stark an und Aldosteron wird komplett gehemmt."
        },
        {
          "key": "D",
          "text": "CRH bleibt konstant, während ACTH über positives Feedback weiter ansteigt."
        },
        {
          "key": "E",
          "text": "ACTH steigt, da synthetische Glukokortikoide die Hypophyse direkt stimulieren."
        }
      ],
      "correct": "B",
      "explanation": "Exogene Glukokortikoide binden an Glukokortikoid-Rezeptoren in Hypothalamus und Hypophysenvorderlappen und üben ein starkes negatives Feedback aus: Die Freisetzung von CRH (Hypothalamus) und ACTH (Hypophyse) nimmt ab, wodurch die Stimulierung der Zona fasciculata ausbleibt und die endogene Cortisolproduktion stark abfällt (B richtig). Bei plötzlichem Absetzen nach Langzeittherapie droht daher eine sekundäre Nebennierenrindeninsuffizienz.",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 131",
      "image": null,
      "image_caption": "Hypothalamus-Hypophysen-Nebennierenrinden-Achse (HPA) unter exogener Cortison-Therapie.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 430\" width=\"760\" height=\"430\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"428\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Hypothalamus-Hypophysen-Nebennierenrinden-Achse (HPA) und negatives Feedback</text>\n    <!-- Main boxes -->\n    <rect x=\"65\" y=\"105\" width=\"175\" height=\"68\" rx=\"10\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.2\"/>\n    <text x=\"152\" y=\"135\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#2E5A88\">Hypothalamus</text>\n    <text x=\"152\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">CRH-Sekretion</text>\n\n    <rect x=\"295\" y=\"105\" width=\"175\" height=\"68\" rx=\"10\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"2.2\"/>\n    <text x=\"382\" y=\"135\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#348753\">Hypophysen-VL</text>\n    <text x=\"382\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">ACTH-Sekretion</text>\n\n    <rect x=\"525\" y=\"105\" width=\"185\" height=\"68\" rx=\"10\" fill=\"#FDF5E6\" stroke=\"#B87A1E\" stroke-width=\"2.2\"/>\n    <text x=\"617\" y=\"135\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#B87A1E\">NNR (Z. fasciculata)</text>\n    <text x=\"617\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">Endogenes Cortisol</text>\n\n    <!-- Forward stimulatory arrows -->\n    <line x1=\"240\" y1=\"139\" x2=\"290\" y2=\"139\" stroke=\"#348753\" stroke-width=\"2.5\" marker-end=\"url(#arr-green)\"/>\n    <text x=\"265\" y=\"128\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">(+)</text>\n    <line x1=\"470\" y1=\"139\" x2=\"520\" y2=\"139\" stroke=\"#348753\" stroke-width=\"2.5\" marker-end=\"url(#arr-green)\"/>\n    <text x=\"495\" y=\"128\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">(+)</text>\n\n    <!-- Endogenous Cortisol feedback -->\n    <path d=\"M 617,105 L 617,68 L 152,68 L 152,100\" fill=\"none\" stroke=\"#5E5D57\" stroke-width=\"2\" stroke-dasharray=\"5 3\" marker-end=\"url(#arr-ink)\"/>\n    <path d=\"M 382,68 L 382,100\" fill=\"none\" stroke=\"#5E5D57\" stroke-width=\"2\" stroke-dasharray=\"5 3\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"382\" y=\"58\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5E5D57\">Physiologisches negatives Feedback (−)</text>\n\n    <!-- Exogenous Glucocorticoid Therapy Box -->\n    <rect x=\"235\" y=\"286\" width=\"295\" height=\"66\" rx=\"10\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.5\"/>\n    <text x=\"382\" y=\"314\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#B83B3B\">Hochdosiertes exogenes Glukokortikoid</text>\n    <text x=\"382\" y=\"335\" text-anchor=\"middle\" font-size=\"12\" fill=\"#1A1A19\">(z. B. akute Cortison-Therapie)</text>\n\n    <!-- Negative feedback arrows from exogenous drug -->\n    <path d=\"M 275,286 L 152,178\" fill=\"none\" stroke=\"#B83B3B\" stroke-width=\"2.8\" marker-end=\"url(#arr-red)\"/>\n    <text x=\"116\" y=\"246\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">(−) Hemmung</text>\n    <line x1=\"382\" y1=\"286\" x2=\"382\" y2=\"178\" stroke=\"#B83B3B\" stroke-width=\"2.8\" marker-end=\"url(#arr-red)\"/>\n    <text x=\"394\" y=\"246\" font-size=\"13\" font-weight=\"700\" fill=\"#B83B3B\">(−) Hemmung</text>\n\n    <rect x=\"44\" y=\"370\" width=\"672\" height=\"38\" rx=\"6\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <text x=\"380\" y=\"394\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Welche Veränderung zeigen endogenes CRH, ACTH und Cortisol? (Auswahl A–E)</text></svg>"
    },
    {
      "id": 10,
      "module": "SystemPhysiologie",
      "topic": "Immunsystem: MHC-I, MHC-II & T-Zell-Subpopulationen",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zur Antigenerkennung durch T-Lymphozyten und zur Expression von MHC-Molekülen trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "CD8+ zytotoxische T-Zellen erkennen Peptidfragmente, die auf MHC-Klasse-I-Molekülen präsentiert werden."
        },
        {
          "key": "B",
          "text": "CD4+ T-Helferzellen erkennen Antigene im Komplex mit MHC-Klasse-II-Molekülen auf professionellen antigenpräsentierenden Zellen."
        },
        {
          "key": "C",
          "text": "MHC-Klasse-I-Moleküle werden physiologischerweise von nahezu allen kernhaltigen Körperzellen exprimiert."
        },
        {
          "key": "D",
          "text": "Der T-Zell-Rezeptor (TCR) leitet das Aktivierungssignal mithilfe des assoziierten CD3-Komplexes ins Zellinnere weiter."
        },
        {
          "key": "E",
          "text": "Reife humane Erythrozyten exprimieren besonders hohe Dichten an MHC-Klasse-II-Molekülen, um CD8+ T-Zellen zu aktivieren."
        }
      ],
      "correct": "E",
      "explanation": "Aussage E ist doppelt falsch: Reife Erythrozyten besitzen keinen Zellkern und exprimieren weder MHC-I noch MHC-II, und MHC-II interagiert mit CD4+ T-Helferzellen, nicht mit CD8+ T-Zellen. Alle anderen Aussagen (A: CD8+ ↔ MHC-I; B: CD4+ ↔ MHC-II auf dendritischen Zellen/Makrophagen/B-Zellen; C: MHC-I auf fast allen kernhaltigen Zellen; D: CD3-Signaltransduktion) treffen exakt zu.",
      "source_ref": "7.01-7.02 - Einführung in das Immunsystem (Jens Stein).pdf, S. 27"
    },
    {
      "id": 11,
      "module": "Lokom",
      "topic": "Spezialisiertes Bindegewebe: Wharton-Sulze",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welches Merkmal charakterisiert das gallertige Bindegewebe der Nabelschnur (Wharton-Sulze) histologisch am zutreffendsten?",
      "options": [
        {
          "key": "A",
          "text": "Sehr reich an wasserbindender Grundsubstanz (insbesondere Hyaluronsäure) bei relativ geringer Zell- und Kollagenfaserdichte"
        },
        {
          "key": "B",
          "text": "Parallel ausgerichtete, extrem dicht gepackte Kollagen-Typ-I-Faserbündel mit kaum nachweisbarer Grundsubstanz"
        },
        {
          "key": "C",
          "text": "Dominanz von multivakuolären Fettzellen mit reichlich UCP1-positiven Mitochondrien"
        },
        {
          "key": "D",
          "text": "Avaskuläre Basophilen-Matrix aus Chondroitinsulfat und Kollagen Typ II mit isogenen Zellgruppen"
        },
        {
          "key": "E",
          "text": "Dicht verfilztes Elastin-Lamellennetz ohne Fibroblasten, wie es in der Aortenmedia vorkommt"
        }
      ],
      "correct": "A",
      "explanation": "Die Wharton-Sulze der Nabelschnur ist der Prototyp des gallertigen (mukoiden) Bindegewebes: Sie weist eine geringe Dichte verzweigter Fibroblasten-ähnlicher Zellen sowie spärliche, räumlich locker verteilte Kollagenfasern auf, eingebettet in eine extrem reichliche, wasserbindende Grundsubstanz (v. a. Hyaluronsäure), die den Nabelschnurgefässen Druckschutz verleiht. B beschreibt straffes parallelfaseriges BG (Sehne), C braunes Fettgewebe, D hyalinen Knorpel und E elastisches BG.",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 5"
    },
    {
      "id": 12,
      "module": "Lokom",
      "topic": "Kollagentypen & Kollagenpathologien",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zu Kollagenen, ihrer Biosynthese oder klinischen Kollagendefekten ist FALSCH?",
      "options": [
        {
          "key": "A",
          "text": "Vitamin-C-Mangel (Skorbut) beeinträchtigt die Hydroxylierung von Prolin- und Lysinresten und destabilisiert dadurch die Kollagen-Tripelhelix."
        },
        {
          "key": "B",
          "text": "Kollagen Typ I bildet dicke, zugfeste Fibrillen und überwiegt in Knochen, Sehnen und der Dermis."
        },
        {
          "key": "C",
          "text": "Kollagen Typ III bildet dünne argyrophile Retikulinfasern im Stroma lymphatischer Organe und lässt sich mit Silbersalzen darstellen."
        },
        {
          "key": "D",
          "text": "Kollagen Typ IV bildet als fibrilläres Strukturkollagen die dicken Faserbündel von Sehnen und Faserknorpel."
        },
        {
          "key": "E",
          "text": "Osteogenesis imperfecta beruht typischerweise auf einem genetischen Defekt in der Synthese von Kollagen Typ I."
        }
      ],
      "correct": "D",
      "explanation": "Aussage D ist falsch: Kollagen Typ IV ist ein nicht-fibrilläres, netzbildendes Kollagen und Hauptbestandteil der Lamina densa der Basalmembran — in Sehnen und Faserknorpel dominiert dagegen fibrilläres Kollagen Typ I. Vitamin C ist Kofaktor der Prolyl-/Lysylhydroxylase (Skorbut, A richtig); Osteogenesis imperfecta betrifft Kollagen I (E richtig); Retikulinfasern bestehen aus Kollagen III (C richtig).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 24"
    },
    {
      "id": 13,
      "module": "Lokom",
      "topic": "Elastische Fasern: Fibrillin & Marfan-Syndrom",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Klinik & Pathophysiologie",
      "stem": "Welche Strukturkomponente dient bei der Bildung elastischer Fasern als Gerüst für die Anlagerung von Tropoelastin, und welche Erkrankung entsteht typischerweise durch eine Mutation in diesem Gen?",
      "options": [
        {
          "key": "A",
          "text": "Fibrillin-1-Mikrofibrillen; Mutation verursacht das Marfan-Syndrom (z. B. Aortenwand-Schwäche, Linsenluxation, Hochwuchs)"
        },
        {
          "key": "B",
          "text": "Laminin-5-Filamente; Mutation verursacht Osteogenesis imperfecta mit gehäuften Knochenbrüchen"
        },
        {
          "key": "C",
          "text": "Dystrophin-Komplex; Mutation verursacht das Ehlers-Danlos-Syndrom mit hyperelastischer Epidermis"
        },
        {
          "key": "D",
          "text": "Desmin-Intermediärfilamente; Mutation verursacht Skorbut durch fehlende Elastin-Quervernetzung"
        },
        {
          "key": "E",
          "text": "Aggrecan-Monomere; Mutation verursacht Arthrose durch Abbau der Retikulinfasern"
        }
      ],
      "correct": "A",
      "explanation": "Elastische Fasern bestehen aus einem amorphen Elastin-Kern und peripheren Mikrofibrillen aus Fibrillin-1, die als Leitgerüst (Scaffold) bei der Elastogenese dienen. Mutationen im Fibrillin-1-Gen (FBN1) führen zum Marfan-Syndrom mit typischer Gefässfragilität (Aortendissektion), Linsenluxation und Skelettauffälligkeiten (A richtig). Osteogenesis imperfecta betrifft Kollagen I (B falsch).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 24"
    },
    {
      "id": 14,
      "module": "Lokom",
      "topic": "Knorpelarten, Perichondrium & Bandscheibe",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zum Aufbau, zur Versorgung oder zum Vorkommen der verschiedenen Knorpeltypen trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Der hyaline Gelenkknorpel besitzt an seiner freien Gelenkfläche kein Perichondrium und wird durch die Synovialflüssigkeit ernährt."
        },
        {
          "key": "B",
          "text": "Faserknorpel (Fibrocartilago) kombiniert Kollagen-Typ-I-Faserbündel mit Knorpelmatrix und kommt in Symphyse, Menisken und Anulus fibrosus vor."
        },
        {
          "key": "C",
          "text": "Bei einem Bandscheibenvorfall (Diskushernie) tritt der gallertige Nucleus pulposus durch den gerissenen Faserknorpelring aus."
        },
        {
          "key": "D",
          "text": "Knorpelgewebe ist im Erwachsenenalter avaskulär, weshalb die Regeneration nach grösseren Läsionen stark limitiert ist."
        },
        {
          "key": "E",
          "text": "Faserknorpel ist stets von einem zweischichtigen Perichondrium umgeben, über das er rasch appositionell wächst."
        }
      ],
      "correct": "E",
      "explanation": "Aussage E ist falsch: Sowohl Faserknorpel (z. B. Anulus fibrosus, Menisken, Symphyse) als auch der hyaline Gelenkknorpel besitzen KEIN Perichondrium! Nur der sonstige hyaline Knorpel (z. B. Trachea, Rippenknorpel) und elastischer Knorpel verfügen über ein Perichondrium (Stratum fibrosum und Stratum chondrogenicum). Alle übrigen Aussagen (A–D) entsprechen exakt dem Stützgewebe-Skript.",
      "source_ref": "2.01-2.03 - Tissu de soutien-Stützgewebe 1 Cartilage-Knorpel (Franck Girard).pdf, S. 22"
    },
    {
      "id": 15,
      "module": "Lokom",
      "topic": "Knochenarchitektur: Periost & Sharpey-Fasern",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche Funktion und Lokalisation besitzen die sogenannten Sharpey-Fasern (Fibrae perforantes) im Knochengewebe?",
      "options": [
        {
          "key": "A",
          "text": "Elastische Fasernetze im Endost, die die Knochenmarksinusoide während des Remodelings offenhalten"
        },
        {
          "key": "B",
          "text": "Kollagenfaserbündel aus dem Periost, die in äussere Knochenlamellen einstrahlen und sie verankern"
        },
        {
          "key": "C",
          "text": "Zytoplasmatische Zellfortsätze der Osteoklasten innerhalb des Bürstensaums zur Säuresekretion"
        },
        {
          "key": "D",
          "text": "Knorpelreste der Epiphysenfuge, die als verkalkte Leitstrukturen im Geflechtknochen verbleiben"
        },
        {
          "key": "E",
          "text": "Myelinisierte sympathische Nervenfasern entlang der Volkmann-Kanäle im Knochenmark"
        }
      ],
      "correct": "B",
      "explanation": "Sharpey-Fasern sind kräftige Kollagen-Typ-I-Faserbündel, die aus dem fibrösen Periost (sowie von Sehnen- und Bandinsertionen) tief in die mineralisierte äussere Generallamellenschicht des Knochens einstrahlen und das Periost mechanisch fest mit der Knochenoberfläche verankern.",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 4"
    },
    {
      "id": 16,
      "module": "Lokom",
      "topic": "Ossifikation & Epiphysenfuge",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Ordnen Sie die im Schema dargestellte Abfolge der histologischen Zonen einer aktiven Epiphysenfuge (Wachstumsfuge) ausgehend von der Epiphyse in Richtung Diaphyse korrekt zu:",
      "options": [
        {
          "key": "A",
          "text": "Reservezone → Proliferationszone (Säulenknorpel) → Hypertrophiezone → Verkalkungszone → Ossifikationszone"
        },
        {
          "key": "B",
          "text": "Proliferationszone → Reservezone → Ossifikationszone → Hypertrophiezone → Verkalkungszone"
        },
        {
          "key": "C",
          "text": "Ossifikationszone → Verkalkungszone → Hypertrophiezone → Proliferationszone → Reservezone"
        },
        {
          "key": "D",
          "text": "Hypertrophiezone → Reservezone → Proliferationszone → Perichondriumzone → Desmale Zone"
        },
        {
          "key": "E",
          "text": "Reservezone → Verkalkungszone → Proliferationszone → Hypertrophiezone → Knochenmanschette"
        }
      ],
      "correct": "A",
      "explanation": "Bei der endochondralen Ossifikation an der Epiphysenfuge schreitet das Längenwachstum von der Epiphyse (Reservezone = ruhender hyaliner Knorpel) über die mitotisch aktive Proliferationszone (Säulenknorpel), die vergrösserten Chondrozyten der Hypertrophiezone (mit Knorpelmatrix-Abbau und Apoptose) und die Verkalkungszone schliesslich bis zur diaphysären Ossifikationszone voran, wo Blutgefässe und Osteoblasten eindringen.",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 47",
      "image": null,
      "image_caption": "Histologische Zonen der Epiphysenfuge bei endochondraler Ossifikation.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 420\" width=\"760\" height=\"420\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"418\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Histologische Zonen der Epiphysenfuge bei endochondraler Ossifikation</text><rect x=\"110\" y=\"72\" width=\"585\" height=\"54\" rx=\"6\" fill=\"#FAF8F4\" stroke=\"#5E5D57\" stroke-width=\"1.8\"/><text x=\"130\" y=\"96\" font-size=\"14\" font-weight=\"700\" fill=\"#5E5D57\">1. Reservezone</text><text x=\"130\" y=\"116\" font-size=\"12\" fill=\"#1A1A19\">Ruhende Chondrozyten im hyalinen Knorpel (epiphysär)</text><rect x=\"110\" y=\"126\" width=\"585\" height=\"62\" rx=\"6\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"1.8\"/><text x=\"130\" y=\"150\" font-size=\"14\" font-weight=\"700\" fill=\"#2E5A88\">2. Proliferationszone</text><text x=\"130\" y=\"170\" font-size=\"12\" fill=\"#1A1A19\">Aktive Mitosen → geldrollenartige Säulen (Säulenknorpel)</text><rect x=\"110\" y=\"188\" width=\"585\" height=\"62\" rx=\"6\" fill=\"#FDF5E6\" stroke=\"#B87A1E\" stroke-width=\"1.8\"/><text x=\"130\" y=\"212\" font-size=\"14\" font-weight=\"700\" fill=\"#B87A1E\">3. Hypertrophiezone</text><text x=\"130\" y=\"232\" font-size=\"12\" fill=\"#1A1A19\">Vergrösserte Chondrozyten · Matrixkompression · Apoptose</text><rect x=\"110\" y=\"250\" width=\"585\" height=\"56\" rx=\"6\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"1.8\"/><text x=\"130\" y=\"274\" font-size=\"14\" font-weight=\"700\" fill=\"#348753\">4. Verkalkungszone</text><text x=\"130\" y=\"294\" font-size=\"12\" fill=\"#1A1A19\">Mineralisation der Knorpel-Längssepten durch Ca²⁺-Salze</text><rect x=\"110\" y=\"306\" width=\"585\" height=\"66\" rx=\"6\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"1.8\"/><text x=\"130\" y=\"330\" font-size=\"14\" font-weight=\"700\" fill=\"#B83B3B\">5. Ossifikationszone</text><text x=\"130\" y=\"350\" font-size=\"12\" fill=\"#1A1A19\">Einsprossen von Kapillaren + Osteoprogenitorzellen → Osteoid auf Leitbalken</text>\n    <line x1=\"66\" y1=\"76\" x2=\"66\" y2=\"366\" stroke=\"#1A1A19\" stroke-width=\"2.5\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"66\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Epiphyse</text>\n    <text x=\"66\" y=\"390\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">Diaphyse</text>\n    <text x=\"34\" y=\"220\" transform=\"rotate(-90 34 220)\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#5E5D57\">Wachstumsrichtung</text></svg>"
    },
    {
      "id": 17,
      "module": "Lokom",
      "topic": "Glatte Muskulatur: Elektromechanische Koppelung & Ultrastruktur",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Wie löst ein intrazellulärer Ca2+-Anstieg in der glatten Muskelzelle im Unterschied zur Skelettmuskulatur die Kontraktion aus, und welche membranösen Einstülpungen ersetzen dort funktionell die T-Tubuli?",
      "options": [
        {
          "key": "A",
          "text": "Ca2+ bindet direkt an Troponin C; tiefe T-Tubuli am A/I-Übergang bilden Triaden mit dem SR."
        },
        {
          "key": "B",
          "text": "Ca2+ aktiviert die Titin-Kinase an den Z-Scheiben der Sarkomere; Glanzstreifen koppeln Zellen."
        },
        {
          "key": "C",
          "text": "Ca2+ hemmt die Myosin-ATPase über Caldesmon, sodass die Blockade an den Dense bodies abfällt."
        },
        {
          "key": "D",
          "text": "Ca2+ aktiviert über Calmodulin die MLCK und löst Caldesmon; Caveolae ersetzen T-Tubuli."
        },
        {
          "key": "E",
          "text": "Ca2+ wird rein mechanisch via DHPR-RyR1 an Diaden freigesetzt ohne extrazellulären Einstrom."
        }
      ],
      "correct": "D",
      "explanation": "Glatte Muskelzellen besitzen weder Sarkomere noch Troponin oder T-Tubuli. Stattdessen bindet einströmendes Ca2+ an Calmodulin; der Ca2+-Calmodulin-Komplex aktiviert die Myosin-Leichtketten-Kinase (MLCK, Phosphorylierung von Myosin) und löst Caldesmon vom Aktin. Anstelle von T-Tubuli finden sich Omega-förmige Membraneinstülpungen (Caveolae) in Nähe des SR; die Myofilamente verankern sich an Dense bodies.",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil2 (Elise Wattendorf).pdf, S. 22"
    },
    {
      "id": 18,
      "module": "Lokom",
      "topic": "Skelettmuskulatur: Fasertypen (Typ I vs. Typ II)",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Mittel",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zum Vergleich zwischen Typ-I- (roten) und Typ-IIb- (weissen) Skelettmuskelfasern ist FALSCH?",
      "options": [
        {
          "key": "A",
          "text": "Typ-I-Fasern gewinnen ihr ATP überwiegend durch oxidative Phosphorylierung und besitzen sehr viele Mitochondrien."
        },
        {
          "key": "B",
          "text": "Der hohe Myoglobingehalt und das dichte Kapillarnetz verleihen Typ-I-Fasern ihre dunklere, rötliche Farbe."
        },
        {
          "key": "C",
          "text": "Typ-IIb-Fasern weisen eine wesentlich höhere Mitochondriendichte und geringere Ermüdbarkeit auf als Typ-I-Fasern."
        },
        {
          "key": "D",
          "text": "Typ-IIb-Fasern besitzen grosse Glykogenreserven für schnelle, kurzzeitige Maximalleistungen."
        },
        {
          "key": "E",
          "text": "Typ-I-Fasern kontrahieren langsam, sind aber deutlich ermüdungsresistenter als Typ-IIb-Fasern."
        }
      ],
      "correct": "C",
      "explanation": "Aussage C ist falsch: Typ-IIb-Fasern (weisse, schnelle, glykolytische Fasern) sind im Gegenteil mitochondrienarm und myoglobinarm, entwickeln sehr rasch hohe Kraft über anaerobe Glykolyse, ermüden aber schnell. Typ-I-Fasern sind langsame, ausdauernde, myoglobin- und mitochondrienreiche Fasern (z. B. Haltemuskulatur).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 49"
    },
    {
      "id": 19,
      "module": "Zelle",
      "topic": "Histologische Präparation, Fixierung & Färbungen",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zu histologischen Präparations- und Färbetechniken trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Die chemische Fixierung (z. B. mit Formaldehyd oder Glutaraldehyd) stoppt postmortale Autolyse und Fäulnis durch Proteinvernetzung."
        },
        {
          "key": "B",
          "text": "Bei der klassischen Paraffineinbettung werden Neutralfette durch Alkohol- und Xylolbäder herausgelöst, sodass Adipozyten im HE-Schnitt optisch leer erscheinen."
        },
        {
          "key": "C",
          "text": "Die PAS-Reaktion (Periodic Acid–Schiff) färbt komplexe Kohlenhydrate wie Glykogen, Mukopolysaccharide und Basalmembranen kräftig magenta-rot."
        },
        {
          "key": "D",
          "text": "Für die direkte Darstellung ungelöster Neutralfette eignen sich Gefrierschnitte (Kryostatschnitte) mit lipophilen Farbstoffen wie Sudan-Rot."
        },
        {
          "key": "E",
          "text": "Die Routine-Paraffineinbettung konserviert alle zellulären Lipidtropfen besser als Kryostatschnitte, sodass Lipide in HE intensiv blau-violett gefärbt bleiben."
        }
      ],
      "correct": "E",
      "explanation": "Aussage E ist falsch: Alkoholische Entwässerung und Xylol-Intermedium bei der Paraffineinbettung lösen Lipide heraus — genau deshalb erscheinen univakuoläre Adipozyten als helle, leere Vakuolen mit randständigem Kern. Zur Lipidkonservierung sind Kryostatschnitte (Gefrierschnitte) nötig (D richtig). Fixierung (A) und PAS-Reaktion auf Glykogen/Muzine (C) sind ebenfalls korrekt.",
      "source_ref": "2.01-2.02 - Méthodes en histologie (Franck Girard).pdf, S. 6"
    },
    {
      "id": 20,
      "module": "Zelle",
      "topic": "Oberflächenepithelien: Grundmerkmale & Klassifikation",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage über menschliche Oberflächenepithelien trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Oberflächenepithelien kleiden eine äussere oder innere freie Oberfläche aus und grenzen an eine Basallamina."
        },
        {
          "key": "B",
          "text": "Ihre Zellen sind durch ausgeprägte Zell-Zell-Kontakte eng miteinander verknüpft und weisen kaum Interzellularraum auf."
        },
        {
          "key": "C",
          "text": "Sie besitzen in der Regel eine hohe Erneuerungskapazität durch mitotisch aktive Stamm- bzw. Basalzellen."
        },
        {
          "key": "D",
          "text": "Oberflächenepithelien werden in allen Körperregionen von einem eigenen dichten intraepithelialen Blutkapillarnetz durchzogen."
        },
        {
          "key": "E",
          "text": "Sie können freie Nervenendigungen enthalten und werden über Diffusion aus dem darunterliegenden Bindegewebe ernährt."
        }
      ],
      "correct": "D",
      "explanation": "Aussage D ist ein klassischer Altklausur-Prüfungspunkt und falsch: Epithelien sind grundsätzlich AVASKULÄR — sie enthalten keine Blut- oder Lymphgefässe! Ihre Nährstoffversorgung erfolgt per Diffusion aus den Kapillaren der angrenzenden Lamina propria über die Basalmembran. Dagegen können sensible Nervenendigungen (z. B. Epidermis, Kornea) sehr wohl ins Epithel einwandern (E richtig).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 19"
    },
    {
      "id": 21,
      "module": "Zelle",
      "topic": "Epitheltypen: Urothel vs. mehrreihiges Epithel",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche Kombination aus histologischem Bau und Funktion unterscheidet das Übergangsepithel (Urothel) der ableitenden Harnwege eindeutig von einem mehrschichtigen Plattenepithel?",
      "options": [
        {
          "key": "A",
          "text": "Alle Zellen des Urothels besitzen apikale Kinozilien mit 9×2+2-Mikrotubuli zur Urinbeförderung."
        },
        {
          "key": "B",
          "text": "Grosse luminale Deckzellen (Schirmzellen) tragen apikale Uroplakin-Plaques (Crusta) und passen die Schichthöhe dynamisch dem Dehnungszustand an."
        },
        {
          "key": "C",
          "text": "Die oberste Zelllage des Urothels besteht stets aus kernlosen, verhornten Schuppen wie im Stratum corneum."
        },
        {
          "key": "D",
          "text": "Urothel besitzt keine Basallamina, sondern geht kontinuierlich in glatte Muskelzellen über."
        },
        {
          "key": "E",
          "text": "Im Urothel bilden nur einzellige Becherzellen einen wasserundurchlässigen Schleimfilm anstelle von Tight Junctions."
        }
      ],
      "correct": "B",
      "explanation": "Das Urothel (Übergangsepithel in Nierenbecken, Ureter, Harnblase) weist grosse, oft zweikernige apikale Deck-/Schirmzellen mit starren Membranplaques aus Uroplakinen (Crusta) sowie Tight Junctions auf, die das Gewebe vor hypertonem Urin schützen. Bei Blasenfüllung flachen die Schirmzellen ab, sodass die Zelllagen sich gegeneinander verschieben. Kinozilien (A) gehören ins mehrreihige respiratorische Epithel.",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 36"
    },
    {
      "id": 22,
      "module": "Zelle",
      "topic": "Apikale Epitheldifferenzierungen: Mikrovilli, Stereozilien & Kinozilien",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Ein Patient leidet an rezidivierenden Atemwegsinfekten durch gestörte mukoziliäre Clearance und Infertilität aufgrund unbeweglicher Spermiengeisseln. Ein genetischer Defekt welches Motorprotein- und Zytoskelettsystems erklärt beide Symptome gemeinsam?",
      "options": [
        {
          "key": "A",
          "text": "Defekt von Aktin-Bündeln (Villin/Fimbrin) in den Bürstensaum-Mikrovilli des Dünndarms"
        },
        {
          "key": "B",
          "text": "Defekt von α-Actinin in den Stereozilien des Nebenhodengangs (Ductus epididymidis)"
        },
        {
          "key": "C",
          "text": "Defekt des Axonem-Motorproteins Dynein in den 9×2+2-Mikrotubuli von Kinozilien und Flagellen"
        },
        {
          "key": "D",
          "text": "Defekt von Keratin-Intermediärfilamenten in den Hemidesmosomen der Basalzellen"
        },
        {
          "key": "E",
          "text": "Defekt von Kinesin an den aktinabhängigen Zonulae adhaerentes"
        }
      ],
      "correct": "C",
      "explanation": "Kinozilien (z. B. respiratorisches Epithel, Tuba uterina) und Spermienflagellen besitzen identische 9×2+2-Mikrotubuli-Axoneme, deren aktives Schlagen durch das Motorprotein axonemales Dynein (ATP-abhängig) erzeugt wird (C richtig). Fällt Dynein aus, erlahmen sowohl mukoziliäre Clearance als auch Spermienmotilität. Mikrovilli (A) und Stereozilien (B, unbewegliche resorbierende Fortsätze im Nebenhoden und Innenohr) bestehen aus Aktinfilamenten ohne Dynein.",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 33"
    },
    {
      "id": 23,
      "module": "Zelle",
      "topic": "Gibbs-Donnan-Gleichgewicht & Ionenverteilung",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Berechnen Sie anhand des abgebildeten Zweikammermodells (A− = 120, [Na+]A = 160, [Cl−]A = 40 mmol/L) die Gleichgewichtskonzentration von Na+ und Cl− im proteinfreien Kompartiment B:",
      "options": [
        {
          "key": "A",
          "text": "[Na+]B = 40 mmol/L und [Cl−]B = 40 mmol/L"
        },
        {
          "key": "B",
          "text": "[Na+]B = 80 mmol/L und [Cl−]B = 80 mmol/L"
        },
        {
          "key": "C",
          "text": "[Na+]B = 100 mmol/L und [Cl−]B = 100 mmol/L"
        },
        {
          "key": "D",
          "text": "[Na+]B = 160 mmol/L und [Cl−]B = 40 mmol/L"
        },
        {
          "key": "E",
          "text": "[Na+]B = 120 mmol/L und [Cl−]B = 80 mmol/L"
        }
      ],
      "correct": "B",
      "explanation": "Im Gibbs-Donnan-Gleichgewicht gelten zwei Bedingungen gleichzeitig: (1) Elektroneutralität in beiden Kompartimenten (in B ohne Protein: [Na+]B = [Cl−]B = x) und (2) Gleichheit der Ionenprodukte: [Na+]A · [Cl−]A = [Na+]B · [Cl−]B. Also 160 × 40 = 6400 = x², woraus x = √6400 = 80 mmol/L folgt ([Na+]B = [Cl−]B = 80 mmol/L). Zudem ist die Gesamtteilchenzahl in A (160+40+120=320) höher als in B (160) → Donnan-osmotischer Druck!",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 29",
      "image": null,
      "image_caption": "Gibbs-Donnan-Gleichgewicht zwischen proteinhaltigem Kompartiment A und proteinfreiem Kompartiment B.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 430\" width=\"760\" height=\"430\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"428\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Gibbs-Donnan-Gleichgewicht an einer semipermeablen Membran</text>\n    <!-- Compartment A -->\n    <rect x=\"65\" y=\"88\" width=\"275\" height=\"230\" rx=\"10\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.4\"/>\n    <text x=\"202\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#2E5A88\">Kompartiment A</text>\n    <text x=\"202\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">(mit impermeablen Proteinen)</text>\n    <text x=\"105\" y=\"182\" font-size=\"14\" font-weight=\"700\" fill=\"#B83B3B\">• A⁻ (impermeabel): 120 mmol/L</text>\n    <text x=\"105\" y=\"212\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">• Na⁺ (permeabel): 160 mmol/L</text>\n    <text x=\"105\" y=\"242\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">• Cl⁻ (permeabel): 40 mmol/L</text>\n    <text x=\"202\" y=\"288\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#2E5A88\">Summe Kationen = Summe Anionen (160)</text>\n\n    <!-- Semipermeable Membrane -->\n    <line x1=\"380\" y1=\"82\" x2=\"380\" y2=\"324\" stroke=\"#1A1A19\" stroke-width=\"5\" stroke-dasharray=\"10 6\"/>\n    <text x=\"380\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Semipermeable Membran</text>\n    <text x=\"380\" y=\"344\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Na⁺, Cl⁻ &amp; H₂O permeabel · A⁻ impermeabel</text>\n\n    <!-- Compartment B -->\n    <rect x=\"420\" y=\"88\" width=\"275\" height=\"230\" rx=\"10\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"2.4\"/>\n    <text x=\"557\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#348753\">Kompartiment B</text>\n    <text x=\"557\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5E5D57\">(protein-frei im Gleichgewicht)</text>\n    <text x=\"460\" y=\"182\" font-size=\"14\" font-weight=\"700\" fill=\"#5E5D57\">• A⁻: 0 mmol/L</text>\n    <text x=\"460\" y=\"214\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">• [Na⁺]B = x mmol/L</text>\n    <text x=\"460\" y=\"244\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">• [Cl⁻]B = x mmol/L</text>\n    <text x=\"557\" y=\"288\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#348753\">Elektroneutralität: [Na⁺]B = [Cl⁻]B</text>\n\n    <!-- Bottom equations -->\n    <rect x=\"65\" y=\"362\" width=\"630\" height=\"46\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <text x=\"380\" y=\"390\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1A1A19\">Donnan-Gleichgewicht: [Na⁺]A · [Cl⁻]A = [Na⁺]B · [Cl⁻]B</text></svg>"
    },
    {
      "id": 24,
      "module": "Zelle",
      "topic": "Membrantransport: Einfache vs. erleichterte Diffusion (GLUT)",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Quantitativ & Kurven",
      "stem": "Worin unterscheidet sich die im Diagramm blau dargestellte GLUT-vermittelte Diffusion von D-Glukose charakteristisch von der orange dargestellten einfachen Lipid-Diffusion gemäss dem Fickschen Gesetz?",
      "options": [
        {
          "key": "A",
          "text": "GLUT-Transporter hydrolysieren pro transportiertem Glukosemolekül direkt ein Molekül ATP und transportieren gegen einen Konzentrationsgradienten."
        },
        {
          "key": "B",
          "text": "Die Transportrate über GLUT zeigt bei steigender Substratkonzentration eine Sättigungskinetik (Vmax), Substratspezifität und kompetitive Hemmbarkeit."
        },
        {
          "key": "C",
          "text": "Die einfache Diffusion über die Lipiddoppelschicht erreicht bereits bei mikromolaren Konzentrationen ein Vmax-Plateau."
        },
        {
          "key": "D",
          "text": "GLUT-Transporter koppeln Glukose zwingend an den Na+-Einstrom im Verhältnis 2 Na+ : 1 Glukose."
        },
        {
          "key": "E",
          "text": "Die erleichterte Diffusion über GLUT verläuft ausschliesslich von intrazellulär nach extrazellulär."
        }
      ],
      "correct": "B",
      "explanation": "Erleichterte Diffusion über Carrier-Proteine (z. B. GLUT1–4) erfolgt zwar passiv entlang des Konzentrationsgradienten ohne ATP-Verbrauch (A falsch), weist aber wegen der begrenzten Anzahl an Bindungsstellen eine hyperbolische Sättigungskinetik (Vmax, Km), Stereospezifität (D- vor L-Glukose) und kompetitive Hemmbarkeit auf (B richtig). Einfache Diffusion steigt linear mit dem Gradienten ohne Sättigung (C falsch). Na+-Kopplung gehört zu SGLT (D falsch).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 12",
      "image": null,
      "image_caption": "Kinetikvergleich zwischen einfacher Lipid-Diffusion (Fick) und erleichterter GLUT-Diffusion.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 430\" width=\"760\" height=\"430\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"428\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Kinetikvergleich: Einfache Lipid-Diffusion vs. GLUT-vermittelte Diffusion</text>\n    <line x1=\"95\" y1=\"355\" x2=\"685\" y2=\"355\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"95\" y1=\"355\" x2=\"95\" y2=\"70\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"390\" y=\"402\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Extrazelluläre Substratkonzentration [S] (mmol/L)</text>\n    <text x=\"26\" y=\"215\" transform=\"rotate(-90 26 215)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Transportrate v (rel. Einheiten)</text>\n\n    <!-- Vmax asymptote -->\n    <line x1=\"95\" y1=\"129.8\" x2=\"675\" y2=\"129.8\" stroke=\"#2E5A88\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/>\n    <text x=\"670\" y=\"121.8\" text-anchor=\"end\" font-size=\"12\" font-weight=\"700\" fill=\"#2E5A88\">V_max (Carrier-Sättigung)</text>\n\n    <!-- Km marker -->\n    <line x1=\"167.5\" y1=\"242.4\" x2=\"167.5\" y2=\"355\" stroke=\"#5E5D57\" stroke-dasharray=\"4 3\"/>\n    <line x1=\"95\" y1=\"242.4\" x2=\"167.5\" y2=\"242.4\" stroke=\"#5E5D57\" stroke-dasharray=\"4 3\"/>\n    <circle cx=\"167.5\" cy=\"242.4\" r=\"4.5\" fill=\"#2E5A88\"/>\n    <text x=\"88\" y=\"246.4\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#2E5A88\">½ V_max</text>\n    <text x=\"167.5\" y=\"375\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2E5A88\">K_m</text>\n\n    <polyline points=\"95.0,355.0 109.5,317.5 124.0,290.6 138.5,270.5 153.0,254.9 167.5,242.4 182.0,232.1 196.5,223.6 211.0,216.4 225.5,210.2 240.0,204.8 254.5,200.1 269.0,196.0 283.5,192.3 298.0,189.0 312.5,186.1 327.0,183.4 341.5,180.9 356.0,178.7 370.5,176.7 385.0,174.8 399.5,173.1 414.0,171.5 428.5,170.0 443.0,168.6 457.5,167.3 472.0,166.1 486.5,164.9 501.0,163.9 515.5,162.9 530.0,161.9 544.5,161.0 559.0,160.2 573.5,159.4 588.0,158.6 602.5,157.9 617.0,157.2 631.5,156.6 646.0,155.9 660.5,155.3 675.0,154.8\" fill=\"none\" stroke=\"#2E5A88\" stroke-width=\"3.2\"/>\n    <polyline points=\"95.0,355.0 675.0,217.2\" fill=\"none\" stroke=\"#B87A1E\" stroke-width=\"3\"/>\n\n    <text x=\"390\" y=\"182\" font-size=\"13\" font-weight=\"700\" fill=\"#2E5A88\">Erleichterte Diffusion (GLUT-Carrier)</text>\n    <text x=\"390\" y=\"199\" font-size=\"11\" fill=\"#5E5D57\">passiv, ohne ATP · sättigbar · stereospezifisch</text>\n\n    <text x=\"430\" y=\"302\" font-size=\"13\" font-weight=\"700\" fill=\"#B87A1E\">Einfache Lipid-Diffusion (Fick)</text>\n    <text x=\"430\" y=\"319\" font-size=\"11\" fill=\"#5E5D57\">proportional zum Gradienten ΔC · nicht sättigbar</text></svg>"
    },
    {
      "id": 25,
      "module": "Inform",
      "topic": "Neuron-Ultrastruktur: Nissl-Schollen & Polarität",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Mittel",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage über die Nissl-Färbung und die Ultrastruktur eines Neurons ist FALSCH?",
      "options": [
        {
          "key": "A",
          "text": "Nissl-Schollen entsprechen lichtmikroskopisch Stapeln von rauem endoplasmatischem Retikulum (rER) mit Polyribosomen."
        },
        {
          "key": "B",
          "text": "Die basophilen Farbstoffe der Nissl-Färbung binden vorwiegend an die negativ geladene ribosomale RNA (rRNA)."
        },
        {
          "key": "C",
          "text": "Nissl-Schollen lassen sich im Soma (Perikaryon) und in den proximalen Anteilen der Dendriten nachweisen."
        },
        {
          "key": "D",
          "text": "Nissl-Färbung färbt selektiv die Myelinscheide und Synapsenvesikel, lässt aber den Zellkörper ungefärbt."
        },
        {
          "key": "E",
          "text": "Im Axonhügel und im gesamten Axon fehlen Nissl-Schollen, weshalb dort kaum lokale Proteinsynthese über rER stattfindet."
        }
      ],
      "correct": "D",
      "explanation": "Aussage D ist falsch: Die Nissl-Färbung (z. B. Kresylviolett) stellt gezielt Zellkerne (Nukleoli) sowie das rER (Nissl-Schollen) im Perikaryon und in proximalen Dendriten dar — Myelinscheiden und Axone bleiben hingegen weitgehend blass bzw. ungefärbt. Alle übrigen Aussagen charakterisieren Nissl-Schollen und neuronale Polarität exakt.",
      "source_ref": "1.01 - Einleitung, Neurone (Anne von Philipsborn).pdf, S. 21"
    },
    {
      "id": 26,
      "module": "Inform",
      "topic": "Gliazellen: Schwann-Zelle vs. Oligodendrozyt vs. Mikroglia",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zu den Eigenschaften und Entwicklungsursprüngen der Gliazellen im menschlichen Nervensystem trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Eine myelinisierende Schwann-Zelle umhüllt stets genau ein einzelnes Internodium eines einzigen peripheren Axons (1:1-Verhältnis)."
        },
        {
          "key": "B",
          "text": "Ein Oligodendrozyt im ZNS bildet mithilfe mehrerer Fortsätze gleichzeitig Myelinscheiden um Abschnitte mehrerer verschiedener Axone."
        },
        {
          "key": "C",
          "text": "Mikrogliazellen entstammen nicht dem Neuroektoderm, sondern entwickeln sich mesodermal als residente Immunzellen des ZNS."
        },
        {
          "key": "D",
          "text": "Nicht-myelinisierende Schwann-Zellen können mehrere dünne marklose periphere Axone in sogenannten Remak-Bündeln einfassen."
        },
        {
          "key": "E",
          "text": "Eine myelinisierende Schwann-Zelle im PNS bildet gleichzeitig kompakte Myelinscheiden um zehn bis zwanzig benachbarte Axone."
        }
      ],
      "correct": "E",
      "explanation": "Aussage E ist ein häufiger Altklausur-Stolperstein und falsch: Im Gegensatz zum Oligodendrozyten im ZNS (B richtig) umwickelt eine myelinisierende Schwann-Zelle im PNS immer exakt EIN einzelnes Internodium EINES Axons (1:1). Nur bei unmyelinisierten Fasern kann eine nicht-myelinisierende Schwann-Zelle mehrere dünne Axone bündeln (Remak-Bündel, D richtig). Mikroglia stammen mesodermal aus Dottersack-Vorläufern (C richtig).",
      "source_ref": "1.02 - Gliazellen (Anne von Philipsborn).pdf, S. 7"
    },
    {
      "id": 27,
      "module": "Inform",
      "topic": "Peripherer Nerv: Bindegewebshüllen & Blut-Nerven-Schranke",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Mittel",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zu den Bindegewebshüllen eines peripheren Nervs und zur Blut-Nerven-Schranke trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Das Epineurium bildet die äussere faserige Bindegewebshülle um den gesamten peripheren Nervenstamm."
        },
        {
          "key": "B",
          "text": "Das Perineurium umhüllt einzelne Nervenfaserbündel (Faszikel) und enthält epitheloide Zelllagen mit Tight Junctions."
        },
        {
          "key": "C",
          "text": "Das Endoneurium bildet als dicke, undurchlässige Epithelschicht mit Tight Junctions um den gesamten Nerv die Blut-Nerven-Schranke."
        },
        {
          "key": "D",
          "text": "Im Endoneurium umgibt lockeres, retikulinfaserreiches Bindegewebe die einzelnen Nervenfasern und endoneuralen Kapillaren."
        },
        {
          "key": "E",
          "text": "Die epitheloiden Zellen des Perineuriums tragen gemeinsam mit den Kapillarendothelien zur Barriere der Blut-Nerven-Schranke bei."
        }
      ],
      "correct": "C",
      "explanation": "Aussage C ist falsch: Das Endoneurium besteht aus lockerem Bindegewebe unmittelbar um die einzelnen Axone/Schwann-Zellen herum, besitzt aber keine Tight-Junction-Schranke. Die eigentliche bindegewebig-epitheloide Diffusionsbarriere um jedes Faszikel bildet das Perineurium (mit mehreren Schichten flacher Perineuralzellen und Tight Junctions; B und E richtig), während das Epineurium den gesamten Nerv nach aussen umschliesst (A richtig).",
      "source_ref": "1.03 - Ganglien und Nerven (Anne von Philipsborn).pdf, S. 11"
    },
    {
      "id": 28,
      "module": "Inform",
      "topic": "Aktionspotential: Absolute vs. relative Refraktärzeit",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Was ist die molekulare Hauptursache der absoluten Refraktärzeit unmittelbar nach einem neuronalen Aktionspotential, und welche funktionelle Konsequenz ergibt sich daraus für die Erregungsleitung entlang eines Axons?",
      "options": [
        {
          "key": "A",
          "text": "Die Inaktivierung der spannungsabhängigen Na+-Kanäle verhindert eine erneute Auslösung und sichert die unidirektionale Fortleitung des Aktionspotentials."
        },
        {
          "key": "B",
          "text": "Der vorübergehende Ausfall der Na+-K+-ATPase hebt den K+-Gradienten komplett auf, sodass die Schwelle nur stark erhöht erreichbar ist."
        },
        {
          "key": "C",
          "text": "Eine sofortige Öffnung von Cl−-Kanälen verhindert jede Depolarisation, erzwingt aber eine bidirektionale Ausbreitung zum Soma."
        },
        {
          "key": "D",
          "text": "Die vollständige Schliessung aller verzögerten K+-Kanäle depolarisiert die Membran dauerhaft auf +40 mV."
        },
        {
          "key": "E",
          "text": "Die Entleerung der präsynaptischen Ca2+-Speicher blockiert weitere Spitzenpotentiale am Axonhügel für 200 ms."
        }
      ],
      "correct": "A",
      "explanation": "Während der absoluten Refraktärzeit ist die Mehrheit der spannungsabhängigen Na+-Kanäle inaktiviert (Inaktivierungstor geschlossen; erst durch Repolarisation aufhebend) — selbst stärkste Reize lösen kein neues AP aus. Dadurch bleibt das gerade erregte Axonsegment refraktär, sodass sich das AP nur orthodrom (unidirektional) ausbreiten kann. In der anschliessenden relativen Refraktärzeit (hyperpolarisierender K+-Ausstrom) ist die Schwelle erhöht.",
      "source_ref": "2.03-2.04 - Aktionspotenzial (Michael Schmid).pdf, S. 29"
    },
    {
      "id": 29,
      "module": "Inform",
      "topic": "Glutamatrezeptoren: AMPA vs. NMDA (Koinzidenzdetektor)",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Warum fliesst beim Ruhemembranpotential (−65 mV) trotz Glutamat-Bindung durch den abgebildeten NMDA-Kanal zunächst kaum Strom, und wie wird diese Blockade gemäss Schema aufgehoben?",
      "options": [
        {
          "key": "A",
          "text": "NMDA-Kanäle sind rein metabotrope GPCRs und müssen erst über Adenylylzyklase phosphoryliert werden."
        },
        {
          "key": "B",
          "text": "NMDA-Kanäle werden bei −65 mV durch GABA gehemmt; erst ein Cl−-Einstrom öffnet die Pore für K+."
        },
        {
          "key": "C",
          "text": "AMPA-Rezeptoren blockieren NMDA-Kanäle über APV, bis eine hohe extrazelluläre K+-Menge erreicht ist."
        },
        {
          "key": "D",
          "text": "NMDA-Kanäle sind bei Ruhepotential durch Mg2+ blockiert; erst eine Depolarisation hebt diesen Block auf."
        },
        {
          "key": "E",
          "text": "Die NMDA-Pore wird bei Ruhepotential durch Tetrodotoxin blockiert und öffnet allein auf Glycin."
        }
      ],
      "correct": "D",
      "explanation": "Der ionotrope NMDA-Rezeptor fungiert als molekularer Koinzidenzdetektor: Er benötigt sowohl präsynaptisch freigesetztes Glutamat als auch eine gleichzeitige postsynaptische Depolarisation (vermittelt durch AMPA-Rezeptoren, blockierbar durch CNQX), um den spannungsabhängigen Mg2+-Block aus dem Kanal zu verdrängen. Geöffnet leitet NMDA neben Na+ auch Ca2+ (wichtig für synaptische Plastizität; selektiv hemmbar durch APV).",
      "source_ref": "2.09-2.10 - Neurotransmittersysteme (Michael Schmid).pdf, S. 9",
      "image": null,
      "image_caption": "Zusammenspiel von AMPA- und NMDA-Glutamatrezeptoren bei −65 mV und nach Depolarisation.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 420\" width=\"760\" height=\"420\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"418\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Zusammenspiel von AMPA- und NMDA-Glutamatrezeptoren</text>\n    <!-- Postsynaptic membrane -->\n    <rect x=\"44\" y=\"185\" width=\"672\" height=\"30\" rx=\"6\" fill=\"#E8E3D8\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/>\n    <text x=\"54\" y=\"74\" font-size=\"12\" font-weight=\"700\" fill=\"#5E5D57\">Synaptischer Spalt (Glutamat freigesetzt)</text>\n    <text x=\"54\" y=\"316\" font-size=\"12\" font-weight=\"700\" fill=\"#5E5D57\">Postsynaptisches Zytosol</text>\n\n    <!-- Left: AMPA Receptor -->\n    <rect x=\"115\" y=\"152\" width=\"120\" height=\"96\" rx=\"12\" fill=\"#EAF3ED\" stroke=\"#348753\" stroke-width=\"2.4\"/>\n    <rect x=\"163\" y=\"152\" width=\"24\" height=\"96\" fill=\"#FFFFFF\" stroke=\"#348753\" stroke-width=\"1.5\"/>\n    <text x=\"175\" y=\"102\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#348753\">AMPA-Rezeptor</text>\n    <text x=\"175\" y=\"120\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">Blockiert durch CNQX</text>\n    <circle cx=\"128\" cy=\"144\" r=\"9\" fill=\"#B87A1E\"/>\n    <text x=\"128\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">Glu</text>\n    <line x1=\"175\" y1=\"120\" x2=\"175\" y2=\"275\" stroke=\"#348753\" stroke-width=\"2.8\" marker-end=\"url(#arr-green)\"/>\n    <text x=\"175\" y=\"294\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#348753\">Na⁺-Einstrom → Depolarisation</text>\n\n    <!-- Middle: NMDA at resting potential (-65 mV) -->\n    <rect x=\"325\" y=\"152\" width=\"130\" height=\"96\" rx=\"12\" fill=\"#FBEAEA\" stroke=\"#B83B3B\" stroke-width=\"2.4\"/>\n    <rect x=\"378\" y=\"152\" width=\"24\" height=\"96\" fill=\"#FFFFFF\" stroke=\"#B83B3B\" stroke-width=\"1.5\"/>\n    <text x=\"390\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#B83B3B\">NMDA bei −65 mV</text>\n    <text x=\"390\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">Glutamat gebunden</text>\n    <circle cx=\"348\" cy=\"144\" r=\"9\" fill=\"#B87A1E\"/>\n    <text x=\"348\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">Glu</text>\n    <circle cx=\"390\" cy=\"198\" r=\"13\" fill=\"#B83B3B\"/>\n    <text x=\"390\" y=\"202\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">Mg²⁺</text>\n    <text x=\"390\" y=\"274\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">Pore durch Mg²⁺ blockiert!</text>\n    <text x=\"390\" y=\"292\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Kaum Ionenfluss</text>\n\n    <!-- Right: NMDA depolarized -->\n    <rect x=\"540\" y=\"152\" width=\"135\" height=\"96\" rx=\"12\" fill=\"#EDF3F9\" stroke=\"#2E5A88\" stroke-width=\"2.4\"/>\n    <rect x=\"595\" y=\"152\" width=\"24\" height=\"96\" fill=\"#FFFFFF\" stroke=\"#2E5A88\" stroke-width=\"1.5\"/>\n    <text x=\"607\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#2E5A88\">NMDA depolarisiert</text>\n    <text x=\"607\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">Blockiert durch APV</text>\n    <circle cx=\"562\" cy=\"144\" r=\"9\" fill=\"#B87A1E\"/>\n    <text x=\"562\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">Glu</text>\n    <!-- Mg2+ pushed out -->\n    <circle cx=\"645\" cy=\"154\" r=\"10\" fill=\"#B83B3B\"/>\n    <text x=\"645\" y=\"158\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#FFFFFF\">Mg²⁺</text>\n    <line x1=\"622\" y1=\"184\" x2=\"638\" y2=\"164\" stroke=\"#B83B3B\" stroke-width=\"2\" marker-end=\"url(#arr-red)\"/>\n    <!-- Ca2+ & Na+ entry -->\n    <line x1=\"607\" y1=\"142\" x2=\"607\" y2=\"275\" stroke=\"#2E5A88\" stroke-width=\"2.8\" marker-end=\"url(#arr-blue)\"/>\n    <text x=\"607\" y=\"294\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E5A88\">Ca²⁺ &amp; Na⁺ Einstrom</text>\n\n    <!-- Bottom explanation bar -->\n    <rect x=\"60\" y=\"330\" width=\"640\" height=\"58\" rx=\"8\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <text x=\"380\" y=\"354\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Koinzidenzdetektor: Glutamat-Bindung + postsynaptische Depolarisation nötig</text>\n    <text x=\"380\" y=\"374\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">→ Depolarisation durch AMPA stösst Mg²⁺ aus der NMDA-Pore und öffnet den Ca²⁺-Einstrom</text></svg>"
    },
    {
      "id": 30,
      "module": "Haut",
      "topic": "Epidermale Barriere: Cornified Envelope & Odland-Körperchen",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche beiden Prozesse tragen im Übergang vom Stratum granulosum zum Stratum corneum entscheidend zur mechanischen Festigkeit und zur Wasserpermeabilitätsbarriere der Epidermis bei?",
      "options": [
        {
          "key": "A",
          "text": "Sekretion von Typ-II-Kollagen und Hyaluronsäure durch Melanozyten zur Quervernetzung der Desmosomen"
        },
        {
          "key": "B",
          "text": "Kontinuierliche mitotische Teilung reifer Korneozyten im Stratum corneum unter Abgabe von Mukus"
        },
        {
          "key": "C",
          "text": "Vernetzung von Loricrin/Involucrin am Zellmantel und Lipid-Exozytose aus Odland-Körperchen"
        },
        {
          "key": "D",
          "text": "Auflösung sämtlicher Keratinfilamente durch Proteasen sowie Einlagerung von Chondroitinsulfat"
        },
        {
          "key": "E",
          "text": "Apokrine Abschnürung von Melanosomen in die Kapillarschlingen der dermalen Papillen"
        }
      ],
      "correct": "C",
      "explanation": "Im Stratum granulosum synthetisieren Keratinozyten u. a. Involucrin und Loricrin, die quervernetzt den widerstandsfähigen „cornified envelope“ (Verhornungsmantel) bilden. Gleichzeitig geben lamelläre Körperchen (Odland-Körperchen / Keratinosomen) durch Exozytose Lipide (Ceramide, Cholesterin, freie Fettsäuren) in den Interzellularraum zwischen Stratum granulosum und Stratum corneum ab → effektive Wasserbarriere.",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 20"
    },
    {
      "id": 31,
      "module": "Haut",
      "topic": "Haarfollikel: Blutversorgung, Stammzellen & Haarzyklus",
      "type": "A",
      "subtype": "A-neg",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussage zum Aufbau und Zyklus des menschlichen Haarfollikels trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Während der Anagenphase (Wachstumsphase, ca. 2–6 Jahre beim Kopfhaar) teilen sich Matrixzellen am Haarbulbus aktiv."
        },
        {
          "key": "B",
          "text": "Auf die kurze Katagenphase (Rückbildung, ca. 2–3 Wochen) folgt die Telogenphase (Ruhephase, ca. 2–4 Monate)."
        },
        {
          "key": "C",
          "text": "In der Wulstregion („Bulge“) unterhalb der Talgdrüsenmündung liegen pluripotente epitheliale Stammzellen des Haarfollikels."
        },
        {
          "key": "D",
          "text": "Der M. arrector pili besteht aus glatter Muskulatur und setzt unterhalb der Talgdrüse am Bindegewebe des Follikels an."
        },
        {
          "key": "E",
          "text": "Kapillarschlingen zur Ernährung des Haares verlaufen bis in den freien Haarschaft (Tige) oberhalb der Epidermis."
        }
      ],
      "correct": "E",
      "explanation": "Aussage E ist falsch: Blutgefässe befinden sich in der gefässreichen dermalen Haarpapille an der Basis des Haarbulbus (sowie im peribulbären Bindegewebe), jedoch NIEMALS im verhornten, abgestorbenen freien Haarschaft (Tige/Stamm). Alle Angaben zu den Phasen des Haarzyklus (Anagen/Katagen/Telogen, A–B), zu den Stammzellen in der Bulge-Region (C) und zum M. arrector pili (D) treffen zu.",
      "source_ref": "1.01-1.06 - Peau-Haut II.pdf, S. 16"
    },
    {
      "id": 32,
      "module": "Haut",
      "topic": "Melanogenese, Albinismus & epidermale Tumoren",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Klinik & Pathophysiologie",
      "stem": "Welche Aussage beschreibt den Unterschied zwischen Okulokutanem Albinismus und kutanen Neoplasien (Basalzellkarzinom vs. malignes Melanom) histopathologisch korrekt?",
      "options": [
        {
          "key": "A",
          "text": "Beim Albinismus fehlen Melanozyten im Stratum basale ganz, da sie nie aus dem Neuralrohr auswandern."
        },
        {
          "key": "B",
          "text": "Beim Albinismus ist die Melanozytenzahl normal bei defekter Melaninsynthese; Basalzellkarzinome (~90 % der Hauttumoren) metastasieren selten."
        },
        {
          "key": "C",
          "text": "Das Basalzellkarzinom entsteht aus dermalen Melanozyten und besitzt die höchste Metastasierungsrate."
        },
        {
          "key": "D",
          "text": "Ein Melanozyt im Stratum basale versorgt durch Phagozytose maximal 1–2 basale Keratinozyten mit Pigment."
        },
        {
          "key": "E",
          "text": "Das maligne Melanom geht von apokrinen Myoepithelzellen aus und stellt über 90 % aller Hauttumoren."
        }
      ],
      "correct": "B",
      "explanation": "Beim Albinismus liegt eine normale Anzahl von Melanozyten (in der epidermal-melaninen Einheit, ~1:36 Keratinozyten, D falsch) vor, aber durch einen Enzymdefekt (meist Tyrosinase) kann kein funktionelles Melanin gebildet werden. Das Basalzellkarzinom entstammt Keratinozyten der Basalschicht/Follikel, stellt ~90 % aller Hauttumoren in der Schweiz und wächst lokal invasiv bei sehr seltener Metastasierung — während das von Melanozyten ausgehende maligne Melanom früh metastasiert (B richtig).",
      "source_ref": "1.01-1.06 - Peau-Haut II.pdf, S. 28"
    },
    {
      "id": 33,
      "module": "SystemPhysiologie",
      "topic": "Feedback-Systeme: Positives Feedback & RAAS",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Welche Aussagen zu physiologischen Regelkreisen (positives Feedback und Renin-Angiotensin-Aldosteron-System) sind richtig?",
      "statements": [
        {
          "key": "A",
          "text": "Beim Ferguson-Reflex während der Geburt verstärkt die Dehnung der Zervix reflektorisch die Oxytocin-Ausschüttung, was Uteruskontraktionen weiter intensiviert (positives Feedback).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Positive Feedback-Schleifen stabilisieren den arteriellen Blutdruck dauerhaft um einen konstanten Ruhe-Sollwert, indem sie jede Abweichung sofort dämpfen.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Angiotensin-Converting-Enzyme (ACE) spaltet Angiotensin I zu Angiotensin II, welches über AT1-Rezeptoren eine Vasokonstriktion vermittelt.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Angiotensin II stimuliert die Sekretion von Aldosteron aus der Nebennierenrinde, wodurch die renale Na+- und Wasserretention zunimmt.",
          "correct": true
        }
      ],
      "explanation": "A, C und D sind richtig (3/4): Oxytocin beim Geburtsvorgang ist das Lehrbuchbeispiel für positives Feedback (A richtig), während Homöostase-Sollwerte wie der Blutdruck durch negatives Feedback stabilisiert werden (B falsch). ACE bildet Angiotensin II (Vasokonstriktion via AT1-Rezeptor, C richtig), das die Aldosteron-Sekretion zur Na+-Retention steigert (D richtig).",
      "source_ref": "1.01-1.02 - Einführung der Humanen Physiologie (Zhihong Yang).pdf, S. 26"
    },
    {
      "id": 34,
      "module": "SystemPhysiologie",
      "topic": "Niere: Gegenstrommultiplikation & Urinkonzentrierung",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Welche Aussagen zum Gegenstromprinzip in der Henle-Schleife und zur Urinkonzentrierung in der menschlichen Niere treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Der absteigende dünne Schenkel der Henle-Schleife (DTL) ist über Aquaporin-1 (AQP1) gut wasserpermeabel, sodass Wasser dem osmotischen Gradienten ins Nierenmark folgt.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Der dicke aufsteigende Schenkel (TAL) besitzt besonders viele luminale AQP2-Wasserkanäle und scheidet daher den Grossteil des freien Wassers passiv ins Mark aus.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Bei maximaler Vasopressin-Wirkung (ADH) kann die Osmolalität des Endurins bis etwa 1200 mOsm/kg ansteigen.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Ohne Vasopressin (ADH) werden vermehrt AQP2-Kanäle in die apikale Membran des Sammelrohrs eingebaut, wodurch nur ein kleines Volumen hochkonzentrierten Urins entsteht.",
          "correct": false
        }
      ],
      "explanation": "A und C sind richtig (2/4): Der absteigende Schenkel (DTL) ist via AQP1 wasserpermeabel (A richtig), während der dicke aufsteigende Schenkel (TAL) praktisch wasserimpermeabel ist und NaCl aktiv über NKCC2 ohne Wassernachstrom transportiert (B falsch). Bei hohem ADH steigt die Urinosmolalität auf bis zu ~1200 mOsm/kg (C richtig); ohne ADH fehlen apikale AQP2-Kanäle und es entsteht verdünnter Urin (~50 mOsm/kg; D falsch).",
      "source_ref": "4.05-4.06 - Système rénal 3 (David Hoogewijs).pdf, S. 11",
      "image": null,
      "image_caption": "Gegenstrommultiplikation in der Henle-Schleife (DTL, TAL) und ADH-Wirkung im Sammelrohr.",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 420\" width=\"760\" height=\"420\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"418\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Gegenstrommultiplikation in der Henle-Schleife und ADH-Wirkung im Sammelrohr</text>\n    <!-- Cortex / Medulla bands -->\n    <rect x=\"44\" y=\"64\" width=\"672\" height=\"104\" fill=\"#FAF8F4\" stroke=\"#CEC8BA\"/>\n    <rect x=\"44\" y=\"168\" width=\"672\" height=\"225\" fill=\"#F2EFE7\" stroke=\"#CEC8BA\"/>\n    <text x=\"54\" y=\"88\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Nierenrinde</text>\n    <text x=\"54\" y=\"104\" font-size=\"11\" fill=\"#5E5D57\">(~300 mOsm/kg)</text>\n    <text x=\"54\" y=\"188\" font-size=\"12\" font-weight=\"700\" fill=\"#1A1A19\">Nierenmark</text>\n    <text x=\"54\" y=\"204\" font-size=\"11\" fill=\"#5E5D57\">(300 → 1200 mOsm)</text>\n\n    <!-- Henle loop U-shape -->\n    <path d=\"M 190,105 L 190,315 Q 190,362 245,362 Q 300,362 300,315 L 300,105 L 515,105 L 515,355\"\n          fill=\"none\" stroke=\"#2E5A88\" stroke-width=\"24\" stroke-linecap=\"round\" opacity=\"0.22\"/>\n    <path d=\"M 190,105 L 190,315 Q 190,362 245,362 Q 300,362 300,315 L 300,105\"\n          fill=\"none\" stroke=\"#2E5A88\" stroke-width=\"2.5\"/>\n    <line x1=\"515\" y1=\"105\" x2=\"515\" y2=\"355\" stroke=\"#348753\" stroke-width=\"2.5\"/>\n\n    <!-- DTL -->\n    <text x=\"115\" y=\"232\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#2E5A88\">Absteigend (DTL)</text>\n    <text x=\"115\" y=\"248\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">AQP1: H₂O raus</text>\n    <line x1=\"178\" y1=\"238\" x2=\"152\" y2=\"238\" stroke=\"#2E5A88\" stroke-width=\"2.2\" marker-end=\"url(#arr-blue)\"/>\n    <text x=\"245\" y=\"344\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2E5A88\">~1200 mOsm/kg</text>\n\n    <!-- TAL -->\n    <text x=\"398\" y=\"220\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">Aufsteigend (TAL)</text>\n    <text x=\"398\" y=\"236\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">H₂O-impermeabel</text>\n    <text x=\"398\" y=\"252\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">NKCC2: NaCl raus</text>\n    <line x1=\"312\" y1=\"232\" x2=\"342\" y2=\"232\" stroke=\"#B83B3B\" stroke-width=\"2.2\" marker-end=\"url(#arr-red)\"/>\n    <text x=\"315\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">~100 mOsm/kg (hypoton)</text>\n\n    <!-- Collecting duct -->\n    <text x=\"615\" y=\"138\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#348753\">Sammelrohr</text>\n    <text x=\"622\" y=\"220\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">Mit ADH: AQP2 offen</text>\n    <line x1=\"528\" y1=\"226\" x2=\"564\" y2=\"226\" stroke=\"#348753\" stroke-width=\"2.2\" marker-end=\"url(#arr-green)\"/>\n    <text x=\"622\" y=\"244\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1A1A19\">→ Endharn ~1200 mOsm/kg</text>\n    <text x=\"622\" y=\"294\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">Ohne ADH: AQP2 fehlen</text>\n    <text x=\"622\" y=\"310\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5E5D57\">→ Endharn ~50 mOsm/kg</text></svg>"
    },
    {
      "id": 35,
      "module": "SystemPhysiologie",
      "topic": "Verdauung: Kopfdarm, Speichel & exokrines Pankreas",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Mechanismus & Transfer",
      "stem": "Welche Aussagen zu den Funktionen des Kopfdarms (Mundhöhle/Speicheldrüsen) und des exokrinen Pankreas im Duodenum treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Speichel dient dem Anfeuchten des Nahrungsbolus für den Schluckakt und enthält sowohl antimikrobielle Moleküle als auch α-Amylase zur ersten Stärkespaltung.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Die quantitative Resorption von Aminosäuren, Monosacchariden und Fettsäuren findet physiologischerweise überwiegend bereits im Kopfdarm statt.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Der exokrine Pankreassaft ist stark salzsauer (pH ~1.5), um die Aktivität der Magen-Pepsine bis ins Ileum aufrechtzuerhalten.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Das exokrine Pankreas sezerniert Verdauungsenzyme direkt als voll aktive Endopeptidasen über gap junctions in die Blutbahn ab.",
          "correct": false
        }
      ],
      "explanation": "Nur A ist richtig (1/4): Im Kopfdarm erfolgt die Befeuchtung des Bolus inklusive antimikrobieller Faktoren und α-Amylase (A richtig). Die Resorption findet erst im Dünndarm statt (B falsch). Der Pankreassaft ist Bicarbonat-reich (alkalisch) zur Neutralisation des Magenchymus (C falsch) und wird über den Ausführungsgang ins Duodenum (nicht ins Blut) oft als inaktive Zymogene (z. B. Trypsinogen) sezerniert (D falsch).",
      "source_ref": "5.01-5.02 - Sytème digestif (Yann Ravussin).pdf, S. 55"
    },
    {
      "id": 36,
      "module": "SystemPhysiologie",
      "topic": "Endokrinologie: Rezeptorklassen, Trägerproteine & Schilddrüsenachse",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Klinik & Pathophysiologie",
      "stem": "Welche Aussagen zu Hormonrezeptoren, Plasmaproteinbindung und endokriner Diagnostik treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Der Insulinrezeptor gehört zur Klasse der Rezeptor-Tyrosinkinasen auf der Zelloberfläche.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Östrogene können die hepatische Synthese von Bindungsproteinen (z. B. TBG, SHBG, CBG) erhöhen, was die Gesamthormonkonzentration im Blut ansteigen lässt, obwohl die freie biologisch aktive Fraktion konstant bleibt.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Bei Hormonen mit sehr kurzer Halbwertszeit (z. B. Katecholamine, Minuten) spiegelt ein einzelner Basalwert stets den chronischen Hormonstatus über mehrere Wochen wider.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Antagonisten binden nicht an den Hormonrezeptor, sondern erhöhen stets die endogene Hormonsynthese direkt durch Bindung an DNA-Promotoren.",
          "correct": false
        }
      ],
      "explanation": "A und B sind richtig (2/4): Insulin wirkt über Rezeptor-Tyrosinkinasen (A). Erhöhte Trägerproteine durch Östrogene steigern die Gesamtkonzentration bei unverändertem freiem Hormon (B). Kurze Halbwertszeiten bilden nur eine Momentaufnahme ab (C falsch), und Antagonisten binden kompetitiv oder allosterisch an den Rezeptor und blockieren dessen Aktivierung (D falsch).",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 134"
    },
    {
      "id": 37,
      "module": "SystemPhysiologie",
      "topic": "Neuroanatomie: Schnittebenen & Gehirnabschnitte",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche Aussagen zu anatomischen Schnittebenen des Gehirns und der Organisation der Hauptabschnitte sind zutreffend?",
      "statements": [
        {
          "key": "A",
          "text": "Ein Koronalschnitt (Frontalschnitt) teilt das Gehirn in eine rostrale (anteriore) und eine kaudale (posteriore) Hälfte.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Ein Sagittalschnitt verläuft senkrecht und teilt das Gehirn in einen linken und einen rechten Teil.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Das Diencephalon (Zwischenhirn) umschliesst als wichtigste Komponenten den Thalamus und den Hypothalamus.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Beim aufrecht stehenden Menschen knickt die anatomische Bezugsachse (Neuraxis) zwischen Rückenmark/Hirnstamm und Vorderhirn nicht ab, sondern bleibt exakt linear.",
          "correct": false
        }
      ],
      "explanation": "A, B und C sind richtig (3/4): Die drei orthogonalen Schnittebenen sind Koronal (rostral/kaudal), Sagittal (links/rechts) und Horizontal (dorsal/ventral) (A, B). Das Prosencephalon gliedert sich in Telencephalon und Diencephalon (Thalamus + Hypothalamus, C). Aufgrund des aufrechten Gangs beim Menschen knickt die Neuraxis am Übergang vom Hirnstamm zum Vorderhirn ab, wodurch sich die Richtungsbegriffe dorsal/ventral vs. rostral/kaudal drehen (D falsch).",
      "source_ref": "8.03-8.04 - Neurophysiologie_part2 (Michael Schmid).pdf, S. 10"
    },
    {
      "id": 38,
      "module": "Lokom",
      "topic": "Retikuläres & straffes Bindegewebe",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche Aussagen treffen auf das retikuläre Bindegewebe und straffe Bindegewebstypen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Retikuläres Bindegewebe bildet das dreidimensionale Stroma hämatopoetischer (Knochenmark) und lymphatischer Organe (Lymphknoten, Milz).",
          "correct": true
        },
        {
          "key": "B",
          "text": "In Sehnen und Bändern liegen die Kollagen-Typ-I-Faserbündel parallel ausgerichtet (straffes parallelfaseriges Bindegewebe), um Zugkräfte in einer Hauptrichtung aufzunehmen.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Im Stratum reticulare der Dermis verlaufen alle Kollagenfasern ausschliesslich streng parallel in einer einzigen Ebene, damit keine Scherkräfte auftreten.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Elastisches Bindegewebe besteht ausschliesslich aus Retikulinfasern ohne Elastin und kommt im Körper nur im Knochenmark vor.",
          "correct": false
        }
      ],
      "explanation": "A und B sind richtig (2/4): Retikuläres BG (Kollagen III) bildet das Stroma lymphatischer und hämatopoetischer Organe (A), Sehnen/Bänder besitzen straffes parallelfaseriges BG (B). Im Stratum reticulare der Dermis liegt dagegen straffes geflechtartiges (nicht-paralleles) BG für multidirektionale Zugfestigkeit vor (C falsch), und elastisches BG (Aorta, Ligg. flava) enthält zahlreiche elastische Fasern/Lamellen (D falsch).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 3"
    },
    {
      "id": 39,
      "module": "Lokom",
      "topic": "Mesenchymzellen, Fibroblasten & Myofibroblasten",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Klinik & Pathophysiologie",
      "stem": "Welche Aussagen über Bindegewebszellen (Mesenchymzellen, Fibroblasten und Myofibroblasten) treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Myofibroblasten werden bei Gewebeverletzungen aktiviert und besitzen kontraktile Aktinfilamente (α-SMA) zum Zusammenziehen der Wundränder.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Aktive Fibroblasten zeichnen sich elektronenmikroskopisch durch ein stark ausgebildetes raues ER und einen euchromatinreichen Zellkern aus.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Embryonale Mesenchymzellen sind pluripotente Vorläuferzellen, aus denen u. a. Fibroblasten, Chondroblasten und Osteoblasten hervorgehen.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Alle Bindegewebsarten weisen definitionsgemäss eine extrem hohe Zelldichte ohne Extrazellulärmatrix und stets reichlich Kollagen Typ II auf.",
          "correct": false
        }
      ],
      "explanation": "A, B und C sind richtig (3/4): Myofibroblasten vereinen Eigenschaften von Fibroblasten und glatten Muskelzellen bei der Wundheilung/Fibrose (A). Synthetisch aktive Fibroblasten haben viel rER und einen hellen Euchromatin-Kern (B). Mesenchymzellen bilden den embryonalen Ursprung der Binde- und Stützgewebe (C). Umgekehrt ist Bindegewebe durch reichliche EZM und meist lockere Zellverteilung charakterisiert; Kollagen II ist typisch für Knorpel (D falsch).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 23"
    },
    {
      "id": 40,
      "module": "Lokom",
      "topic": "Knochenresorption, Osteoid & Knochenarten",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Welche Aussagen zur Knochenmatrix, zur Knochenresorption und zu den Knochenarten sind richtig?",
      "statements": [
        {
          "key": "A",
          "text": "Osteoklasten erzeugen in der abgedichteten Resorptionszone (Howship-Lakune) ein saures Milieu um pH 4.5, um das Hydroxylapatit zu lösen, bevor proteolytische Enzyme den organischen Anteil abbauen.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Geflechtknochen (Faserknochen / woven bone) besitzt regellos verflochtene Kollagenfibrillen, entsteht schnell bei Embryonalentwicklung sowie Frakturheilung und wird später zu Lamellenknochen umgebaut.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Das von Osteoblasten sezernierte, noch unverkalkte Osteoid besteht überwiegend aus Kollagen Typ I und nicht-kollagenen Matrixproteinen.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Parathormon (PTH) aus der Nebenschilddrüse steigert langfristig den Blutkalziumspiegel durch Aktivierung der Knochenresorption, während Calcitonin aus der Schilddrüse gegensinnig hypokalzämisch wirkt.",
          "correct": true
        }
      ],
      "explanation": "Alle vier Aussagen (A, B, C, D) sind richtig (4/4): Osteoklasten säuern die Howship-Lakune auf pH ~4.5 an (Auflösung der Kalziumphosphat-Kristalle) und sezernieren Hydrolasen/Kathepsine für die organische Matrix (A). Geflechtknochen entsteht rasch mit ungeordneten Fasern und geringerer Belastbarkeit (B). Osteoid besteht primär aus Kollagen Typ I vor der Mineralisation (C). PTH wirkt hyperkalzämisch, Calcitonin hypokalzämisch (D).",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 15"
    },
    {
      "id": 41,
      "module": "Lokom",
      "topic": "Erregungs-Kontraktions-Kopplung: Triaden vs. Diaden",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Welche Aussagen zum Vergleich der T-Tubuli und des sarkoplasmatischen Retikulums (SR) zwischen Skelett- und Herzmuskulatur treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Im Skelettmuskel bilden ein T-Tubulus und zwei angrenzende Terminalzisternen des SR am A/I-Übergang jeweils eine Triade.",
          "correct": true
        },
        {
          "key": "B",
          "text": "In Herzmuskelzellen liegen die T-Tubuli meist auf Höhe der Z-Scheiben und bilden mit jeweils nur einer SR-Zisterne eine Diade.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Im Skelettmuskel erfordert die Kontraktionsauslösung zwingend einen grossen extrazellulären Ca2+-Einstrom über L-Typ-Kanäle als direkten Auslöser, weil DHPR und RyR1 räumlich getrennt sind.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Im Herzmuskel löst ein kleiner Ca2+-Einstrom durch spannungsabhängige Ca2+-Kanäle eine Ca2+-induzierte Ca2+-Freisetzung (CICR) aus dem SR aus.",
          "correct": true
        }
      ],
      "explanation": "A, B und D sind richtig (3/4): Im Skelettmuskel befinden sich Triaden am Übergang A-/I-Bande, wobei der Dihydropyridinrezeptor (DHPR) mechanisch an RyR1 gekoppelt ist — Skelettmuskel kann daher kurzfristig auch ohne extrazelluläres Ca2+ kontrahieren (C falsch!). Im Herzmuskel bilden T-Tubuli an den Z-Scheiben Diaden mit dem SR (B), und es greift die Ca2+-induzierte Ca2+-Freisetzung (CICR, D).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil2 (Elise Wattendorf).pdf, S. 51"
    },
    {
      "id": 42,
      "module": "Lokom",
      "topic": "Regeneration und Wachstum von Muskelgewebe",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche Aussagen zur Wachstums- und Regenerationsfähigkeit der drei Muskelgewebstypen treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Nach einem Myokardinfarkt teilen sich überlebende Kardiomyozyten rasch und ersetzen das nekrotische Gewebe vollständig durch neuen funktionellen Herzmuskel.",
          "correct": false
        },
        {
          "key": "B",
          "text": "Zwischen dem Sarkolemm und der Basallamina der Skelettmuskelfasern liegen einkernige Satellitenzellen (Myosatellitocytes), die bei Verletzung regenerativ aktiviert werden.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Glatte Muskelzellen besitzen im Erwachsenenalter überhaupt keine Mitosefähigkeit und regenerieren ausschliesslich über eingewanderte Satellitenzellen.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Ausgewachsene Skelettmuskelfasern enthalten jeweils genau einen einzigen zentral gelegenen Zellkern neben den Glanzstreifen.",
          "correct": false
        }
      ],
      "explanation": "Nur B ist richtig (1/4): Skelettmuskel besitzt adulte Stammzellen (Satellitenzellen zwischen Sarkolemm und Basalmembran, B). Herzmuskelzellen regenerieren praktisch nicht — Nekrosen vernarben bindegewebig (A falsch). Glatte Muskelzellen zeigen dagegen die höchste Mitose- und Regenerationsfähigkeit aller Muskeltypen ohne Satellitenzellen (C falsch). Skelettmuskelfasern sind vielkernige Synzytien mit peripheren Kernen und ohne Glanzstreifen (D falsch).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 46"
    },
    {
      "id": 43,
      "module": "Zelle",
      "topic": "Mikroskopische Verfahren: TEM, SEM & Fluoreszenz",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche Aussagen zu verschiedenen mikroskopischen Untersuchungsmethoden in der Zellbiologie und Histologie sind zutreffend?",
      "statements": [
        {
          "key": "A",
          "text": "Die Transmissionselektronenmikroskopie (TEM) durchstrahlt ultradünne Schnitte und macht intrazelluläre Ultrastrukturen wie Mitochondrien-Cristae oder Synapsenvesikel sichtbar.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Die Rasterelektronenmikroskopie (SEM) durchleuchtet ungefärbte lebende Zellen im Phasenkontrast von innen heraus ohne Metallbeschichtung.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Die Fluoreszenz- und Konfokalmikroskopie erlauben den spezifischen Nachweis definierter Proteine mithilfe fluoreszenzmarkierter Antikörper oder GFP.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Elektronenmikroskopische Verfahren (TEM und SEM) können routinemässig zur Langzeit-Beobachtung lebender unfixierter menschlicher Zellen in Kultur eingesetzt werden.",
          "correct": false
        }
      ],
      "explanation": "A und C sind richtig (2/4): TEM untersucht fixierte Ultradünnschnitte (~nm-Auflösung, A), und Fluoreszenz-/Konfokalmikroskopie lokalisieren spezifische Zielmoleküle (C). SEM rastert eine metallbeschichtete Oberfläche im Vakuum ab (B falsch), und beide EM-Verfahren sind mit lebenden Zellen unvereinbar (D falsch).",
      "source_ref": "2.01-2.02 - Méthodes en histologie (Franck Girard).pdf, S. 3"
    },
    {
      "id": 44,
      "module": "Zelle",
      "topic": "Exokrine Drüsen: Seröse vs. muköse Endstücke & Myoepithel",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche Aussagen treffen auf die Unterscheidung von serösen und mukösen Drüsenendstücken sowie auf Myoepithelzellen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Seröse Endstücke (Azini) besitzen enge Lumina, einen runden Zellkern im basalen bis mittleren Zytoplasmadrittel und ein stark basophiles/proteinreiches Zytoplasma.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Muköse Drüsenzellen erscheinen im Standard-HE-Schnitt hell bis schaumig und weisen einen plattgedrückten, direkt an die Zellbasis verdrängten Zellkern auf.",
          "correct": true
        },
        {
          "key": "C",
          "text": "In gemischten Speicheldrüsen (z. B. Gl. submandibularis) sitzen seröse Zellen häufig als sogenannte von-Ebner-Halbmonde (Gianuzzi) kappenförmig aussen auf mukösen Tubuli.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Myoepithelzellen liegen ausserhalb der Basallamina im umgebenden lockeren Bindegewebe und zählen funktionell zu den Fibroblasten.",
          "correct": false
        }
      ],
      "explanation": "A, B und C sind richtig (3/4): Seröse Drüsen produzieren dünnflüssiges, enzymreiches Sekret (viel rER → runder Kern, enges Lumen, A), während muköse Drüsen zähe Muzine speichern (helles Zytoplasma, flacher basaler Kern, B). Mischdrüsen bilden seröse Halbmonde um muköse Tubuli (C). Myoepithelzellen liegen dagegen INNERHALB der Basallamina (epitheliale Herkunft zwischen Sekretzelle und Basallamina), nicht im Bindegewebe (D falsch).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe II (Franck Girard).pdf, S. 19"
    },
    {
      "id": 45,
      "module": "Zelle",
      "topic": "Osmolarität, Tonizität & Volumenregulation (TP)",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Welche Aussagen zur Wirkung verschiedener Lösungen auf das Volumen menschlicher Erythrozyten (intrazelluläre Osmolalität ≈ 290 mOsm/kg) treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Eine wässrige Lösung mit 200 mmol/L NaCl besitzt eine theoretische Osmolarität von ca. 400 mOsm/L, wirkt hyperton und führt zur osmotischen Schrumpfung der Erythrozyten.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Eine reine 300 mmol/L Harnstoff-Lösung verhindert dauerhaft jede Hämolyse, weil Harnstoff durch seine Grösse die Erythrozytenmembran überhaupt nicht passieren kann.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Bei einer Patientin mit hereditärer Sphärozytose (kugelförmige Erythrozyten mit reduziertem Oberflächen-zu-Volumen-Verhältnis) tritt in leicht hypotonen NaCl-Lösungen früher Hämolyse auf als bei Gesunden (verminderte osmotische Resistenz).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Zur akuten Volumensubstitution nach schwerem Blutverlust ist reines destilliertes Wasser die isotonische Standardlösung der Wahl.",
          "correct": false
        }
      ],
      "explanation": "A und C sind richtig (2/4): 200 mmol/L NaCl dissoziiert in ~400 mOsm/L nicht-permeabler Ionen → stark hyperton → Zellschrumpfung (A). 300 mmol/L Harnstoff ist zwar isoosmolar (~300 mOsm/L), aber funktionell hypoton, weil Harnstoff rasch in den Erythrozyten permeiert und Wasser nachzieht → Hämolyse (B falsch). Kugelzellen (Sphärozytose) platzen in leicht hypotonem NaCl früher (C richtig). Destilliertes Wasser löst schwere Hämolyse aus (D falsch).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 35"
    },
    {
      "id": 46,
      "module": "Zelle",
      "topic": "Membrantransporter: Primär vs. sekundär aktiv & passiv",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Mechanismus & Transfer",
      "stem": "Welche Aussagen zur Klassifikation und Energetik zellulärer Membrantransporter treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Die sarkoplasmatische Ca2+-ATPase (SERCA) ist eine primär aktive Pumpe, die unter direkter ATP-Hydrolyse Ca2+ zurück ins Lumen des SR pumpt.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Der Na+/Ca2+-Austauscher (NCX) nutzt als sekundär aktiver Antiporter den einwärtsgerichteten Na+-Gradienten zum Ca2+-Export aus der Zelle.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Aquaporine sind wasserleitende Kanäle, deren Netto-Wassertransport direkt von der Spaltung eines ATP-Moleküls pro Wassermolekül abhängt.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Der SGLT2-Kotransporter in der Niere transportiert Glukose als sekundär aktiver Symporter gemeinsam mit Na+ gegen den Glukosegradienten.",
          "correct": true
        }
      ],
      "explanation": "A, B und D sind richtig (3/4): SERCA arbeitet primär aktiv mittels ATP (A). NCX nutzt sekundär aktiv den von der Na+-K+-ATPase erzeugten Na+-Gradienten im Antiport (B). SGLT2 koppelt Na+-Einstrom an den Glukose-Import im Symport (D). Aquaporine sind hingegen rein passive Porenkanäle, die Wasser ausschliesslich entlang eines osmotischen Gradienten ohne ATP leiten (C falsch).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 20"
    },
    {
      "id": 47,
      "module": "Inform",
      "topic": "Postsynaptische Hemmung: IPSP, Shunting Inhibition & Summation",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Mechanismus & Transfer",
      "stem": "Welche Aussagen über inhibitorische Synapsen, Shunting Inhibition und synaptische Integration treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "An einem ionotropen GABAA- oder Glycin-Rezeptor führt die Öffnung von Cl−-Kanälen in der Regel zu einem Cl−-Einstrom und damit zu einer Hyperpolarisation (IPSP).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Bei der Shunting Inhibition (Kurzschlusshemmung) nahe dem Soma verringern geöffnete Cl−-Kanäle lokal den Membranwiderstand, sodass ein von Dendriten ankommendes EPSP kurzgeschlossen und abgeschwächt wird.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Bei der räumlichen Summation addieren sich mehrere zeitgleich aktive synaptische Eingänge an unterschiedlichen Orten des Neurons am Axonhügel.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Bei der zeitlichen Summation feuert eine einzelne präsynaptische Faser in schneller Folge wiederholt, sodass sich die aufeinanderfolgenden EPSPs überlagern.",
          "correct": true
        }
      ],
      "explanation": "Alle vier Aussagen (A, B, C, D) sind richtig (4/4): GABA und Glycin öffnen Cl−-Kanäle (IPSP, A). Liegt eine inhibitorische Synapse zwischen dendritischem Exzitations-Eingang und Axonhügel, erzeugt die lokale Leitfähigkeitserhöhung einen Stromverlust („Shunting“, B). Räumliche (C) und zeitliche (D) Summation sind die beiden Grundformen der Integration kleiner EPSPs zum Überschreiten der AP-Schwelle.",
      "source_ref": "2.07-2.08 - Informationsübertragung an der Synapse (Michael Schmid).pdf, S. 34"
    },
    {
      "id": 48,
      "module": "Inform",
      "topic": "Diffus-modulatorische Neurotransmittersysteme",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Fangfrage / Ausschluss",
      "stem": "Welche Aussagen über die diffus-modulatorischen Neurotransmittersysteme des Gehirns treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Noradrenerge Neurone des Locus coeruleus im Hirnstamm projizieren weitverzweigt in weite Teile des ZNS und modulieren Aufmerksamkeit und Wachheit.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Serotonerge Neurone haben ihren Hauptursprung ausschliesslich im primären motorischen Kortex (M1) und innervieren direkt die Skelettmuskulatur.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Glutamat und GABA bilden ausschliesslich weitreichende diffus-modulatorische Kerngebiete, wirken niemals an schnellen Punkt-zu-Punkt-Synapsen und aktivieren nur Kernrezeptoren.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Dopaminerge Neurone aus dem Hinterhorn des Rückenmarks erzeugen als primäre Neurotransmitter direkt schnelle EPSPs an der motorischen Endplatte.",
          "correct": false
        }
      ],
      "explanation": "Nur A ist richtig (1/4): Der Locus coeruleus (Pons) ist Hauptquelle des diffus-modulatorischen Noradrenalin-Systems für Wachheit/Aufmerksamkeit (A). Serotonerge Zellkörper liegen in den Raphe-Kernen des Hirnstamms (B falsch). Glutamat und GABA vermitteln schnelle synaptische Punkt-zu-Punkt-Übertragung (C falsch), und dopaminerge Systeme entspringen v. a. Substantia nigra / VTA — an der motorischen Endplatte wirkt ACh (D falsch).",
      "source_ref": "2.09-2.10 - Neurotransmittersysteme (Michael Schmid).pdf, S. 24"
    },
    {
      "id": 49,
      "module": "Inform",
      "topic": "Kabeltheorie (λ, τ), Myelin & Optogenetik",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Welche Aussagen zur passiven Membran-Längskonstante λ, Myelinisierung und zur Optogenetik in der Neurophysiologie sind zutreffend?",
      "statements": [
        {
          "key": "A",
          "text": "Die Längskonstante λ gibt jene Strecke entlang eines Dendriten oder Axons an, nach der eine stationäre Depolarisation auf ca. 37 % (1/e) ihres Ausgangswertes abgefallen ist.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Eine Myelinscheide erhöht den Membranwiderstand rm und vergrössert damit die Längskonstante λ, sodass sich das Potential weiter passiv bis zum nächsten Ranvier-Schnürring ausbreitet.",
          "correct": true
        },
        {
          "key": "C",
          "text": "In der Optogenetik werden genetisch definierte Zelltypen mit lichtempfindlichen Ionenkanälen oder Pumpen (z. B. Kanalrhodopsin-2 oder Halorhodopsin) ausgestattet, um sie durch Licht gezielt zu aktivieren oder zu hemmen.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Im Gegensatz zur unspezifischen elektrischen Reizung mittels Makroelektrode erlaubt die Optogenetik eine zellspezifische Steuerung definierter Neuronenpopulationen mit Millisekunden-Präzision.",
          "correct": true
        }
      ],
      "explanation": "Alle vier Aussagen (A, B, C, D) sind richtig (4/4): An der Stelle x = λ sinkt ΔV auf 1/e ≈ 37 % (A). Myelin dichtet das Internodium elektrisch ab (↑ rm, ↓ cm) und vergrössert λ (B). Die Optogenetik nutzt lichtgesteuerte Opsine (Kanalrhodopsin zur Aktivierung, Halorhodopsin zur Hemmung) unter zellspezifischen Promotoren und erzielt dadurch hohe Zelltyp- und Zeitspezifität (C, D).",
      "source_ref": "2.05-2.06 - Fortleitung des Aktionspotenzials (Michael Schmid).pdf, S. 25",
      "image": null,
      "image_caption": "Elektrotonischer Potentialabfall entlang unmyelinisierter vs. myelinisierter Fasern (Längskonstante λ).",
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 430\" width=\"760\" height=\"430\" style=\"max-width:100%;height:auto;display:block;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;\"><defs>\n  <marker id=\"arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1A1A19\"/>\n  </marker>\n  <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2E5A88\"/>\n  </marker>\n  <marker id=\"arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B83B3B\"/>\n  </marker>\n  <marker id=\"arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#348753\"/>\n  </marker>\n  <marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\n    <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B87A1E\"/>\n  </marker>\n</defs><rect x=\"1\" y=\"1\" width=\"758\" height=\"428\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#CEC8BA\" stroke-width=\"1.5\"/><text x=\"38\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1A1A19\" font-family=\"-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif\">Elektrotonische Ausbreitung und Längskonstante λ = √(r_m / r_i)</text>\n    <line x1=\"95\" y1=\"355\" x2=\"685\" y2=\"355\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <line x1=\"95\" y1=\"355\" x2=\"95\" y2=\"70\" stroke=\"#1A1A19\" stroke-width=\"1.8\" marker-end=\"url(#arr-ink)\"/>\n    <text x=\"82\" y=\"106.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">100 %</text>\n    <text x=\"82\" y=\"265.6\" text-anchor=\"end\" font-size=\"12\" font-weight=\"700\" fill=\"#B87A1E\">37 %</text>\n    <text x=\"82\" y=\"359.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#5E5D57\">0 %</text>\n    <text x=\"390\" y=\"405\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Distanz x entlang der Membran (mm)</text>\n    <text x=\"26\" y=\"215\" transform=\"rotate(-90 26 215)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1A1A19\">Relative Depolarisation ΔV / ΔV₀</text>\n\n    <!-- 37% horizontal line -->\n    <line x1=\"95\" y1=\"261.6\" x2=\"675\" y2=\"261.6\" stroke=\"#B87A1E\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/>\n    <text x=\"550\" y=\"253.6\" font-size=\"12\" font-weight=\"700\" fill=\"#B87A1E\">1/e ≈ 37 % (Definition von λ)</text>\n\n    <polyline points=\"95.0,102.6 106.6,112.1 118.2,121.3 129.8,130.1 141.4,138.6 153.0,146.8 164.6,154.6 176.2,162.2 187.8,169.5 199.4,176.5 211.0,183.2 222.6,189.7 234.2,195.9 245.8,201.9 257.4,207.7 269.0,213.3 280.6,218.6 292.2,223.8 303.8,228.7 315.4,233.5 327.0,238.1 338.6,242.5 350.2,246.7 361.8,250.8 373.4,254.7 385.0,258.5 396.6,262.2 408.2,265.7 419.8,269.0 431.4,272.3 443.0,275.4 454.6,278.4 466.2,281.3 477.8,284.1 489.4,286.7 501.0,289.3 512.6,291.8 524.2,294.2 535.8,296.5 547.4,298.7 559.0,300.8 570.6,302.9 582.2,304.8 593.8,306.7 605.4,308.5 617.0,310.3 628.6,312.0 640.2,313.6 651.8,315.2 663.4,316.7 675.0,318.1\" fill=\"none\" stroke=\"#348753\" stroke-width=\"3.2\"/>\n    <polyline points=\"95.0,102.6 106.6,132.3 118.2,158.4 129.8,181.5 141.4,201.9 153.0,219.9 164.6,235.8 176.2,249.8 187.8,262.2 199.4,273.1 211.0,282.7 222.6,291.2 234.2,298.7 245.8,305.3 257.4,311.1 269.0,316.3 280.6,320.8 292.2,324.9 303.8,328.4 315.4,331.5 327.0,334.3 338.6,336.7 350.2,338.9 361.8,340.8 373.4,342.4 385.0,343.9 396.6,345.2 408.2,346.4 419.8,347.4 431.4,348.3 443.0,349.1 454.6,349.8 466.2,350.4 477.8,350.9 489.4,351.4 501.0,351.8 512.6,352.2 524.2,352.5 535.8,352.8 547.4,353.1 559.0,353.3 570.6,353.5 582.2,353.7 593.8,353.8 605.4,354.0 617.0,354.1 628.6,354.2 640.2,354.3 651.8,354.4 663.4,354.4 675.0,354.5\" fill=\"none\" stroke=\"#B83B3B\" stroke-width=\"3\"/>\n\n    <!-- Drop lines for lambda 1 & lambda 2 -->\n    <circle cx=\"187.8\" cy=\"261.6\" r=\"5\" fill=\"#B83B3B\"/>\n    <line x1=\"187.8\" y1=\"261.6\" x2=\"187.8\" y2=\"355\" stroke=\"#B83B3B\" stroke-dasharray=\"4 3\"/>\n    <text x=\"187.8\" y=\"376\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">λ_unmyel (kurz)</text>\n\n    <circle cx=\"396.6\" cy=\"261.6\" r=\"5\" fill=\"#348753\"/>\n    <line x1=\"396.6\" y1=\"261.6\" x2=\"396.6\" y2=\"355\" stroke=\"#348753\" stroke-dasharray=\"4 3\"/>\n    <text x=\"396.6\" y=\"376\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#348753\">λ_myel (gross: ↑ r_m)</text>\n\n    <text x=\"330\" y=\"124\" font-size=\"13\" font-weight=\"700\" fill=\"#348753\">Myelinisiertes Axon (hoher Membranwiderstand r_m)</text>\n    <text x=\"204\" y=\"316\" font-size=\"12\" font-weight=\"700\" fill=\"#B83B3B\">Unmyelinisierte Faser</text></svg>"
    },
    {
      "id": 50,
      "module": "Haut",
      "topic": "Hautdrüsen: Ekkrine Schweissdrüsen & Milchdrüse",
      "type": "K'",
      "subtype": "K'",
      "difficulty": "Mittel",
      "error_type": "Histologie & Ultrastruktur",
      "stem": "Welche Aussagen zu den ekkrinen (merokrinen) Schweissdrüsen und zur laktierenden Brustdrüse (Glandula mammaria) treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Ekkrine Schweissdrüsen sind unverzweigte, geknäuelte tubulöse Drüsen, kommen fast am gesamten Körper inklusive Leistenhaut (Palma/Planta) vor und münden direkt an der Hautoberfläche.",
          "correct": true
        },
        {
          "key": "B",
          "text": "In ekkrinen Schweissdrüsen fehlen kontraktile Myoepithelzellen vollständig, da die Schweissabgabe passiv durch osmotische Filtration aus der Subkutis erfolgt.",
          "correct": false
        },
        {
          "key": "C",
          "text": "In der laktierenden Brustdrüse werden die Lipidtröpfchen der Milch apokrin sezerniert, während Milchproteine (Kaseine), Laktose und Ionen merokrin durch Exozytose abgegeben werden.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Ekkrine Schweissdrüsen münden immer gemeinsam mit Talgdrüsen in den Haarfollikelkanal und geben ihren gesamten Zellkörper holokrin ab.",
          "correct": false
        }
      ],
      "explanation": "A und C sind richtig (2/4): Ekkrine Schweissdrüsen münden unabhängig von Haarfollikeln direkt an der Epidermisoberfläche (A) und besitzen neben klaren und dunklen Sekretzellen sehr wohl kontraktile Myoepithelzellen (B falsch). Die Milchdrüse kombiniert apokrine Lipidsekretion und merokrine Protein-/Laktose-Exozytose (C richtig). Holokrine Abgabe in den Haarfollikel kennzeichnet Talgdrüsen (D falsch).",
      "source_ref": "1.01-1.06 - Peau-Haut II.pdf, S. 33"
    }
  ]
};

  global.SME01202_EXAM_2 = EXAM_DATA;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = EXAM_DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
