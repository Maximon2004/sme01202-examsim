/**
 * Probeklausur 1 — SME.01202 (Morphologische und funktionelle Grundlagen: Systeme Ia)
 * Offizielle Prüfungssimulation (UNIFR BMS 1, 60 Fragen = 60 Punkte)
 *
 * Modulverteilung:
 *   - SystemPhysiologie : 18 Fragen (12 Typ A, 6 Typ K')
 *   - Lokom             : 15 Fragen (10 Typ A, 5 Typ K')
 *   - Zelle             : 12 Fragen ( 8 Typ A, 4 Typ K')
 *   - Inform            : 10 Fragen ( 6 Typ A, 4 Typ K')
 *   - Haut              :  5 Fragen ( 3 Typ A, 2 Typ K')
 *
 * Visuals: 10 echte Histologie-/EM-Mikroskopiebilder (PNG) + 10 vollständig beschriftete SVG-Diagramme.
 */
(function (global) {
  "use strict";

  var EXAM_DATA = {
  "meta": {
    "code": "SME.01202",
    "title": "Probeklausur 1 — SME.01202 (Systeme Ia · 60 Fragen)",
    "institution": "Universität Freiburg (UNIFR) – BSc in Biomedizinischen Wissenschaften (BMS 1)",
    "examId": "probeklausur_1",
    "totalQuestions": 60,
    "maxPoints": 60,
    "defaultDurationMinutes": 120,
    "officialDurationMinutes": 150,
    "modules": [
      {
        "key": "SystemPhysiologie",
        "label": "Einführung zu den Systemen",
        "targetCount": 18
      },
      {
        "key": "Lokom",
        "label": "Lokomotion",
        "targetCount": 15
      },
      {
        "key": "Zelle",
        "label": "Biologie der Zelle",
        "targetCount": 12
      },
      {
        "key": "Inform",
        "label": "Informationsübertragung & -verarbeitung",
        "targetCount": 10
      },
      {
        "key": "Haut",
        "label": "Haut",
        "targetCount": 5
      }
    ]
  },
  "questions": [
    {
      "id": 1,
      "module": "SystemPhysiologie",
      "topic": "Herz-Kreislauf-System: Hämodynamik",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q01_hkl_druckprofil.png",
      "image_caption": "Hämodynamisches Kreislaufprofil (Druck, Gesamtquerschnitt und Flussgeschwindigkeit).",
      "stem": "Analysieren Sie das abgebildete hämodynamische Kreislaufprofil: Warum steigt die Flussgeschwindigkeit nach dem Kapillarminimum (~0.05 cm/s) bis in die Hohlvenen wieder auf ~15 cm/s an, obwohl der mittlere Blutdruck dort nur noch ~4 mmHg beträgt?",
      "options": [
        {
          "key": "A",
          "text": "Weil die glatte Muskulatur der Hohlvenen durch rhythmische Peristaltik einen Drucksprung auf 95 mmHg erzeugt"
        },
        {
          "key": "B",
          "text": "Weil bei konstantem Gesamtzeitvolumen (I = A · v) der Gesamtquerschnitt von ~4500 cm² in den Kapillaren Richtung Venen wieder drastisch abnimmt"
        },
        {
          "key": "C",
          "text": "Weil die Blutviskosität in den Hohlvenen durch Hämokonzentration um das Dreissigfache ansteigt"
        },
        {
          "key": "D",
          "text": "Weil der Gesamtquerschnitt aller Hohlvenen grösser ist als der aller systemischen Kapillaren zusammen"
        },
        {
          "key": "E",
          "text": "Weil die Arteriolen ihren Strömungswiderstand hinter den Kapillaren auf 120 mmHg zurückstellen"
        }
      ],
      "correct": "B",
      "explanation": "Nach der Kontinuitätsgleichung (Stromstärke I = Gesamtquerschnitt A × mittlere Geschwindigkeit v) verhält sich v umgekehrt proportional zum Gesamtquerschnitt. In den Kapillaren sinkt v durch den maximalen Gesamtquerschnitt (~4500 cm²) auf ~0.05 cm/s; Richtung Venen und Hohlvenen vereinigen sich die Gefässe wieder zu einem kleinen Gesamtquerschnitt, sodass v trotz tiefem Druck (~4 mmHg) wieder ansteigt (B richtig).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 17",
      "svg": null
    },
    {
      "id": 2,
      "module": "SystemPhysiologie",
      "topic": "Herz-Kreislauf-System: Erregungsleitung",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Bei einem Patienten fällt der Sinusknoten (SA-Knoten) als primärer Schrittmacher komplett aus. Welcher sekundäre Schrittmacher übernimmt physiologischerweise die Erregungsbildung des Herzens und mit welcher typischen Eigenfrequenz schlägt das Herz dann?",
      "options": [
        {
          "key": "A",
          "text": "Purkinje-Fasern mit etwa 60 Schlägen pro Minute"
        },
        {
          "key": "B",
          "text": "Arbeitsmyokard der Vorhöfe mit etwa 75 Schlägen pro Minute"
        },
        {
          "key": "C",
          "text": "AV-Knoten (Atrioventrikularknoten) mit rund 40 Schlägen/min"
        },
        {
          "key": "D",
          "text": "His-Bündel im Ventrikelseptum mit rund 15 Schlägen/min"
        },
        {
          "key": "E",
          "text": "Arbeitsmyokard der Ventrikel mit etwa 80 Schlägen pro Minute"
        }
      ],
      "correct": "C",
      "explanation": "Die Hierarchie der Schrittmacherzentren im Herzen lautet: Sinusknoten (primär, ~60/min), AV-Knoten (sekundär, ~40/min) und Purkinje-Fasern (tertiär, ~20/min). Normalerweise unterdrückt der schnellere SA-Knoten die nachgeschalteten Zentren (Overdrive Suppression); bei seinem Ausfall übernimmt der AV-Knoten mit ~40/min. Arbeitsmyokardzellen besitzen unter physiologischen Bedingungen keine spontane Schrittmacherfunktion (B, E falsch).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 5"
    },
    {
      "id": 3,
      "module": "SystemPhysiologie",
      "topic": "Respiratorisches System: Ventilation & Totraum",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Eine Probandin atmet in Ruhe mit einer Atemfrequenz von 14/min, einem Atemzugvolumen (VT) von 450 mL und einem anatomischen Totraumvolumen (VD) von 150 mL. Wie gross ist ihre alveoläre Ventilation (VA)?",
      "options": [
        {
          "key": "A",
          "text": "2.1 L/min"
        },
        {
          "key": "B",
          "text": "8.4 L/min"
        },
        {
          "key": "C",
          "text": "6.3 L/min"
        },
        {
          "key": "D",
          "text": "4.2 L/min"
        },
        {
          "key": "E",
          "text": "3.0 L/min"
        }
      ],
      "correct": "D",
      "explanation": "Die alveoläre Ventilation berechnet sich als V̇A = Atemfrequenz × (VT − VD) = 14/min × (450 mL − 150 mL) = 14 × 300 mL/min = 4200 mL/min = 4.2 L/min. 6.3 L/min (C) entspricht der gesamten Atemminutenvolumens ohne Abzug des Totraums (14 × 450 mL), und 2.1 L/min (A) entspräche der Totraumventilation (14 × 150 mL).",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 5"
    },
    {
      "id": 4,
      "module": "SystemPhysiologie",
      "topic": "Respiratorisches System: O2-Transport & CO-Vergiftung",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q04_hb_co_kurve.png",
      "image_caption": "Sauerstoffkonzentration [O2] gegen PO2 bei Normalblut, 50 % Anämie und 50 % CO-Vergiftung.",
      "stem": "Vergleichen Sie anhand des abgebildeten O2-Bindungsdiagramms die beiden pathologischen Zustände bei einem kapillären Gewebe-PO2 von 40 mmHg: Warum verursacht die 50 % CO-Vergiftung eine deutlich schwerere Gewebehypoxie als eine 50 % Anämie, obwohl beide ein identisches Maximum von ~100 mL O2/L erreichen?",
      "options": [
        {
          "key": "A",
          "text": "Weil CO das Hämoglobin in der T-Konformation fixiert und P50 auf über 60 mmHg nach rechts verschiebt"
        },
        {
          "key": "B",
          "text": "Weil gebundenes CO die R-Konformation stabilisiert (Linksverschiebung, hyperbolisch) und die O2-Abgabe ans Gewebe bei 40 mmHg hemmt"
        },
        {
          "key": "C",
          "text": "Weil bei Anämie der physikalisch gelöste Sauerstoff im Plasma um den Faktor zehn ansteigt"
        },
        {
          "key": "D",
          "text": "Weil CO den alveolären Sauerstoffpartialdruck (PAO2) auf unter 20 mmHg absenkt"
        },
        {
          "key": "E",
          "text": "Weil bei 50 % Anämie die sigmoide Kooperativität verloren geht und kein O2 unter 60 mmHg abgegeben wird"
        }
      ],
      "correct": "B",
      "explanation": "Wie im Diagramm sichtbar, verlaufen bei 50 % CO-Vergiftung die Kurve hyperbolisch und linksverlagert: Gebundenes CO blockiert Bindungsstellen und erhöht zugleich die O2-Affinität der übrigen Untereinheiten (R-Zustand). Bei PO2 = 40 mmHg bleibt daher fast der gesamte O2 am HbCO gebunden und kann kaum ans Gewebe abgegeben werden, während bei reiner Anämie (normale P50 ≈ 26 mmHg, sigmoidal) das O2 normal abgeladen wird (B richtig).",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 30",
      "svg": null
    },
    {
      "id": 5,
      "module": "SystemPhysiologie",
      "topic": "Renales System: Tubulärer Transport & Diuretika",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welcher Wirkmechanismus erklärt die diuretische Wirkung von Furosemid im Nephron und welche Elektrolytveränderung begünstigt es dabei?",
      "options": [
        {
          "key": "A",
          "text": "Hemmung des apikalen ENaC-Kanals im Sammelrohr; führt zu ausgeprägter Hyperkaliämie."
        },
        {
          "key": "B",
          "text": "Blockade der basolateralen Na+-K+-ATPase im distalen Tubulus; führt zu Hyperkalzämie."
        },
        {
          "key": "C",
          "text": "Hemmung des SGLT2-Kotransporters im proximalen Tubulus; führt zu metabolischer Azidose."
        },
        {
          "key": "D",
          "text": "Antagonismus am V2-Rezeptor im Sammelrohr; blockiert den Einbau von Aquaporin-2."
        },
        {
          "key": "E",
          "text": "Hemmung des NKCC2-Kotransporters in der dicken aufsteigenden Henle-Schleife; Hypokaliämie."
        }
      ],
      "correct": "E",
      "explanation": "Schleifendiuretika wie Furosemid (und Bumetanid) hemmen den apikalen Na+-K+-2Cl−-Kotransporter (NKCC2) im dicken aufsteigenden Teil der Henle-Schleife (TAL). Durch das erhöhte Na+-Angebot im nachgeschalteten Sammelrohr wird dort über ENaC vermehrt Na+ rückresorbiert und im Gegenzug K+ sezerniert, was eine Hypokaliämie begünstigt. Amilorid hemmt ENaC und spart Kalium (A falsch). SGLT2-Hemmer sind Antidiabetika (C falsch).",
      "source_ref": "4.03-4.04 - Système rénal 2 (David Hoogewijs).pdf, S. 19"
    },
    {
      "id": 6,
      "module": "SystemPhysiologie",
      "topic": "Renales System: Intrarenale Hämodynamik",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q07_renal_druckprofil.png",
      "image_caption": "Verlauf des intravaskulären hydrostatischen Drucks entlang der Nierengefässe.",
      "stem": "Betrachten Sie die beiden hintereinandergeschalteten Arteriolen im intrarenalen Druckprofil (P_glom ≈ 55 mmHg, Peritubulär ≈ 18 mmHg). Welche Gefässreaktion steigert gleichzeitig den glomerulären Filtrationsdruck (P_glom) UND senkt den hydrostatischen Druck in den nachgeschalteten peritubulären Kapillaren?",
      "options": [
        {
          "key": "A",
          "text": "Vasodilatation der afferenten Arteriole (↓ R_aff) bei unveränderter efferenter Arteriole"
        },
        {
          "key": "B",
          "text": "Vasokonstriktion der afferenten Arteriole (↑ R_aff) kombiniert mit Dilatation der efferenten Arteriole (↓ R_eff)"
        },
        {
          "key": "C",
          "text": "Isolierte Vasodilatation der efferenten Arteriole (↓ R_eff) bei konstantem R_aff"
        },
        {
          "key": "D",
          "text": "Vasokonstriktion der efferenten Arteriole (↑ R_eff) bei unveränderter afferenter Arteriole"
        },
        {
          "key": "E",
          "text": "Gleichzeitige maximal starke Vasokonstriktion sowohl von R_aff als auch von V. renalis"
        }
      ],
      "correct": "D",
      "explanation": "Eine Konstriktion der efferenten Arteriole (↑ R_eff) staut das Blut vor diesem Widerstand auf und erhöht damit P_glom (~55 → >60 mmHg), während dahinter (in den peritubulären Kapillaren) ein grösserer Druckabfall stattfindet und der peritubuläre Druck sinkt (< 18 mmHg, D richtig). Eine Dilatation von R_aff (A) steigert beide Drücke; eine Konstriktion von R_aff oder Dilatation von R_eff senkt P_glom (B, C falsch).",
      "source_ref": "4.03-4.04 - Système rénal 2 (David Hoogewijs).pdf, S. 8",
      "svg": null
    },
    {
      "id": 7,
      "module": "SystemPhysiologie",
      "topic": "Verdauungssystem: Sekretion im Gastrointestinaltrakt",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Verdauungsflüssigkeit wird von der Leber produziert, in der Gallenblase gespeichert und enthält keine eigenen Verdauungsenzyme, ist aber für die Emulgierung von Lipiden essenziell?",
      "options": [
        {
          "key": "A",
          "text": "Pankreassaft (Suc pancréatique)"
        },
        {
          "key": "B",
          "text": "Magensaft (Suc gastrique)"
        },
        {
          "key": "C",
          "text": "Galle (Bile)"
        },
        {
          "key": "D",
          "text": "Darmsaft (Suc intestinal)"
        },
        {
          "key": "E",
          "text": "Speichel (Salive)"
        }
      ],
      "correct": "C",
      "explanation": "Die Galle wird in der Leber gebildet, in der Gallenblase gespeichert und konzentriert und über den Ductus choledochus ins Duodenum abgegeben. Sie enthält Gallensalze/-säuren zur Emulgierung von Nahrungsfetten (Vergrösserung der Angriffsfläche für Lipasen), jedoch keine Verdauungsenzyme. Pankreassaft (Amylase, Lipase, Proteasen), Magensaft (Pepsinogen/Pepsin, gastrische Lipase), Darmsaft (Disaccharidasen, Peptidasen) und Speichel (α-Amylase, linguale Lipase) enthalten hingegen Enzyme.",
      "source_ref": "5.01-5.02 - Sytème digestif (Yann Ravussin).pdf, S. 53"
    },
    {
      "id": 8,
      "module": "SystemPhysiologie",
      "topic": "Verdauungssystem: Mikrobiota & Ballaststoffe",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Pflanzliche Zellulose ist für menschliche Verdauungsenzyme im Dünndarm nicht spaltbar. Welche physiologische Hauptrolle übernehmen unverdauliche Ballaststoffe (z. B. Zellulose, Hemizellulose) im Dickdarm?",
      "options": [
        {
          "key": "A",
          "text": "Zellulose wird im Dünndarm durch Bürstensaum-Laktasen direkt zu freier Glukose gespalten."
        },
        {
          "key": "B",
          "text": "Unlösliche Ballaststoffe erhöhen das Stuhlvolumen; lösliche werden im Kolon zu SCFA fermentiert."
        },
        {
          "key": "C",
          "text": "Pflanzliche Zellulose wird bereits in der Mundhöhle durch Speichel-α-Amylase abgebaut."
        },
        {
          "key": "D",
          "text": "Unlösliche Faserstoffe gelangen im Ileum via SGLT1 und Chylomikronen direkt in die Lymphe."
        },
        {
          "key": "E",
          "text": "Eine fehlende Zellulose-Aufnahme löst im Duodenum eine gesteigerte Pepsin-Sekretion aus."
        }
      ],
      "correct": "B",
      "explanation": "Unverdauliche pflanzliche Polysaccharide (Ballaststoffe wie Zellulose) passieren den Dünndarm unverdaut und bilden im Kolon das Hauptsubstrat für die bakterielle Fermentation durch das Mikrobiom. Dabei entstehen u. a. kurzkettige Fettsäuren (Short-Chain Fatty Acids, SCFA), die den Kolonozyten als Energiequelle dienen und entzündungshemmende sowie metabolische Effekte haben. Eine direkte Absorption über SGLT1 (A) oder Einbau in Chylomikronen (D) findet nicht statt.",
      "source_ref": "5.03-5.04 - Sytème digestif (Yann Ravussin).pdf, S. 25"
    },
    {
      "id": 9,
      "module": "SystemPhysiologie",
      "topic": "Säure-Basen-Haushalt: Van-Slyke-Diagramm",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q10_van_slyke.png",
      "image_caption": "Van-Slyke-/Davenport-Diagramm mit Normalpunkt N, PCO2-Isobars und Pufferlinie.",
      "stem": "Analysieren Sie im dargestellten Davenport-/Van-Slyke-Diagramm den Verlauf einer akuten respiratorischen Azidose ausgehend vom Normalpunkt N (pH 7.40, [HCO3−] 24 mmol/L, PCO2 40 mmHg) bis zur Isobare PCO2 = 60 mmHg. Warum steigt [HCO3−] dabei entlang der Normalpufferlinie leicht auf ~27–28 mmol/L an?",
      "options": [
        {
          "key": "A",
          "text": "Durch die sofort einsetzende Bildung neuer HCO3−-Ionen in den Glomeruli innerhalb weniger Sekunden"
        },
        {
          "key": "B",
          "text": "Durch chemische Pufferung der aus CO2+H2O entstandenen H+-Ionen an Nicht-Bicarbonat-Puffer wie Hämoglobin"
        },
        {
          "key": "C",
          "text": "Durch eine reflektorische Verdreifachung der alveolären Ventilation beim Anstieg von PCO2"
        },
        {
          "key": "D",
          "text": "Durch spontane Ausfällung von Plasma-Calcium bei gleichzeitiger Senkung des arteriellen PCO2 auf 20 mmHg"
        },
        {
          "key": "E",
          "text": "Durch vollständige Hemmung der Carboanhydrase in allen Erythrozyten und Nierentubuli"
        }
      ],
      "correct": "B",
      "explanation": "Bei akutem PCO2-Anstieg (40 → 60 mmHg) verschiebt sich das Massenwirkungsgesetz CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3− nach rechts. Die entstehenden H+-Ionen werden sofort durch Nicht-Bicarbonat-Puffer (vor allem Desoxyhämoglobin und intrazelluläre Proteine) abgefangen, wodurch pro abgepuffertem H+ ein HCO3−-Ion im Plasma verbleibt und der Zustand entlang der Normalpufferlinie nach links oben wandert (B richtig).",
      "source_ref": "4.05-4.06 - Système rénal 3 (David Hoogewijs).pdf, S. 19",
      "svg": null
    },
    {
      "id": 10,
      "module": "SystemPhysiologie",
      "topic": "Endokrines System: Transport & Halbwertszeit",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussage zum Bluttransport, zur Speicherung und zu den Rezeptoren menschlicher Hormone ist FALSCH?",
      "options": [
        {
          "key": "A",
          "text": "Hydrophile Peptidhormone werden häufig in sekretorischen Granula gespeichert und über Exozytose freigesetzt."
        },
        {
          "key": "B",
          "text": "Hydrophobe Steroid- und Schilddrüsenhormone zirkulieren überwiegend an Trägerproteine gebunden; nur der freie Anteil wirkt."
        },
        {
          "key": "C",
          "text": "Katecholamine (z. B. Adrenalin) sind stark lipophil, diffundieren frei durch die Plasmamembran und wirken über Kernrezeptoren."
        },
        {
          "key": "D",
          "text": "Schilddrüsenhormone bilden eine Ausnahme unter den lipophilen Hormonen, da ihre Vorstufe extrazellulär im Kolloid gespeichert wird."
        },
        {
          "key": "E",
          "text": "Lipophile Steroidhormone werden nach Bedarf aus Cholesterin synthetisiert und nicht in Vesikeln auf Vorrat gelagert."
        }
      ],
      "correct": "C",
      "explanation": "Aussage C ist falsch: Katecholamine (Adrenalin, Noradrenalin) sind hydrophile Aminosäurederivate, werden in Chromaffingranula gespeichert, zirkulieren frei mit kurzer Halbwertszeit und binden an Zelloberflächen-GPCRs (α-/β-Adrenozeptoren), NICHT an Kernrezeptoren (A, B, D, E korrekt).",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 31",
      "subtype": "A-neg"
    },
    {
      "id": 11,
      "module": "SystemPhysiologie",
      "topic": "Immunsystem: Angeborene vs. adaptive Immunität",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welches Merkmal ist charakteristisch für das angeborene (innate) Immunsystem und grenzt es vom adaptiven (erworbenen) Immunsystem ab?",
      "options": [
        {
          "key": "A",
          "text": "Rasche Erkennung konservierter PAMPs durch keimbahnkodierte Rezeptoren (PRRs) binnen Minuten"
        },
        {
          "key": "B",
          "text": "Klonale Selektion und Proliferation antigenspezifischer Lymphozyten über mehrere Tage"
        },
        {
          "key": "C",
          "text": "Bildung hochspezifischer langlebiger Gedächtniszellen durch somatische Hypermutation"
        },
        {
          "key": "D",
          "text": "Ausschliessliche Erkennung von Peptiden nach Präsentation auf MHC-I oder MHC-II"
        },
        {
          "key": "E",
          "text": "Sekretion hochaffiner neutralisierender Antikörper durch ausdifferenzierte Plasmazellen"
        }
      ],
      "correct": "A",
      "explanation": "Das angeborene Immunsystem reagiert sofort (Minuten bis Stunden) über invariante, keimbahnkodierte Pattern-Recognition-Rezeptoren (PRRs), die konservierte Pathogen-Associated Molecular Patterns (PAMPs) erkennen. Klonale Selektion/Expansion (B), Gedächtnisbildung und somatische Hypermutation (C), pMHC-spezifische T-Zell-Erkennung (D) sowie Antikörpersekretion durch Plasmazellen (E) sind Kennzeichen der adaptiven Immunität.",
      "source_ref": "7.01-7.02 - Einführung in das Immunsystem (Jens Stein).pdf, S. 9"
    },
    {
      "id": 12,
      "module": "SystemPhysiologie",
      "topic": "Funktionelle Neuroanatomie: Kortexlappen",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q13_cortex_lappen.png",
      "image_caption": "Laterale Ansicht der linken Grosshirnhemisphäre mit den vier Kortexlappen und Hauptfurchen.",
      "stem": "Ordnen Sie anhand der abgebildeten funktionellen Gliederung der linken Grosshirnhemisphäre einer umschriebenen Schädigung (Läsion) eines Kortexlappens die typische funktionelle Ausfallssymptomatik zu:",
      "options": [
        {
          "key": "A",
          "text": "Läsion im Parietallappen kaudal des Sulcus centralis → kontralateraler Ausfall der visuellen Primärwahrnehmung"
        },
        {
          "key": "B",
          "text": "Läsion im Frontallappen rostral des Sulcus centralis → Ausfall der primären auditorischen Hörbahn in A1"
        },
        {
          "key": "C",
          "text": "Läsion im Temporallappen ventral der Fissura Sylvii → Beeinträchtigung von Hören (A1) und visueller Objekterkennung"
        },
        {
          "key": "D",
          "text": "Läsion im Okzipitallappen am kaudalen Pol → isolierte Lähmung der kontralateralen Handmuskulatur (M1)"
        },
        {
          "key": "E",
          "text": "Läsion direkt vor dem Sulcus centralis → kompletter Verlust des somatosensorischen Tastsinns (S1)"
        }
      ],
      "correct": "C",
      "explanation": "In der schematischen Kortexgliederung entspricht der Temporallappen ventral des Sulcus lateralis (Fissura Sylvii) dem Sitz der primären Hörregion (A1) sowie höherer Objekterkennungsareale (C richtig). Okzipitallappen = V1 Sehen (A/D falsch), Frontallappen rostral des Sulcus centralis = M1 Motorik (B/E falsch), Parietallappen kaudal des Sulcus centralis = S1 Somatosensorik.",
      "source_ref": "8.03-8.04 - Neurophysiologie_part2 (Michael Schmid).pdf, S. 23",
      "svg": null
    },
    {
      "id": 13,
      "module": "Lokom",
      "topic": "Bindegewebe: Zellen & Entzündung",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche mobilen („infiltrierenden“) Zellen des Bindegewebes setzen bei allergischen Reaktionen und Entzündungen rasch Histamin und Heparin aus ihren Granula frei?",
      "options": [
        {
          "key": "A",
          "text": "Ruhende Fibrozyten des Stratum fibrosum"
        },
        {
          "key": "B",
          "text": "Mastzellen (Mastozyten) im Bindegewebe"
        },
        {
          "key": "C",
          "text": "Antikörper-sezernierende Plasmazellen"
        },
        {
          "key": "D",
          "text": "Eingemauerte Osteozyten der Lamellen"
        },
        {
          "key": "E",
          "text": "Perichondrale Chondroblasten im Knorpel"
        }
      ],
      "correct": "B",
      "explanation": "Mastzellen (Mastozyten) sind Gewebezellen des Bindegewebes, die bei Aktivierung (z. B. durch IgE bei Allergien oder Entzündungsreize) Histamin, Heparin und Entzündungsmediatoren freisetzen. Fibrozyten sind ruhende ortsständige Bindegewebszellen (A falsch), Plasmazellen produzieren Antikörper (C falsch), und Osteozyten bzw. Chondroblasten sind Zellen der Stützgewebe (D, E falsch).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 20"
    },
    {
      "id": 14,
      "module": "Lokom",
      "topic": "Bindegewebe: Faserfärbung & Histologie (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q15_elastische_fasern.png",
      "image_caption": "Histologischer Schnitt durch Lungenalveolen mit Spezialfärbung der Alveolarsepten.",
      "stem": "In diesem histologischen Schnitt der Lunge stellen sich bestimmte Fasern der Alveolarsepten selektiv dunkelviolett-schwarz dar. Welche Fasern und welche Färbemethode sind hier abgebildet?",
      "options": [
        {
          "key": "A",
          "text": "Elastische Fasern in der Resorcin-Fuchsin-Färbung"
        },
        {
          "key": "B",
          "text": "Retikuläre Fasern (Kollagen Typ III) in der Gomori-Silberimprägnation"
        },
        {
          "key": "C",
          "text": "Kollagenfasern Typ I in der Goldner-Trichromfärbung"
        },
        {
          "key": "D",
          "text": "Nissl-Schollen in einer Kresylviolett-Färbung"
        },
        {
          "key": "E",
          "text": "Glykogenablagerungen in der PAS-Reaktion"
        }
      ],
      "correct": "A",
      "explanation": "Die Resorcin-Fuchsin-Färbung (nach Weigert) färbt spezifisch elastische Fasern dunkelviolett bis schwarz an, hier deutlich erkennbar in den Alveolarsepten der Lunge (elastische Rückstellkraft bei der Exspiration). Gomori (B) stellt Retikulinfasern mittels Silbersalzen schwarz dar, weist aber eine typische retikuläre Gitterstruktur auf; Goldner (C) färbt Kollagenfasern leuchtend grün.",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 35"
    },
    {
      "id": 15,
      "module": "Lokom",
      "topic": "Bindegewebe: Extrazelluläre Matrix",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussage zur extrazellulären Matrix (EZM) des Bindegewebes ist FALSCH?",
      "options": [
        {
          "key": "A",
          "text": "Glykosaminoglykane (GAGs) sind unverzweigte, negativ geladene Polysaccharide mit hoher Wasserbindungskapazität."
        },
        {
          "key": "B",
          "text": "Fibronektin ist ein rein intrazelluläres Zytoskelett-Filament ohne Bindungsdomänen für Zell-Integrine oder Kollagen."
        },
        {
          "key": "C",
          "text": "Proteoglykane bestehen aus einem zentralen Kernprotein (Core-Protein) mit kovalent gebundenen GAG-Ketten."
        },
        {
          "key": "D",
          "text": "Hyaluronsäure bildet als besonders grosses, nicht-sulfatiertes GAG riesige wasserreiche Aggregate in der Grundsubstanz."
        },
        {
          "key": "E",
          "text": "Über Integrine wird die extrazelluläre Matrix mechanisch und signaltechnisch an das intrazelluläre Aktinzytoskelett gekoppelt."
        }
      ],
      "correct": "B",
      "explanation": "Aussage B ist falsch: Fibronektin ist ein wichtiges extrazelluläres Adhäsions-Glykoprotein der EZM, das über RGD-Motive an zelluläre Integrine sowie an Kollagen und Proteoglykane bindet und so Zellen mit der Matrix verankert (A, C, D, E korrekt).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 38",
      "subtype": "A-neg"
    },
    {
      "id": 16,
      "module": "Lokom",
      "topic": "Stützgewebe: Elastischer Knorpel (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q17_elastischer_knorpel.png",
      "image_caption": "Histologisches Präparat eines Stützgewebes nach Spezialfärbung (Resorcin-Fuchsin).",
      "stem": "An welchem der folgenden anatomischen Orte kommt das hier histologisch abgebildete Stützgewebe typischerweise NICHT vor?",
      "options": [
        {
          "key": "A",
          "text": "Äussere Ohrmuschel (Pavillon de l’oreille)"
        },
        {
          "key": "B",
          "text": "Kehldeckel (Epiglottis) und Stimmfaltenbasis"
        },
        {
          "key": "C",
          "text": "Eustachische Röhre (Tuba auditiva)"
        },
        {
          "key": "D",
          "text": "Gelenkknorpel der Diarthrosen (Artikulation)"
        },
        {
          "key": "E",
          "text": "Kleine Knorpelringe der kleinen Bronchien"
        }
      ],
      "correct": "D",
      "explanation": "Das Präparat zeigt elastischen Knorpel (Resorcin-Fuchsin-Färbung mit dichtem Netz violett-schwarzer elastischer Fasern zwischen den Chondrozyten in ihren Lakunen). Elastischer Knorpel findet sich in Ohrmuschel, äusserem Gehörgang, Tuba auditiva, Epiglottis und kleinen Bronchien. Der Gelenkknorpel (Cartilage articulaire) besteht hingegen aus hyalinem Knorpel ohne Perichondrium.",
      "source_ref": "2.01-2.03 - Tissu de soutien-Stützgewebe 1 Cartilage-Knorpel (Franck Girard).pdf, S. 21"
    },
    {
      "id": 17,
      "module": "Lokom",
      "topic": "Stützgewebe: Knorpelwachstum",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Zellen sind beim appositionellen Dickenwachstum von Knorpelgewebe unmittelbar für die Bildung neuer Knorpelmatrix an der Oberfläche verantwortlich?",
      "options": [
        {
          "key": "A",
          "text": "Chondroklasten aus dem zirkulierenden Blutstrom"
        },
        {
          "key": "B",
          "text": "Tiefe Chondrozyten innerhalb der isogenen Gruppen"
        },
        {
          "key": "C",
          "text": "Benachbarte Osteozyten der äusseren Knochenlamelle"
        },
        {
          "key": "D",
          "text": "Chondroblasten aus dem chondrogenen Perichondrium"
        },
        {
          "key": "E",
          "text": "Fibrozyten aus dem straffen Stratum fibrosum des Periosts"
        }
      ],
      "correct": "D",
      "explanation": "Das appositionelle Wachstum (Dickenwachstum von aussen) erfolgt vom Perichondrium her: Mesenchymale bzw. chondrogene Vorläuferzellen der inneren Schicht (Stratum chondrogenicum) differenzieren sich zu Chondroblasten und lagern aussen neue Knorpelmatrix an. Das interstitielle Wachstum von innen heraus erfolgt hingegen durch Teilung bereits in Lakunen liegender Chondrozyten zu isogenen Gruppen (B falsch).",
      "source_ref": "2.01-2.03 - Tissu de soutien-Stützgewebe 1 Cartilage-Knorpel (Franck Girard).pdf, S. 28"
    },
    {
      "id": 18,
      "module": "Lokom",
      "topic": "Stützgewebe: Hyaliner Knorpel & Chondron (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q19_knorpel_chondron.png",
      "image_caption": "Histologischer Ausschnitt aus hyalinem Knorpel mit nummerierten Strukturen (1–5).",
      "stem": "Welche Ziffer im abgebildeten Schnitt durch hyalinen Knorpel kennzeichnet die kollagenreiche, weniger basophile Interterritorialmatrix (Zone interterritoriale)?",
      "options": [
        {
          "key": "A",
          "text": "Ziffer 1"
        },
        {
          "key": "B",
          "text": "Ziffer 2"
        },
        {
          "key": "C",
          "text": "Ziffer 3"
        },
        {
          "key": "D",
          "text": "Ziffer 4"
        },
        {
          "key": "E",
          "text": "Ziffer 5"
        }
      ],
      "correct": "B",
      "explanation": "Im hyalinen Knorpel bezeichnen: 1 = isogene Gruppe (durch Mitose aus einem Chondrozyten entstandener Zellklon), 2 = Interterritorialmatrix (heller angefärbter Bereich zwischen den Chondronen mit höherem Anteil an Kollagen Typ II), 3 = Chondrozyt in seiner Lakune, 4 = Territorialmatrix (basophiler, proteoglykanreicher Hof um die Lakunen), 5 = Chondron (funktionelle Einheit aus Chondrozyt(en), Lakune und Territorialhof).",
      "source_ref": "2.01-2.03 - Tissu de soutien-Stützgewebe 1 Cartilage-Knorpel (Franck Girard).pdf, S. 20"
    },
    {
      "id": 19,
      "module": "Lokom",
      "topic": "Stützgewebe: Knochenresorption & Osteoklasten",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welcher Zelltyp bildet beim Knochenumbau die sogenannten Howship-Lakunen, aus welcher Zelllinie stammt er ab und welcher pH-Wert herrscht dort lokal während der Resorption?",
      "options": [
        {
          "key": "A",
          "text": "Osteoblast; mesenchymale Stammzelle; lokaler pH ~7.8"
        },
        {
          "key": "B",
          "text": "Chondroklast; mesenchymale Vorläuferzelle; lokaler pH ~8.2"
        },
        {
          "key": "C",
          "text": "Osteozyt; hämatopoetische Stammzelle; lokaler pH ~7.4"
        },
        {
          "key": "D",
          "text": "Osteoprogenitorzelle; Neuralleiste; lokaler pH ~6.0"
        },
        {
          "key": "E",
          "text": "Osteoklast; Monozyten-Makrophagen-Linie; lokaler pH ~4.5"
        }
      ],
      "correct": "E",
      "explanation": "Osteoklasten sind grosse, mehrkernige (polyploide) Resorptionszellen, die durch Fusion von Vorläufern aus der hämatopoetischen Monozyten-Makrophagen-Linie entstehen. In der abgedichteten Howship-Lakune pumpen sie Protonen (H+) und lysosomale Hydrolasen ab, sodass der pH auf ca. 4.5 absinkt und sowohl die anorganische Hydroxylapatit-Mineralphase als auch das organische Osteoid (Kollagen Typ I) aufgelöst werden.",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 13"
    },
    {
      "id": 20,
      "module": "Lokom",
      "topic": "Stützgewebe: Lamellenknochen / Osteon (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q21_osteon_kompakta.png",
      "image_caption": "Querschnitt eines Knochenschliffs der Diaphyse eines langen Röhrenknochens.",
      "stem": "Welche Struktur verläuft im Zentrum der abgebildeten konzentrischen Knochenlamellen, und wie stehen benachbarte zentrale Kanäle quer zur Längsachse miteinander in Verbindung?",
      "options": [
        {
          "key": "A",
          "text": "Zentral verläuft der Volkmann-Kanal; Querverbindungen bilden Sharpey-Fasern."
        },
        {
          "key": "B",
          "text": "Zentral liegt rotes Knochenmark; Nährstoffe diffundieren allein über das Periost."
        },
        {
          "key": "C",
          "text": "Zentral liegt eine Knorpellakune; Querverbindungen erfolgen über Desmosomen."
        },
        {
          "key": "D",
          "text": "Zentral verläuft die Kittlinie; Querverbindungen verlaufen in der Generallamelle."
        },
        {
          "key": "E",
          "text": "Zentral verläuft der Havers-Kanal; Querverbindungen bilden Volkmann-Kanäle."
        }
      ],
      "correct": "E",
      "explanation": "Die Grundeinheit des kompakten Lamellenknochens ist das Osteon (Havers-System): 8–15 konzentrische Knochenlamellen umgeben einen längsverlaufenden Havers-Kanal, der Endost, Kapillaren und Nervenfasern enthält. Quer oder schräg verlaufende Volkmann-Kanäle verbinden die Havers-Kanäle untereinander sowie mit dem Periost und der Markhöhle. Die Osteozyten in den Lakunen kommunizieren über Fortsätze in den Canaliculi.",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 26"
    },
    {
      "id": 21,
      "module": "Lokom",
      "topic": "Muskelgewebe: Skelettmuskulatur & Ultrastruktur",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussage zu den strukturellen Veränderungen eines Skelettmuskel-Sarkomers während der isotonischen Kontraktion trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Die Breite der hellen I-Bande nimmt durch das tiefere Einschieben der Aktinfilamente deutlich ab."
        },
        {
          "key": "B",
          "text": "Die zentrale H-Zone innerhalb des A-Bandes verschmälert sich während der Verkürzung."
        },
        {
          "key": "C",
          "text": "Die Aktin- und Myosinfilamente verkürzen ihre eigene Moleküllänge jeweils aktiv um etwa 30 %."
        },
        {
          "key": "D",
          "text": "Die Breite des dunklen A-Bandes bleibt über den gesamten Kontraktionszyklus konstant."
        },
        {
          "key": "E",
          "text": "Der Abstand zwischen zwei benachbarten Z-Scheiben verkürzt sich entsprechend der Sarkomerverkürzung."
        }
      ],
      "correct": "C",
      "explanation": "Aussage C ist falsch (Gleitfilament-Theorie): Weder die Aktin- noch die Myosinfilamente verkürzen sich selbst — sie gleiten ATP-abhängig aneinander vorbei! Dadurch bleibt die A-Banden-Breite (Länge der Myosinfilamente) konstant, während sich Z-Scheiben annähern und I-Bande sowie H-Zone schmaler werden (A, B, D, E korrekt).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 37",
      "subtype": "A-neg"
    },
    {
      "id": 22,
      "module": "Lokom",
      "topic": "Muskelgewebe: Costamere & Muskeldystrophie",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welches Adapterprotein der Costamere verbindet im Skelettmuskel die Aktinfilamente des Zytoskeletts mit dem Transmembran-Glykoprotein-Komplex (Dystroglykane/Sarkoglykane) der Basalmembran und ist bei der Duchenne-Muskeldystrophie defekt?",
      "options": [
        {
          "key": "A",
          "text": "Troponin C"
        },
        {
          "key": "B",
          "text": "Nebulin"
        },
        {
          "key": "C",
          "text": "Connexin 43"
        },
        {
          "key": "D",
          "text": "Calmodulin"
        },
        {
          "key": "E",
          "text": "Dystrophin"
        }
      ],
      "correct": "E",
      "explanation": "Dystrophin ist ein grosses subsarkolemmales Adapterprotein im Dystrophin-Glykoprotein-Komplex der Costamere (verankert die Z-Scheiben über Aktin an der extrazellulären Basalmembran). Ein X-chromosomal-rezessiver Gendefekt des Dystrophins führt zur Duchenne-Muskeldystrophie mit Sarkolemm-Instabilität und progredienter Muskeldegeneration. Connexin 43 bildet Gap Junctions im Herzmuskel (C falsch); Calmodulin vermittelt die Kontraktion im glatten Muskel (D falsch).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 28"
    },
    {
      "id": 23,
      "module": "Zelle",
      "topic": "Methoden der Histologie: Färbungen (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q24_goldner_niere.png",
      "image_caption": "Histologischer Schnitt durch die Nierenrinde mit Glomerulus und Tubuli (Massstabsbalken 50 µm).",
      "stem": "Welche histologische Färbetechnik wurde im abgebildeten Nierenpräparat eingesetzt, bei der Zellkerne dunkelblau-violett, Zytoplasma rot-rosa und Kollagenfasern der extrazellulären Matrix leuchtend grün angefärbt werden?",
      "options": [
        {
          "key": "A",
          "text": "Goldner-Trichromfärbung (Kerne dunkel, Kollagen grün)"
        },
        {
          "key": "B",
          "text": "Standard-HE-Färbung (Hämatoxylin und Eosin)"
        },
        {
          "key": "C",
          "text": "Azan-Färbung (Azokarmin, Anilinblau, Orange G)"
        },
        {
          "key": "D",
          "text": "PAS-Reaktion (Periodic Acid–Schiff für Mukoide)"
        },
        {
          "key": "E",
          "text": "Nissl-Basophiliefärbung mittels Kresylviolett"
        }
      ],
      "correct": "A",
      "explanation": "Bei der Goldner-Trichromfärbung werden drei Farbstoffe kombiniert: Hämatoxylin färbt Zellkerne blau-violett, Säurefuchsin das Zytoplasma rot-rosa und Lichtgrün (Light green) die Kollagenfasern der EZM grün. Bei der HE-Färbung erscheinen auch Kollagenfasern blassrosa (B falsch); bei der Azan-Färbung werden Kollagenfasern leuchtend blau statt grün (C falsch); PAS färbt neutrale Mukopolysaccharide/Glykogen violett-magenta (D falsch).",
      "source_ref": "2.01-2.02 - Méthodes en histologie (Franck Girard).pdf, S. 19"
    },
    {
      "id": 24,
      "module": "Zelle",
      "topic": "Methoden der Histologie: Lichtmikroskopie",
      "type": "A",
      "tp_integrated": true,
      "image": null,
      "image_caption": null,
      "stem": "Wie ist das Auflösungsvermögen eines Lichtmikroskops definiert und in welcher Grössenordnung liegt es ungefähr?",
      "options": [
        {
          "key": "A",
          "text": "Es entspricht der maximalen Gesamtvergrösserung aus Okular mal Objektiv (~1000-fach)."
        },
        {
          "key": "B",
          "text": "Es beschreibt den freien Arbeitsabstand zwischen Objektivfrontlinse und Deckglas (~10 mm)."
        },
        {
          "key": "C",
          "text": "Es definiert die optimale Schnittdicke eines Paraffinschnitts im Mikrotom (ca. 5–10 µm)."
        },
        {
          "key": "D",
          "text": "Es ist der kleinste Abstand zweier getrennt wahrnehmbarer Punkte (ca. 0.2 µm im Licht)."
        },
        {
          "key": "E",
          "text": "Es beträgt dank der Lichtwellenlänge etwa 0.2 nm und macht einzelne Lipide sichtbar."
        }
      ],
      "correct": "D",
      "explanation": "Das Auflösungsvermögen (d_min ≈ 0.61 · λ / NA) ist der kleinste Abstand zweier Punkte, die noch als getrennte Strukturen aufgelöst werden können. Im konventionellen Lichtmikroskop liegt die Grenze wegen der Wellenlänge des sichtbaren Lichts bei ca. 0.2 µm (200 nm) — nicht 0.2 nm (das entspricht eher der Elektronenmikroskopie, E falsch). Vergrösserung (A) allein verbessert die physikalische Auflösung nicht.",
      "source_ref": "2.01-2.02 - Méthodes en histologie (Franck Girard).pdf, S. 3"
    },
    {
      "id": 25,
      "module": "Zelle",
      "topic": "Epithelgewebe: Exokrine Drüsen & Sekretionsmodus (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q26_talgdruese_hist.png",
      "image_caption": "HE-Schnitt der behaarten Haut mit Darstellung einer haarfollikelassoziierten Drüse.",
      "stem": "Welche Drüse ist im oberen linken Bereich dieses Hautpräparats neben dem Haarfollikel zu sehen und durch welchen Sekretionsmodus zeichnet sie sich aus?",
      "options": [
        {
          "key": "A",
          "text": "Ekkrine Schweissdrüse; merokrine Sekretion per Exozytose ohne Zellverlust"
        },
        {
          "key": "B",
          "text": "Endokrine Schilddrüsenfollikel; Abgabe der Vorstufen direkt ins Kapillarnetz"
        },
        {
          "key": "C",
          "text": "Apokrine Schweissdrüse; Abschnürung apikaler Zytoplasmabläschen ins Lumen"
        },
        {
          "key": "D",
          "text": "Brunner-Drüse des Duodenums; merokrine Sekretion eines alkalischen Mukus"
        },
        {
          "key": "E",
          "text": "Talgdrüse (Glandula sebacea); holokrine Sekretion durch gesamten Zellzerfall"
        }
      ],
      "correct": "E",
      "explanation": "Das Präparat zeigt neben den schräg angeschnittenen Haarfollikeln die typischen läppchenförmigen, verzweigten azinösen Talgdrüsen (Glandulae sebaceae) mit hellen, vakuolisierten (lipidreichen) Zellen. Talgdrüsen sezernieren holokrin: Die gesamte reifende Zelle füllt sich mit Lipidtropfen, stirbt ab (Apoptose/Pyknose) und bildet zusammen mit Zelltrümmern das Sekret (Sebum), während basale Stammzellen für Ersatz sorgen.",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe II (Franck Girard).pdf, S. 37"
    },
    {
      "id": 26,
      "module": "Zelle",
      "topic": "Epithelgewebe: Spezialisierungen & Klassifikation",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussage zur Klassifikation und den Oberflächendifferenzierungen von Epithelien ist FALSCH?",
      "options": [
        {
          "key": "A",
          "text": "Alle Zellen eines mehrreihigen (pseudostratifizierten) Epithels stehen in direktem Kontakt mit der Basalmembran, erreichen aber nicht alle die freie Oberfläche."
        },
        {
          "key": "B",
          "text": "Stereozilien im Nebenhoden (Epididymis) sind lange, unbewegliche apikale Fortsätze (Aktin-basiert), die der Resorption dienen."
        },
        {
          "key": "C",
          "text": "Kinozilien im Respirationstrakt enthalten Mikrotubuli und bewegen sich koordiniert zum Abtransport von Mukus."
        },
        {
          "key": "D",
          "text": "Oberflächenepithelien sind durch ein besonders dichtes Netz eigener intraepithelialer Blutkapillaren versorgt."
        },
        {
          "key": "E",
          "text": "Das Urothel (Übergangsepithel) besitzt apikale Deckzellen mit einer Plaque-reichen Crusta (Uroplakine) als Barriere gegen den Urin."
        }
      ],
      "correct": "D",
      "explanation": "Epithelien sind avaskulär — sie enthalten KEINE Blutgefässe, sondern werden per Diffusion aus dem darunterliegenden Bindegewebe (Lamina propria) durch die Basalmembran hindurch mit Sauerstoff und Nährstoffen versorgt (dafür enthalten sie freie Nervenendigungen). Alle anderen Aussagen (A: Definition mehrreihiges Epithel; B: Stereozilien vs. C: Kinozilien; E: Urothel mit Uroplakin-Crusta) sind korrekt.",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 23"
    },
    {
      "id": 27,
      "module": "Zelle",
      "topic": "Zellmembran: Ruhemembranpotential & Nernst (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q28_membranpotential_k.png",
      "image_caption": "Intrazelluläre Ableitung des Ruhemembranpotentials Vm bei Erhöhung von [K+]e (4 → 20 mmol/L).",
      "stem": "Im abgebildeten Experiment steigt [K+]e von 4 auf 20 mmol/L. Warum beträgt die tatsächlich gemessene Depolarisation der Zelle nur ΔVm = +22 mV (−75 → −53 mV), obwohl die Nernst-Gleichung für reines Kalium eine Verschiebung um +43 mV vorhersagt?",
      "options": [
        {
          "key": "A",
          "text": "Weil bei 20 mmol/L [K+]e eine geringe endliche Ruhepermeabilität für Na+ (gemäss GHK-Gleichung) die Depolarisation dämpft"
        },
        {
          "key": "B",
          "text": "Weil K+-Ionen beim Ruhemembranpotential positiv geladen sind und deshalb das Zellinnere hyperpolarisieren"
        },
        {
          "key": "C",
          "text": "Weil die Na+-K+-ATPase während des 20-mmol/L-Schritts K+ aktiv nach extrazellulär zurückpumpt"
        },
        {
          "key": "D",
          "text": "Weil alle spannungsgesteuerten Na+-Kanäle bei −75 mV bereits maximal geöffnet bleiben"
        },
        {
          "key": "E",
          "text": "Weil Cl−-Ionen durch die Membran völlig impermeabel sind und daher +43 mV verhindert werden"
        }
      ],
      "correct": "A",
      "explanation": "Bei einer reinen K+-Elektrode folgte Vm exakt der Nernst-Steigung (+61 mV pro 10-fachem Anstieg → +43 mV bei 5×). Eine reale Zellmembran besitzt neben einer hohen K+-Permeabilität (PK) eine kleine endliche Na+-Ruhepermeabilität (PNa), sodass Vm gemäss Goldman-Hodgkin-Katz-Gleichung zwischen EK und ENa liegt und die Steigung flacher verläuft (ΔVm = +22 mV statt +43 mV, A richtig).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 58",
      "svg": null
    },
    {
      "id": 28,
      "module": "Zelle",
      "topic": "Zellmembran: Tonizität & Wassertransport (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": null,
      "image_caption": null,
      "stem": "Was geschieht mit einem menschlichen Erythrozyten (intrazelluläre Osmolalität ≈ 290 mOsm/kg H2O), wenn er in eine 200 mM NaCl-Lösung gegeben wird (Annahme: vollständige Dissoziation von NaCl, Reflexionskoeffizient σ = 1)?",
      "options": [
        {
          "key": "A",
          "text": "Die Lösung ist exakt isotonisch (200 mOsm/L); das Erythrozytenvolumen bleibt konstant."
        },
        {
          "key": "B",
          "text": "Die Lösung ist hypotonisch; Wasser strömt ein, die Zelle schwillt stark an und platzt."
        },
        {
          "key": "C",
          "text": "Die Lösung ist hypertonisch (~400 mOsm/L); Wasser strömt osmotisch aus und die Zelle schrumpft."
        },
        {
          "key": "D",
          "text": "Na+ und Cl− diffundieren ungebremst in die Zelle, bis sich deren Osmolalität verdoppelt."
        },
        {
          "key": "E",
          "text": "Nur K+-Ionen verlassen die Zelle durch Aquaporine, während Wasser die Membran nicht passiert."
        }
      ],
      "correct": "C",
      "explanation": "Eine 200 mM (0.2 M) NaCl-Lösung dissoziiert in Na+ und Cl− und besitzt somit eine effektive Osmolalität (Tonizität) von ca. 2 × 200 = 400 mOsm/L. Verglichen mit dem Zytoplasma (~290–300 mOsm/kg) ist sie hypertonisch (eine isotone NaCl-Lösung ist 150 mM = 0.15 M = 300 mOsm/L). Da NaCl als nicht-permeables Elektrolyt wirkt, folgt Wasser seinem osmotischen Gradienten nach aussen und der Erythrozyt schrumpft. Aquaporine leiten selektiv Wasser, keine K+-Ionen (E falsch).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 41"
    },
    {
      "id": 29,
      "module": "Zelle",
      "topic": "Zellmembran: Voltage-Clamp & Kanalblocker (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q30_voltage_clamp_ttx_tea.png",
      "image_caption": "Voltage-Clamp-Messung am Axon unter Kontrollbedingungen sowie unter TTX und TEA.",
      "stem": "Betrachten Sie Spur 4 (+ TEA) im abgebildeten Voltage-Clamp-Protokoll. Warum fällt der isolierte Na+-Einwärtsstrom (I_Na) innerhalb von etwa 1–2 ms rasch wieder auf die Nulllinie zurück, obwohl das Haltepotential noch unverändert bei 0 mV geklemmt bleibt?",
      "options": [
        {
          "key": "A",
          "text": "Weil die intrazelluläre Na+-Konzentration innerhalb von 1 ms auf über 150 mmol/L ansteigt"
        },
        {
          "key": "B",
          "text": "Weil TEA nicht nur K+-Kanäle, sondern verzögert auch alle spannungsgesteuerten Na+-Kanäle blockiert"
        },
        {
          "key": "C",
          "text": "Weil die Na+-K+-ATPase den gesamten Na+-Einstrom im selben Millisekundenbereich aktiv umpumpt"
        },
        {
          "key": "D",
          "text": "Weil der Spannungssprung auf 0 mV bereits vor Erreichen von 1 ms auf −65 mV zurückschaltet"
        },
        {
          "key": "E",
          "text": "Weil spannungsgesteuerte Na+-Kanäle nach schneller Aktivierung rasch zeitabhängig inaktivieren"
        }
      ],
      "correct": "E",
      "explanation": "Spannungsgesteuerte Na+-Kanäle öffnen bei Depolarisation rasch (Aktivierungstor), schliessen sich aber innerhalb von ~1–2 ms durch ein spannungs-/zeitabhängiges Inaktivierungstor selbst bei anhaltender Depolarisation auf 0 mV (E richtig). Deshalb zeigt Spur 4 (+ TEA, K+-Kanäle blockiert) nur einen transienten Einwärtsstrom I_Na, während Spur 3 (+ TTX, Na+-Kanäle blockiert) den anhaltenden Auswärtsstrom I_K isoliert.",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 78",
      "svg": null
    },
    {
      "id": 30,
      "module": "Zelle",
      "topic": "Zellmembran: Aktiver vs. passiver Transport",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welcher der folgenden Membrantransporter benötigt für seinen Transportvorgang KEINE direkte oder indirekte metabolische Energie (ATP)?",
      "options": [
        {
          "key": "A",
          "text": "Na+-K+-ATPase der basolateralen Epithelzellmembran"
        },
        {
          "key": "B",
          "text": "SERCA (Ca2+-ATPase des sarkoplasmatischen Retikulums)"
        },
        {
          "key": "C",
          "text": "ABC-Transporter (ATP-Binding Cassette, z. B. MDR1)"
        },
        {
          "key": "D",
          "text": "H+-K+-ATPase der Belegzellen (Parietalzellen) des Magens"
        },
        {
          "key": "E",
          "text": "Aquaporin (z. B. AQP-1 / AQP-2)"
        }
      ],
      "correct": "E",
      "explanation": "Aquaporine sind wasserleitende Membrankanäle, die den passiven osmotischen Wassertransport entlang eines Wasserpotential- bzw. osmotischen Gradienten (erleichterte Diffusion ohne ATP-Hydrolyse) ermöglichen. Na+-K+-ATPase (A), SERCA (B), die gastrische H+-K+-ATPase (D) und ABC-Transporter (C) sind hingegen primär aktive Transportpumpen, die direkt ATP spalten.",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 20"
    },
    {
      "id": 31,
      "module": "Inform",
      "topic": "Gliazellen: Blut-Hirn-Schranke",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q32_blut_hirn_schranke.png",
      "image_caption": "Schematischer Querschnitt der Blut-Hirn-Schranke einer Gehirnkapillare.",
      "stem": "Welche Aussage zu den im Querschnitt der Blut-Hirn-Schranke dargestellten Strukturen und ihrer Barrierefunktion ist FALSCH?",
      "options": [
        {
          "key": "A",
          "text": "Tight Junctions (Claudin-5/Occludin) zwischen den Endothelzellen versiegeln den parazellulären Transportweg weitgehend."
        },
        {
          "key": "B",
          "text": "Das Hirnkapillar-Endothel weist zahlreiche breite Fenestrierungen und intensive unspezifische Transzytose-Vesikel auf."
        },
        {
          "key": "C",
          "text": "Perizyten liegen gemeinsam mit der umgebenden Basallamina direkt der Aussenseite des Endothels an."
        },
        {
          "key": "D",
          "text": "Astrozyten-Endfüsschen umscheiden die Hirnkapillare von aussen und induzieren bzw. regulieren Barriereeigenschaften."
        },
        {
          "key": "E",
          "text": "Lipophile kleine Gase und spezifisch transportierte Substrate (z. B. Glukose via GLUT1) passieren trotz Barriere ins ZNS."
        }
      ],
      "correct": "B",
      "explanation": "Aussage B ist falsch: Im Gegensatz zu peripheren fenestrierten Kapillaren (z. B. Niere/Endokrin) ist das Endothel der Blut-Hirn-Schranke unfenestriert, besitzt extrem wenige Transzytose-Vesikel und wird durch dichte Tight Junctions abgedichtet (A, C, D, E korrekt).",
      "source_ref": "1.02 - Gliazellen (Anne von Philipsborn).pdf, S. 13",
      "svg": null,
      "subtype": "A-neg"
    },
    {
      "id": 32,
      "module": "Inform",
      "topic": "Neurone: Morphologische Typen & Lokalisation",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussage über pseudounipolare Neurone der Spinalganglien und die morphologische Neuronenklassifikation ist FALSCH?",
      "options": [
        {
          "key": "A",
          "text": "Primär-afferente somatosensorische Neurone der Spinalganglien sind morphologisch überwiegend pseudounipolar."
        },
        {
          "key": "B",
          "text": "Vom Perikaryon eines pseudounipolaren Neurons entspringt ein Stamm, der sich T-förmig in peripheren und zentralen Ast teilt."
        },
        {
          "key": "C",
          "text": "Bipolare Neurone (mit genau einem Dendriten und einem Axon) dominieren typischerweise in Retina, Riechepithel und Innenohr."
        },
        {
          "key": "D",
          "text": "Multipolare Neurone besitzen mehrere Dendriten sowie ein Axon und stellen den häufigsten Bautyp im ZNS dar."
        },
        {
          "key": "E",
          "text": "In Spinalganglien liegen ausschliesslich multipolare Motoneurone, deren lange Dendriten direkt Skelettmuskeln innervieren."
        }
      ],
      "correct": "E",
      "explanation": "Aussage E ist falsch: In Spinalganglien (Hinterwurzelganglien) befinden sich die Perikaryen sensorischer pseudounipolarer Neurone — multipolare α-Motoneurone sitzen hingegen im Vorderhorn des Rückenmarks und verlassen es über die Vorderwurzel (A–D sind korrekt).",
      "source_ref": "1.03 - Ganglien und Nerven (Anne von Philipsborn).pdf, S. 7",
      "subtype": "A-neg"
    },
    {
      "id": 33,
      "module": "Inform",
      "topic": "Nervengewebe: Histologie der Ganglien (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q34_spinalganglion_hist.png",
      "image_caption": "Histologischer Längsschnitt (Bodian-Versilberung) eines peripheren Ganglions.",
      "stem": "Welche Kombination beschreibt das im Bodian-Präparat gezeigte Organ und seine dort eng an die Nervenzellkörper angelagerten Gliazellen zutreffend?",
      "options": [
        {
          "key": "A",
          "text": "Spinalganglion mit pseudounipolaren Perikaryen und Mantelzellen (Satellitenzellen)"
        },
        {
          "key": "B",
          "text": "Kleinhirnrinde (Cerebellum) mit grossen Purkinje-Zellen und Bergmann-Gliazellen"
        },
        {
          "key": "C",
          "text": "Arbeitsmyokard mit verzweigten Kardiomyozyten und dichten Glanzstreifen"
        },
        {
          "key": "D",
          "text": "Rückenmark-Vorderhorn mit Oligodendrozyten und Ependymzellen des Kanals"
        },
        {
          "key": "E",
          "text": "Hyaliner Knorpel der Trachea mit Chondronen in kleinen isogenen Zellgruppen"
        }
      ],
      "correct": "A",
      "explanation": "Das Bodian-Präparat zeigt einen Längsschnitt durch ein menschliches Spinalganglion (Bindegewebskapsel, dicht gelagerte grosse runde Perikaryen pseudounipolarer sensorischer Neurone sowie dazwischen durchziehende Nervenfaserbündel). Jedes Perikaryon im peripheren Ganglion wird von einer schützenden Schicht spezialisierter Gliazellen — den Mantelzellen (Satellitenzellen des PNS) — umgeben. Oligodendrozyten und Ependymzellen gehören ins ZNS (D falsch).",
      "source_ref": "1.03 - Ganglien und Nerven (Anne von Philipsborn).pdf, S. 9"
    },
    {
      "id": 34,
      "module": "Inform",
      "topic": "Neurophysiologie: Neurotransmitter & Rezeptoren",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welcher Wirkstoff oder Mechanismus blockiert postsynaptisch selektiv nikotinische Acetylcholin-Rezeptoren (nAChR) an der neuromuskulären Endplatte und führt zu einer schlaffen Muskellähmung?",
      "options": [
        {
          "key": "A",
          "text": "Atropin als kompetitiver Antagonist an muskarinischen ACh-Rezeptoren"
        },
        {
          "key": "B",
          "text": "Benzodiazepine als positive allosterische Modulatoren am GABAA-Rezeptor"
        },
        {
          "key": "C",
          "text": "Tetrodotoxin als hochselektiver Blocker spannungsgesteuerter Na+-Kanäle"
        },
        {
          "key": "D",
          "text": "Curare (D-Tubocurarin) als Antagonist an nikotinischen ACh-Rezeptoren"
        },
        {
          "key": "E",
          "text": "APV als selektiver kompetitiver Antagonist am NMDA-Glutamatrezeptor"
        }
      ],
      "correct": "D",
      "explanation": "Curare (D-Tubocurarin) ist ein kompetitiver Antagonist am ionotropen nikotinischen Acetylcholinrezeptor (nAChR) der motorischen Endplatte, verhindert die Endplattendepolarisation durch ACh und führt so zur Muskelrelaxation/Lähmung. Atropin blockiert hingegen metabotrope muskarinische ACh-Rezeptoren (A falsch). TTX blockiert spannungsgesteuerte Na+-Kanäle (C falsch), Benzodiazepine verstärken GABA an GABAA-Rezeptoren (B falsch), und APV hemmt NMDA-Rezeptoren (E falsch).",
      "source_ref": "2.09-2.10 - Neurotransmittersysteme (Michael Schmid).pdf, S. 20"
    },
    {
      "id": 35,
      "module": "Inform",
      "topic": "Neurophysiologie: Neurowissenschaftliche Methoden",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussage zu neurowissenschaftlichen Methoden trifft am besten zu?",
      "options": [
        {
          "key": "A",
          "text": "Die fMRT misst Aktionspotentiale einzelner Synapsen direkt mit einer zeitlichen Auflösung unter 1 ms."
        },
        {
          "key": "B",
          "text": "In der Optogenetik werden alle Neurone eines Areals unspezifisch durch Mikroelektroden depolarisiert."
        },
        {
          "key": "C",
          "text": "Das EEG liefert zwar eine mikrometergenaue räumliche Ortung, erfasst aber keine zeitlichen Rhythmen."
        },
        {
          "key": "D",
          "text": "Die fMRT erfasst neuronale Aktivität indirekt über das BOLD-Signal mit guter räumlicher, langsamer zeitlicher Auflösung."
        },
        {
          "key": "E",
          "text": "Bei der Einzelzell-Patch-Clamp-Ableitung wird ausschliesslich der zerebrale Blutfluss im Gesamtkortex gemessen."
        }
      ],
      "correct": "D",
      "explanation": "Die fMRT detektiert das BOLD-Signal (Blood Oxygen Level Dependent), also hämodynamische Veränderungen (Blutfluss/Oxyhämoglobin), als indirektes Korrelat neuronaler Aktivität; sie bietet eine gute nicht-invasive räumliche Auflösung (mm-Bereich), ist zeitlich jedoch durch die langsame Gefässantwort begrenzt (Sekunden). EEG hat umgekehrt eine sehr hohe zeitliche (ms), aber geringe räumliche Auflösung (C falsch). Optogenetik erlaubt eine zellspezifische Lichtsteuerung genetisch definierter Neurone über lichtempfindliche Opsine (B falsch).",
      "source_ref": "2.05-2.06 - Fortleitung des Aktionspotenzials (Michael Schmid).pdf, S. 33"
    },
    {
      "id": 36,
      "module": "Inform",
      "topic": "Neurophysiologie: Synaptische Übertragung & Postsynaptische Potentiale",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussage zur Signalübertragung an einer typischen exzitatorischen chemischen Synapse (z. B. glutamatergen Synapse im ZNS) trifft zu?",
      "options": [
        {
          "key": "A",
          "text": "Präsynaptisch löst ein Cl−-Einstrom über ligandengesteuerte Kanäle die Vesikelexozytose von Glutamat aus."
        },
        {
          "key": "B",
          "text": "Chemische Synapsen übertragen Signale über Gap Junctions ohne Verzögerung (< 0.1 ms) bidirektional."
        },
        {
          "key": "C",
          "text": "Präsynaptischer Ca2+-Einstrom triggert die Exozytose; postsynaptische Glutamat-Kationenkanäle erzeugen ein EPSP."
        },
        {
          "key": "D",
          "text": "Bereits ein einzelnes dendritisches EPSP löst an einer zentralen ZNS-Synapse regelmässig direkt ein Aktionspotential aus."
        },
        {
          "key": "E",
          "text": "Metabotrope Rezeptoren erzeugen über G-Proteine grundsätzlich schnellere Potentialänderungen als ionotrope Kanäle."
        }
      ],
      "correct": "C",
      "explanation": "An der chemischen Synapse öffnet das einlaufende Aktionspotential präsynaptische spannungsabhängige Ca2+-Kanäle, was die Exozytose der Neurotransmittervesikel triggert. Postsynaptisch öffnen ionotrope Glutamat- oder ACh-Rezeptoren Kationenkanäle; der überwiegende Na+-Einstrom depolarisiert die Membran als exzitatorisches postsynaptisches Potential (EPSP). Gap Junctions kennzeichnen elektrische Synapsen (B falsch). Ein einzelnes EPSP ist im ZNS meist unterschwellig und erfordert räumliche oder zeitliche Summation (D falsch); metabotrope GPCR-Antworten verlaufen über Second Messenger langsamer als direkte ionotrope Kanäle (E falsch).",
      "source_ref": "2.07-2.08 - Informationsübertragung an der Synapse (Michael Schmid).pdf, S. 28"
    },
    {
      "id": 37,
      "module": "Haut",
      "topic": "Histologie der Haut: Leistenhaut vs. Felderhaut (TP)",
      "type": "A",
      "tp_integrated": true,
      "image": "./assets/images/q37_leistenhaut_hist.png",
      "image_caption": "HE-Schnitt eines menschlichen Hautpräparats (Epidermis oben, Dermis unten).",
      "stem": "Welche Kombination beschreibt den hier abgebildeten Hauttyp und seine typischen Strukturmerkmale korrekt?",
      "options": [
        {
          "key": "A",
          "text": "Dünne Felderhaut; trägt zahlreiche Haarfollikel, Talgdrüsen und ein schmales Stratum corneum."
        },
        {
          "key": "B",
          "text": "Übergangsepithel (Urothel); besitzt apikale Deckzellen mit Crusta ohne Verhornung."
        },
        {
          "key": "C",
          "text": "Unverhorntes mehrschichtiges Plattenepithel einer Schleimhaut (z. B. Ösophagus) ohne Papillen."
        },
        {
          "key": "D",
          "text": "Dicke Leistenhaut; besitzt eine besonders hohe Dichte an Haarfollikeln und Talgdrüsen."
        },
        {
          "key": "E",
          "text": "Dicke Leistenhaut (Palma/Planta); dickes Stratum corneum, Stratum lucidum, haar- und talgdrüsenlos."
        }
      ],
      "correct": "E",
      "explanation": "Das Präparat zeigt ein extrem mächtiges Stratum corneum mit deutlichen Reteleisten/Papillen — typisch für die unbehaarte Leistenhaut (dicke Haut der Handflächen und Fusssohlen). Sie besitzt zusätzlich ein Stratum lucidum zwischen Stratum granulosum und Stratum corneum sowie reichlich ekkrine Schweissdrüsen, jedoch keine Haarfollikel und damit auch keine Talgdrüsen (Talgdrüsen sind stets haarfollikelassoziiert) und keine apokrinen Schweissdrüsen.",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 9"
    },
    {
      "id": 38,
      "module": "Haut",
      "topic": "Zellen der Epidermis: Immunabwehr & Mechanorezeption",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche residente Zellpopulation der Epidermis stammt aus dem Knochenmark (monozytär-dendritische Linie), befindet sich vorwiegend im Stratum spinosum und übernimmt die Phagozytose und Antigenpräsentation für T-Lymphozyten?",
      "options": [
        {
          "key": "A",
          "text": "Langerhans-Zellen (epidermale dendritische Immunzellen)"
        },
        {
          "key": "B",
          "text": "Merkel-Zellen als mechanorezeptive Zellen des Stratum basale"
        },
        {
          "key": "C",
          "text": "Melanozyten der Neuralleiste zur UV-Schutzpigmentierung"
        },
        {
          "key": "D",
          "text": "Abgeflachte, kernlose Korneozyten des Stratum corneum"
        },
        {
          "key": "E",
          "text": "Vater-Pacini-Lamellenkörperchen tief in der Subkutis"
        }
      ],
      "correct": "A",
      "explanation": "Langerhans-Zellen sind dendritische Immunzellen der Epidermis (vor allem im Stratum spinosum), die nach Antigenaufnahme und -prozessierung in drainierende Lymphknoten wandern und dort Antigene präsentieren. Melanozyten entstammen der Neuralleiste und bilden Melanin (C falsch), Merkel-Zellen sind Mechanorezeptoren im Stratum basale (B falsch), und Vater-Pacini-Körperchen sind eingekapselte Vibrationsrezeptoren im tiefen Dermis/Hypodermis-Bereich (E falsch).",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 28"
    },
    {
      "id": 39,
      "module": "Haut",
      "topic": "Epidermis: Schichten & Verhornung (EM)",
      "type": "A",
      "tp_integrated": false,
      "image": "./assets/images/q39_epidermis_em.png",
      "image_caption": "Vertikale Schichtung der Epidermis vom Stratum basale bis zum Stratum corneum.",
      "stem": "Welche Aussage zur Differenzierung der Keratinozyten entlang der abgebildeten Epidermisschichten (Stratum basale bis Stratum corneum) trifft NICHT zu?",
      "options": [
        {
          "key": "A",
          "text": "Im Stratum basale sitzen mitotisch aktive Stamm- und Basalzellen über Hemidesmosomen der Basallamina auf."
        },
        {
          "key": "B",
          "text": "Im Stratum spinosum sind die Zellen durch zahlreiche Desmosomen und intrazelluläre Keratinfilamentbündel mechanisch verankert."
        },
        {
          "key": "C",
          "text": "Im Stratum granulosum liegen Keratohyalingranula (Profilaggrin/Filaggrin) sowie Loricrin/Involucrin für die Zellhülle vor."
        },
        {
          "key": "D",
          "text": "Die lipidhaltigen Odland-Körperchen und Keratohyalingranula werden erst ganz apikal von kernlosen Zellen des Stratum corneum neu synthetisiert."
        },
        {
          "key": "E",
          "text": "Im Stratum corneum bilden abgeflachte, kernlose Korneozyten zusammen mit interzellulären Lipiden die äussere Schutzbarriere."
        }
      ],
      "correct": "D",
      "explanation": "Aussage D ist falsch: Profilaggrin/Filaggrin (Keratohyalingranula), Loricrin/Involucrin und Odland-Körperchen (Lamellar Bodies) werden bereits im Stratum granulosum synthetisiert und exozytiert — Korneozyten im Stratum corneum besitzen keinen Zellkern und keine Organellen zur Neusynthese mehr (A, B, C, E sind korrekt).",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 20",
      "svg": null,
      "subtype": "A-neg"
    },
    {
      "id": 40,
      "module": "SystemPhysiologie",
      "topic": "Integrative Physiologie: Barorezeptorreflex & Kreislauf",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche physiologischen Reaktionen treten als Teil des Barorezeptorreflexes auf, wenn der arterielle Blutdruck im Sinus caroticus und Aortenbogen akut ANSTEIGT?",
      "statements": [
        {
          "key": "A",
          "text": "Zunahme der Aktionspotentialfrequenz in den afferenten Nervenfasern des Sinus caroticus.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Zunahme der parasympathischen Aktivität (N. vagus) zum Herzen mit Senkung der Herzfrequenz.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Steigerung des sympathischen Vasokonstriktortonus an den systemischen Arteriolen.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Abnahme der Herzfrequenz und der Kontraktilität als negative Feedback-Antwort.",
          "correct": true
        }
      ],
      "explanation": "Ein akuter Blutdruckanstieg dehnt die Barorezeptoren in Sinus caroticus und Aortenbogen stärker: Die afferente Entladungsfrequenz steigt (A wahr). Im Hirnstamm wird daraufhin der Parasympathikus (N. vagus) aktiviert (B wahr) und der Sympathikus gehemmt — was Herzfrequenz und Kontraktilität senkt (D wahr) und eine Vasodilatation (Abnahme des peripheren Widerstands) auslöst, keine gesteigerte Vasokonstriktion (C falsch).",
      "source_ref": "9.01-9.02 - Hormonelle und neuronale Integration von Ganzkörperantworten (Zhihong Yang).pdf, S. 10"
    },
    {
      "id": 41,
      "module": "SystemPhysiologie",
      "topic": "Herz-Kreislauf: Mikrozirkulation & Ödemgenese",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Faktoren begünstigen gemäss der Starling-Gleichung und der Lymphdrainage die Entstehung eines interstitiellen Ödems?",
      "statements": [
        {
          "key": "A",
          "text": "Ein Abfall des hydrostatischen Kapillardrucks bei gleichzeitiger arteriolarer Konstriktion.",
          "correct": false
        },
        {
          "key": "B",
          "text": "Ein deutlicher Anstieg des kolloidosmotischen (onkotischen) Drucks im Blutplasma (Hyperalbuminämie).",
          "correct": false
        },
        {
          "key": "C",
          "text": "Eine Behinderung bzw. ein verminderter Abfluss über das Lymphgefässsystem.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Eine Abnahme der Kapillarpermeabilität für Plasmaproteine.",
          "correct": false
        }
      ],
      "explanation": "Nur C ist richtig (1/4): Verminderte Lymphdrainage staut interstitielle Flüssigkeit und Proteine im Interstitium → Ödem (C). Ein erniedrigter Kapillardruck (A), erhöhter Plasma-onkotischer Druck (B) und geringere Permeabilität (D) wirken der Netto-Filtration bzw. Ödembildung hingegen entgegen.",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 21"
    },
    {
      "id": 42,
      "module": "SystemPhysiologie",
      "topic": "Respiration: Lungenfunktion & Spirometrie",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zu den Lungenvolumina, der Spirometrie und dem Tiffeneau-Test sind zutreffend?",
      "statements": [
        {
          "key": "A",
          "text": "Das Residualvolumen (VR/RV) verbleibt nach maximaler Exspiration in der Lunge und kann nicht direkt mit einem einfachen Glockenspirometer gemessen werden.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Die totale Lungenkapazität (CPT/TLC) entspricht der Vitalkapazität abzüglich des Residualvolumens.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Der Tiffeneau-Index (FEV1 / FVC) beträgt bei Lungengesunden ca. 0.8 (80 %).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Nach einer normalen, ruhigen Ausatmung entspricht das in der Lunge verbleibende Luftvolumen dem Residualvolumen (VR) allein.",
          "correct": false
        }
      ],
      "explanation": "Das Residualvolumen (~1.5 L) kann auch bei maximaler Exspiration nicht ausgeatmet werden und erfordert indirekte Messverfahren wie Helium-Dilution (A wahr). Die totale Lungenkapazität (CPT) ist die SUMME aus Vitalkapazität und Residualvolumen (CPT = CV + VR; B falsch). Im Tiffeneau-Test werden normal ~80 % der forcierten Vitalkapazität in der ersten Sekunde ausgeatmet (C wahr). Nach normaler ruhiger Ausatmung verbleibt in der Lunge die funktionelle Residualkapazität (FRC = ERV + VR), nicht nur VR (D falsch).",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 36"
    },
    {
      "id": 43,
      "module": "SystemPhysiologie",
      "topic": "Renales System: Wasserhaushalt & Vasopressin (ADH)",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zur Regulation der Wasserrückresorption in der Niere und zur Wirkung von Vasopressin (ADH) treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Etwa zwei Drittel (~67 %) des glomerulär filtrierten Wassers werden konstitutiv im proximalen Tubulus (PT) rückresorbiert.",
          "correct": true
        },
        {
          "key": "B",
          "text": "ADH erhöht über V2-Rezeptoren den Einbau von Aquaporin-2 (AQP-2) in die apikale Membran der Sammelrohr-Hauptzellen.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Ohne ADH ist die apikale Membran des Sammelrohrs hochgradig wasserdurchlässig, sodass ein maximal konzentrierter Urin (1200 mOsm/kg) entsteht.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Das schnelle Trinken von 2 Litern reinem Wasser senkt die Plasmaosmolalität und hemmt die ADH-Sekretion.",
          "correct": true
        }
      ],
      "explanation": "Im proximalen Tubulus werden konstant ~67 % des filtrierten Wassers rückresorbiert (A wahr). Die Feinregulation erfolgt im Sammelrohr durch ADH, das den Einbau von AQP-2-Kanälen in die apikale Membran stimuliert (B wahr). Ohne ADH ist das Sammelrohr wasserundurchlässig und scheidet stark verdünnten Urin (~50 mOsm/kg) aus (C falsch). Trinken von 2 L reinem Wasser erzeugt eine Hypoosmolalität, hemmt die hypothalamischen Osmorezeptoren und unterdrückt die ADH-Freisetzung (D wahr).",
      "source_ref": "4.05-4.06 - Système rénal 3 (David Hoogewijs).pdf, S. 7"
    },
    {
      "id": 44,
      "module": "SystemPhysiologie",
      "topic": "Verdauung: Magen- und Dünndarmfunktionen",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Funktionen laufen physiologischerweise im Magen ab bzw. sind an die dortigen Zellen gekoppelt?",
      "statements": [
        {
          "key": "A",
          "text": "Sekretion von Salzsäure (HCl) und Intrinsic Factor durch die Parietalzellen (Belegzellen).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Aktivierung von Pepsinogen zu Pepsin durch den tiefen pH-Wert zur Grobspaltung von Proteinen.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Hauptort der vollständigen Resorption von Glukose, Aminosäuren und Lipiden über Zotten.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Vollständige Spaltung von Disacchariden (Laktose, Saccharose) durch Bürstensaum-Disaccharidasen des Magenfundus.",
          "correct": false
        }
      ],
      "explanation": "Die Parietalzellen (Belegzellen) des Magens sezernieren HCl (bakterizid und zur Aktivierung von Pepsinogen zu Pepsin) sowie den für die Vitamin-B12-Aufnahme nötigen Intrinsic Factor (A, B wahr). Die Resorption der Nährstoffe (Glukose, Aminosäuren, Lipide) und die finale Disaccharid-Spaltung am Bürstensaum (Laktase, Saccharase, Maltase) finden jedoch nicht im Magen, sondern im Dünndarm statt (C, D falsch).",
      "source_ref": "5.01-5.02 - Sytème digestif (Yann Ravussin).pdf, S. 47"
    },
    {
      "id": 45,
      "module": "SystemPhysiologie",
      "topic": "Endokrines System: Nebenniereninsuffizienz & Rezeptoren",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zu Steroidhormonen und zur primären Nebennierenrindeninsuffizienz (Morbus Addison) sind richtig?",
      "statements": [
        {
          "key": "A",
          "text": "Bei Morbus Addison führt der Aldosteronmangel typischerweise zu einer Hyperkaliämie und Natriumverlust (Hyponatriämie).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Der Cortisolmangel beim Morbus Addison führt durch fehlende Glukoneogenese typischerweise zu ausgeprägter Hyperglykämie und Hypertonie.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Steroidhormone binden an intrazelluläre (nukleäre) Rezeptoren, die als ligandenabhängige Transkriptionsfaktoren wirken.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Bei einer Hypophyseninsuffizienz (sekundäre Insuffizienz) steigt die ACTH-Sekretion stark über den Normalbereich an.",
          "correct": false
        }
      ],
      "explanation": "A und C sind richtig (2/4): Bei primärer NNR-Insuffizienz (M. Addison) verursacht Aldosteronmangel Na+-Verlust und Hyperkaliämie (A), während Cortisolmangel zu Hypoglykämie und Hypotonie führt (B falsch). Steroide wirken über nukleäre Rezeptoren (C). Bei sekundärer Insuffizienz (Hypophyse) ist ACTH erniedrigt, nicht erhöht (D falsch).",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 41"
    },
    {
      "id": 46,
      "module": "Lokom",
      "topic": "Bindegewebe: Spezialisierte Gewebe & Braunfett",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Eigenschaften treffen auf das braune Fettgewebe (Tissu adipeux brun) zu?",
      "statements": [
        {
          "key": "A",
          "text": "Die Adipozyten sind streng univakuolär (ein einziger riesiger Fettropfen) und enthalten kaum Mitochondrien.",
          "correct": false
        },
        {
          "key": "B",
          "text": "Das mitochondriale Protein UCP1 (Thermogenin) entkoppelt die oxidative Phosphorylierung von der ATP-Synthese und erzeugt Wärme.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Es kommt ausschliesslich im Erwachsenenalter jenseits des 60. Lebensjahrs vor und fehlt bei Neugeborenen komplett.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Es ist im Vergleich zum weissen Fettgewebe praktisch avaskulär und enthält kaum sympathische Nervenfasern.",
          "correct": false
        }
      ],
      "explanation": "Nur B ist richtig (1/4): Das Entkopplerprotein UCP1 (Thermogenin) ermöglicht zitterfreie Thermogenese in braunem Fettgewebe (B). Braune Adipozyten sind multilokulär und mitochondrienreich (A falsch), beim Neugeborenen reichlich (~5 % KG, C falsch) sowie stark vaskularisiert und sympathisch innerviert (D falsch).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe II (Franck Girard).pdf, S. 13"
    },
    {
      "id": 47,
      "module": "Lokom",
      "topic": "Stützgewebe: Knorpel & Knochenossifikation",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zu Knorpelgewebe und Knochenentwicklung (Ossifikation) sind richtig?",
      "statements": [
        {
          "key": "A",
          "text": "Beim Erwachsenen besitzt hyaliner Knorpel im Inneren weder Blutgefässe noch Lymphgefässe noch Nerven.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Der Nucleus pulposus der Bandscheiben ist von einem Anulus fibrosus aus Faserknorpel umgeben.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Bei der desmalen (membranösen) Ossifikation differenzieren sich Osteoblasten direkt aus mesenchymalen Membranen (z. B. Schädeldach, Klavikula).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Osteogenesis imperfecta («Glasknochenkrankheit») beruht auf einem Defekt des Kollagens Typ II im hyalinen Gelenkknorpel.",
          "correct": false
        }
      ],
      "explanation": "Reifer Knorpel ist frei von Blut-, Lymphgefässen und Nerven (A wahr; Ernährung per Diffusion aus dem Perichondrium bzw. der Synovialflüssigkeit). Bei der Bandscheibe umgibt ein Ring aus Faserknorpel (Anulus fibrosus) den gallertigen Nucleus pulposus (B wahr). Schädeldach, Gesichtsknochen und Klavikula entstehen durch direkte desmale Ossifikation ohne Knorpelvorlage (C wahr). Osteogenesis imperfecta beruht auf Mutationen in Kollagen Typ I (Knochenmatrix), nicht Typ II (D falsch).",
      "source_ref": "2.04-2.06 - Tissu de soutien-Stützgewebe 2 Os-Knochen (Franck Girard).pdf, S. 55"
    },
    {
      "id": 48,
      "module": "Lokom",
      "topic": "Muskelgewebe: Herzmuskulatur & Glanzstreifen (TP)",
      "type": "K'",
      "tp_integrated": true,
      "image": "./assets/images/q48_glanzstreifen_em.png",
      "image_caption": "Elektronenmikroskopische Aufnahme eines Glanzstreifens (Discus intercalaris) zwischen zwei Kardiomyozyten (Ziffern 1–4 und roter Pfeil).",
      "stem": "Welche Aussagen treffen auf die abgebildete Ultrastruktur der Herzmuskulatur und die darin markierten Komponenten der Glanzstreifen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Die quere Komponente enthält die Fascia adhaerens (1, Verankerung der Aktinfilamente) und Desmosomen (2, mechanische Stabilisierung über Desmin).",
          "correct": true
        },
        {
          "key": "B",
          "text": "In der longitudinalen Komponente (roter Pfeil) befinden sich Gap Junctions (Nexus, v. a. Connexin 43) zur schnellen elektrischen Erregungsausbreitung.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Die Glanzstreifen liegen immer exakt in der Mitte zwischen zwei Z-Scheiben im Zentrum des H-Bandes.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Kardiomyozyten bilden Diaden (ein T-Tubulus + eine Zisterne des SR auf Höhe der Z-Scheibe) und besitzen meist einen zentralen Zellkern.",
          "correct": true
        }
      ],
      "explanation": "Glanzstreifen verbinden Kardiomyozyten mechanisch und elektrisch anstelle bzw. auf Höhe von Z-Scheiben (nicht im H-Band; C falsch). Ihre transversale Stufe enthält Fasciae adhaerentes (1, Aktinverankerung) und Desmosomen (2, Desminverankerung) (A wahr), während die longitudinale Stufe Gap Junctions (roter Pfeil) für die funktionelle Synzytium-Kopplung trägt (B wahr). Zudem sind 3 = Mitochondrien, 4 = Myofibrille; Herzmuskelzellen besitzen Diaden und meist einen zentral gelegenen Kern (D wahr).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil2 (Elise Wattendorf).pdf, S. 52"
    },
    {
      "id": 49,
      "module": "Lokom",
      "topic": "Muskelgewebe: Vergleich der Muskeltypen",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zum Vergleich zwischen Skelett-, Herz- und glatter Muskulatur sind zutreffend?",
      "statements": [
        {
          "key": "A",
          "text": "Glatte Muskelzellen (Leiomyozyten) besitzen keine Sarkomere und zeigen daher im Lichtmikroskop keine Querstreifung.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Im Skelettmuskel liegen die zahlreichen Zellkerne randständig direkt unter dem Sarkolemm.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Die Regeneration von Skelettmuskelfasern nach Verletzungen erfolgt ausgehend von ruhenden Satellitenzellen (Myosatellitozyten) innerhalb der Basalmembran.",
          "correct": true
        },
        {
          "key": "D",
          "text": "In der Herzmuskulatur stehen benachbarte Kardiomyozyten über Gap Junctions (Connexone) in elektrischem Kontakt.",
          "correct": true
        }
      ],
      "explanation": "Glatte Muskelzellen sind spindelförmig mit zentralem Kern, ohne Sarkomer-Anordnung und daher ohne Querstreifung (A wahr). Skelettmuskelfasern sind vielkernige Synzytien mit randständigen Kernen (B wahr) und regenerieren mittels Satellitenzellen unter der Basalmembran (C wahr). Kardiomyozyten sind über Gap Junctions in den Glanzstreifen elektrisch gekoppelt und bilden ein funktionelles Synzytium (D wahr).",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil2 (Elise Wattendorf).pdf, S. 9"
    },
    {
      "id": 50,
      "module": "Lokom",
      "topic": "Bindegewebe & Stützgewebe: Kollagen & Zellen",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zur Kollagensynthese und zu spezialisierten Bindegewebszellen sind richtig?",
      "statements": [
        {
          "key": "A",
          "text": "Kollagen wird im rauen ER als Prokollagen synthetisiert, durch Hydroxylierung von Prolin und Lysin stabilisiert und erst extrazellulär zu Fibrillen zusammengelagert.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Kollagenfasern weisen in der Elektronenmikroskopie eine charakteristische Querstreifung (Periodizität ~67 nm) auf.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Fibroblasten besitzen ein stark basophiles Zytoplasma mit viel rauem ER und aktivem euchromatischem Zellkern.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Perizyten liegen im Inneren des Kapillarlumens und ersetzen dort die Endothelzellen.",
          "correct": false
        }
      ],
      "explanation": "Prokollagen entsteht im rER (inkl. Prolin-/Lysin-Hydroxylierung und Glykosylierung), wird exozytiert, durch Propeptidasen zu Tropokollagen gespalten und lagert sich extrazellulär zu charakteristisch quergestreiften Fibrillen zusammen (A, B wahr). Aktive Fibroblasten haben viel rER und einen grossen euchromatischen Kern (C wahr). Perizyten liegen aussen auf den Endothelzellen der Kapillaren innerhalb der Basallamina, nicht im Lumen (D falsch).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 31"
    },
    {
      "id": 51,
      "module": "Zelle",
      "topic": "Zellmembran: Na+-K+-ATPase & Gibbs-Donnan (TP)",
      "type": "K'",
      "tp_integrated": true,
      "image": null,
      "image_caption": null,
      "stem": "Was tritt ein, wenn die Na+-K+-ATPase einer tierischen Zelle durch Ouabain vollständig gehemmt wird?",
      "statements": [
        {
          "key": "A",
          "text": "Die intrazelluläre K+-Konzentration sinkt allmählich ab, während die intrazelluläre Na+-Konzentration ansteigt.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Das Ruhemembranpotential depolarisiert (wird weniger negativ).",
          "correct": true
        },
        {
          "key": "C",
          "text": "Durch den Ausfall der Pumpe schrumpft die Zelle stark, weil impermeable intrazelluläre Proteine Wasser aus dem Zytoplasma nach aussen pressen.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Sekundär aktive Na+-gekoppelte Transportprozesse (z. B. SGLT1) laufen unvermindert und dauerhaft schneller weiter.",
          "correct": false
        }
      ],
      "explanation": "A und B sind richtig (2/4): Ouabain hemmt die Na+-K+-ATPase, sodass die Ionengradienten zusammenbrechen (A) und Vm depolarisiert (B). Impermeable negativ geladene Proteine erzeugen durch den Gibbs-Donnan-Effekt einen osmotischen Wassereinstrom → Zellschwellung, keine Schrumpfung (C falsch). Ohne Na+-Gradient versagt auch SGLT1 (D falsch).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 29"
    },
    {
      "id": 52,
      "module": "Zelle",
      "topic": "Zellmembran: Permeabilität & Osmolarität (TP)",
      "type": "K'",
      "tp_integrated": true,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zur Permeabilität einer typischen biologischen Phospholipid-Doppelschicht ohne spezifische Transporter sind richtig?",
      "statements": [
        {
          "key": "A",
          "text": "Kleine unpolare Gase wie CO2 und O2 diffundieren mit sehr hoher Permeabilität (~10^−2 cm/s) durch die Membran.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Geladene Ionen wie Na+ und K+ besitzen ohne Ionenkanäle eine extrem niedrige Membranpermeabilität (~10^−12 cm/s).",
          "correct": true
        },
        {
          "key": "C",
          "text": "Glukose passiert eine reine Lipiddoppelschicht ohne GLUT-Transporter wesentlich schneller als Ethanol oder Harnstoff.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Ein Anstieg des Cholesteringehalts oder der Anteil langer gesättigter Fettsäuren verringert die Membranfluidität und die passive Wasserpermeabilität.",
          "correct": true
        }
      ],
      "explanation": "Nach der Permeabilitätsskala passieren kleine Gase (O2, CO2) und kleine lipophile Moleküle (Ethanol) die Lipiddoppelschicht sehr leicht (A wahr), Wasser und Harnstoff liegen dazwischen, während polare grössere Moleküle (Glukose ~10^−8 cm/s) und erst recht hydratisierte Ionen (Cl−, K+, Na+ ~10^−10 bis 10^−12 cm/s) ohne Transporter extrem schlecht permeieren (B wahr, C falsch). Cholesterin und gesättigte Fettsäuren reduzieren die Membranfluidität und damit die H2O-Diffusion (D wahr).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 38"
    },
    {
      "id": 53,
      "module": "Zelle",
      "topic": "Epithelgewebe: Zell-Zell-Kontakte & Polarität",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen über Zellverbindungen (Junktionen) in Epithelzellen sind korrekt?",
      "statements": [
        {
          "key": "A",
          "text": "Tight Junctions (Zonula occludens) liegen apikal, enthalten Claudine/Occludine und begrenzen als Zaun- und Barrierefunktion den parazellulären Raum.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Desmosomen (Macula adhaerens) verankern direkt dicke Myosinfilamente über gap-junction-Connexone ohne Beteiligung von Cadherinen.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Hemidesmosomen verbinden ausschliesslich zwei benachbarte Epithelzellen an der apikalen Zellmembran ohne Kontakt zur Basallamina.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Plasmodesmata sind typische kommunizierende Zellkontakte zwischen tierischen Enterozyten.",
          "correct": false
        }
      ],
      "explanation": "Nur A ist richtig (1/4): Tight Junctions versiegeln den parazellulären Spalt apikal und erhalten die apikal-basolaterale Polarität (A). Desmosomen verankern Zytokeratine über desmosomale Cadherine/Desmoplakin (B falsch); Hemidesmosomen verankern Zellen via Integrine an der Basallamina (C falsch); Plasmodesmata gehören zu Pflanzenzellen (D falsch).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe I (Franck Girard).pdf, S. 14"
    },
    {
      "id": 54,
      "module": "Zelle",
      "topic": "Epithelgewebe: Sekretionstypen & Becherzellen",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zu glandulären Epithelien und intraepithelialen Becherzellen (Cellules caliciformes) treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Becherzellen sind einzellige exokrine Drüsen in Darm- und Atemwegsepithel, die Muzine über Exozytose (merokrin) freisetzen.",
          "correct": true
        },
        {
          "key": "B",
          "text": "In der PAS-Reaktion färbt sich der Schleim (Muzine) der Becherzellen intensiv violett-rot an.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Bei der Metaplasie teilen sich Korneozyten im Stratum corneum unkontrolliert zu mehrreihigem Übergangsepithel des Nierenbeckens.",
          "correct": false
        },
        {
          "key": "D",
          "text": "Myoepithelzellen sind Skelettmuskelzellen, die exokrine Drüsenendstücke über motorische Endplatten willkürlich kontrahieren.",
          "correct": false
        }
      ],
      "explanation": "A und B sind richtig (2/4): Becherzellen sind einzellige merokrine Schleimdrüsen (A), deren neutrale/saure Glykoproteine stark PAS-positiv reagieren (B). Metaplasie bezeichnet eine reversible Gewebsumwandlung z. B. von respiratorischem Flimmerepithel zu mehrschichtigem Plattenepithel bei Rauchern (C falsch); Myoepithelzellen sind kontraktile Epithelzellen ohne Skelettmuskel-Endplatten (D falsch).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe II (Franck Girard).pdf, S. 32"
    },
    {
      "id": 55,
      "module": "Inform",
      "topic": "Neurophysiologie: Aktionspotential & Leitfähigkeiten",
      "type": "K'",
      "tp_integrated": false,
      "image": "./assets/images/q55_aktionspotenzial_kanaele.png",
      "image_caption": "Aktionspotential (Vm) sowie zugehörige Membranleitfähigkeiten g_Na+ und g_K+.",
      "stem": "Welche Aussagen über das abgebildete Aktionspotential (Vm) und die Leitfähigkeiten g_Na+ und g_K+ treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Das Maximum der Na+-Leitfähigkeit (g_Na+) wird zeitlich kurz vor oder während des Aufstrichs zum Overshoot (+30 mV) erreicht.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Die verzögerte Öffnung und langsamere Schliessung der K+-Kanäle (g_K+) überdauert die Repolarisation und erklärt die Nachhyperpolarisation (−80 mV).",
          "correct": true
        },
        {
          "key": "C",
          "text": "Beim Überschreiten des Schwellenpotentials (−55 mV) öffnet der initiale Na+-Einstrom weitere spannungsgesteuerte Na+-Kanäle (positive Rückkopplung).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Während des gesamten Verlaufs (0–5 ms) bleibt g_K+ stets grösser als g_Na+ und verhindert so ein positives Membranpotential.",
          "correct": false
        }
      ],
      "explanation": "A, B und C sind richtig (3/4): Im schnellen Aufstrich dominiert g_Na+ (A, C), sodass Vm in Richtung ENa (+30 mV Overshoot) steigt. Danach inaktivieren Na+-Kanäle, während verzögert aktivierte K+-Kanäle (g_K+) über −70 mV hinaus bis −80 mV repolarisieren (B). D ist falsch, da g_Na+ während des Aufstrichs g_K+ bei Weitem übertrifft.",
      "source_ref": "2.03-2.04 - Aktionspotenzial (Michael Schmid).pdf, S. 32",
      "svg": null
    },
    {
      "id": 56,
      "module": "Inform",
      "topic": "Neurophysiologie: Erregungsleitung & Myelin",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Faktoren erhöhen physiologischerweise die Fortleitungsgeschwindigkeit eines Aktionspotentials entlang eines Axons?",
      "statements": [
        {
          "key": "A",
          "text": "Ein grösserer Durchmesser des Axons (geringerer Längswiderstand).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Die Myelinisierung des Axons (Erhöhung des Membranwiderstands und Senkung der Membrankapazität, saltatorische Leitung).",
          "correct": true
        },
        {
          "key": "C",
          "text": "Der Verlust der Myelinscheide bei demyelinisierenden Erkrankungen (z. B. Multiple Sklerose).",
          "correct": false
        },
        {
          "key": "D",
          "text": "Die Blockade spannungsabhängiger Na+-Kanäle an den Ranvier-Schnürringen durch Lidocain.",
          "correct": false
        }
      ],
      "explanation": "Sowohl ein grösserer Axondurchmesser (niedrigerer innerer Längswiderstand r_i, grössere Längskonstante λ) als auch die Myelinisierung durch Oligodendrozyten (ZNS) oder Schwann-Zellen (PNS) mit saltatorischer Erregungsleitung von Schnürring zu Schnürring (Abstand 0.2–2.0 mm) beschleunigen die Leitungsgeschwindigkeit enorm (A, B wahr). Demyelinisierung (Multiple Sklerose) verlangsamt oder blockiert die Leitung (C falsch), und Lidocain verhindert als Na+-Kanal-Blocker die Weiterleitung von Aktionspotentialen (D falsch).",
      "source_ref": "2.05-2.06 - Fortleitung des Aktionspotenzials (Michael Schmid).pdf, S. 15"
    },
    {
      "id": 57,
      "module": "Inform",
      "topic": "Neurophysiologie: Synapsen & Neurotransmittersysteme",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zu chemischen und elektrischen Synapsen sowie zu Glutamat/GABA sind richtig?",
      "statements": [
        {
          "key": "A",
          "text": "Elektrische Synapsen beruhen auf Gap Junctions (Connexone), leiten Signale praktisch ohne Verzögerung (< 1 ms) und oft bidirektional.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Der NMDA-Glutamatrezeptor fungiert als Koinzidenzdetektor, da er bei Ruhepotential durch extrazelluläres Mg2+ blockiert ist und zur Öffnung sowohl Glutamat als auch eine Depolarisation benötigt.",
          "correct": true
        },
        {
          "key": "C",
          "text": "GABA ist der wichtigste inhibitorische Neurotransmitter im ZNS und öffnet am ionotropen GABAA-Rezeptor Cl−-Kanäle (IPSP).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Die synaptische Verzögerung einer chemischen Synapse beträgt typischerweise ca. 1–5 ms und hängt vom präsynaptischen Ca2+-Einstrom für die Exozytose ab.",
          "correct": true
        }
      ],
      "explanation": "Alle vier Aussagen (A, B, C, D) sind richtig (4/4): Elektrische Synapsen über Gap Junctions sind nahezu verzögerungsfrei (A), während chemische Synapsen durch Ca2+-abhängige Exozytose und Diffusion ca. 1–5 ms Verzögerung zeigen (D). NMDA (B) und GABAA (C) sind ebenfalls exakt beschrieben.",
      "source_ref": "2.09-2.10 - Neurotransmittersysteme (Michael Schmid).pdf, S. 9"
    },
    {
      "id": 58,
      "module": "Inform",
      "topic": "Glia & Axonaler Transport",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zu Gliazellen und zum axonalen Transport treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Mikrogliazellen entstehen wie Oligodendrozyten rein neuroektodermal aus dem Neuralrohr und bilden kompaktes Myelin.",
          "correct": false
        },
        {
          "key": "B",
          "text": "Eine myelinisierende Schwann-Zelle im PNS umhüllt mit bis zu dreissig Fortsätzen gleichzeitig dreissig verschiedene Axone.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Der anterograde axonale Transport (vom Soma zur Synapse, zum +-Ende der Mikrotubuli) wird hauptsächlich durch Kinesin-Motoren vermittelt.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Ependymzellen kommen ausschliesslich in peripheren Spinalnerven als Bestandteile des Epineuriums vor.",
          "correct": false
        }
      ],
      "explanation": "Nur C ist richtig (1/4): Kinesin transportiert Vesikel und Organellen anterograd entlang der Mikrotubuli zur Synapse (C; retrograd übernimmt Dynein). Mikroglia stammen mesodermal ab (A falsch); jede myelinisierende Schwann-Zelle wickelt im PNS nur EIN Axon-Internodium (B falsch); Ependymzellen kleiden die ZNS-Ventrikel/Zentralkanal aus (D falsch).",
      "source_ref": "1.04 - Synapsen und Axonaler Transport (Anne von Philipsborn).pdf, S. 19"
    },
    {
      "id": 59,
      "module": "Haut",
      "topic": "Hautanhangsgebilde: Schweissdrüsen (TP)",
      "type": "K'",
      "tp_integrated": true,
      "image": "./assets/images/q59_apokrine_schweissdruese.png",
      "image_caption": "Histologischer Schnitt durch ein Drüsenknäuel im tiefen Dermis-/Subkutis-Übergang.",
      "stem": "Welche Aussagen zu der hier histologisch dargestellten apokrinen Schweissdrüse (Glandula sudoripara apocrina) und anderen Hautdrüsen treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Apokrine Schweissdrüsen besitzen ein auffällig weites Lumen, ausgekleidet von einem einschichtigen kubischen bis zylindrischen Epithel, und werden von Myoepithelzellen umgeben.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Ihr Ausführungsgang mündet stets in einen Haarfollikel; sie kommen daher beim Menschen vorwiegend in Axillar-, Perianal- und Perigenitalregion (sowie als Moll-Drüsen am Augenlid) vor.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Im Gegensatz dazu sind ekkrine (merokrine) Schweissdrüsen besonders dicht in der Leistenhaut (Handflächen und Fusssohlen) vertreten und münden frei auf der Hautoberfläche.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Die ekkrinen Schweissdrüsen bilden den weitaus grösseren Anteil bei der menschlichen Thermoregulation über Verdunstungskälte als apokrine Drüsen.",
          "correct": true
        }
      ],
      "explanation": "Alle vier Aussagen (A, B, C, D) sind richtig (4/4): Apokrine Drüsen (Duftdrüsen) haben ein weites Lumen mit Myoepithel (A) und münden lokal begrenzt in Haarfollikel (B). Dagegen münden die zahlreichen ekkrinen Drüsen direkt auf der Epidermis (C) und leisten den Hauptteil der Thermoregulation (D).",
      "source_ref": "1.01-1.06 - Peau-Haut II.pdf, S. 13"
    },
    {
      "id": 60,
      "module": "Haut",
      "topic": "Dermis, Hypodermis & kutane Rezeptoren",
      "type": "K'",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussagen zum Aufbau von Dermis (Lederhaut), Hypodermis (Unterhaut) und kutanen Mechanorezeptoren sind richtig?",
      "statements": [
        {
          "key": "A",
          "text": "Das Stratum papillare der Dermis besteht aus lockerem Bindegewebe, während das darunterliegende Stratum reticulare aus straffem, geflechtartigem Bindegewebe (v. a. Kollagen I und elastische Fasern) aufgebaut ist.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Meissner-Tastkörperchen sitzen tief in der Subkutis und bestehen ausschliesslich aus mehrkernigen quergestreiften Muskelspindeln.",
          "correct": false
        },
        {
          "key": "C",
          "text": "Schmerz- und Temperaturempfinden der Haut werden überwiegend über freie Nervenendigungen (unmyelinisierte C- und dünne Aδ-Fasern) vermittelt.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Melanozyten kommen physiologischerweise in grosser Zahl im subkutanen weissen Fettgewebe der Hypodermis vor, nicht jedoch im Stratum basale der Epidermis.",
          "correct": false
        }
      ],
      "explanation": "A und C sind richtig (2/4): Die Dermis gliedert sich in ein lockeres Stratum papillare und ein straff-geflechtartiges Stratum reticulare (A). Schmerz/Temperatur laufen über freie Nervenendigungen (C). Meissner-Tastkörperchen liegen als spezialisierte Mechanorezeptoren in den dermalen Papillen der Leistenhaut (B falsch); Melanozyten sitzen im Stratum basale der Epidermis (D falsch).",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 40"
    }
  ]
};
  global.SME01202_EXAM_1 = EXAM_DATA;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = EXAM_DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
