/**
 * SME.01202 ExamSim — Offline Exam Engine, Scoring, Timing & Lightbox
 * Exportiert reine Kernfunktionen für automatisierte Node.js-Tests.
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "sme01202_exam1_v1";
  var LAST_RESULT_KEY = "sme01202_exam1_last_result_v1";
  var HISTORY_KEY = "sme01202_exam1_history_v1";
  var LANG_STORAGE_KEY = "sme01202_lang_v1";
  var PIN_CODE = "2027";
  var PIN_SESSION_KEY = "sme01202_pin_unlocked_v1";

  var I18N = {
    de: {
      pageTitle: "Probeklausur 1 — SME.01202 (UNIFR BMS 1)",
      pinTitle: "Prüfungszugang",
      pinSubtitle: "Bitte geben Sie den 4-stelligen PIN ein, um die Prüfungssimulation zu öffnen.",
      pinUnlock: "Entsperren",
      pinWrong: "Falscher PIN",
      badgeActive: "Aktiv",
      badgeSwitch: "Wechseln",
      pk1Meta: "60 Fragen · 120/150 Min",
      pk1Title: "Probeklausur 1",
      pk1Sub: "Systeme Ia · Histologie/EM-Bilder & SVG-Diagramme",
      pk2Meta: "50 Fragen · 0 Überschneidungen",
      pk2Title: "Probeklausur 2",
      pk2Sub: "Altklausur-Kalibrierung · Sofort-Stopp, Pause & Fehlerarten",
      kickerUni: "Universität Freiburg (UNIFR)",
      kickerProgram: "BSc Biomedizinische Wissenschaften (BMS 1)",
      kickerMode: "Offline-Prüfungsmodus",
      startTitle: "Probeklausur 1 — SME.01202: Morphologische und funktionelle Grundlagen (Systeme Ia)",
      startSubtitle: "Realistische Prüfungssimulation nach offiziellem UNIFR-Blueprint: 60 Fragen (60 Punkte), Typ A und Typ K\u2019, integrierte Histologie- und Physiologie-Abbildungen sowie exakte SME-Notenskala ohne Rundung.",
      resumeTitle: "Aktive Prüfung gespeichert",
      btnResume: "Prüfung fortsetzen",
      btnDiscard: "Verwerfen",
      lastResultTitle: "Letztes Ergebnis gespeichert",
      btnOpenLastResult: "Letztes Ergebnis öffnen",
      historyHeading: "Verlauf & Fortschritt (Probeklausur 1)",
      thAttempt: "Versuch",
      thDate: "Datum",
      thPoints: "Punkte",
      thPercent: "Prozent",
      thGrade: "Note",
      thMistakes: "Fehler",
      thTrend: "Trend",
      blueprintHeading: "Prüfungs-Blueprint (SME.01202)",
      thModule: "Modul",
      thQuestionsPoints: "Fragen / Punkte",
      totalPrefix: "Total (inkl. TP-Integration &",
      totalSuffix: "Bildfragen)",
      ruleTypeA: "<strong>Typ A (Fragen 1–39):</strong> 5 Optionen (A–E), 1 beste/korrekte Antwort (1.0 Punkt).",
      ruleTypeK: "<strong>Typ K\u2019 (Fragen 40–60):</strong> 4 unabhängige Aussagen (Wahr/Falsch): 4/4 = 1.0 Pkt., 3/4 = 0.5 Pkt., &le; 2/4 = 0 Pkt.",
      ruleStrict: "<strong>Strikter Prüfungsmodus:</strong> Keine Lösungen oder Erklärungen bis zur Abgabe; stiller Zeittracker pro Frage.",
      rulePass: "<strong>Bestehensgrenze (SME):</strong> 60.0 % = Note 4.0 (keine Rundung).",
      durationHeading: "Prüfungsdauer wählen",
      dur120Title: "120 Minuten",
      dur120Desc: "Strafferes Training (2.0 Min./Frage)",
      dur120Badge: "Standard",
      dur150Title: "150 Minuten",
      dur150Desc: "Offizielle SME.01202-Zeit (2.5 Min./Frage)",
      dur150Badge: "Offiziell",
      btnStartExam: "Prüfung starten",
      btnExportPaperNoSol: "Prüfungsbogen ohne Lösungen (.md)",
      btnSubmitExam: "Prüfung abgeben",
      tpBadge: "TP-Relevant",
      btnFlag: "Markiert",
      btnConfSicher: "Sicher",
      btnConfGeraten: "Geraten",
      zoomHint: "Tippen zum Vergrössern",
      btnPrev: "\u2190 Zurück",
      btnNext: "Weiter \u2192",
      btnNextSubmit: "Zur Abgabe \u2192",
      navTitle: "Fragen 1–60",
      legAnswered: "Beantwortet",
      legOpen: "Offen",
      legPartial: "Teilweise (K\u2019)",
      legFlagged: "Markiert",
      revKickerLeft: "SME.01202 Auswertung",
      revKickerRight: "Offizielle UNIFR-Notenskala (ohne Rundung)",
      revTitle: "Prüfungsergebnis & Detailanalyse",
      incSkipped: "inkl. Übersprungene",
      btnExportPaper: "Prüfungsbogen (.md)",
      btnExportKey: "Lösungsschlüssel (.md)",
      btnNewAttempt: "Neue Prüfung starten",
      gradeLabel: "SME-Note",
      kpiHeading: "Kennzahlen",
      kpiTotalPoints: "Gesamtpunktzahl",
      kpiPercent: "Prozent (exakt)",
      kpiTime: "Benötigte Zeit",
      kpiAvgTime: "\u00d8 Zeit / Frage",
      kpiSicherFalsch: "Sicher aber Falsch",
      kpiTypeSplit: "Typ A / Typ K\u2019",
      revByModule: "Ergebnis nach Modul",
      revScaleHeading: "Offizielle SME-Notenskala",
      thThreshold: "Schwelle",
      filterAll: "Alle (60)",
      filterWrong: "Falsch / Teilpunkte",
      filterFlagged: "Markiert",
      filterSlowest: "Langsamste",
      filterSicherFalsch: "Sicher aber Falsch",
      allModules: "Alle Module",
      submitModalTitle: "Prüfung jetzt abgeben?",
      submitModalDesc: "Nach der Abgabe werden Ihre Antworten ausgewertet und Lösungen sowie Quellenverweise freigeschaltet.",
      statAnswered: "Beantwortet",
      statUnanswered: "Unbeantwortet / Teilw.",
      statFlagged: "Markiert",
      statRemaining: "Restzeit",
      btnCancelSubmit: "Weiter prüfen",
      btnConfirmSubmit: "Definitiv abgeben",
      lbHint: "Pinch-to-Zoom oder Doppeltippen zum Vergrössern \u00b7 Ziehen zum Verschieben \u00b7 Esc zum Schliessen",
      qWord: "Frage",
      answeredWord: "beantwortet",
      pkPrefix: "PK 1 · Frage ",
      typeALabel: "Typ A (1 aus 5)",
      typeKLabel: "Typ K' (4× Wahr/Falsch)",
      typeAShort: "Typ A",
      typeKShort: "Typ K'",
      kprimeNote: "Beurteilen Sie jede der vier Aussagen unabhängig als Wahr oder Falsch:",
      trueWord: "Wahr",
      falseWord: "Falsch",
      passedWord: "Bestanden",
      failedWord: "Nicht bestanden",
      pointsWord: "Punkte",
      pktShort: "Pkt.",
      timePrefix: "Zeit: ",
      explanationTitle: "Erklärung",
      sourcePrefix: "Quelle:",
      correctTag: " \u2713 (Korrekt)",
      userWrongTag: " \u2717 (Ihre Wahl)",
      userRightTag: " \u2713 (Ihre Wahl · Korrekt)",
      noAnswerSelected: "Keine Antwort ausgewählt.",
      thStatement: "Aussage",
      thYourChoice: "Ihre Wahl",
      thSolution: "Lösung",
      thStatus: "Status",
      imgAltDefault: "Prüfungsabbildung",
      diagDefault: "Diagramm",
      imgPrefix: "Abbildung Frage ",
      diagPrefix: "Diagramm Frage ",
      noMistakesExport: "Keine Fehler zum Exportieren",
      copyRemNotePrefix: "Fehler für RemNote kopieren",
      copiedWord: "Kopiert!",
      confirmNewAttempt: "Möchten Sie das aktuelle Ergebnis zurücksetzen und eine neue Prüfung starten?",
      runningExamPrefix: "Laufende Prüfung: Frage ",
      remainingPrefix: " · Restzeit ",
      gradeWord: "Note ",
      mistakesWord: " Fehler",
      attemptSavedOne: " Versuch gespeichert",
      attemptSavedMany: " Versuche gespeichert",
      bestGradePrefix: " · Beste Note: ",
      firstAttempt: "Erster Versuch",
      vsLastAttempt: " % vs. letzter Versuch",
      attemptLabel: "Versuch "
    },
    fr: {
      pageTitle: "Examen blanc 1 — SME.01202 (UNIFR BMS 1)",
      pinTitle: "Accès à l'examen",
      pinSubtitle: "Veuillez saisir le code PIN à 4 chiffres pour ouvrir la simulation d'examen.",
      pinUnlock: "Déverrouiller",
      pinWrong: "Code PIN incorrect",
      badgeActive: "Actif",
      badgeSwitch: "Changer",
      pk1Meta: "60 questions · 120/150 min",
      pk1Title: "Examen blanc 1",
      pk1Sub: "Systèmes Ia · Images histo/ME & schémas SVG",
      pk2Meta: "50 questions · 0 chevauchement",
      pk2Title: "Examen blanc 2",
      pk2Sub: "Calibrage annales · Arrêt immédiat, pause & types d'erreurs",
      kickerUni: "Université de Fribourg (UNIFR)",
      kickerProgram: "BSc Sciences biomédicales (BMS 1)",
      kickerMode: "Mode examen hors ligne",
      startTitle: "Examen blanc 1 — SME.01202 : Bases morphologiques et fonctionnelles (Systèmes Ia)",
      startSubtitle: "Simulation d'examen réaliste selon le blueprint officiel UNIFR : 60 questions (60 points), type A et type K\u2019, figures d'histologie et de physiologie intégrées ainsi que barème officiel SME sans arrondi.",
      resumeTitle: "Examen en cours enregistré",
      btnResume: "Reprendre l'examen",
      btnDiscard: "Supprimer",
      lastResultTitle: "Dernier résultat enregistré",
      btnOpenLastResult: "Ouvrir le dernier résultat",
      historyHeading: "Historique & progression (Examen blanc 1)",
      thAttempt: "Tentative",
      thDate: "Date",
      thPoints: "Points",
      thPercent: "Pourcentage",
      thGrade: "Note",
      thMistakes: "Erreurs",
      thTrend: "Tendance",
      blueprintHeading: "Blueprint de l'examen (SME.01202)",
      thModule: "Module",
      thQuestionsPoints: "Questions / Points",
      totalPrefix: "Total (incl. intégration TP &",
      totalSuffix: "questions avec image)",
      ruleTypeA: "<strong>Type A (Questions 1–39) :</strong> 5 options (A–E), 1 seule réponse correcte (1.0 point).",
      ruleTypeK: "<strong>Type K\u2019 (Questions 40–60) :</strong> 4 affirmations indépendantes (Vrai/Faux) : 4/4 = 1.0 pt, 3/4 = 0.5 pt, &le; 2/4 = 0 pt.",
      ruleStrict: "<strong>Mode examen strict :</strong> aucune solution ni explication avant la remise ; suivi silencieux du temps par question.",
      rulePass: "<strong>Seuil de réussite (SME) :</strong> 60.0 % = note 4.0 (sans arrondi).",
      durationHeading: "Choisir la durée de l'examen",
      dur120Title: "120 minutes",
      dur120Desc: "Entraînement intensif (2.0 min/question)",
      dur120Badge: "Standard",
      dur150Title: "150 minutes",
      dur150Desc: "Durée officielle SME.01202 (2.5 min/question)",
      dur150Badge: "Officiel",
      btnStartExam: "Démarrer l'examen",
      btnExportPaperNoSol: "Sujet d'examen sans solutions (.md)",
      btnSubmitExam: "Rendre l'examen",
      tpBadge: "Pertinent TP",
      btnFlag: "Marquée",
      btnConfSicher: "Sûr",
      btnConfGeraten: "Au hasard",
      zoomHint: "Toucher pour agrandir",
      btnPrev: "\u2190 Précédent",
      btnNext: "Suivant \u2192",
      btnNextSubmit: "Vers la remise \u2192",
      navTitle: "Questions 1–60",
      legAnswered: "Répondu",
      legOpen: "Ouvert",
      legPartial: "Partiel (K\u2019)",
      legFlagged: "Marquée",
      revKickerLeft: "SME.01202 Évaluation",
      revKickerRight: "Barème officiel UNIFR (sans arrondi)",
      revTitle: "Résultat d'examen & analyse détaillée",
      incSkipped: "incl. ignorées",
      btnExportPaper: "Sujet d'examen (.md)",
      btnExportKey: "Corrigé détaillé (.md)",
      btnNewAttempt: "Nouvel examen",
      gradeLabel: "Note SME",
      kpiHeading: "Indicateurs clés",
      kpiTotalPoints: "Score total",
      kpiPercent: "Pourcentage (exact)",
      kpiTime: "Temps écoulé",
      kpiAvgTime: "Temps moy. / question",
      kpiSicherFalsch: "Sûr mais faux",
      kpiTypeSplit: "Type A / Type K\u2019",
      revByModule: "Résultat par module",
      revScaleHeading: "Barème officiel SME",
      thThreshold: "Seuil",
      filterAll: "Toutes (60)",
      filterWrong: "Fausses / Partiels",
      filterFlagged: "Marquées",
      filterSlowest: "Plus lentes",
      filterSicherFalsch: "Sûr mais faux",
      allModules: "Tous les modules",
      submitModalTitle: "Rendre l'examen maintenant ?",
      submitModalDesc: "Après la remise, vos réponses seront corrigées et les solutions ainsi que les références seront débloquées.",
      statAnswered: "Répondues",
      statUnanswered: "Sans réponse / Part.",
      statFlagged: "Marquées",
      statRemaining: "Temps restant",
      btnCancelSubmit: "Continuer l'examen",
      btnConfirmSubmit: "Rendre définitivement",
      lbHint: "Pincer pour zoomer ou double-toucher \u00b7 Glisser pour déplacer \u00b7 Échap pour fermer",
      qWord: "Question",
      answeredWord: "répondues",
      pkPrefix: "EB 1 · Question ",
      typeALabel: "Type A (1 sur 5)",
      typeKLabel: "Type K' (4× Vrai/Faux)",
      typeAShort: "Type A",
      typeKShort: "Type K'",
      kprimeNote: "Évaluez chacune des quatre affirmations indépendamment comme Vraie ou Fausse :",
      trueWord: "Vrai",
      falseWord: "Faux",
      passedWord: "Réussi",
      failedWord: "Échoué",
      pointsWord: "points",
      pktShort: "pts",
      timePrefix: "Temps : ",
      explanationTitle: "Explication",
      sourcePrefix: "Source :",
      correctTag: " \u2713 (Correct)",
      userWrongTag: " \u2717 (Votre choix)",
      userRightTag: " \u2713 (Votre choix · Correct)",
      noAnswerSelected: "Aucune réponse sélectionnée.",
      thStatement: "Affirmation",
      thYourChoice: "Votre choix",
      thSolution: "Solution",
      thStatus: "Statut",
      imgAltDefault: "Illustration d'examen",
      diagDefault: "Schéma",
      imgPrefix: "Figure question ",
      diagPrefix: "Schéma question ",
      noMistakesExport: "Aucune erreur à exporter",
      copyRemNotePrefix: "Copier les erreurs pour RemNote",
      copiedWord: "Copié !",
      confirmNewAttempt: "Voulez-vous réinitialiser le résultat actuel et démarrer un nouvel examen ?",
      runningExamPrefix: "Examen en cours : Question ",
      remainingPrefix: " · Temps restant ",
      gradeWord: "Note ",
      mistakesWord: " erreurs",
      attemptSavedOne: " tentative enregistrée",
      attemptSavedMany: " tentatives enregistrées",
      bestGradePrefix: " · Meilleure note : ",
      firstAttempt: "Première tentative",
      vsLastAttempt: " % vs dernière tentative",
      attemptLabel: "Tentative "
    }
  };
  var DURATION_PRESETS = {
    defaultMinutes: 120,
    officialMinutes: 150,
    allowedMinutes: [120, 150]
  };

  var SME_GRADE_SCALE = [
    { minPercent: 85.0, grade: 6.0, label: ">= 85%" },
    { minPercent: 79.0, grade: 5.5, label: ">= 79%" },
    { minPercent: 73.0, grade: 5.0, label: ">= 73%" },
    { minPercent: 67.0, grade: 4.5, label: ">= 67%" },
    { minPercent: 60.0, grade: 4.0, label: ">= 60%" },
    { minPercent: 52.5, grade: 3.5, label: ">= 52.5%" },
    { minPercent: 45.0, grade: 3.0, label: ">= 45%" },
    { minPercent: 37.0, grade: 2.5, label: ">= 37%" },
    { minPercent: 27.0, grade: 2.0, label: ">= 27%" }
  ];

  // -------------------- Pure Scoring & Grading --------------------

  function scoreQuestion(question, answer) {
    if (!question) return 0;
    if (question.type === "A") {
      return answer === question.correct ? 1.0 : 0.0;
    }
    if (question.type === "K'") {
      var map = answer && typeof answer === "object" ? answer : {};
      var correctCount = 0;
      for (var i = 0; i < question.statements.length; i++) {
        var st = question.statements[i];
        if (typeof map[st.key] === "boolean" && map[st.key] === st.correct) {
          correctCount++;
        }
      }
      if (correctCount === 4) return 1.0;
      if (correctCount === 3) return 0.5;
      return 0.0;
    }
    return 0.0;
  }

  /**
   * Offizielle UNIFR SME-Notenskala — strikt OHNE Rundung.
   */
  function calculateSmeGrade(percent) {
    if (typeof percent !== "number" || isNaN(percent)) return 1.0;
    for (var i = 0; i < SME_GRADE_SCALE.length; i++) {
      if (percent >= SME_GRADE_SCALE[i].minPercent) {
        return SME_GRADE_SCALE[i].grade;
      }
    }
    return 1.0;
  }

  function isQuestionFullyAnswered(question, answer) {
    if (question.type === "A") {
      return typeof answer === "string" && answer.length > 0;
    }
    if (question.type === "K'") {
      if (!answer || typeof answer !== "object") return false;
      for (var i = 0; i < question.statements.length; i++) {
        if (typeof answer[question.statements[i].key] !== "boolean") return false;
      }
      return true;
    }
    return false;
  }

  function isQuestionPartiallyAnswered(question, answer) {
    if (question.type !== "K'" || !answer || typeof answer !== "object") return false;
    var count = 0;
    for (var i = 0; i < question.statements.length; i++) {
      if (typeof answer[question.statements[i].key] === "boolean") count++;
    }
    return count > 0 && count < question.statements.length;
  }

  function computeExamStats(examData, state) {
    var questions = examData.questions;
    var totalScore = 0;
    var totalTimeSec = 0;
    var sicherFalschCount = 0;
    var typeAScore = 0;
    var typeATotal = 0;
    var typeKScore = 0;
    var typeKTotal = 0;

    var moduleMap = {};
    var modOrder = examData.meta.modules.map(function (m) {
      moduleMap[m.key] = { key: m.key, label: m.label, earned: 0, max: 0 };
      return m.key;
    });

    var perQuestion = [];
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var ans = state.answers[q.id];
      var pts = scoreQuestion(q, ans);
      var tSec = Number(state.timeSpentSec[q.id] || 0);
      var conf = state.confidence[q.id] || null;
      var flagged = Boolean(state.flagged[q.id]);

      totalScore += pts;
      totalTimeSec += tSec;
      if (conf === "sicher" && pts < 1.0) {
        sicherFalschCount++;
      }
      if (q.type === "A") {
        typeATotal += 1;
        typeAScore += pts;
      } else {
        typeKTotal += 1;
        typeKScore += pts;
      }
      if (!moduleMap[q.module]) {
        moduleMap[q.module] = { key: q.module, label: q.module, earned: 0, max: 0 };
        modOrder.push(q.module);
      }
      moduleMap[q.module].earned += pts;
      moduleMap[q.module].max += 1;

      perQuestion.push({
        question: q,
        answer: ans,
        score: pts,
        timeSec: tSec,
        confidence: conf,
        flagged: flagged,
        sicherAberFalsch: conf === "sicher" && pts < 1.0
      });
    }

    var maxPoints = questions.length;
    var exactPercent = maxPoints > 0 ? (totalScore / maxPoints) * 100 : 0;
    var grade = calculateSmeGrade(exactPercent);
    var avgTimeSec = maxPoints > 0 ? totalTimeSec / maxPoints : 0;

    var modules = modOrder.map(function (k) {
      var m = moduleMap[k];
      m.percent = m.max > 0 ? (m.earned / m.max) * 100 : 0;
      return m;
    });

    return {
      totalScore: totalScore,
      maxPoints: maxPoints,
      exactPercent: exactPercent,
      grade: grade,
      passed: grade >= 4.0,
      totalTimeSec: totalTimeSec,
      avgTimeSec: avgTimeSec,
      sicherFalschCount: sicherFalschCount,
      typeAScore: typeAScore,
      typeATotal: typeATotal,
      typeKScore: typeKScore,
      typeKTotal: typeKTotal,
      modules: modules,
      perQuestion: perQuestion
    };
  }

  // -------------------- Time & Formatting Helpers --------------------

  function formatCountdown(sec) {
    var s = Math.max(0, Math.floor(sec));
    var mins = Math.floor(s / 60);
    var rem = s % 60;
    return String(mins).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  function formatDurationVerbose(sec) {
    var s = Math.max(0, Math.round(sec));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    if (h > 0) {
      return h + "h " + String(m).padStart(2, "0") + "m " + String(r).padStart(2, "0") + "s";
    }
    return String(m).padStart(2, "0") + "m " + String(r).padStart(2, "0") + "s";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function svgToDataUri(svgStr) {
    if (!svgStr) return "";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(String(svgStr));
  }

  function buildExamPaperMarkdown(examData) {
    var title = (examData && examData.meta && examData.meta.title) || "Probeklausur 1 — SME.01202";
    var lines = [
      "# " + title + " — Prüfungsbogen (ohne Lösungen)",
      "",
      "> Modul: SME.01202 (UNIFR BMS 1) · " + examData.questions.length + " Fragen · Typ A (1 aus 5) & Typ K' (4× Wahr/Falsch)",
      ""
    ];
    examData.questions.forEach(function (q, idx) {
      var typ = q.type === "A" ? "Typ A (1 aus 5)" : "Typ K' (4× Wahr/Falsch)";
      var tpTag = q.tp_integrated ? " · TP-Relevant" : "";
      lines.push("## Frage " + (idx + 1) + " [" + q.module + " · " + typ + tpTag + "]");
      lines.push("");
      lines.push(q.stem);
      lines.push("");
      if (q.image || q.svg) {
        lines.push("_[Abbildung / Diagramm: " + (q.image_caption || "Prüfungsabbildung") + "]_");
        lines.push("");
      }
      if (q.type === "A" && Array.isArray(q.options)) {
        q.options.forEach(function (opt) {
          lines.push("- **" + opt.key + ".** " + opt.text);
        });
      } else if (Array.isArray(q.statements)) {
        q.statements.forEach(function (st) {
          lines.push("- **" + st.key + ".** " + st.text + " — `[ ] Wahr  [ ] Falsch`");
        });
      }
      lines.push("");
    });
    return lines.join("\n");
  }

  function buildAnswerKeyMarkdown(examData) {
    var title = (examData && examData.meta && examData.meta.title) || "Probeklausur 1 — SME.01202";
    var lines = [
      "# " + title + " — Lösungsschlüssel & Erklärungen",
      "",
      "> Offizielle Antworten, Mechanismen, Distraktoren-Analyse & Quellenverweise (" + examData.questions.length + " Fragen)",
      ""
    ];
    examData.questions.forEach(function (q, idx) {
      var ansStr = "";
      if (q.type === "A") {
        var rightOpt = (q.options || []).filter(function (o) {
          return o.key === q.correct;
        })[0];
        ansStr = "**" + q.correct + "**" + (rightOpt ? " — " + rightOpt.text : "");
      } else if (Array.isArray(q.statements)) {
        ansStr = q.statements
          .map(function (st) {
            return "**" + st.key + ":** " + (st.correct ? "Wahr" : "Falsch");
          })
          .join(" · ");
      }
      lines.push("## Frage " + (idx + 1) + " (" + q.module + ", " + q.type + ")");
      lines.push("");
      lines.push("- **Lösung:** " + ansStr);
      lines.push("- **Erklärung:** " + q.explanation);
      lines.push("- **Quelle:** " + q.source_ref);
      lines.push("");
    });
    return lines.join("\n");
  }

  function normalizeRemNoteText(str) {
    return String(str == null ? "" : str)
      .replace(/\r?\n+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function resolveOptionText(options, key) {
    if (!Array.isArray(options)) return "";
    for (var i = 0; i < options.length; i++) {
      if (options[i] && options[i].key === key) {
        return normalizeRemNoteText(options[i].text);
      }
    }
    return "";
  }

  function formatRemNoteCorrectText(q) {
    if (q.type === "A") {
      var text = resolveOptionText(q.options, q.correct);
      return text || normalizeRemNoteText(q.correct);
    }
    if (Array.isArray(q.statements)) {
      return q.statements
        .map(function (st) {
          return st.key + ": " + normalizeRemNoteText(st.text) + " (" + (st.correct ? "Wahr" : "Falsch") + ")";
        })
        .join("; ");
    }
    return "";
  }

  function formatRemNoteUserText(q, answer) {
    if (q.type === "A") {
      if (typeof answer !== "string" || answer.length === 0) {
        return "Keine Antwort (übersprungen)";
      }
      var text = resolveOptionText(q.options, answer);
      return text || normalizeRemNoteText(answer);
    }
    if (Array.isArray(q.statements)) {
      var hasAny = false;
      if (answer && typeof answer === "object") {
        for (var i = 0; i < q.statements.length; i++) {
          if (typeof answer[q.statements[i].key] === "boolean") {
            hasAny = true;
            break;
          }
        }
      }
      if (!hasAny) {
        return "Keine Antwort (übersprungen)";
      }
      return q.statements
        .map(function (st) {
          var val = typeof answer[st.key] === "boolean" ? (answer[st.key] ? "Wahr" : "Falsch") : "übersprungen";
          return st.key + ": " + normalizeRemNoteText(st.text) + " (" + val + ")";
        })
        .join("; ");
    }
    return "Keine Antwort (übersprungen)";
  }

  function isQuestionAttempted(question, answer) {
    return isQuestionFullyAnswered(question, answer) || isQuestionPartiallyAnswered(question, answer);
  }

  function getRemNoteMistakeItems(stats, options) {
    if (!stats || !Array.isArray(stats.perQuestion)) return [];
    var includeSkipped = Boolean(options && options.includeSkipped);
    return stats.perQuestion.filter(function (item) {
      if (item.score >= 1.0) return false;
      if (includeSkipped) return true;
      return isQuestionAttempted(item.question, item.answer);
    });
  }

  function getSkippedQuestionCount(stats) {
    if (!stats || !Array.isArray(stats.perQuestion)) return 0;
    var cnt = 0;
    for (var i = 0; i < stats.perQuestion.length; i++) {
      var item = stats.perQuestion[i];
      if (!isQuestionAttempted(item.question, item.answer)) cnt++;
    }
    return cnt;
  }

  function buildRemNoteMistakesMarkdown(examData, stats, options) {
    var mistakes = getRemNoteMistakeItems(stats, options);
    if (mistakes.length === 0) return "";

    var blocks = mistakes.map(function (item, i) {
      var q = item.question;
      var qNum = q.id != null ? q.id : i + 1;
      var stem = normalizeRemNoteText(q.stem);
      var correctText = formatRemNoteCorrectText(q);
      var userText = formatRemNoteUserText(q, item.answer);
      var explanation = normalizeRemNoteText(q.explanation);
      var hasDiagram = Boolean(q.image || q.svg || q.diagram || q.chart);

      var lines = [
        "- **Frage " + qNum + ":** " + stem + " #MockExam-Fehler",
        "  - **Korrekt:** " + correctText,
        "  - *Deine Falle:* " + userText
      ];
      if (explanation) {
        lines.push("  - *Erklärung:* " + explanation);
      }
      if (hasDiagram) {
        lines.push("  - *Diagramm:* [Bild hier einfügen]");
      }
      return lines.join("\n");
    });

    return blocks.join("\n");
  }

  function buildLastResultSnapshot(examData, currentState) {
    var stats = computeExamStats(examData, currentState);
    return {
      phase: "review",
      durationMinutes: currentState.durationMinutes,
      remainingSeconds: currentState.remainingSeconds,
      answers: currentState.answers || {},
      flagged: currentState.flagged || {},
      confidence: currentState.confidence || {},
      timeSpentSec: currentState.timeSpentSec || {},
      submittedAtIso: currentState.submittedAtIso || new Date().toISOString(),
      summary: {
        grade: stats.grade,
        passed: stats.passed,
        totalScore: stats.totalScore,
        maxPoints: stats.maxPoints,
        exactPercent: stats.exactPercent,
        mistakeCount: getRemNoteMistakeItems(stats).length
      }
    };
  }

  function buildHistoryEntry(examData, currentState) {
    var stats = computeExamStats(examData, currentState);
    var answeredCount = 0;
    for (var i = 0; i < stats.perQuestion.length; i++) {
      if (isQuestionAttempted(stats.perQuestion[i].question, stats.perQuestion[i].answer)) {
        answeredCount++;
      }
    }
    return {
      submittedAtIso: currentState.submittedAtIso || new Date().toISOString(),
      grade: stats.grade,
      passed: stats.passed,
      totalScore: stats.totalScore,
      maxPoints: stats.maxPoints,
      exactPercent: stats.exactPercent,
      mistakeCount: getRemNoteMistakeItems(stats, { includeSkipped: false }).length,
      answeredCount: answeredCount
    };
  }

  function computeHistoryStats(entries) {
    var list = Array.isArray(entries) ? entries : [];
    if (list.length === 0) {
      return {
        count: 0,
        bestPercent: 0,
        bestGrade: 1.0,
        latestPercent: 0,
        deltaPercent: null,
        deltaGrade: null
      };
    }
    var bestPercent = list[0].exactPercent || 0;
    var bestGrade = list[0].grade || 1.0;
    for (var i = 1; i < list.length; i++) {
      if ((list[i].exactPercent || 0) > bestPercent) bestPercent = list[i].exactPercent || 0;
      if ((list[i].grade || 1.0) > bestGrade) bestGrade = list[i].grade || 1.0;
    }
    var latest = list[list.length - 1];
    var prev = list.length >= 2 ? list[list.length - 2] : null;
    return {
      count: list.length,
      bestPercent: bestPercent,
      bestGrade: bestGrade,
      latestPercent: latest.exactPercent || 0,
      deltaPercent: prev ? (latest.exactPercent || 0) - (prev.exactPercent || 0) : null,
      deltaGrade: prev ? (latest.grade || 1.0) - (prev.grade || 1.0) : null
    };
  }

  function formatSavedTimestamp(isoStr) {
    if (!isoStr) return "";
    try {
      var d = new Date(isoStr);
      if (isNaN(d.getTime())) return "";
      return d.toLocaleString("de-CH", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return "";
    }
  }

  function triggerDownload(filename, content, mimeType) {
    if (typeof document === "undefined" || typeof Blob === "undefined") return;
    var blob = new Blob([content], { type: mimeType || "text/markdown;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  // Pure timing accumulator helper (testable in Node.js)
  function verifyPin(input) {
    return String(input == null ? "" : input).trim() === "2027";
  }

  function commitElapsedToQuestion(state, nowMs) {
    if (state.phase !== "exam" || !state.activeQuestionEnteredAtMs) return 0;
    var deltaSec = Math.max(0, (nowMs - state.activeQuestionEnteredAtMs) / 1000);
    var qid = state.currentQuestionId;
    if (qid != null) {
      state.timeSpentSec[qid] = (state.timeSpentSec[qid] || 0) + deltaSec;
    }
    state.activeQuestionEnteredAtMs = nowMs;
    return deltaSec;
  }

  // -------------------- Browser UI Controller --------------------

  if (typeof document === "undefined") {
    if (typeof module !== "undefined" && module.exports) {
      module.exports = {
        STORAGE_KEY: STORAGE_KEY,
        LAST_RESULT_KEY: LAST_RESULT_KEY,
        HISTORY_KEY: HISTORY_KEY,
        PIN_SESSION_KEY: PIN_SESSION_KEY,
        verifyPin: verifyPin,
        DURATION_PRESETS: DURATION_PRESETS,
        SME_GRADE_SCALE: SME_GRADE_SCALE,
        scoreQuestion: scoreQuestion,
        calculateSmeGrade: calculateSmeGrade,
        isQuestionFullyAnswered: isQuestionFullyAnswered,
        isQuestionPartiallyAnswered: isQuestionPartiallyAnswered,
        computeExamStats: computeExamStats,
        commitElapsedToQuestion: commitElapsedToQuestion,
        formatCountdown: formatCountdown,
        svgToDataUri: svgToDataUri,
        buildExamPaperMarkdown: buildExamPaperMarkdown,
        buildAnswerKeyMarkdown: buildAnswerKeyMarkdown,
        normalizeRemNoteText: normalizeRemNoteText,
        getRemNoteMistakeItems: getRemNoteMistakeItems,
        buildRemNoteMistakesMarkdown: buildRemNoteMistakesMarkdown,
        buildLastResultSnapshot: buildLastResultSnapshot,
        buildHistoryEntry: buildHistoryEntry,
        computeHistoryStats: computeHistoryStats
      };
    }
    return;
  }

  var currentLang = "de";

  function t(key) {
    var dict = I18N[currentLang] || I18N.de;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.de[key] || key);
  }

  function getExamData(lang) {
    var l = lang || currentLang;
    if (l === "fr" && global.SME01202_EXAM_1_FR && Array.isArray(global.SME01202_EXAM_1_FR.questions)) {
      return global.SME01202_EXAM_1_FR;
    }
    return global.SME01202_EXAM_1;
  }

  var EXAM_DATA = getExamData("de");
  if (!EXAM_DATA || !Array.isArray(EXAM_DATA.questions)) {
    alert("Fehler: data/exam_1.js konnte nicht geladen werden.");
    return;
  }

  var state = {
    phase: "pin", // "pin" | "start" | "exam" | "review"
    durationMinutes: DURATION_PRESETS.defaultMinutes,
    remainingSeconds: DURATION_PRESETS.defaultMinutes * 60,
    lastTickMs: null,
    currentIndex: 0,
    currentQuestionId: EXAM_DATA.questions[0].id,
    activeQuestionEnteredAtMs: null,
    answers: {},
    flagged: {},
    confidence: {},
    timeSpentSec: {},
    submittedAtIso: null,
    reviewFilter: "all",
    reviewModule: "ALL"
  };

  var timerInterval = null;

  // DOM Elements
  var els = {
    viewPin: document.getElementById("view-pin"),
    pinForm: document.getElementById("pin-form"),
    pinInput: document.getElementById("pin-input"),
    pinError: document.getElementById("pin-error"),
    btnPinUnlock: document.getElementById("btn-pin-unlock"),

    viewStart: document.getElementById("view-start"),
    viewExam: document.getElementById("view-exam"),
    viewReview: document.getElementById("view-review"),

    startBlueprintBody: document.getElementById("start-blueprint-body"),
    startVisualCount: document.getElementById("start-visual-count"),
    startTotalCount: document.getElementById("start-total-count"),
    resumeBanner: document.getElementById("resume-banner"),
    resumeSummary: document.getElementById("resume-summary"),
    btnResume: document.getElementById("btn-resume"),
    btnDiscardSaved: document.getElementById("btn-discard-saved"),
    lastResultBanner: document.getElementById("last-result-banner"),
    lastResultSummary: document.getElementById("last-result-summary"),
    btnOpenLastResult: document.getElementById("btn-open-last-result"),
    btnCopyLastRemNote: document.getElementById("btn-copy-last-remnote"),
    lastResultCopyFeedback: document.getElementById("last-result-copy-feedback"),
    historyCard: document.getElementById("history-card"),
    historySubtitle: document.getElementById("history-subtitle"),
    historyTrendPill: document.getElementById("history-trend-pill"),
    historyBars: document.getElementById("history-bars"),
    historyTableBody: document.getElementById("history-table-body"),
    btnStartExam: document.getElementById("btn-start-exam"),
    btnStartExportPaper: document.getElementById("btn-start-export-paper"),
    durationCards: document.querySelectorAll(".duration-card"),

    examProgressText: document.getElementById("exam-progress-text"),
    examAnsweredText: document.getElementById("exam-answered-text"),
    examTimer: document.getElementById("exam-timer"),
    btnOpenDrawer: document.getElementById("btn-open-drawer"),
    btnCloseDrawer: document.getElementById("btn-close-drawer"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    navigatorPanel: document.getElementById("navigator-panel"),
    navigatorGrid: document.getElementById("navigator-grid"),
    btnRequestSubmit: document.getElementById("btn-request-submit"),

    qNumBadge: document.getElementById("q-num-badge"),
    qTypeBadge: document.getElementById("q-type-badge"),
    qModuleBadge: document.getElementById("q-module-badge"),
    qTpBadge: document.getElementById("q-tp-badge"),
    btnFlag: document.getElementById("btn-flag"),
    btnConfSicher: document.getElementById("btn-conf-sicher"),
    btnConfGeraten: document.getElementById("btn-conf-geraten"),
    qStem: document.getElementById("q-stem"),
    qFigure: document.getElementById("q-figure"),
    qImage: document.getElementById("q-image"),
    qSvgWrap: document.getElementById("q-svg-wrap"),
    qImageCaption: document.getElementById("q-image-caption"),
    btnOpenLightbox: document.getElementById("btn-open-lightbox"),
    qInteractionArea: document.getElementById("q-interaction-area"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),

    modalSubmit: document.getElementById("modal-submit"),
    subStatAnswered: document.getElementById("sub-stat-answered"),
    subStatUnanswered: document.getElementById("sub-stat-unanswered"),
    subStatFlagged: document.getElementById("sub-stat-flagged"),
    subStatTime: document.getElementById("sub-stat-time"),
    btnCancelSubmit: document.getElementById("btn-cancel-submit"),
    btnConfirmSubmit: document.getElementById("btn-confirm-submit"),

    revGrade: document.getElementById("rev-grade"),
    revPassPill: document.getElementById("rev-pass-pill"),
    revScoreSub: document.getElementById("rev-score-sub"),
    kpiPoints: document.getElementById("kpi-points"),
    kpiPercent: document.getElementById("kpi-percent"),
    kpiTotalTime: document.getElementById("kpi-total-time"),
    kpiAvgTime: document.getElementById("kpi-avg-time"),
    kpiSicherFalsch: document.getElementById("kpi-sicher-falsch"),
    kpiTypeSplit: document.getElementById("kpi-type-split"),
    revModuleBars: document.getElementById("rev-module-bars"),
    revScaleBody: document.getElementById("rev-scale-body"),
    revFilterPills: document.querySelectorAll(".filter-pill"),
    revModuleFilter: document.getElementById("rev-module-filter"),
    reviewList: document.getElementById("review-list"),
    btnCopyRemNote: document.getElementById("btn-copy-remnote"),
    remNoteSkippedWrap: document.getElementById("remnote-skipped-wrap"),
    chkRemNoteSkipped: document.getElementById("chk-remnote-skipped"),
    remNoteSkippedCount: document.getElementById("remnote-skipped-count"),
    remNoteCopyFeedback: document.getElementById("remnote-copy-feedback"),
    btnExportPaper: document.getElementById("btn-export-paper"),
    btnExportKey: document.getElementById("btn-export-key"),
    btnNewAttempt: document.getElementById("btn-new-attempt"),

    modalLightbox: document.getElementById("modal-lightbox"),
    lbCaption: document.getElementById("lb-caption"),
    lbStage: document.getElementById("lightbox-stage"),
    lbImg: document.getElementById("lb-img"),
    lbZoomIn: document.getElementById("lb-zoom-in"),
    lbZoomOut: document.getElementById("lb-zoom-out"),
    lbZoomReset: document.getElementById("lb-zoom-reset"),
    lbClose: document.getElementById("lb-close")
  };

  // -------------------- Persistence --------------------

  function saveState() {
    try {
      var copy = {
        phase: state.phase,
        durationMinutes: state.durationMinutes,
        remainingSeconds: state.remainingSeconds,
        currentIndex: state.currentIndex,
        currentQuestionId: state.currentQuestionId,
        answers: state.answers,
        flagged: state.flagged,
        confidence: state.confidence,
        timeSpentSec: state.timeSpentSec,
        submittedAtIso: state.submittedAtIso
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
    } catch (e) {
      // Ignore storage quota errors in restricted private browsing
    }
  }

  function loadSavedState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function clearSavedState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function saveLastResult() {
    try {
      var snapshot = buildLastResultSnapshot(EXAM_DATA, state);
      localStorage.setItem(LAST_RESULT_KEY, JSON.stringify(snapshot));
    } catch (e) {
      // Ignore storage quota errors in restricted private browsing
    }
  }

  function loadLastResult() {
    try {
      var raw = localStorage.getItem(LAST_RESULT_KEY);
      if (raw) return JSON.parse(raw);
      var legacy = loadSavedState();
      if (legacy && legacy.phase === "review") {
        return legacy;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function loadAttemptHistory() {
    try {
      var raw = localStorage.getItem(HISTORY_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      var last = loadLastResult();
      if (last && last.answers) {
        return [buildHistoryEntry(EXAM_DATA, last)];
      }
      return [];
    } catch (e) {
      return [];
    }
  }

  function appendAttemptHistory() {
    try {
      var history = loadAttemptHistory();
      var entry = buildHistoryEntry(EXAM_DATA, state);
      if (history.length > 0 && history[history.length - 1].submittedAtIso === entry.submittedAtIso) {
        history[history.length - 1] = entry;
      } else {
        history.push(entry);
      }
      if (history.length > 20) {
        history = history.slice(history.length - 20);
      }
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (e) {}
  }

  function renderAttemptHistory() {
    if (!els.historyCard) return;
    var history = loadAttemptHistory();
    if (history.length === 0) {
      els.historyCard.classList.add("hidden");
      return;
    }
    var hStats = computeHistoryStats(history);
    els.historySubtitle.textContent =
      hStats.count +
      (hStats.count === 1 ? t("attemptSavedOne") : t("attemptSavedMany")) +
      t("bestGradePrefix") +
      hStats.bestGrade.toFixed(1) +
      " (" +
      hStats.bestPercent.toFixed(1) +
      " %)";

    els.historyTrendPill.classList.remove("up", "down");
    if (hStats.deltaPercent === null) {
      els.historyTrendPill.textContent = t("firstAttempt");
    } else if (hStats.deltaPercent > 0.05) {
      els.historyTrendPill.classList.add("up");
      els.historyTrendPill.textContent = "↗ +" + hStats.deltaPercent.toFixed(1) + t("vsLastAttempt");
    } else if (hStats.deltaPercent < -0.05) {
      els.historyTrendPill.classList.add("down");
      els.historyTrendPill.textContent = "↘ " + hStats.deltaPercent.toFixed(1) + t("vsLastAttempt");
    } else {
      els.historyTrendPill.textContent = "→ ±0.0" + t("vsLastAttempt");
    }

    var recentForBars = history.slice(-8);
    var offset = history.length - recentForBars.length;
    els.historyBars.innerHTML = recentForBars
      .map(function (entry, idx) {
        var pct = Math.max(0, Math.min(100, entry.exactPercent || 0));
        var hPx = Math.max(4, Math.round((pct / 100) * 44));
        var cls = entry.passed ? "pass" : "fail";
        return (
          '<div class="history-bar-col">' +
          '<span class="history-bar-val tabular">' +
          pct.toFixed(0) +
          "%</span>" +
          '<div class="history-bar-fill ' +
          cls +
          '" style="height:' +
          hPx +
          'px" title="Versuch ' +
          (offset + idx + 1) +
          ": " +
          pct.toFixed(1) +
          '% (Note ' +
          (entry.grade || 1.0).toFixed(1) +
          ')"></div>' +
          '<span class="history-bar-lbl">#' +
          (offset + idx + 1) +
          "</span></div>"
        );
      })
      .join("");

    var rows = [];
    for (var i = history.length - 1; i >= Math.max(0, history.length - 8); i--) {
      var cur = history[i];
      var prev = i > 0 ? history[i - 1] : null;
      var deltaHtml = '<span class="delta-flat">—</span>';
      if (prev) {
        var d = (cur.exactPercent || 0) - (prev.exactPercent || 0);
        if (d > 0.05) deltaHtml = '<span class="delta-up">↗ +' + d.toFixed(1) + " %</span>";
        else if (d < -0.05) deltaHtml = '<span class="delta-down">↘ ' + d.toFixed(1) + " %</span>";
        else deltaHtml = '<span class="delta-flat">→ 0.0 %</span>';
      }
      rows.push(
        "<tr>" +
          '<td class="tabular">#' +
          (i + 1) +
          "</td>" +
          "<td>" +
          escapeHtml(formatSavedTimestamp(cur.submittedAtIso) || "—") +
          "</td>" +
          '<td class="tabular">' +
          (cur.totalScore || 0).toFixed(1) +
          " / " +
          (cur.maxPoints || EXAM_DATA.questions.length) +
          "</td>" +
          '<td class="tabular">' +
          (cur.exactPercent || 0).toFixed(1) +
          " %</td>" +
          '<td class="tabular"><strong>' +
          (cur.grade || 1.0).toFixed(1) +
          "</strong></td>" +
          '<td class="tabular">' +
          (cur.mistakeCount != null ? cur.mistakeCount : "—") +
          "</td>" +
          "<td>" +
          deltaHtml +
          "</td>" +
          "</tr>"
      );
    }
    els.historyTableBody.innerHTML = rows.join("");
    els.historyCard.classList.remove("hidden");
  }

  function isPinUnlocked() {
    try {
      return sessionStorage.getItem(PIN_SESSION_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function markPinUnlocked() {
    try {
      sessionStorage.setItem(PIN_SESSION_KEY, "1");
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  // -------------------- Start Screen --------------------

  function renderStartScreen() {
    var modCounts = {};
    var visualCount = 0;
    EXAM_DATA.questions.forEach(function (q) {
      modCounts[q.module] = (modCounts[q.module] || 0) + 1;
      if (q.image || q.svg) visualCount++;
    });

    els.startBlueprintBody.innerHTML = EXAM_DATA.meta.modules
      .map(function (m) {
        return (
          "<tr><td>" +
          escapeHtml(m.label) +
          " <span style='color:var(--ink-subtle);font-size:0.82rem'>(" +
          escapeHtml(m.key) +
          ")</span></td><td>" +
          (modCounts[m.key] || 0) +
          "</td></tr>"
        );
      })
      .join("");
    els.startVisualCount.textContent = String(visualCount);
    els.startTotalCount.textContent = String(EXAM_DATA.questions.length);

    var saved = loadSavedState();
    if (saved && saved.phase === "exam") {
      var answeredCnt = countAnswered(saved.answers || {});
      var label =
        t("runningExamPrefix") +
        ((saved.currentIndex || 0) + 1) +
        "/60" +
        t("remainingPrefix") +
        formatCountdown(saved.remainingSeconds || 0) +
        " · " +
        answeredCnt +
        " " +
        t("answeredWord");
      els.resumeSummary.textContent = label;
      els.btnResume.textContent = t("btnResume");
      els.resumeBanner.classList.remove("hidden");
    } else {
      els.resumeBanner.classList.add("hidden");
    }

    var lastResult = loadLastResult();
    if (els.lastResultBanner && lastResult && lastResult.answers) {
      var lastStats = computeExamStats(EXAM_DATA, {
        answers: lastResult.answers || {},
        timeSpentSec: lastResult.timeSpentSec || {},
        confidence: lastResult.confidence || {},
        flagged: lastResult.flagged || {}
      });
      var lastMistakes = getRemNoteMistakeItems(lastStats, { includeSkipped: false }).length;
      var ts = formatSavedTimestamp(lastResult.submittedAtIso);
      var summaryParts = [
        t("gradeWord") + lastStats.grade.toFixed(1),
        lastStats.totalScore.toFixed(1) + "/" + lastStats.maxPoints + " " + t("pktShort") + " (" + lastStats.exactPercent.toFixed(2) + " %)",
        lastMistakes + t("mistakesWord")
      ];
      if (ts) summaryParts.push(ts);
      els.lastResultSummary.textContent = summaryParts.join(" · ");
      if (els.btnCopyLastRemNote) {
        if (lastMistakes === 0) {
          els.btnCopyLastRemNote.disabled = true;
          els.btnCopyLastRemNote.textContent = t("noMistakesExport");
        } else {
          els.btnCopyLastRemNote.disabled = false;
          els.btnCopyLastRemNote.textContent = t("copyRemNotePrefix") + " (" + lastMistakes + ")";
        }
      }
      if (els.lastResultCopyFeedback) {
        els.lastResultCopyFeedback.textContent = "";
        els.lastResultCopyFeedback.classList.remove("is-error");
      }
      els.lastResultBanner.classList.remove("hidden");
    } else if (els.lastResultBanner) {
      els.lastResultBanner.classList.add("hidden");
    }

    renderAttemptHistory();
  }

  function selectDuration(minutes) {
    state.durationMinutes = minutes;
    els.durationCards.forEach(function (card) {
      var active = Number(card.getAttribute("data-duration")) === minutes;
      card.classList.toggle("selected", active);
      card.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  // -------------------- View Switching & Timer --------------------

  function showView(phase) {
    state.phase = phase;
    if (els.viewPin) els.viewPin.classList.toggle("hidden", phase !== "pin");
    els.viewStart.classList.toggle("hidden", phase !== "start");
    els.viewExam.classList.toggle("hidden", phase !== "exam");
    els.viewReview.classList.toggle("hidden", phase !== "review");
    window.scrollTo(0, 0);
  }

  function startNewExam() {
    state.phase = "exam";
    state.remainingSeconds = state.durationMinutes * 60;
    state.lastTickMs = Date.now();
    state.currentIndex = 0;
    state.currentQuestionId = EXAM_DATA.questions[0].id;
    state.activeQuestionEnteredAtMs = Date.now();
    state.answers = {};
    state.flagged = {};
    state.confidence = {};
    state.timeSpentSec = {};
    state.submittedAtIso = null;
    saveState();
    showView("exam");
    renderExamQuestion();
    renderNavigatorGrid();
    updateTopBar();
    startTimer();
  }

  function resumeFromSaved() {
    var saved = loadSavedState();
    if (!saved) return;
    state.durationMinutes = saved.durationMinutes || DURATION_PRESETS.defaultMinutes;
    state.remainingSeconds =
      typeof saved.remainingSeconds === "number"
        ? saved.remainingSeconds
        : state.durationMinutes * 60;
    state.currentIndex = Math.min(
      Math.max(0, saved.currentIndex || 0),
      EXAM_DATA.questions.length - 1
    );
    state.currentQuestionId = EXAM_DATA.questions[state.currentIndex].id;
    state.answers = saved.answers || {};
    state.flagged = saved.flagged || {};
    state.confidence = saved.confidence || {};
    state.timeSpentSec = saved.timeSpentSec || {};
    state.submittedAtIso = saved.submittedAtIso || null;

    if (saved.phase === "review") {
      showView("review");
      renderReviewScreen();
      return;
    }

    state.phase = "exam";
    state.lastTickMs = Date.now();
    state.activeQuestionEnteredAtMs = Date.now();
    showView("exam");
    renderExamQuestion();
    renderNavigatorGrid();
    updateTopBar();
    startTimer();
  }

  function openLastResult() {
    var last = loadLastResult();
    if (!last) return;
    stopTimer();
    state.durationMinutes = last.durationMinutes || DURATION_PRESETS.defaultMinutes;
    state.remainingSeconds =
      typeof last.remainingSeconds === "number" ? last.remainingSeconds : 0;
    state.answers = last.answers || {};
    state.flagged = last.flagged || {};
    state.confidence = last.confidence || {};
    state.timeSpentSec = last.timeSpentSec || {};
    state.submittedAtIso = last.submittedAtIso || null;
    state.reviewFilter = "all";
    state.reviewModule = "ALL";
    showView("review");
    renderReviewScreen();
  }

  function startTimer() {
    stopTimer();
    timerInterval = setInterval(function () {
      if (state.phase !== "exam") return;
      var now = Date.now();
      var elapsed = Math.floor((now - (state.lastTickMs || now)) / 1000);
      if (elapsed >= 1) {
        state.remainingSeconds = Math.max(0, state.remainingSeconds - elapsed);
        state.lastTickMs = now;
        commitElapsedToQuestion(state, now);
        updateTimerUI();
        saveState();
        if (state.remainingSeconds <= 0) {
          submitExam();
        }
      }
    }, 500);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerUI() {
    els.examTimer.textContent = formatCountdown(state.remainingSeconds);
    els.examTimer.classList.toggle("warn", state.remainingSeconds <= 900 && state.remainingSeconds > 300);
    els.examTimer.classList.toggle("critical", state.remainingSeconds <= 300);
  }

  // -------------------- Exam Interaction --------------------

  function countAnswered(answersObj) {
    var n = 0;
    for (var i = 0; i < EXAM_DATA.questions.length; i++) {
      var q = EXAM_DATA.questions[i];
      if (isQuestionFullyAnswered(q, answersObj[q.id])) n++;
    }
    return n;
  }

  function updateTopBar() {
    var total = EXAM_DATA.questions.length;
    els.examProgressText.textContent = t("qWord") + " " + (state.currentIndex + 1) + " / " + total;
    els.examAnsweredText.textContent = countAnswered(state.answers) + " / " + total + " " + t("answeredWord");
    updateTimerUI();
  }

  function goToQuestion(index) {
    if (index < 0 || index >= EXAM_DATA.questions.length) return;
    var now = Date.now();
    commitElapsedToQuestion(state, now);
    state.currentIndex = index;
    state.currentQuestionId = EXAM_DATA.questions[index].id;
    state.activeQuestionEnteredAtMs = now;
    saveState();
    renderExamQuestion();
    renderNavigatorGrid();
    updateTopBar();
    closeDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamQuestion() {
    var q = EXAM_DATA.questions[state.currentIndex];
    var ans = state.answers[q.id];
    var isFlagged = Boolean(state.flagged[q.id]);
    var conf = state.confidence[q.id] || null;

    els.qNumBadge.textContent = t("pkPrefix") + (state.currentIndex + 1);
    els.qTypeBadge.textContent = q.type === "A" ? t("typeALabel") : t("typeKLabel");
    els.qModuleBadge.textContent = q.module;
    els.qTpBadge.classList.toggle("hidden", !q.tp_integrated);

    els.btnFlag.classList.toggle("active-flag", isFlagged);
    els.btnFlag.setAttribute("aria-pressed", isFlagged ? "true" : "false");

    els.btnConfSicher.classList.toggle("active-sicher", conf === "sicher");
    els.btnConfSicher.setAttribute("aria-pressed", conf === "sicher" ? "true" : "false");

    els.btnConfGeraten.classList.toggle("active-geraten", conf === "geraten");
    els.btnConfGeraten.setAttribute("aria-pressed", conf === "geraten" ? "true" : "false");

    els.qStem.textContent = q.stem;

    if (q.image) {
      els.qImage.src = q.image;
      els.qImage.classList.remove("hidden");
      if (els.qSvgWrap) {
        els.qSvgWrap.innerHTML = "";
        els.qSvgWrap.classList.add("hidden");
      }
      els.qImageCaption.textContent = q.image_caption || t("imgAltDefault");
      els.qFigure.classList.remove("hidden");
    } else if (q.svg && els.qSvgWrap) {
      els.qImage.removeAttribute("src");
      els.qImage.classList.add("hidden");
      els.qSvgWrap.innerHTML = q.svg;
      els.qSvgWrap.classList.remove("hidden");
      els.qImageCaption.textContent = q.image_caption || t("diagDefault");
      els.qFigure.classList.remove("hidden");
    } else {
      els.qFigure.classList.add("hidden");
      els.qImage.removeAttribute("src");
      els.qImage.classList.remove("hidden");
      if (els.qSvgWrap) {
        els.qSvgWrap.innerHTML = "";
        els.qSvgWrap.classList.add("hidden");
      }
    }

    if (q.type === "A") {
      renderTypeAOptions(q, ans);
    } else {
      renderTypeKPrime(q, ans);
    }

    els.btnPrev.disabled = state.currentIndex === 0;
    if (state.currentIndex === EXAM_DATA.questions.length - 1) {
      els.btnNext.textContent = t("btnNextSubmit");
    } else {
      els.btnNext.textContent = t("btnNext");
    }
  }

  function renderTypeAOptions(q, selectedKey) {
    var container = document.createElement("div");
    container.className = "options-list";
    container.setAttribute("role", "radiogroup");

    q.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (selectedKey === opt.key ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", selectedKey === opt.key ? "true" : "false");
      btn.innerHTML =
        '<span class="option-key">' +
        escapeHtml(opt.key) +
        '</span><span class="option-text">' +
        escapeHtml(opt.text) +
        "</span>";
      btn.addEventListener("click", function () {
        state.answers[q.id] = opt.key;
        saveState();
        renderExamQuestion();
        renderNavigatorGrid();
        updateTopBar();
      });
      container.appendChild(btn);
    });

    els.qInteractionArea.innerHTML = "";
    els.qInteractionArea.appendChild(container);
  }

  function renderTypeKPrime(q, answerMap) {
    var map = answerMap && typeof answerMap === "object" ? answerMap : {};
    var wrap = document.createElement("div");

    var note = document.createElement("p");
    note.className = "kprime-note";
    note.textContent = t("kprimeNote");
    wrap.appendChild(note);

    var list = document.createElement("div");
    list.className = "kprime-list";

    q.statements.forEach(function (st) {
      var val = map[st.key];
      var row = document.createElement("div");
      row.className = "kprime-row" + (typeof val === "boolean" ? " answered-row" : "");

      var stmtDiv = document.createElement("div");
      stmtDiv.className = "kprime-statement";
      stmtDiv.innerHTML =
        '<span class="kprime-key">' +
        escapeHtml(st.key) +
        ".</span><span>" +
        escapeHtml(st.text) +
        "</span>";

      var toggles = document.createElement("div");
      toggles.className = "kprime-toggles";

      var btnTrue = document.createElement("button");
      btnTrue.type = "button";
      btnTrue.className = "tf-btn" + (val === true ? " selected-true" : "");
      btnTrue.textContent = t("trueWord");
      btnTrue.setAttribute("aria-pressed", val === true ? "true" : "false");
      btnTrue.addEventListener("click", function () {
        if (!state.answers[q.id] || typeof state.answers[q.id] !== "object") {
          state.answers[q.id] = {};
        }
        state.answers[q.id][st.key] = true;
        saveState();
        renderExamQuestion();
        renderNavigatorGrid();
        updateTopBar();
      });

      var btnFalse = document.createElement("button");
      btnFalse.type = "button";
      btnFalse.className = "tf-btn" + (val === false ? " selected-false" : "");
      btnFalse.textContent = t("falseWord");
      btnFalse.setAttribute("aria-pressed", val === false ? "true" : "false");
      btnFalse.addEventListener("click", function () {
        if (!state.answers[q.id] || typeof state.answers[q.id] !== "object") {
          state.answers[q.id] = {};
        }
        state.answers[q.id][st.key] = false;
        saveState();
        renderExamQuestion();
        renderNavigatorGrid();
        updateTopBar();
      });

      toggles.appendChild(btnTrue);
      toggles.appendChild(btnFalse);
      row.appendChild(stmtDiv);
      row.appendChild(toggles);
      list.appendChild(row);
    });

    wrap.appendChild(list);
    els.qInteractionArea.innerHTML = "";
    els.qInteractionArea.appendChild(wrap);
  }

  function renderNavigatorGrid() {
    var frag = document.createDocumentFragment();
    EXAM_DATA.questions.forEach(function (q, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-cell";
      var ans = state.answers[q.id];
      if (isQuestionFullyAnswered(q, ans)) {
        btn.classList.add("state-answered");
      } else if (isQuestionPartiallyAnswered(q, ans)) {
        btn.classList.add("state-partial");
      }
      if (idx === state.currentIndex) {
        btn.classList.add("state-current");
      }
      if (state.flagged[q.id]) {
        btn.classList.add("is-flagged");
      }
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-label", "Frage " + (idx + 1));
      btn.addEventListener("click", function () {
        goToQuestion(idx);
      });
      frag.appendChild(btn);
    });
    els.navigatorGrid.innerHTML = "";
    els.navigatorGrid.appendChild(frag);
  }

  function openDrawer() {
    els.navigatorPanel.classList.add("open");
    els.drawerBackdrop.classList.add("open");
  }

  function closeDrawer() {
    els.navigatorPanel.classList.remove("open");
    els.drawerBackdrop.classList.remove("open");
  }

  // -------------------- Submission --------------------

  function openSubmitModal() {
    var total = EXAM_DATA.questions.length;
    var answered = countAnswered(state.answers);
    var flaggedCount = Object.keys(state.flagged).filter(function (k) {
      return Boolean(state.flagged[k]);
    }).length;

    els.subStatAnswered.textContent = String(answered);
    els.subStatUnanswered.textContent = String(total - answered);
    els.subStatFlagged.textContent = String(flaggedCount);
    els.subStatTime.textContent = formatCountdown(state.remainingSeconds);
    els.modalSubmit.classList.remove("hidden");
  }

  function closeSubmitModal() {
    els.modalSubmit.classList.add("hidden");
  }

  function submitExam() {
    closeSubmitModal();
    closeDrawer();
    commitElapsedToQuestion(state, Date.now());
    stopTimer();
    state.phase = "review";
    state.submittedAtIso = new Date().toISOString();
    saveState();
    saveLastResult();
    appendAttemptHistory();
    showView("review");
    renderReviewScreen();
  }

  // -------------------- Post-Exam Review --------------------

  function renderReviewScreen() {
    var stats = computeExamStats(EXAM_DATA, state);

    els.revGrade.textContent = stats.grade.toFixed(1);
    els.revGrade.classList.toggle("pass", stats.passed);
    els.revGrade.classList.toggle("fail", !stats.passed);

    els.revPassPill.textContent = stats.passed ? t("passedWord") : t("failedWord");
    els.revPassPill.classList.toggle("pass", stats.passed);
    els.revPassPill.classList.toggle("fail", !stats.passed);

    els.revScoreSub.textContent =
      stats.totalScore.toFixed(1) +
      " / " +
      stats.maxPoints.toFixed(1) +
      " " +
      t("pointsWord") +
      " (" +
      stats.exactPercent.toFixed(2) +
      " %)";

    els.kpiPoints.textContent = stats.totalScore.toFixed(1) + " / " + stats.maxPoints;
    els.kpiPercent.textContent = stats.exactPercent.toFixed(2) + " %";
    els.kpiTotalTime.textContent = formatDurationVerbose(stats.totalTimeSec);
    els.kpiAvgTime.textContent = Math.round(stats.avgTimeSec) + "s";
    els.kpiSicherFalsch.textContent = String(stats.sicherFalschCount);
    els.kpiTypeSplit.textContent =
      stats.typeAScore.toFixed(1) +
      "/" +
      stats.typeATotal +
      " · " +
      stats.typeKScore.toFixed(1) +
      "/" +
      stats.typeKTotal;

    // Module bars
    els.revModuleBars.innerHTML = stats.modules
      .map(function (m) {
        var pct = m.percent;
        var cls = pct >= 60 ? "bar-fill" : "bar-fill below";
        return (
          '<div class="module-bar-item">' +
          '<div class="module-bar-head"><span>' +
          escapeHtml(m.label) +
          '</span><span class="tabular">' +
          m.earned.toFixed(1) +
          " / " +
          m.max +
          " (" +
          pct.toFixed(1) +
          "%)</span></div>" +
          '<div class="bar-track"><div class="' +
          cls +
          '" style="width:' +
          Math.min(100, pct).toFixed(1) +
          '%"></div></div></div>'
        );
      })
      .join("");

    // SME Scale Table
    var rows = SME_GRADE_SCALE.map(function (tier) {
      var active = Math.abs(stats.grade - tier.grade) < 0.01;
      return (
        "<tr class='" +
        (active ? "active-tier" : "") +
        "'><td>" +
        escapeHtml(tier.label) +
        "</td><td>" +
        tier.grade.toFixed(1) +
        "</td></tr>"
      );
    });
    rows.push(
      "<tr class='" +
        (stats.grade < 2.0 ? "active-tier" : "") +
        "'><td>&lt; 27%</td><td>1.0</td></tr>"
    );
    els.revScaleBody.innerHTML = rows.join("");

    // Module dropdown
    var modOpts = ['<option value="ALL">' + escapeHtml(t("allModules")) + "</option>"].concat(
      EXAM_DATA.meta.modules.map(function (m) {
        return (
          '<option value="' +
          escapeHtml(m.key) +
          '">' +
          escapeHtml(m.label) +
          "</option>"
        );
      })
    );
    els.revModuleFilter.innerHTML = modOpts.join("");
    els.revModuleFilter.value = state.reviewModule;

    function updateRemNoteExportControls() {
      var includeSkipped = Boolean(els.chkRemNoteSkipped && els.chkRemNoteSkipped.checked);
      var skippedCount = getSkippedQuestionCount(stats);
      if (els.remNoteSkippedWrap) {
        els.remNoteSkippedWrap.classList.toggle("hidden", skippedCount === 0);
      }
      if (els.remNoteSkippedCount) {
        els.remNoteSkippedCount.textContent = String(skippedCount);
      }
      if (els.btnCopyRemNote) {
        var mistakesCount = getRemNoteMistakeItems(stats, { includeSkipped: includeSkipped }).length;
        if (mistakesCount === 0) {
          els.btnCopyRemNote.disabled = true;
          els.btnCopyRemNote.textContent = t("noMistakesExport");
        } else {
          els.btnCopyRemNote.disabled = false;
          els.btnCopyRemNote.textContent = t("copyRemNotePrefix") + " (" + mistakesCount + ")";
        }
      }
    }

    if (els.chkRemNoteSkipped) {
      els.chkRemNoteSkipped.checked = false;
    }
    updateRemNoteExportControls();
    if (els.remNoteCopyFeedback) {
      els.remNoteCopyFeedback.textContent = "";
      els.remNoteCopyFeedback.classList.remove("is-error");
    }

    renderReviewList(stats);
  }

  function renderReviewList(stats) {
    var items = stats.perQuestion.slice();

    if (state.reviewModule !== "ALL") {
      items = items.filter(function (it) {
        return it.question.module === state.reviewModule;
      });
    }

    if (state.reviewFilter === "wrong") {
      items = items.filter(function (it) {
        return it.score < 1.0;
      });
    } else if (state.reviewFilter === "flagged") {
      items = items.filter(function (it) {
        return it.flagged;
      });
    } else if (state.reviewFilter === "sicher_falsch") {
      items = items.filter(function (it) {
        return it.sicherAberFalsch;
      });
    } else if (state.reviewFilter === "slowest") {
      items.sort(function (a, b) {
        return b.timeSec - a.timeSec;
      });
    }

    if (items.length === 0) {
      els.reviewList.innerHTML =
        '<div class="card" style="text-align:center;color:var(--ink-muted);">Keine Fragen entsprechen dem aktuellen Filter.</div>';
      return;
    }

    var frag = document.createDocumentFragment();
    items.forEach(function (it) {
      var q = it.question;
      var card = document.createElement("article");
      var resCls =
        it.score === 1.0 ? "res-correct" : it.score === 0.5 ? "res-partial" : "res-wrong";
      card.className = "review-item " + resCls;

      var chipCls = it.score === 1.0 ? "full" : it.score === 0.5 ? "half" : "zero";
      var confBadge = it.confidence
        ? '<span class="tag-pill">' +
          (it.confidence === "sicher" ? t("btnConfSicher") : t("btnConfGeraten")) +
          "</span>"
        : "";
      var flagBadge = it.flagged
        ? '<span class="tag-pill" style="background:var(--amber-soft);color:var(--amber);border-color:var(--amber-border);">&#9873; ' +
          escapeHtml(t("btnFlag")) +
          "</span>"
        : "";
      var tpBadge = q.tp_integrated
        ? '<span class="tag-pill tp-badge">' + escapeHtml(t("tpBadge")) + "</span>"
        : "";

      var headHtml =
        '<div class="review-item-head">' +
        '<div class="meta-badges">' +
        '<span class="q-num-badge tabular">' +
        escapeHtml(t("qWord")) +
        " " +
        q.id +
        "</span>" +
        '<span class="tag-pill type-badge">' +
        (q.type === "A" ? t("typeAShort") : t("typeKShort")) +
        "</span>" +
        '<span class="tag-pill">' +
        escapeHtml(q.module) +
        "</span>" +
        tpBadge +
        flagBadge +
        confBadge +
        "</div>" +
        '<div class="meta-badges">' +
        '<span class="tag-pill tabular">' +
        escapeHtml(t("timePrefix")) +
        formatDurationVerbose(it.timeSec) +
        "</span>" +
        '<span class="score-chip ' +
        chipCls +
        '">' +
        it.score.toFixed(1) +
        " / 1.0 " +
        escapeHtml(t("pktShort")) +
        "</span>" +
        "</div></div>";

      var bodyHtml = '<p class="question-stem" style="margin-bottom:12px;">' + escapeHtml(q.stem) + "</p>";

      if (q.image) {
        bodyHtml +=
          '<figure class="question-figure" style="margin-bottom:14px;">' +
          '<button type="button" class="figure-btn rev-zoom-btn" data-src="' +
          escapeHtml(q.image) +
          '" data-cap="' +
          escapeHtml(q.image_caption || t("imgPrefix") + q.id) +
          '">' +
          '<img src="' +
          escapeHtml(q.image) +
          '" alt="' +
          escapeHtml(t("imgPrefix") + q.id) +
          '"></button>' +
          '<figcaption class="figure-caption-bar"><span>' +
          escapeHtml(q.image_caption || "") +
          '</span><span class="zoom-hint">' +
          escapeHtml(t("zoomHint")) +
          "</span></figcaption></figure>";
      } else if (q.svg) {
        bodyHtml +=
          '<figure class="question-figure" style="margin-bottom:14px;">' +
          '<button type="button" class="figure-btn rev-zoom-btn" data-qid="' +
          q.id +
          '" data-cap="' +
          escapeHtml(q.image_caption || t("diagPrefix") + q.id) +
          '">' +
          '<div class="svg-wrap">' +
          q.svg +
          "</div></button>" +
          '<figcaption class="figure-caption-bar"><span>' +
          escapeHtml(q.image_caption || "") +
          '</span><span class="zoom-hint">' +
          escapeHtml(t("zoomHint")) +
          "</span></figcaption></figure>";
      }

      if (q.type === "A") {
        bodyHtml += q.options
          .map(function (opt) {
            var isRight = opt.key === q.correct;
            var isUser = opt.key === it.answer;
            var cls = "rev-opt-row";
            var marker = "";
            if (isRight) {
              cls += " is-right";
              marker = t("correctTag");
            } else if (isUser && !isRight) {
              cls += " is-user-wrong";
              marker = t("userWrongTag");
            }
            if (isUser && isRight) {
              marker = t("userRightTag");
            }
            return (
              '<div class="' +
              cls +
              '"><strong>' +
              escapeHtml(opt.key) +
              ".</strong><span>" +
              escapeHtml(opt.text) +
              (marker ? " <em>" + escapeHtml(marker) + "</em>" : "") +
              "</span></div>"
            );
          })
          .join("");
        if (!it.answer) {
          bodyHtml +=
            '<div style="color:var(--crimson);font-size:0.86rem;font-weight:600;margin-top:4px;">' +
            escapeHtml(t("noAnswerSelected")) +
            "</div>";
        }
      } else {
        var ansMap = it.answer && typeof it.answer === "object" ? it.answer : {};
        bodyHtml +=
          '<table class="review-answers-table"><thead><tr><th>' +
          escapeHtml(t("thStatement")) +
          "</th><th>" +
          escapeHtml(t("thYourChoice")) +
          "</th><th>" +
          escapeHtml(t("thSolution")) +
          "</th><th>" +
          escapeHtml(t("thStatus")) +
          "</th></tr></thead><tbody>" +
          q.statements
            .map(function (st) {
              var u = ansMap[st.key];
              var uLabel = u === true ? t("trueWord") : u === false ? t("falseWord") : "—";
              var cLabel = st.correct ? t("trueWord") : t("falseWord");
              var ok = typeof u === "boolean" && u === st.correct;
              return (
                "<tr><td><strong>" +
                escapeHtml(st.key) +
                ".</strong> " +
                escapeHtml(st.text) +
                '</td><td>' +
                escapeHtml(uLabel) +
                "</td><td><strong>" +
                escapeHtml(cLabel) +
                '</strong></td><td style="font-weight:700;color:' +
                (ok ? "var(--accent)" : "var(--crimson)") +
                ';">' +
                (ok ? "✓" : "✗") +
                "</td></tr>"
              );
            })
            .join("") +
          "</tbody></table>";
      }

      bodyHtml +=
        '<div class="explanation-box"><strong>' +
        escapeHtml(t("explanationTitle")) +
        "</strong>" +
        escapeHtml(q.explanation) +
        "</div>" +
        '<div class="source-badge"><span>&#128214; ' +
        escapeHtml(t("sourcePrefix")) +
        "</span><span>" +
        escapeHtml(q.source_ref) +
        "</span></div>";

      card.innerHTML = headHtml + bodyHtml;
      frag.appendChild(card);
    });

    els.reviewList.innerHTML = "";
    els.reviewList.appendChild(frag);

    els.reviewList.querySelectorAll(".rev-zoom-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var directSrc = btn.getAttribute("data-src");
        var cap = btn.getAttribute("data-cap");
        if (directSrc) {
          openLightbox(directSrc, cap);
          return;
        }
        var qid = Number(btn.getAttribute("data-qid"));
        var found = EXAM_DATA.questions.filter(function (qq) {
          return qq.id === qid;
        })[0];
        if (found && found.svg) {
          openLightbox(svgToDataUri(found.svg), cap || found.image_caption || "Diagramm");
        }
      });
    });
  }

  // -------------------- Zoomable Lightbox (iPad Pinch + Pan) --------------------

  var lb = {
    scale: 1,
    tx: 0,
    ty: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    pinchStartDist: 0,
    pinchStartScale: 1,
    lastTapMs: 0
  };

  function applyLightboxTransform() {
    els.lbImg.style.transform =
      "translate3d(" + lb.tx + "px, " + lb.ty + "px, 0) scale(" + lb.scale + ")";
    els.lbZoomReset.textContent = Math.round(lb.scale * 100) + "%";
  }

  function resetLightboxTransform() {
    lb.scale = 1;
    lb.tx = 0;
    lb.ty = 0;
    applyLightboxTransform();
  }

  function openLightbox(src, caption) {
    if (!src) return;
    els.lbImg.src = src;
    els.lbCaption.textContent = caption || "Prüfungsabbildung";
    resetLightboxTransform();
    els.modalLightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    els.modalLightbox.classList.add("hidden");
    els.lbImg.removeAttribute("src");
  }

  function setLightboxScale(newScale) {
    lb.scale = Math.min(5, Math.max(1, newScale));
    if (lb.scale === 1) {
      lb.tx = 0;
      lb.ty = 0;
    }
    applyLightboxTransform();
  }

  function touchDist(t1, t2) {
    var dx = t2.clientX - t1.clientX;
    var dy = t2.clientY - t1.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  els.lbStage.addEventListener(
    "touchstart",
    function (e) {
      if (e.touches.length === 2) {
        lb.pinchStartDist = touchDist(e.touches[0], e.touches[1]);
        lb.pinchStartScale = lb.scale;
        lb.dragging = false;
      } else if (e.touches.length === 1) {
        var now = Date.now();
        if (now - lb.lastTapMs < 280) {
          setLightboxScale(lb.scale > 1.2 ? 1 : 2.2);
          lb.lastTapMs = 0;
          return;
        }
        lb.lastTapMs = now;
        if (lb.scale > 1) {
          lb.dragging = true;
          lb.startX = e.touches[0].clientX - lb.tx;
          lb.startY = e.touches[0].clientY - lb.ty;
        }
      }
    },
    { passive: true }
  );

  els.lbStage.addEventListener(
    "touchmove",
    function (e) {
      if (e.touches.length === 2 && lb.pinchStartDist > 0) {
        e.preventDefault();
        var dist = touchDist(e.touches[0], e.touches[1]);
        setLightboxScale(lb.pinchStartScale * (dist / lb.pinchStartDist));
      } else if (e.touches.length === 1 && lb.dragging && lb.scale > 1) {
        e.preventDefault();
        lb.tx = e.touches[0].clientX - lb.startX;
        lb.ty = e.touches[0].clientY - lb.startY;
        applyLightboxTransform();
      }
    },
    { passive: false }
  );

  els.lbStage.addEventListener("touchend", function (e) {
    if (e.touches.length < 2) lb.pinchStartDist = 0;
    if (e.touches.length === 0) lb.dragging = false;
  });

  els.lbStage.addEventListener("mousedown", function (e) {
    if (lb.scale <= 1) return;
    lb.dragging = true;
    lb.startX = e.clientX - lb.tx;
    lb.startY = e.clientY - lb.ty;
  });

  window.addEventListener("mousemove", function (e) {
    if (!lb.dragging) return;
    lb.tx = e.clientX - lb.startX;
    lb.ty = e.clientY - lb.startY;
    applyLightboxTransform();
  });

  window.addEventListener("mouseup", function () {
    lb.dragging = false;
  });

  els.lbStage.addEventListener(
    "wheel",
    function (e) {
      e.preventDefault();
      var delta = e.deltaY < 0 ? 0.25 : -0.25;
      setLightboxScale(lb.scale + delta);
    },
    { passive: false }
  );

  els.lbStage.addEventListener("click", function (e) {
    if (e.target === els.lbStage && lb.scale === 1) {
      closeLightbox();
    }
  });

  // -------------------- Event Bindings --------------------

  els.durationCards.forEach(function (card) {
    card.addEventListener("click", function () {
      selectDuration(Number(card.getAttribute("data-duration")));
    });
  });

  els.btnStartExam.addEventListener("click", startNewExam);
  els.btnResume.addEventListener("click", resumeFromSaved);
  els.btnDiscardSaved.addEventListener("click", function () {
    clearSavedState();
    renderStartScreen();
  });

  if (els.btnOpenLastResult) {
    els.btnOpenLastResult.addEventListener("click", openLastResult);
  }

  if (els.btnCopyLastRemNote) {
    els.btnCopyLastRemNote.addEventListener("click", function () {
      var last = loadLastResult();
      if (!last) return;
      var lastStats = computeExamStats(EXAM_DATA, {
        answers: last.answers || {},
        timeSpentSec: last.timeSpentSec || {},
        confidence: last.confidence || {},
        flagged: last.flagged || {}
      });
      var md = buildRemNoteMistakesMarkdown(EXAM_DATA, lastStats);
      if (!md) return;

      function showLastFeedback(msg, isError) {
        if (!els.lastResultCopyFeedback) return;
        els.lastResultCopyFeedback.textContent = msg;
        els.lastResultCopyFeedback.classList.toggle("is-error", Boolean(isError));
        setTimeout(function () {
          if (els.lastResultCopyFeedback && els.lastResultCopyFeedback.textContent === msg) {
            els.lastResultCopyFeedback.textContent = "";
            els.lastResultCopyFeedback.classList.remove("is-error");
          }
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(md)
          .then(function () {
            showLastFeedback(t("copiedWord"), false);
          })
          .catch(function () {
            showLastFeedback("Kopieren fehlgeschlagen", true);
          });
      } else {
        showLastFeedback("Zwischenablage nicht verfügbar", true);
      }
    });
  }

  els.btnPrev.addEventListener("click", function () {
    goToQuestion(state.currentIndex - 1);
  });

  els.btnNext.addEventListener("click", function () {
    if (state.currentIndex === EXAM_DATA.questions.length - 1) {
      openSubmitModal();
    } else {
      goToQuestion(state.currentIndex + 1);
    }
  });

  els.btnFlag.addEventListener("click", function () {
    var qid = EXAM_DATA.questions[state.currentIndex].id;
    state.flagged[qid] = !state.flagged[qid];
    saveState();
    renderExamQuestion();
    renderNavigatorGrid();
  });

  function toggleConfidence(level) {
    var qid = EXAM_DATA.questions[state.currentIndex].id;
    state.confidence[qid] = state.confidence[qid] === level ? null : level;
    saveState();
    renderExamQuestion();
  }

  els.btnConfSicher.addEventListener("click", function () {
    toggleConfidence("sicher");
  });
  els.btnConfGeraten.addEventListener("click", function () {
    toggleConfidence("geraten");
  });

  els.btnOpenDrawer.addEventListener("click", openDrawer);
  els.btnCloseDrawer.addEventListener("click", closeDrawer);
  els.drawerBackdrop.addEventListener("click", closeDrawer);

  els.btnRequestSubmit.addEventListener("click", openSubmitModal);
  els.btnCancelSubmit.addEventListener("click", closeSubmitModal);
  els.btnConfirmSubmit.addEventListener("click", submitExam);

  els.btnOpenLightbox.addEventListener("click", function () {
    var q = EXAM_DATA.questions[state.currentIndex];
    var src = q.image ? q.image : q.svg ? svgToDataUri(q.svg) : "";
    openLightbox(src, q.image_caption || "Abbildung Frage " + q.id);
  });
  els.lbZoomIn.addEventListener("click", function () {
    setLightboxScale(lb.scale + 0.5);
  });
  els.lbZoomOut.addEventListener("click", function () {
    setLightboxScale(lb.scale - 0.5);
  });
  els.lbZoomReset.addEventListener("click", resetLightboxTransform);
  els.lbClose.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!els.modalLightbox.classList.contains("hidden")) closeLightbox();
      else if (!els.modalSubmit.classList.contains("hidden")) closeSubmitModal();
      else closeDrawer();
    }
  });

  els.revFilterPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      state.reviewFilter = pill.getAttribute("data-filter");
      els.revFilterPills.forEach(function (p) {
        p.classList.toggle("active", p === pill);
      });
      renderReviewList(computeExamStats(EXAM_DATA, state));
    });
  });

  els.revModuleFilter.addEventListener("change", function () {
    state.reviewModule = els.revModuleFilter.value;
    renderReviewList(computeExamStats(EXAM_DATA, state));
  });

  if (els.chkRemNoteSkipped) {
    els.chkRemNoteSkipped.addEventListener("change", function () {
      var stats = computeExamStats(EXAM_DATA, state);
      var includeSkipped = Boolean(els.chkRemNoteSkipped.checked);
      var mistakesCount = getRemNoteMistakeItems(stats, { includeSkipped: includeSkipped }).length;
      if (els.btnCopyRemNote) {
        if (mistakesCount === 0) {
          els.btnCopyRemNote.disabled = true;
          els.btnCopyRemNote.textContent = t("noMistakesExport");
        } else {
          els.btnCopyRemNote.disabled = false;
          els.btnCopyRemNote.textContent = t("copyRemNotePrefix") + " (" + mistakesCount + ")";
        }
      }
    });
  }

  if (els.btnCopyRemNote) {
    els.btnCopyRemNote.addEventListener("click", function () {
      var stats = computeExamStats(EXAM_DATA, state);
      var includeSkipped = Boolean(els.chkRemNoteSkipped && els.chkRemNoteSkipped.checked);
      var md = buildRemNoteMistakesMarkdown(EXAM_DATA, stats, { includeSkipped: includeSkipped });
      if (!md) return;

      function showRemNoteFeedback(msg, isError) {
        if (!els.remNoteCopyFeedback) return;
        els.remNoteCopyFeedback.textContent = msg;
        els.remNoteCopyFeedback.classList.toggle("is-error", Boolean(isError));
        setTimeout(function () {
          if (els.remNoteCopyFeedback && els.remNoteCopyFeedback.textContent === msg) {
            els.remNoteCopyFeedback.textContent = "";
            els.remNoteCopyFeedback.classList.remove("is-error");
          }
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(md)
          .then(function () {
            showRemNoteFeedback(t("copiedWord"), false);
          })
          .catch(function () {
            showRemNoteFeedback("Kopieren fehlgeschlagen", true);
          });
      } else {
        showRemNoteFeedback("Zwischenablage nicht verfügbar", true);
      }
    });
  }

  if (els.btnStartExportPaper) {
    els.btnStartExportPaper.addEventListener("click", function () {
      triggerDownload("SME01202_Probeklausur1_Pruefungsbogen.md", buildExamPaperMarkdown(EXAM_DATA));
    });
  }

  if (els.btnExportPaper) {
    els.btnExportPaper.addEventListener("click", function () {
      triggerDownload("SME01202_Probeklausur1_Pruefungsbogen.md", buildExamPaperMarkdown(EXAM_DATA));
    });
  }

  if (els.btnExportKey) {
    els.btnExportKey.addEventListener("click", function () {
      triggerDownload("SME01202_Probeklausur1_Loesungsschluessel.md", buildAnswerKeyMarkdown(EXAM_DATA));
    });
  }

  els.btnNewAttempt.addEventListener("click", function () {
    if (confirm(t("confirmNewAttempt"))) {
      clearSavedState();
      showView("start");
      renderStartScreen();
    }
  });

  // Persist silent per-question time across tab backgrounding / reload
  document.addEventListener("visibilitychange", function () {
    if (state.phase === "exam") {
      commitElapsedToQuestion(state, Date.now());
      state.lastTickMs = Date.now();
      saveState();
    }
  });

  window.addEventListener("beforeunload", function () {
    if (state.phase === "exam") {
      commitElapsedToQuestion(state, Date.now());
      saveState();
    }
  });

  function attemptPinUnlock() {
    var val = els.pinInput ? els.pinInput.value : "";
    if (verifyPin(val)) {
      markPinUnlocked();
      if (els.pinInput) {
        els.pinInput.value = "";
        els.pinInput.classList.remove("is-error", "pin-shake");
      }
      if (els.pinError) els.pinError.textContent = "";
      showView("start");
      renderStartScreen();
    } else {
      if (els.pinError) els.pinError.textContent = t("pinWrong");
      if (els.pinInput) {
        els.pinInput.value = "";
        els.pinInput.classList.remove("pin-shake");
        void els.pinInput.offsetWidth;
        els.pinInput.classList.add("is-error", "pin-shake");
        els.pinInput.focus();
      }
    }
  }

  // PIN Gate Events
  if (els.pinInput) {
    els.pinInput.addEventListener("input", function () {
      var clean = els.pinInput.value.replace(/\D/g, "").slice(0, 4);
      if (els.pinInput.value !== clean) {
        els.pinInput.value = clean;
      }
      els.pinInput.classList.remove("is-error", "pin-shake");
      if (els.pinError && els.pinError.textContent) {
        els.pinError.textContent = "";
      }
    });

    els.pinInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.keyCode === 13) {
        e.preventDefault();
        attemptPinUnlock();
      }
    });
  }

  if (els.btnPinUnlock) {
    els.btnPinUnlock.addEventListener("click", attemptPinUnlock);
  }

  if (els.pinForm) {
    els.pinForm.addEventListener("submit", function (e) {
      e.preventDefault();
      attemptPinUnlock();
    });
  }

  function getSavedLang() {
    try {
      var l = localStorage.getItem(LANG_STORAGE_KEY);
      return l === "fr" ? "fr" : "de";
    } catch (_) {
      return "de";
    }
  }

  function applyI18n() {
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var isAct = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", isAct ? "true" : "false");
    });
  }

  function setLanguage(lang, opts) {
    currentLang = lang === "fr" ? "fr" : "de";
    EXAM_DATA = getExamData(currentLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (_) {}
    applyI18n();
    if (opts && opts.skipRender) return;
    if (state.phase === "start") {
      renderStartScreen();
    } else if (state.phase === "exam") {
      renderExamQuestion();
      renderNavigatorGrid();
      updateTopBar();
    } else if (state.phase === "review") {
      renderReviewScreen();
    }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Boot
  setLanguage(getSavedLang(), { skipRender: true });
  if (isPinUnlocked()) {
    showView("start");
    renderStartScreen();
  } else {
    showView("pin");
    if (els.pinInput) els.pinInput.focus();
  }
})(typeof window !== "undefined" ? window : globalThis);
