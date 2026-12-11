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
      "image": "./assets/images/pk2_q01_kompartimente.png",
      "image_caption": "Körperflüssigkeitskompartimente bei 70 kg Körpergewicht (42 L TBW).",
      "svg": null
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
      "image": "./assets/images/pk2_q02_hagen_poiseuille.png",
      "image_caption": "Hagen-Poiseuille-Modell bei Halbierung des Gefässradius (r2 = r1 / 2).",
      "svg": null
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
      "image": "./assets/images/pk2_q04_blutdruckkurve.png",
      "image_caption": "Systemische arterielle Blutdruckkurve (135 / 75 mmHg) mit MAP-Linie und Inzisur.",
      "svg": null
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
      "image": "./assets/images/pk2_q06_co2_transport.png",
      "image_caption": "CO2-Transport im Blut, Carboanhydrase und Cl−/HCO3−-Shift (Hamburger-Shift).",
      "svg": null
    },
    {
      "id": 7,
      "module": "SystemPhysiologie",
      "topic": "Renales System: GFR & Plasma-Kreatinin-Hyperbel",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Schwer",
      "error_type": "Quantitativ & Kurven",
      "stem": "Die glomeruläre Filtrationsrate (GFR) eines Patienten chronisch von 120 mL/min auf 30 mL/min bei konstanter endogener Produktion. Wie verändert sich im Steady State die Plasma-Kreatininkonzentration?",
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
      "image_caption": null,
      "svg": null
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
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 27",
      "image": "./assets/images/pk2_q09_hpa_achse.png",
      "image_caption": "Hypothalamus-Hypophysen-Nebennierenrinden-Achse (HPA) unter exogener Cortison-Therapie.",
      "svg": null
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
      "stem": "Ordnen Sie die im histologischen Präparat dargestellte Abfolge der histologischen Zonen einer aktiven Epiphysenfuge (Wachstumsfuge) ausgehend von der Epiphyse in Richtung Diaphyse korrekt zu:",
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
      "image": "./assets/images/pk2_q16_epiphysenfuge.png",
      "image_caption": "Histologische Zonen der Epiphysenfuge bei endochondraler Ossifikation.",
      "svg": null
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
      "image": "./assets/images/pk2_q23_gibbs_donnan.png",
      "image_caption": "Gibbs-Donnan-Gleichgewicht zwischen proteinhaltigem Kompartiment A und proteinfreiem Kompartiment B.",
      "svg": null
    },
    {
      "id": 24,
      "module": "Zelle",
      "topic": "Membrantransport: Einfache vs. erleichterte Diffusion (GLUT)",
      "type": "A",
      "subtype": "A-pos",
      "difficulty": "Mittel",
      "error_type": "Quantitativ & Kurven",
      "stem": "Worin unterscheidet sich die im Diagramm dargestellte GLUT-vermittelte erleichterte Diffusion von D-Glukose charakteristisch von der einfachen Lipid-Diffusion gemäss dem Fickschen Gesetz?",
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
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 17",
      "image": "./assets/images/pk2_q24_glut_diffusion.png",
      "image_caption": "Kinetikvergleich zwischen einfacher Lipid-Diffusion (Fick) und erleichterter GLUT-Diffusion.",
      "svg": null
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
      "image": "./assets/images/pk2_q29_ampa_nmda.png",
      "image_caption": "Zusammenspiel von AMPA- und NMDA-Glutamatrezeptoren bei −65 mV und nach Depolarisation.",
      "svg": null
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
      "image": "./assets/images/pk2_q34_gegenstrom.png",
      "image_caption": "Gegenstrommultiplikation in der Henle-Schleife (DTL, TAL) und ADH-Wirkung im Sammelrohr.",
      "svg": null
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
      "source_ref": "2.05-2.06 - Fortleitung des Aktionspotenzials (Michael Schmid).pdf, S. 22, 25",
      "image": "./assets/images/pk2_q49_kabeltheorie.png",
      "image_caption": "Elektrotonischer Potentialabfall entlang unmyelinisierter vs. myelinisierter Fasern (Längskonstante λ).",
      "svg": null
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
