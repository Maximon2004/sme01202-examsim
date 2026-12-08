/**
 * SME.01202 - Morphologische und funktionelle Grundlagen: Systeme Ia
 * Offizielle Prüfungssimulation (UNIFR BMS 1, 60 Fragen = 60 Punkte)
 *
 * Modulverteilung:
 *   - SystemPhysiologie : 18 Fragen (12 Typ A, 6 Typ K', 5 Bildfragen)
 *   - Lokom             : 15 Fragen (10 Typ A, 5 Typ K', 5 Bildfragen)
 *   - Zelle             : 12 Fragen ( 8 Typ A, 4 Typ K', 4 Bildfragen)
 *   - Inform            : 10 Fragen ( 6 Typ A, 4 Typ K', 3 Bildfragen)
 *   - Haut              :  5 Fragen ( 3 Typ A, 2 Typ K', 3 Bildfragen)
 *
 * Typenverteilung:
 *   - Typ A  (Fragen 1–39)  : 39 Fragen (65.0 %), je 5 Optionen (A–E), 1 beste/korrekte Antwort
 *   - Typ K' (Fragen 40–60) : 21 Fragen (35.0 %), je 4 Aussagen (A–D), unabhängig Wahr/Falsch
 *
 * Klassisches Script-Bundle für 100 % Offline-Betrieb über file:// ohne CORS-Fehler.
 */
(function (global) {
  "use strict";

  var EXAM_DATA = {
  "meta": {
    "code": "SME.01202",
    "title": "Morphologische und funktionelle Grundlagen – Systeme Ia",
    "institution": "Universität Freiburg (UNIFR) – BSc in Biomedizinischen Wissenschaften (BMS 1)",
    "examId": "exam_1",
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
      "image_caption": "Profil von Druck, Strömungsgeschwindigkeit und Gesamtquerschnitt im Kreislauf.",
      "stem": "Welche Aussage beschreibt anhand des abgebildeten Kreislaufprofils den Zusammenhang zwischen Gefässabschnitt, Druckabfall, Gesamtquerschnitt und Blutflussgeschwindigkeit im grossen Kreislauf am besten?",
      "options": [
        {
          "key": "A",
          "text": "Der grösste mittlere Druckabfall im systemischen Kreislauf erfolgt entlang der grossen elastischen Arterien vor den Arteriolen."
        },
        {
          "key": "B",
          "text": "Die Blutflussgeschwindigkeit ist in den Kapillaren minimal, weil dort der Gesamtquerschnitt aller parallel geschalteten Gefässe maximal ist."
        },
        {
          "key": "C",
          "text": "Die Blutflussgeschwindigkeit erreicht in den Hohlvenen ihr absolutes Minimum, da der venöse Druck unter 10 mmHg fällt."
        },
        {
          "key": "D",
          "text": "In den Lungenkapillaren liegt der mittlere hydrostatische Druck bei etwa 80–90 mmHg, um den Gasaustausch zu sichern."
        },
        {
          "key": "E",
          "text": "Der Gesamtquerschnitt der Aorta ist grösser als der Gesamtquerschnitt aller systemischen Kapillaren zusammen."
        }
      ],
      "correct": "B",
      "explanation": "Nach der Kontinuitätsgleichung (Q = v · A) bleibt das Herzzeitvolumen über alle Gefässabschnitte konstant; da die Kapillaren parallel geschaltet sind und einen riesigen Gesamtquerschnitt (~3000 cm² vs. ~4 cm² in der Aorta) bilden, sinkt die Strömungsgeschwindigkeit dort auf ein Minimum (< 0.1 cm/s). Der steilste Druckabfall findet in den Arteriolen (Widerstandsgefässe) statt, nicht in den grossen Arterien (A falsch). In den Venen steigt die Geschwindigkeit durch den abnehmenden Gesamtquerschnitt wieder an (C falsch). Der Lungenkreislauf ist ein Niederdrucksystem mit ~15 mmHg Mitteldruck in den Pulmonalarterien (D falsch), und der Aortenquerschnitt ist viel kleiner als der Kapillarquerschnitt (E falsch).",
      "source_ref": "2.01-2.04 - Einführung des Herz-Kreislauf-Systems (Zhihong Yang).pdf, S. 17"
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
          "text": "Purkinje-Fasern mit etwa 60 Schlägen/min"
        },
        {
          "key": "B",
          "text": "Arbeitsmyokard der Vorhöfe mit etwa 75 Schlägen/min"
        },
        {
          "key": "C",
          "text": "AV-Knoten (Atrioventrikularknoten) mit etwa 40 Schlägen/min"
        },
        {
          "key": "D",
          "text": "His-Bündel mit etwa 15 Schlägen/min"
        },
        {
          "key": "E",
          "text": "Arbeitsmyokard der Ventrikel mit etwa 80 Schlägen/min"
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
      "image_caption": "Sauerstoffkonzentration im Blut in Abhängigkeit vom Sauerstoffpartialdruck (PO2) unter drei Bedingungen.",
      "stem": "Das Diagramm zeigt die Sauerstoffkonzentration im Blut als Funktion des PO2 für Normalblut (Kurve A) sowie für zwei pathologische Zustände (Kurve B und Kurve C). Welcher Zustand entspricht Kurve B und warum?",
      "options": [
        {
          "key": "A",
          "text": "50 % Anämie, weil die Gesamtkapazität halbiert und die Kurve bei erhaltener Kooperativität nach rechts verlagert bleibt."
        },
        {
          "key": "B",
          "text": "50 % CO-Intoxikation (HbCO), weil CO die verbleibenden O2-Bindungsstellen blockiert, die Kooperativität aufhebt und die Kurve linksverlagert-hyperbolisch wird."
        },
        {
          "key": "C",
          "text": "Respiratorische Azidose (Bohr-Effekt), da ein Abfall des pH-Werts die O2-Affinität des Hämoglobins stark erhöht."
        },
        {
          "key": "D",
          "text": "Polycythämie, weil eine erhöhte Erythrozytenzahl das Plateau auf 100 mL O2/L absenkt."
        },
        {
          "key": "E",
          "text": "Höhenadaptation mit erhöhtem 2,3-BPG, weil dadurch die O2-Affinität des Hämoglobins linksverlagert wird."
        }
      ],
      "correct": "B",
      "explanation": "Sowohl bei 50 % Anämie (Kurve C) als auch bei 50 % CO-Vergiftung (Kurve B) sinkt die maximale O2-Transportkapazität auf ~100 mL O2/L (halbes Plateau). Bei der CO-Intoxikation stabilisiert gebundenes CO jedoch die R-Konformation des Hämoglobins: Der kooperative Effekt geht verloren, die Kurve wird hyperbolisch und nach links verschoben (höhere Affinität bei tiefem PO2, daher schlechtere O2-Abgabe ans Gewebe und schwere Hypoxie). Kurve C zeigt eine 50-%-Anämie mit normaler sigmoider Form (A falsch). Azidose und erhöhtes 2,3-BPG verschieben die Kurve nach rechts, nicht nach links (C, E falsch).",
      "source_ref": "3.01-3.04 - Système respiratoire (David Hoogewijs).pdf, S. 30"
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
          "text": "Hemmung des apikalen ENaC-Kanals im Sammelrohr; führt zu Hyperkaliämie."
        },
        {
          "key": "B",
          "text": "Blockade der basolateralen Na+-K+-ATPase im distalen Konvolut (DCT); führt zu Hyperkalzämie."
        },
        {
          "key": "C",
          "text": "Hemmung des SGLT2-Kotransporters im proximalen Tubulus; führt zu metabolischer Azidose."
        },
        {
          "key": "D",
          "text": "Antagonismus am V2-Rezeptor der Hauptzellen des Sammelrohrs; verhindert den Einbau von Aquaporin-2."
        },
        {
          "key": "E",
          "text": "Hemmung des Na+-K+-2Cl−-Kotransporters (NKCC2) in der dicken aufsteigenden Henle-Schleife (TAL); kann zu Hypokaliämie führen."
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
      "stem": "Welcher Wert entspricht bei einem normalen systemischen arteriellen Druck dem mit «?» markierten mittleren hydrostatischen Druck in den Glomeruluskapillaren, und welche Gefässreaktion würde diesen Druck direkt steigern?",
      "options": [
        {
          "key": "A",
          "text": "~20 mmHg; Vasokonstriktion der afferenten Arteriole (↑ Raff)"
        },
        {
          "key": "B",
          "text": "~50–55 mmHg; Vasokonstriktion der afferenten Arteriole (↑ Raff) und Vasodilatation der efferenten Arteriole (↓ Reff)"
        },
        {
          "key": "C",
          "text": "~95 mmHg; Vasodilatation der efferenten Arteriole (↓ Reff)"
        },
        {
          "key": "D",
          "text": "~50–55 mmHg; Vasodilatation der afferenten Arteriole (↓ Raff) oder Vasokonstriktion der efferenten Arteriole (↑ Reff)"
        },
        {
          "key": "E",
          "text": "~10 mmHg; Aktivierung des tubuloglomerulären Feedbacks durch erhöhtes NaCl an der Macula densa"
        }
      ],
      "correct": "D",
      "explanation": "Die Glomeruluskapillaren liegen zwischen zwei Arteriolen (afferent und efferent) und weisen daher einen deutlich höheren hydrostatischen Druck (~50–55 mmHg) als gewöhnliche systemische Kapillaren (~15–20 mmHg in den peritubulären Kapillaren) auf. Eine präglomeruläre Vasodilatation (↓ Raff) oder eine postglomeruläre Vasokonstriktion (↑ Reff) erhöht den Druck in den Glomeruluskapillaren (Pglom) und damit die GFR. Umgekehrt senken ↑ Raff oder ↓ Reff den glomerulären Kapillardruck (A, C, B falsch).",
      "source_ref": "4.03-4.04 - Système rénal 2 (David Hoogewijs).pdf, S. 8"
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
          "text": "Sie werden durch den SGLT1-Transporter im Ileum aktiv in den Blutkreislauf aufgenommen und dienen als sofortiger Energielieferant für Erythrozyten."
        },
        {
          "key": "B",
          "text": "Sie dienen dem intestinalen Mikrobiom als Substrat zur Fermentation (u. a. Bildung kurzkettiger Fettsäuren, SCFA) und fördern die Darmmotilität."
        },
        {
          "key": "C",
          "text": "Sie hemmen im Magen die Umwandlung von Pepsinogen zu Pepsin durch Neutralisation der Salzsäure."
        },
        {
          "key": "D",
          "text": "Sie werden durch Gallensalze in Chylomikronen verpackt und über die Lymphgefässe transportiert."
        },
        {
          "key": "E",
          "text": "Sie aktivieren im Duodenum direkt die Parietalzellen zur Sekretion von Intrinsic Factor."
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
      "image_caption": "Van-Slyke-Diagramm (PCO2 gegen [HCO3−]) mit Normalpunkt N und vier markierten Zustandsänderungen.",
      "stem": "Im Van-Slyke-Diagramm stellt Punkt N den arteriellen Normalzustand (pH 7.40, PCO2 40 mmHg, [HCO3−] 24 mmol/L) dar. Welche Kombination beschreibt eine akute respiratorische Azidose und deren anschliessende renale Kompensation?",
      "options": [
        {
          "key": "A",
          "text": "Erst Pfeil 3 (nach links unten), gefolgt von Pfeil 4 (senkrecht nach unten)"
        },
        {
          "key": "B",
          "text": "Erst Pfeil 1 (entlang der Pufferlinie nach rechts oben), gefolgt von Pfeil 2 (senkrecht nach oben zur Iso-pH-Linie 7.40)"
        },
        {
          "key": "C",
          "text": "Erst Pfeil 4 (senkrecht nach unten), gefolgt von Pfeil 1 (nach rechts oben)"
        },
        {
          "key": "D",
          "text": "Erst Pfeil 2 (senkrecht nach oben), gefolgt von Pfeil 3 (nach links unten)"
        },
        {
          "key": "E",
          "text": "Ausschiesslich der schwarze vertikale Pfeil nach unten bei konstantem PCO2 = 40 mmHg"
        }
      ],
      "correct": "B",
      "explanation": "Bei einer akuten respiratorischen Azidose (Hypoventilation) steigt der PCO2 und der Zustand bewegt sich entlang der normalen Nicht-Bikarbonat-Pufferlinie (48) nach rechts oben in den saureren Bereich (Pfeil 1, pH < 7.25–7.40). Bei längerem Bestehen kompensiert die Niere durch vermehrte H+-Ausscheidung und Rückresorption/Neubildung von HCO3−, was sich als vertikaler Anstieg von [HCO3−] bei konstant hohem PCO2 darstellt (Pfeil 2 zurück Richtung pH 7.40). Pfeil 3 + 4 zeigen die respiratorische Alkalose mit renaler Bikarbonatausscheidung (A falsch). Vertikale Verschiebungen bei PCO2 = 40 mmHg entsprechen metabolischen Störungen (E falsch).",
      "source_ref": "4.05-4.06 - Système rénal 3 (David Hoogewijs).pdf, S. 19"
    },
    {
      "id": 10,
      "module": "SystemPhysiologie",
      "topic": "Endokrines System: Transport & Halbwertszeit",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welche Aussage zur Pharmakokinetik und zum Bluttransport von Hormonen trifft am besten zu?",
      "options": [
        {
          "key": "A",
          "text": "Hydrophile Peptidhormone zirkulieren zu über 99 % an spezifische Trägerproteine gebunden und besitzen Halbwertszeiten von mehreren Tagen."
        },
        {
          "key": "B",
          "text": "Hydrophobe Hormone (Steroid- und Schilddrüsenhormone) sind im Blut überwiegend an Trägerproteine gebunden; nur der freie Anteil ist biologisch aktiv und diffundiert in Zielzellen."
        },
        {
          "key": "C",
          "text": "Katecholamine wie Adrenalin sind stark lipophil, durchqueren die Plasmamembran frei und binden an nukleäre Rezeptoren."
        },
        {
          "key": "D",
          "text": "Schilddrüsenhormone können in den Follikelzellen praktisch nicht gespeichert werden und werden nach Synthese sofort proteolytisch abgebaut."
        },
        {
          "key": "E",
          "text": "Steroidhormone werden in grossen Mengen in sekretorischen Granula gespeichert und durch Ca2+-abhängige Exozytose freigesetzt."
        }
      ],
      "correct": "B",
      "explanation": "Schlecht wasserlösliche (hydrophobe) Steroid- und Schilddrüsenhormone benötigen im Blut spezifische Trägerproteine (z. B. TBG, CBG, SHBG, Albumin), was ihre Halbwertszeit verlängert; biologisch wirksam ist stets die freie Fraktion. Peptidhormone und Katecholamine sind hydrophil, zirkulieren meist frei, haben kurze Halbwertszeiten von wenigen Minuten und wirken über Zelloberflächenrezeptoren (A, C falsch). Schilddrüsenhormone bilden die grosse Ausnahme bei der Speicherung (extrazelluläres Kolloid im Schilddrüsenfollikel, D falsch), während Steroidhormone nach Bedarf synthetisiert und nicht in Granula gespeichert werden (E falsch).",
      "source_ref": "6.01-6.02 - Physiologie des endokrinen Systems (Anna Lauber-Biason).pdf, S. 31"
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
          "text": "Erkennung konservierter mikrobieller Strukturen (PAMPs) durch keimbahnkodierte Rezeptoren (PRRs) innerhalb von Minuten bis Stunden"
        },
        {
          "key": "B",
          "text": "Klonale Selektion und Expansion antigenspezifischer Lymphozyten über mehrere Tage"
        },
        {
          "key": "C",
          "text": "Bildung von hochspezifischen langlebigen Gedächtnis-B- und -T-Zellen mit somatischer Hypermutation"
        },
        {
          "key": "D",
          "text": "Ausschliessliche Erkennung von Peptid-Antigenen, die auf MHC-I- oder MHC-II-Molekülen präsentiert werden"
        },
        {
          "key": "E",
          "text": "Sekretion von hochaffinen Antikörpern durch ausdifferenzierte Plasmazellen"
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
      "image_caption": "Laterale Ansicht der linken Grosshirnhemisphäre mit vier farblich markierten Kortexlappen (A–D).",
      "stem": "Welche Kombination ordnet einem der im Bild markierten Grosshirnlappen (A–D) seine korrekte Bezeichnung und primäre funktionelle Bedeutung zu?",
      "options": [
        {
          "key": "A",
          "text": "Lappen A = Parietallappen; Verarbeitung visueller Primärreize (V1)"
        },
        {
          "key": "B",
          "text": "Lappen B = Frontallappen; exekutive Kontrolle und primär-motorischer Kortex (M1)"
        },
        {
          "key": "C",
          "text": "Lappen C = Temporallappen; durch die Fissura Sylvii (Sulcus lateralis) nach dorsal begrenzt, beteiligt an auditorischer Verarbeitung und Objekterkennung"
        },
        {
          "key": "D",
          "text": "Lappen D = Temporallappen; Sitz des primär-somatosensorischen Kortex (S1)"
        },
        {
          "key": "E",
          "text": "Lappen A = Okzipitallappen; direkt rostral des Sulcus centralis gelegen"
        }
      ],
      "correct": "C",
      "explanation": "In der lateralen Ansicht der linken Hemisphäre entsprechen: A = Frontallappen (rostral des Sulcus centralis; Motorik/Exekutivfunktionen), B = Parietallappen (kaudal des Sulcus centralis; Somatosensorik S1), C = Temporallappen (ventral des Sulcus lateralis / Fissura Sylvii; Hören, Sprache, Objekterkennung wie FFA) und D = Okzipitallappen (kaudal; primärer visueller Kortex V1). Daher trifft nur C exakt zu.",
      "source_ref": "8.03-8.04 - Neurophysiologie_part2 (Michael Schmid).pdf, S. 23"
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
          "text": "Fibrozyten"
        },
        {
          "key": "B",
          "text": "Mastzellen (Mastozyten)"
        },
        {
          "key": "C",
          "text": "Plasmazellen"
        },
        {
          "key": "D",
          "text": "Osteozyten"
        },
        {
          "key": "E",
          "text": "Chondroblasten"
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
      "stem": "Welche Aussage zur extrazellulären Matrix (EZM) des Bindegewebes ist korrekt?",
      "options": [
        {
          "key": "A",
          "text": "Glykosaminoglykane (GAGs) sind unverzweigte, negativ geladene Polysaccharide aus sich wiederholenden Disaccharideinheiten, die stark Wasser binden."
        },
        {
          "key": "B",
          "text": "Fibronektin ist ein rein intrazelluläres Strukturprotein des Zytoskeletts ohne Bindungsstellen für Integrine."
        },
        {
          "key": "C",
          "text": "Retikulinfasern bestehen aus Kollagen Typ I und bilden die zugfesten Parallelbündel der Sehnen."
        },
        {
          "key": "D",
          "text": "Straffes, geflechtartiges (bitendines) Bindegewebe bildet die feine Lamina propria unter dem Darmepithel."
        },
        {
          "key": "E",
          "text": "In der Wharton-Sulze des Nabelschnur-Bindegewebes überwiegen dicht gepackte elastische Lamellen und kaum Grundsubstanz."
        }
      ],
      "correct": "A",
      "explanation": "Glykosaminoglykane (GAGs) wie Hyaluronsäure oder Chondroitinsulfat sind lange, stark polyanionische Polysaccharidketten aus Disaccharid-Wiederholungen, die Kationen und osmotisch viel Wasser binden und dadurch Druckresistenz verleihen. Fibronektin ist ein extrazelluläres Adhäsionsglykoprotein mit Bindungsstellen für Kollagen, GAGs und zelluläre Integrine (B falsch). Retikulinfasern bestehen aus Kollagen Typ III (C falsch). Die Lamina propria besteht aus lockerem Bindegewebe, während straffes geflechtartiges Bindegewebe z. B. Organkapseln und Dermis bildet (D falsch). Die Wharton-Sulze ist ein gallertiges Bindegewebe mit sehr viel Grundsubstanz (E falsch).",
      "source_ref": "1.01-1.06 - Tissu conjonctif - Bindegewebe I (Franck Girard).pdf, S. 38"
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
          "text": "Ohrmuschel (Pavillon de l’oreille)"
        },
        {
          "key": "B",
          "text": "Epiglottis (Kehldeckel)"
        },
        {
          "key": "C",
          "text": "Tuba auditiva (Eustachische Röhre)"
        },
        {
          "key": "D",
          "text": "Gelenkknorpel der Diarthrosen (Cartilage articulaire)"
        },
        {
          "key": "E",
          "text": "Kleine Bronchien (Bronchioli)"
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
          "text": "Chondroklasten aus dem Blutstrom"
        },
        {
          "key": "B",
          "text": "Bereits tief in der Matrix eingemauerte Chondrozyten isogener Gruppen"
        },
        {
          "key": "C",
          "text": "Osteozyten der benachbarten Kompakta"
        },
        {
          "key": "D",
          "text": "Chondroblasten aus dem inneren (chondrogenen) Stratum des Perichondriums"
        },
        {
          "key": "E",
          "text": "Fibrozyten des Stratum fibrosum des Periosts"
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
          "text": "Osteoblast; mesenchymale Stammzelle; pH ~7.8"
        },
        {
          "key": "B",
          "text": "Chondroklast; mesenchymale Vorläuferzelle; pH ~8.2"
        },
        {
          "key": "C",
          "text": "Osteozyt; hämatopoetische Linie; pH ~7.4"
        },
        {
          "key": "D",
          "text": "Osteoprogenitorzelle; Neuralleiste; pH ~6.0"
        },
        {
          "key": "E",
          "text": "Osteoklast; hämatopoetische Stammzelle (Monozyten-Makrophagen-Linie); pH ~4.5"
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
          "text": "Zentral verläuft der Volkmann-Kanal; Querverbindungen erfolgen über Sharpey-Fasern."
        },
        {
          "key": "B",
          "text": "Zentral liegt rotes Knochenmark ohne Gefässversorgung; Nährstoffe diffundieren ausschliesslich vom Periost."
        },
        {
          "key": "C",
          "text": "Zentral liegt ein Chondron; Querverbindungen erfolgen über Desmosomen."
        },
        {
          "key": "D",
          "text": "Zentral verläuft die Kittlinie; Querverbindungen erfolgen ausschliesslich über die äussere Generallamelle."
        },
        {
          "key": "E",
          "text": "Zentral verläuft der Havers-Kanal (mit Blutgefässen, Nerven und Endost); Querverbindungen zwischen Havers-Kanälen erfolgen über Volkmann-Kanäle."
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
      "stem": "Was verändert sich bei der isotonischen Kontraktion eines Skelettmuskel-Sarkomers hinsichtlich der Längen bzw. Breiten der einzelnen Zonen und Filamente?",
      "options": [
        {
          "key": "A",
          "text": "Sowohl das A-Band als auch das I-Band werden während der Kontraktion deutlich breiter."
        },
        {
          "key": "B",
          "text": "Die Aktin- und Myosinfilamente verkürzen sich jeweils um ca. 30 %, während das H-Band unverändert bleibt."
        },
        {
          "key": "C",
          "text": "Die Breite des I-Bandes und der H-Zone nimmt ab, während die Breite des A-Bandes und die Eigenlänge der Aktin- und Myosinfilamente konstant bleiben."
        },
        {
          "key": "D",
          "text": "Das A-Band verschwindet vollständig, weil die Z-Scheiben mit der M-Linie verschmelzen."
        },
        {
          "key": "E",
          "text": "Das H-Band verbreitert sich, weil die Aktinfilamente nach aussen aus dem A-Band geschoben werden."
        }
      ],
      "correct": "C",
      "explanation": "Nach dem Gleitfilamentmodell gleiten die dünnen Aktinfilamente tiefer zwischen die dicken Myosinfilamente in Richtung M-Linie, ohne dass sich die Filamente selbst verkürzen. Folglich rücken die Z-Scheiben zusammen: Das reine Aktin-Gebiet (I-Band) und das reine Myosin-Gebiet (H-Zone) verschmälern sich, während das A-Band (entspricht der konstanten Länge der Myosinfilamente) unverändert bleibt.",
      "source_ref": "3.01-3.05 - Muskelgewebe Teil1 (Elise Wattendorf).pdf, S. 37"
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
          "text": "Goldner-Trichromfärbung (Hämatoxylin, Säurefuchsin, Lichtgrün)"
        },
        {
          "key": "B",
          "text": "Hämatoxylin-Eosin-Färbung (HE)"
        },
        {
          "key": "C",
          "text": "Azan-Färbung (Azokarmin, Anilinblau, Orange G)"
        },
        {
          "key": "D",
          "text": "PAS-Reaktion (Periodic Acid–Schiff)"
        },
        {
          "key": "E",
          "text": "Nissl-Färbung mit Kresylviolett"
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
          "text": "Es entspricht der Gesamtvergrösserung (Okular × Objektiv) und beträgt maximal 1000-fach."
        },
        {
          "key": "B",
          "text": "Es ist der Arbeitsabstand zwischen Objektivlinse und Deckglas, typischerweise 10–20 mm."
        },
        {
          "key": "C",
          "text": "Es beschreibt die Dicke des Paraffinschnitts (ca. 5–10 µm), die mit dem Mikrotom erzeugt wird."
        },
        {
          "key": "D",
          "text": "Es ist der minimale Abstand zwischen zwei benachbarten Strukturen, ab dem diese noch getrennt wahrgenommen werden können (ca. 0.2 µm)."
        },
        {
          "key": "E",
          "text": "Es liegt durch die Wellenlänge des sichtbaren Lichts bei etwa 0.2 nm, sodass einzelne Membranphospholipide direkt sichtbar sind."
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
          "text": "Ekkrine Schweissdrüse; merokrine Sekretion (Exozytose ohne Zellverlust)"
        },
        {
          "key": "B",
          "text": "Endokrine Schilddrüsenfollikel; Sekretion ins Blutgefässsystem ohne Ausführungsgang"
        },
        {
          "key": "C",
          "text": "Apokrine Schweissdrüse; Abschnürung des apikalen Zytoplasmas"
        },
        {
          "key": "D",
          "text": "Brunner-Drüse; merokrine Sekretion eines alkalischen Schleims"
        },
        {
          "key": "E",
          "text": "Talgdrüse (Glandula sebacea); holokrine Sekretion (vollständiger Zerfall der lipidbeladenen Drüsenzelle)"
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
      "image_caption": "Intrazelluläre Messung des Membranpotentials (Vm) bei Änderung der extrazellulären Badkonzentration von Ion X von 4 auf 20 mmol/L.",
      "stem": "Bei der abgebildeten intrazellulären Ableitung (Einstich bei 4 mmol/L) depolarisiert das Membranpotential rasch von ca. −75 mV auf ca. −53 mV, sobald die extrazelluläre Konzentration von Ion X von 4 auf 20 mmol/L erhöht wird. Um welches Ion handelt es sich bei Ion X?",
      "options": [
        {
          "key": "A",
          "text": "K+"
        },
        {
          "key": "B",
          "text": "Na+"
        },
        {
          "key": "C",
          "text": "Ca2+"
        },
        {
          "key": "D",
          "text": "Cl−"
        },
        {
          "key": "E",
          "text": "HCO3−"
        }
      ],
      "correct": "A",
      "explanation": "In Ruhe weist die Zellmembran eine sehr hohe Leitfähigkeit (Permeabilität) für K+ auf, sodass Vm nahe beim Nernst-Gleichgewichtspotential von K+ (EK = 61.5 mV · log([K+]e / [K+]i)) liegt. Eine Erhöhung von [K+]e von 4 auf 20 mmol/L verkleinert den auswärts gerichteten Konzentrationsgradienten für K+, verschiebt EK um ca. +43 mV (und Vm gemäss Goldman-Gleichung um ~+22 mV) zu weniger negativen Werten, also eine Depolarisation. Bei Na+ oder Cl− liegt die physiologische extrazelluläre Konzentration um 110–145 mmol/L (nicht 4 mmol/L).",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 58"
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
          "text": "Die Lösung ist isotonisch; das Zellvolumen bleibt unverändert."
        },
        {
          "key": "B",
          "text": "Die Lösung ist hypotonisch; Wasser strömt ein, die Zelle schwillt an und hämolysiert."
        },
        {
          "key": "C",
          "text": "Die Lösung ist hypertonisch (ca. 400 mOsm/L); Wasser diffundiert aus der Zelle heraus und der Erythrozyt schrumpft."
        },
        {
          "key": "D",
          "text": "Na+ und Cl− diffundieren frei und ungebremst in den Erythrozyten, sodass sich die intrazelluläre Osmolalität verdoppelt."
        },
        {
          "key": "E",
          "text": "Nur die K+-Ionen verlassen die Zelle über Aquaporine, während Wasser nicht passieren kann."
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
      "image_caption": "Voltage-Clamp-Messung am Axon: Depolarisationssprung (1), Gesamtstrom (2) sowie isolierte Ströme unter zwei selektiven Blockern (3 und 4).",
      "stem": "Welche Zuordnung der pharmakologischen Kanalblocker («Blocker 1» in Spur 3, «Blocker 2» in Spur 4) und der jeweils verbleibenden Ionenströme ist richtig?",
      "options": [
        {
          "key": "A",
          "text": "Blocker 1 = Tetraethylammonium (TEA) blockiert K+-Kanäle → nur K+-Auswärtsstrom bleibt; Blocker 2 = Tetrodotoxin (TTX) blockiert Na+-Kanäle."
        },
        {
          "key": "B",
          "text": "Spur 3 zeigt einen reinen Na+-Einwärtsstrom nach Blockade durch TTX, Spur 4 einen reinen K+-Auswärtsstrom nach TEA."
        },
        {
          "key": "C",
          "text": "Blocker 1 = Ouabain blockiert die Na+-K+-ATPase; Blocker 2 = Kurare blockiert muskarinische ACh-Rezeptoren."
        },
        {
          "key": "D",
          "text": "Blocker 1 = TEA blockiert Ca2+-Kanäle; Blocker 2 = Atropin blockiert spannungsabhängige Cl−-Kanäle."
        },
        {
          "key": "E",
          "text": "Blocker 1 = Tetrodotoxin (TTX) blockiert spannungsabhängige Na+-Kanäle → nur verzögerter K+-Auswärtsstrom bleibt; Blocker 2 = Tetraethylammonium (TEA) blockiert K+-Kanäle → nur transienter Na+-Einwärtsstrom bleibt."
        }
      ],
      "correct": "E",
      "explanation": "Im Voltage-Clamp-Experiment zeigt Spur 2 nach Depolarisation zuerst einen raschen negativen Einwärtsstrom (Na+-Einstrom) und danach einen verzögerten positiven Auswärtsstrom (K+-Ausstrom). Appliziert man Tetrodotoxin (TTX, Kugelfischgift = Blocker 1 in Spur 3), werden die spannungsabhängigen Na+-Kanäle blockiert und es bleibt nur der K+-Auswärtsstrom übrig. Appliziert man Tetraethylammonium (TEA = Blocker 2 in Spur 4), werden die K+-Kanäle blockiert und man misst isoliert den schnellen, inaktivierenden Na+-Einwärtsstrom.",
      "source_ref": "3.01-3.08 - Physiologie der Zellmembran (Zhihong Yang).pdf, S. 78"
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
      "image_caption": "Elektronenmikroskopische Aufnahme einer Gehirnkapillare (Blut-Hirn-Schranke, Massstabsbalken 2 µm).",
      "stem": "Im elektronenmikroskopischen Bild einer Hirnkapillare sind vier Strukturen mit A–D markiert (und durch Pfeile Tight Junctions angedeutet). Welcher Buchstabe bezeichnet die von der Basallamina umschlossene Zelle B bzw. die Astrozyten-Endfüsschen?",
      "options": [
        {
          "key": "A",
          "text": "B ist ein Mikrogliazellkern; A ist das Endothelzellen-Lumen."
        },
        {
          "key": "B",
          "text": "B ist der Zellkern einer Endothelzelle (EC); A und D zeigen den Astrozyten bzw. dessen Endfüsschen (EF), die die Kapillare umhüllen."
        },
        {
          "key": "C",
          "text": "C ist eine Schwann-Zelle des peripheren Nervensystems."
        },
        {
          "key": "D",
          "text": "D ist ein Oligodendrozyt, der hier eine Myelinscheide um die Kapillare wickelt."
        },
        {
          "key": "E",
          "text": "A ist ein Ependymzell-Zilienrasen an der Ventrikelwand."
        }
      ],
      "correct": "B",
      "explanation": "Die Blut-Hirn-Schranke besteht aus nicht-fenestrierten Endothelzellen (B = angeschnittener länglicher Endothelzellkern EC), die durch Tight Junctions (Pfeile) abgedichtet sind, einer gemeinsamen Basallamina mit eingebetteten Perizyten (C = P) sowie den umhüllenden Endfüsschen von Astrozyten (A = Astrozyt, D = Endfüsschen EF). Schwann-Zellen kommen nur im PNS vor (C falsch), Oligodendrozyten myelinisieren ZNS-Axone und keine Kapillaren (D falsch).",
      "source_ref": "1.02 - Gliazellen (Anne von Philipsborn).pdf, S. 13"
    },
    {
      "id": 32,
      "module": "Inform",
      "topic": "Neurone: Morphologische Typen & Lokalisation",
      "type": "A",
      "tp_integrated": false,
      "image": null,
      "image_caption": null,
      "stem": "Welcher morphologische Neuronentyp ist charakteristisch für die primär-afferenten somatosensorischen Neurone in den Spinalganglien (Hinterwurzelganglien)?",
      "options": [
        {
          "key": "A",
          "text": "Pseudounipolare Neurone, deren einziger Fortsatz sich T-förmig in einen peripheren und einen zentralen Ast teilt"
        },
        {
          "key": "B",
          "text": "Multipolare Neurone mit zahlreichen stark verzweigten Dendriten"
        },
        {
          "key": "C",
          "text": "Bipolare Neurone, wie sie ausschliesslich im sympathischen Grenzstrang vorkommen"
        },
        {
          "key": "D",
          "text": "Purkinje-Zellen mit spalierbaumartigem Dendritenbaum"
        },
        {
          "key": "E",
          "text": "Anaxone Interneurone ohne myelinisierbaren Fortsatz"
        }
      ],
      "correct": "A",
      "explanation": "In den Spinalganglien (Hinterwurzelganglien) und sensorischen Hirnnervenganglien liegen pseudounipolare Neurone: Vom Soma entspringt ein gemeinsamer Stamm, der sich T-förmig in einen peripheren Fortsatz (von den Rezeptoren kommend) und einen zentralen Fortsatz (ins Rückenmark ziehend) aufteilt. Bipolare Neurone finden sich typischerweise in Retina, Riechschleimhaut und Innenohr (C falsch); multipolare Neurone dominieren im ZNS und in autonomen Ganglien (B falsch).",
      "source_ref": "1.03 - Ganglien und Nerven (Anne von Philipsborn).pdf, S. 7"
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
          "text": "Spinalganglion mit grossen runden Perikaryen pseudounipolarer Neurone, jeweils umgeben von einer Schicht aus Mantelzellen (Satellitenzellen)"
        },
        {
          "key": "B",
          "text": "Kleinhirnrinde (Cerebellum) mit Purkinje-Zellen und Bergmann-Glia"
        },
        {
          "key": "C",
          "text": "Myokard mit Kardiomyozyten und Glanzstreifen"
        },
        {
          "key": "D",
          "text": "Rückenmark-Vorderhorn mit Oligodendrozyten und Ependymzellen des Zentralkanals"
        },
        {
          "key": "E",
          "text": "Hyaliner Knorpel mit Chondronen in isogenen Gruppen"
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
          "text": "Atropin (Antagonist an muskarinischen ACh-Rezeptoren)"
        },
        {
          "key": "B",
          "text": "Benzodiazepine (positive allosterische Modulatoren am GABAA-Rezeptor)"
        },
        {
          "key": "C",
          "text": "Tetrodotoxin (Blocker spannungsabhängiger Na+-Kanäle)"
        },
        {
          "key": "D",
          "text": "Curare / D-Tubocurarin (kompetitiver Antagonist am nikotinischen ACh-Rezeptor)"
        },
        {
          "key": "E",
          "text": "APV (selektiver Antagonist am NMDA-Glutamatrezeptor)"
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
          "text": "Die funktionelle Magnetresonanztomographie (fMRT / fMRI) misst elektrische Aktionspotentiale einzelner Synapsen direkt mit einer zeitlichen Auflösung im Sub-Millisekundenbereich."
        },
        {
          "key": "B",
          "text": "In der Optogenetik werden alle Neurone eines Hirnareals unspezifisch durch elektrische Mikroelektroden depolarisiert."
        },
        {
          "key": "C",
          "text": "Die Elektroenzephalographie (EEG) besitzt eine räumliche Auflösung im Mikrometerbereich, kann aber zeitliche Rhythmen nicht erfassen."
        },
        {
          "key": "D",
          "text": "Die fMRT misst neuronale Aktivität indirekt über lokale Änderungen des Blutflusses und der Oxygenierung (BOLD-Signal) mit guter räumlicher, aber vergleichsweise langsamer zeitlicher Auflösung."
        },
        {
          "key": "E",
          "text": "Bei der Einzelzell-Patch-Clamp-Ableitung wird ausschliesslich der zerebrale Blutfluss im gesamten Kortex erfasst."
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
          "text": "Die Transmitterfreisetzung durch Exozytose wird in der Präsynapse primär durch einen Cl−-Einstrom über ligandengesteuerte Kanäle ausgelöst."
        },
        {
          "key": "B",
          "text": "An einer chemischen Synapse erfolgt die Erregungsweiterleitung über Gap Junctions ohne messbare synaptische Verzögerung (< 0.1 ms) bidirektional."
        },
        {
          "key": "C",
          "text": "Der präsynaptische Ca2+-Einstrom löst die Vesikelfusion aus; postsynaptisch öffnen ionotrope Glutamatrezeptoren Kationenkanäle, deren Na+-Einstrom zu einer Depolarisation (EPSP) führt."
        },
        {
          "key": "D",
          "text": "Ein einzelnes EPSP an einer dendritischen ZNS-Synapse reicht im Regelfall bereits aus, um am Axonhügel unmittelbar ein Aktionspotential auszulösen."
        },
        {
          "key": "E",
          "text": "Metabotrope Rezeptoren bewirken durch direkte Ionenkanal-Porenbildung stets eine schnellere postsynaptische Antwort als ionotrope Rezeptoren."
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
          "text": "Dünne Felderhaut (behaart); besitzt zahlreiche Haarfollikel, Talgdrüsen und ein dünnes Stratum corneum."
        },
        {
          "key": "B",
          "text": "Übergangsepithel (Urothel) mit apikaler Crusta zum Schutz vor mechanischem Abrieb."
        },
        {
          "key": "C",
          "text": "Unverhorntes mehrschichtiges Plattenepithel einer Schleimhaut (z. B. Ösophagus), erkennbar an den fehlenden Papillen."
        },
        {
          "key": "D",
          "text": "Dicke Leistenhaut; gekennzeichnet durch eine besonders hohe Dichte an apokrinen Schweissdrüsen und Talgdrüsen."
        },
        {
          "key": "E",
          "text": "Dicke Leistenhaut (unbehaart, z. B. Palma manus / Planta pedis); extrem dickes Stratum corneum, zusätzliches Stratum lucidum, keine Haarfollikel und keine Talgdrüsen."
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
          "text": "Langerhans-Zellen (epidermale dendritische Zellen)"
        },
        {
          "key": "B",
          "text": "Merkel-Zellen des Stratum basale"
        },
        {
          "key": "C",
          "text": "Melanozyten (aus der Neuralleiste)"
        },
        {
          "key": "D",
          "text": "Kornozyten des Stratum corneum"
        },
        {
          "key": "E",
          "text": "Vater-Pacini-Körperchen der Subkutis"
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
      "image_caption": "Elektronenmikroskopischer Vertikalschnitt durch die gesamte Epidermis (A–D von apikal nach basal, Massstabsbalken 5 µm).",
      "stem": "In welcher der mit A–D markierten Epidermisschichten werden Profilaggrin/Filaggrin (als elektronendichte Keratohyalingranula sichtbar) sowie Loricrin und Involucrin für den Aufbau der verhornten Zellhülle («cornified envelope») exprimiert?",
      "options": [
        {
          "key": "A",
          "text": "Schicht A (Stratum corneum)"
        },
        {
          "key": "B",
          "text": "Schicht B (Stratum granulosum)"
        },
        {
          "key": "C",
          "text": "Schicht C (Stratum spinosum)"
        },
        {
          "key": "D",
          "text": "Schicht D (Stratum basale)"
        },
        {
          "key": "E",
          "text": "Unterhalb von Schicht D in der Lamina reticularis der Dermis"
        }
      ],
      "correct": "B",
      "explanation": "Schicht B ist das Stratum granulosum, deutlich erkennbar an den dunklen, elektronendichten, nicht-membranumhüllten Keratohyalingranula (Profilaggrin/Filaggrin zur Bündelung der Keratinfilamente). Hier werden zudem Loricrin und Involucrin exprimiert sowie Lamellarkörperchen (Glykolipide) zwischen die Zellen sezerniert, um die wasserdichte Hautbarriere zu bilden. A = Stratum corneum (abgeflachte, kernlose Korneozyten), C = Stratum spinosum, D = Stratum basale auf der Basalmembran.",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 20"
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
          "text": "Eine Erhöhung des hydrostatischen Kapillardrucks (z. B. durch venöse Stauung).",
          "correct": true
        },
        {
          "key": "B",
          "text": "Eine Abnahme des kolloidosmotischen (onkotischen) Drucks des Blutplasmas (Hypoproteinämie).",
          "correct": true
        },
        {
          "key": "C",
          "text": "Eine Behinderung bzw. Abnahme des Lymphabflusses.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Eine Abnahme der Kapillarpermeabilität für Plasmaproteine.",
          "correct": false
        }
      ],
      "explanation": "Nach der Starling-Gleichung treibt der hydrostatische Kapillardruck Flüssigkeit ins Interstitium (A wahr), während der onkotische Druck der Plasmaproteine Wasser in der Kapillare zurückhält — sinkt er, verstärkt sich die Filtration (B wahr). Da täglich ca. 2–4 L überschüssiges Filtrat über die Lymphgefässe abtransportiert werden, führt ein verminderter Lymphfluss ebenfalls zum Ödem (C wahr). Eine Abnahme der Kapillarpermeabilität wirkt hingegen ödemverhindernd (erhöhte Permeabilität bei Entzündungen verursacht Ödeme; D falsch).",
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
          "text": "Der Cortisolmangel beim Morbus Addison bewirkt eher Hypoglykämie und Hypotonie statt Hyperglykämie und Hypertonie.",
          "correct": true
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
      "explanation": "Bei primärer NNR-Insuffizienz (Morbus Addison) fehlen Aldosteron und Cortisol: Aldosteronmangel vermindert die renale Na+-Rückresorption und K+-Ausscheidung → Hyponatriämie, Hypovolämie/Hypotonie und Hyperkaliämie (A wahr); Cortisolmangel führt zu Hypoglykämie und verstärkter Hypotonie (B wahr). Steroidrezeptoren sind intrazelluläre/nukleäre Rezeptoren (C wahr). Bei einer Hypophyseninsuffizienz ist das ACTH selbst vermindert (erhöht ist ACTH nur bei primärer NNR-Insuffizienz infolge fehlenden negativen Feedbacks; D falsch).",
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
          "text": "Die Adipozyten sind multilokulär (zahlreiche kleine Lipidtropfen) und sehr reich an Mitochondrien.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Das mitochondriale Protein UCP1 (Thermogenin) entkoppelt die oxidative Phosphorylierung von der ATP-Synthese und erzeugt Wärme.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Es macht beim Neugeborenen etwa 5 % des Körpergewichts aus und dient der zitterfreien Thermogenese.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Es ist im Vergleich zum weissen Fettgewebe praktisch avaskulär und enthält kaum sympathische Nervenfasern.",
          "correct": false
        }
      ],
      "explanation": "Braunes Fettgewebe besteht aus multilokulären Adipozyten mit zentralem Kern und sehr vielen Mitochondrien, deren Cytochrome und starke Vaskularisierung die braune Farbe bedingen (A wahr). Über UCP1 wird der Protonengradient zur Wärmeproduktion genutzt (zitterfreie Thermogenese, beim Neugeborenen ca. 5 % des Körpergewichts; B, C wahr). Es ist stark vaskularisiert und wird durch Kälte über das sympathische Nervensystem (Noradrenalin) stimuliert (D falsch).",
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
          "text": "Durch die nicht-diffusiblen negativ geladenen intrazellulären Proteine (Gibbs-Donnan-Effekt) strömt vermehrt Wasser in die Zelle ein und sie schwillt an.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Sekundär aktive Na+-gekoppelte Transportprozesse (z. B. SGLT1) laufen unvermindert und dauerhaft schneller weiter.",
          "correct": false
        }
      ],
      "explanation": "Die Na+-K+-ATPase hält den steilen Na+- (aussen hoch) und K+-Gradienten (innen hoch) aufrecht und wirkt dadurch dem osmotischen Einwärtszug der intrazellulären Proteine (Donnan-Effekt, Prinzip der doppelten Donnan-Balance) entgegen. Bei Blockade durch Ouabain gleichen sich die Na+/K+-Gradienten aus (A wahr), Vm depolarisiert (B wahr), die Zelle schwillt osmotisch an bis zur Lyse (C wahr) und der sekundär aktive Na+-getriebene Transport bricht zusammen (D falsch).",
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
          "text": "Tight Junctions (Zonula occludens) liegen ganz apikal, enthalten Claudine/Occludine und verhindern als Diffusionsbarriere den freien parazellulären Durchtritt sowie die Vermischung apikaler und basolateraler Membranproteine.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Desmosomen (Macula adhaerens) verankern Intermediärfilamente aus Zytokeratin über Desmoplakin/Cadherine (Desmoglein, Desmocollin) und verleihen mechanische Zugfestigkeit.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Hemidesmosomen verankern die Epithelzelle über Integrine an der Basalmembran.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Plasmodesmata sind typische kommunizierende Zellkontakte zwischen tierischen Enterozyten.",
          "correct": false
        }
      ],
      "explanation": "Tight Junctions dichten den Interzellularspalt apikal ab und erhalten die apiko-basale Polarität («Fence»-Funktion, A wahr). Desmosomen koppeln Zytokeratinfilamente benachbarter Zellen für mechanische Stabilität (B wahr), während Hemidesmosomen die Verankerung auf der Basalmembran leisten (C wahr). Plasmodesmata kommen nur in Pflanzenzellen vor — tierische Epithelzellen nutzen Gap Junctions (D falsch).",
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
          "text": "Bei der Metaplasie wandelt sich ein differenzierter Epitheltyp reversibel in einen anderen Epitheltyp um (z. B. respiratorisches Epithel zu Plattenepithel bei Rauchern).",
          "correct": true
        },
        {
          "key": "D",
          "text": "Myoepithelzellen sind Skelettmuskelzellen, die exokrine Drüsenendstücke über motorische Endplatten willkürlich kontrahieren.",
          "correct": false
        }
      ],
      "explanation": "Becherzellen sezernieren glykosylierte Muzine merokrin per Exozytose zum Schutz und zur Schmierung der Schleimhäute (A wahr) und färben sich wegen der Kohlenhydratanteile stark PAS-positiv (B wahr). Metaplasie ist die Anpassung/Umwandlung eines Epitheltyps in einen anderen bei chronischer Reizung (C wahr). Myoepithelzellen sind hingegen kontraktile Epithelzellen (ektodermal, Zytokeratin-positiv) unter vegetativer, nicht willkürlicher Kontrolle (D falsch).",
      "source_ref": "4.01-4.05 - Tissu épithélial - Epithelgewebe II (Franck Girard).pdf, S. 32"
    },
    {
      "id": 55,
      "module": "Inform",
      "topic": "Neurophysiologie: Aktionspotential & Leitfähigkeiten",
      "type": "K'",
      "tp_integrated": false,
      "image": "./assets/images/q55_aktionspotenzial_kanaele.png",
      "image_caption": "Zeitlicher Verlauf von Membranpotential, Leitfähigkeiten (X, Y), Strömen und Kanalzuständen (Kanal 1, Kanal 2) während eines Aktionspotentials.",
      "stem": "Welche Aussagen über die im Schema dargestellten Abläufe des Aktionspotentials treffen zu?",
      "statements": [
        {
          "key": "A",
          "text": "Kurve X zeigt die schnelle, vorübergehende Erhöhung der Na+-Leitfähigkeit (gNa), während Kurve Y die verzögerte K+-Leitfähigkeit (gK) darstellt.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Kanal 1 repräsentiert spannungsgesteuerte Na+-Kanäle, die nach der Depolarisation durch ein Inaktivierungstor (Kugel-Kette) vorübergehend blockiert werden.",
          "correct": true
        },
        {
          "key": "C",
          "text": "Die Nachhyperpolarisation zwischen ca. 1.5 und 4 ms entsteht, weil Kanal 2 (K+-Kanäle) noch verzögert geöffnet bleibt.",
          "correct": true
        },
        {
          "key": "D",
          "text": "Während der absoluten Refraktärzeit genügt bereits ein leicht überschwelliger Zweitreiz, um sofort ein zweites Aktionspotential gleicher Amplitude auszulösen.",
          "correct": false
        }
      ],
      "explanation": "Beim Aktionspotential steigt zunächst die Na+-Leitfähigkeit (X = gNa) steil an (positiver Rückkopplungskreis), gefolgt von einer raschen Inaktivierung der Na+-Kanäle (Kanal 1). Zeitlich verzögert steigt die K+-Leitfähigkeit (Y = gK, Kanal 2) und repolarisiert die Membran bis zur vorübergehenden Nachhyperpolarisation (A, B, C wahr). Während der absoluten Refraktärzeit sind die Na+-Kanäle inaktiviert, sodass selbst stärkste Reize kein neues Aktionspotential auslösen können (D falsch).",
      "source_ref": "2.03-2.04 - Aktionspotenzial (Michael Schmid).pdf, S. 32"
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
          "text": "Die synaptische Verzögerung einer chemischen Synapse beträgt typischerweise weniger als 0.05 ms und benötigt keinen Ca2+-Einstrom in die Präsynapse.",
          "correct": false
        }
      ],
      "explanation": "Elektrische Synapsen verbinden Zytoplasma direkt über Gap Junctions (< 1 ms, meist bidirektional, A wahr). NMDA-Rezeptoren benötigen sowohl Glutamatbindung als auch gleichzeitige postsynaptische Depolarisation zur Aufhebung des Mg2+-Blocks (B wahr). GABA hemmt im ZNS über Cl−-Einstrom durch GABAA-Rezeptoren (C wahr). Chemische Synapsen weisen dagegen eine Verzögerung von ca. 1–5 ms auf und hängen essenziell vom präsynaptischen Ca2+-Einstrom zur Vesikelfusion ab (D falsch).",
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
          "text": "Mikrogliazellen wandern während der Entwicklung aus dem Mesoderm/Dottersack ein und dienen als spezialisierte Makrophagen der Immunüberwachung im ZNS.",
          "correct": true
        },
        {
          "key": "B",
          "text": "Ein einzelner Oligodendrozyt myelinisiert im ZNS mehrere Axone (bis ca. 30 Internodien), während eine Schwann-Zelle im PNS stets nur ein einziges myelinisiertes Internodium bildet.",
          "correct": true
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
      "explanation": "Mikroglia entstammen als einzige ZNS-Gliazellen nicht dem Neuroektoderm, sondern hämatopoetischen Vorläufern (Makrophagenfunktion, A wahr). Oligodendrozyten (ZNS) bilden Myelin um mehrere Axone, Schwann-Zellen (PNS) nur um ein einzelnes myelinisiertes Axonsegment (B wahr). Kinesine laufen anterograd zum +-Ende der Mikrotubuli (Dyneine retrograd zum −-Ende; C wahr). Ependymzellen kleiden als einschichtiges Epithel die Hirnventrikel und den Zentralkanal des ZNS aus (D falsch).",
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
          "text": "Apokrine Schweissdrüsen dienen beim Menschen primär der quantitativen Thermoregulation über Verdunstungskälte auf dem gesamten Rücken.",
          "correct": false
        }
      ],
      "explanation": "Das Präparat zeigt typische weitlumige apokrine Schweissdrüsenendstücke mit einschichtigem Epithel und apikalen Sekretionskuppen (A wahr). Sie gehören zu den haarfollikelassoziierten Drüsen und sind beim Menschen auf spezifische Felderhaut-Areale (Axilla, Genital-/Perianalregion, Brustwarze, Moll-Drüsen) beschränkt (B wahr). Die Thermoregulation durch Schweissverdunstung am ganzen Körper übernehmen dagegen die ekkrinen (merokrinen) Schweissdrüsen, die auch in der Leistenhaut zahlreich sind (C wahr, D falsch).",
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
          "text": "Meissner-Tastkörperchen liegen in den dermalen Papillen der Leistenhaut (z. B. Fingerbeeren) und vermitteln die feine Berührungsempfindlichkeit.",
          "correct": true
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
      "explanation": "Die Dermis gliedert sich in das gefässreiche, lockere Stratum papillare und das zugfeste, geflechtartige Stratum reticulare (A wahr). In den Papillen der unbehaarten Leistenhaut sitzen Meissner-Körperchen für feine Druck-/Berührungsreize (B wahr), während freie Nervenendigungen bis in die Epidermis vordringen und Nozizeption (Schmerz) sowie Thermozeption vermitteln (C wahr). Melanozyten liegen hingegen im Stratum basale der Epidermis (Verhältnis ca. 1:10 zu basalen Keratinozyten), während die Hypodermis aus weissem unilokulärem Fettgewebe besteht (D falsch).",
      "source_ref": "1.01-1.06 - Peau-Haut I.pdf, S. 40"
    }
  ]
};

  global.SME01202_EXAM_1 = EXAM_DATA;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = EXAM_DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
