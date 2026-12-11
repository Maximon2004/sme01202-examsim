/**
 * Probeklausur 2 (SME.01202) — Offline Exam Engine, Stop-Evaluation, Timer & Error Export
 * Exportiert reine Kernfunktionen für automatisierte Node.js-Tests.
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "sme01202_probeklausur2_v1";
  var LAST_RESULT_KEY = "sme01202_probeklausur2_last_result_v1";
  var HISTORY_KEY = "sme01202_probeklausur2_history_v1";
  var LANG_STORAGE_KEY = "sme01202_lang_v1";
  var PIN_SESSION_KEY = "sme01202_pin_unlocked_v1";

  var I18N = {
    de: {
      pageTitle: "Probeklausur 2 — SME.01202 (50 Fragen)",
      badgeActive: "Aktiv",
      badgeSwitch: "Wechseln",
      pk1Meta: "60 Fragen · 120/150 Min",
      pk1Title: "Probeklausur 1",
      pk1Sub: "Systeme Ia · Histologie/EM-Bilder & SVG-Diagramme",
      pk2Meta: "50 Fragen · 0 Überschneidungen",
      pk2Title: "Probeklausur 2",
      pk2Sub: "Altklausur-Kalibrierung · Sofort-Stopp, Pause & Fehlerarten",
      kickerNoOverlap: "50 Fragen · 0 Überschneidungen mit PK 1",
      startTitle: "Probeklausur 2 — Morphologie, Zellbiologie, Neuro & Systemphysiologie",
      startSubtitle: "50 brandneue Multiple-Choice-Fragen (32 Typ A, 18 Typ K\u2019) kalibriert auf echte UNIFR-Altklausuren — mit erhöhtem Transfer-, Rechen- und Ausschlussanteil, pausierbarem Timer, Sofort-Stopp-Auswertung und Fehlerexport.",
      resumeTitle: "Aktiver Stand in Probeklausur 2 gespeichert",
      btnResume: "Fortsetzen",
      btnDiscard: "Verwerfen",
      lastResultTitle: "Letztes Ergebnis gespeichert",
      btnOpenLastResult: "Letztes Ergebnis öffnen",
      historyHeading: "Verlauf & Fortschritt (Probeklausur 2)",
      thAttempt: "Versuch",
      thDate: "Datum",
      thPoints: "Punkte",
      thPercent: "Prozent",
      thGrade: "Note",
      thMistakes: "Fehler",
      thTrend: "Trend",
      blueprintHeading: "Blueprint Probeklausur 2 (50 Fragen)",
      thModule: "Modul",
      thQuestionsPoints: "Fragen / Punkte",
      totalLabel: "Total (32 Typ A inkl. 11 Ausschluss · 18 Typ K\u2019)",
      ruleTypeA: "<strong>Typ A (#01–#32):</strong> 5 Optionen (A–E), längenbalanciert ohne „längste Antwort = richtig“-Muster (1.0 Pkt.).",
      ruleTypeK: "<strong>Typ K\u2019 (#33–#50):</strong> 4 Aussagen (Wahr/Falsch), gleichmässig 1/4 bis 4/4 wahr (4/4 = 1.0, 3/4 = 0.5, &le; 2/4 = 0 Pkt.).",
      ruleStop: "<strong>Sofort-Stopp:</strong> Über den roten <strong>Stop</strong>-Button oben jederzeit abbrechen und sofort die Auswertung der bisher beantworteten Fragen samt Fehlerliste exportieren.",
      rulePass: "<strong>SME-Bestehensgrenze:</strong> 60.0 % = Note 4.0 (ohne Rundung).",
      timerHeading: "Timer-Modus wählen",
      dur100Title: "100 Minuten",
      dur100Desc: "Straffes Tempo (2.0 Min./Frage)",
      dur100Badge: "Standard",
      dur125Title: "125 Minuten",
      dur125Desc: "Offizielles SME-Tempo (2.5 Min./Frage)",
      dur125Badge: "Offiziell",
      dur0Title: "Kein Timer",
      dur0Desc: "Fokus-Übungsmodus mit verstrichener Zeit",
      dur0Badge: "Flexibel",
      btnStartExam: "Probeklausur 2 starten",
      btnExportPaperNoSol: "Prüfungsbogen ohne Lösungen (.md)",
      calibHeading: "Schwierigkeits-Kalibrierung vs. UNIFR-Altklausuren & Probeklausur 1",
      calibBadge: "Top-Notenschnitt-Niveau",
      btnFinishExam: "Abgeben",
      pauseBadge: "Timer pausiert",
      pauseTitle: "Kurze Lernpause",
      pauseDesc: "Die Zeitmessung ist angehalten. Klicken Sie auf „Weiter“, um genau an dieser Frage fortzufahren.",
      btnResumeOverlay: "Klausur fortsetzen",
      btnFlag: "Markiert",
      btnConfSicher: "Sicher",
      btnConfGeraten: "Geraten",
      zoomHint: "Tippen zum Vergrössern",
      btnPrev: "\u2190 Zurück",
      btnNext: "Weiter \u2192",
      btnNextFinish: "Prüfung beenden \u2192",
      navTitle: "PK 2 · Fragen 1–50",
      legAnswered: "Beantwortet",
      legOpen: "Offen",
      legPartial: "Teilweise (K\u2019)",
      legFlagged: "Markiert",
      revTitle: "Auswertung & Fehleranalyse",
      btnExportPaper: "Prüfungsbogen (.md)",
      btnExportKey: "Lösungsschlüssel (.md)",
      btnContinueExam: "Klausur fortsetzen",
      btnNewAttempt: "Neue Runde starten",
      kpiHeading: "Kennzahlen",
      kpiHitrate: "Trefferquote (bearbeitet)",
      kpiPointsAttempted: "Punkte / Bearbeitet",
      kpiTotalProgress: "Gesamtfortschritt",
      kpiTimeAvg: "Zeit (\u00d8 / Frage)",
      kpiSicherFalsch: "Sicher aber Falsch",
      kpiTypeSplit: "Typ A / Typ K\u2019",
      revByModule: "Trefferquote & Fehler nach Modul",
      revByErrorType: "Fehlerliste nach Fehlerart",
      exportHeading: "Fehlerexport für dein Lernjournal",
      btnCopyErrors: "Fehler kopieren",
      incSkipped: "inkl. Übersprungene",
      btnDownloadMd: "Als .md laden",
      btnDownloadCsv: "Als .csv laden",
      calibSummary: "Schwierigkeits-Kalibrierung vs. UNIFR-Altklausuren anzeigen",
      filterAttempted: "Bearbeitete",
      filterAll: "Alle (50)",
      filterWrong: "Fehler & Teilpunkte",
      filterFlagged: "Markiert",
      filterSicherFalsch: "Sicher aber Falsch",
      filterSlowest: "Langsamste",
      submitModalTitle: "Probeklausur 2 jetzt regulär abgeben?",
      submitModalDesc: "Alle 50 Fragen werden gewertet und Erklärungen sowie Fehlerexport freigeschaltet.",
      statAnswered: "Beantwortet",
      statUnanswered: "Offen / Teilw.",
      statFlagged: "Markiert",
      statTime: "Zeit",
      btnCancelSubmit: "Weiter prüfen",
      btnConfirmSubmit: "Definitiv abgeben",
      lbHint: "Zoom per Mausrad oder + / \u2212 \u00b7 Ziehen zum Verschieben \u00b7 Esc zum Schliessen",
      qWord: "Frage",
      answeredWord: "beantwortet",
      runningExamPrefix: "Laufende Klausur: Frage ",
      pauseWord: "Pause",
      continueWord: "Weiter",
      typeANegLabel: "Typ A · Ausschluss",
      typeALabel: "Typ A (1 aus 5)",
      typeKLabel: "Typ K' (4× W/F)",
      trueWord: "Wahr",
      falseWord: "Falsch",
      passedWord: "Bestanden",
      failedWord: "Nicht bestanden",
      onTrackPass: "Auf Bestehenskurs (>= 60 %)",
      belowPass: "Unter 60 %-Grenze",
      noAnswersYet: "Noch keine Antworten",
      pktShort: "Pkt.",
      earlyStopKicker: "Vorzeitiger Stopp (",
      attemptedOf: " bearbeitet)",
      earlyStopTitlePrefix: "Vorzeitig gestoppt — Auswertung der ",
      earlyStopTitleSuffix: " bisher beantworteten Fragen",
      earlyStopSubPrefix: "Du kannst alle bisherigen Fehler direkt analysieren/exportieren oder die Probeklausur exakt an Frage #",
      earlyStopSubSuffix: " fortsetzen.",
      projectedGradeLabel: "Hochgerechnete SME-Note",
      regularKicker: "Reguläre Abgabe · Offizielle UNIFR-Notenskala",
      regularTitle: "Probeklausur 2 abgeschlossen — Gesamtauswertung",
      regularSub: "Vollständige Auswertung über alle 50 Fragen nach Modulen, Fehlerarten und Vorlesungsquellen.",
      officialGradeLabel: "Offizielle SME-Note",
      errPartialShort: " Fehler/Teilp.",
      errOfAttemptedMid: " Fehler/Teilp. (von ",
      errOfAttemptedEnd: " bearb.)",
      errExportSummarySuffix: " Fehler / Teilpunkte erfasst — inklusive deiner Antwort, richtiger Lösung, Erklärung und PDF-Quelle.",
      noErrExportSummary: "Bisher 0 Fehler oder Teilpunkte in den bearbeiteten Fragen!",
      allModules: "Alle Module",
      allErrorTypes: "Alle Fehlerarten",
      noFilterMatch: "Keine Fragen entsprechen dem aktuellen Filter.",
      openWord: "Offen",
      correctTag: " · Korrekt",
      yourChoiceTag: " · Deine Wahl",
      yourChoiceLabel: "Deine Wahl:",
      correctLabel: "Korrekt:",
      explanationLabel: "Erklärung:",
      sourceLabel: "Quelle:",
      noMistakesExport: "Keine Fehler zum Exportieren",
      copyRemNotePrefix: "Fehler für RemNote kopieren",
      copiedWord: "Kopiert!",
      gradeWord: "Note ",
      mistakesWord: " Fehler",
      attemptSavedOne: " Versuch gespeichert",
      attemptSavedMany: " Versuche gespeichert",
      bestGradePrefix: " · Beste Note: ",
      firstAttempt: "Erster Versuch",
      vsLastAttempt: " % vs. letzter Versuch",
      confirmNewAttempt: "Möchten Sie den aktuellen Stand zurücksetzen und Probeklausur 2 neu starten?"
    },
    fr: {
      pageTitle: "Examen blanc 2 — SME.01202 (50 questions)",
      badgeActive: "Actif",
      badgeSwitch: "Changer",
      pk1Meta: "60 questions · 120/150 min",
      pk1Title: "Examen blanc 1",
      pk1Sub: "Systèmes Ia · Images histo/ME & schémas SVG",
      pk2Meta: "50 questions · 0 chevauchement",
      pk2Title: "Examen blanc 2",
      pk2Sub: "Calibrage annales · Arrêt immédiat, pause & types d'erreurs",
      kickerNoOverlap: "50 questions · 0 chevauchement avec l'EB 1",
      startTitle: "Examen blanc 2 — Morphologie, biologie cellulaire, neuro & physiologie des systèmes",
      startSubtitle: "50 nouvelles questions à choix multiples (32 type A, 18 type K\u2019) calibrées sur de véritables annales UNIFR — avec proportion accrue de transfert, calcul et exclusion, minuteur pausable, évaluation à arrêt immédiat et export des erreurs.",
      resumeTitle: "Progression enregistrée dans l'Examen blanc 2",
      btnResume: "Reprendre",
      btnDiscard: "Supprimer",
      lastResultTitle: "Dernier résultat enregistré",
      btnOpenLastResult: "Ouvrir le dernier résultat",
      historyHeading: "Historique & progression (Examen blanc 2)",
      thAttempt: "Tentative",
      thDate: "Date",
      thPoints: "Points",
      thPercent: "Pourcentage",
      thGrade: "Note",
      thMistakes: "Erreurs",
      thTrend: "Tendance",
      blueprintHeading: "Blueprint Examen blanc 2 (50 questions)",
      thModule: "Module",
      thQuestionsPoints: "Questions / Points",
      totalLabel: "Total (32 type A dont 11 exclusions · 18 type K\u2019)",
      ruleTypeA: "<strong>Type A (#01–#32) :</strong> 5 options (A–E), longueurs équilibrées sans biais de longueur (1.0 pt).",
      ruleTypeK: "<strong>Type K\u2019 (#33–#50) :</strong> 4 affirmations (Vrai/Faux), réparties uniformément de 1/4 à 4/4 vraies (4/4 = 1.0, 3/4 = 0.5, &le; 2/4 = 0 pt).",
      ruleStop: "<strong>Arrêt immédiat :</strong> interrompez à tout moment via le bouton rouge <strong>Stop</strong> en haut et exportez immédiatement l'évaluation des questions traitées avec la liste d'erreurs.",
      rulePass: "<strong>Seuil de réussite SME :</strong> 60.0 % = note 4.0 (sans arrondi).",
      timerHeading: "Choisir le mode de minuteur",
      dur100Title: "100 minutes",
      dur100Desc: "Rythme soutenu (2.0 min/question)",
      dur100Badge: "Standard",
      dur125Title: "125 minutes",
      dur125Desc: "Rythme officiel SME (2.5 min/question)",
      dur125Badge: "Officiel",
      dur0Title: "Sans minuteur",
      dur0Desc: "Mode entraînement libre avec temps écoulé",
      dur0Badge: "Flexible",
      btnStartExam: "Démarrer l'Examen blanc 2",
      btnExportPaperNoSol: "Sujet d'examen sans solutions (.md)",
      calibHeading: "Calibrage de difficulté vs annales UNIFR & Examen blanc 1",
      calibBadge: "Niveau mention très bien",
      btnFinishExam: "Rendre",
      pauseBadge: "Minuteur en pause",
      pauseTitle: "Courte pause d'étude",
      pauseDesc: "Le chronomètre est suspendu. Cliquez sur « Continuer » pour reprendre exactement à cette question.",
      btnResumeOverlay: "Reprendre l'examen",
      btnFlag: "Marquée",
      btnConfSicher: "Sûr",
      btnConfGeraten: "Au hasard",
      zoomHint: "Toucher pour agrandir",
      btnPrev: "\u2190 Précédent",
      btnNext: "Suivant \u2192",
      btnNextFinish: "Terminer l'examen \u2192",
      navTitle: "EB 2 · Questions 1–50",
      legAnswered: "Répondu",
      legOpen: "Ouvert",
      legPartial: "Partiel (K\u2019)",
      legFlagged: "Marquée",
      revTitle: "Évaluation & analyse des erreurs",
      btnExportPaper: "Sujet d'examen (.md)",
      btnExportKey: "Corrigé détaillé (.md)",
      btnContinueExam: "Reprendre l'examen",
      btnNewAttempt: "Nouvelle session",
      kpiHeading: "Indicateurs clés",
      kpiHitrate: "Taux de réussite (traitées)",
      kpiPointsAttempted: "Points / Traitées",
      kpiTotalProgress: "Progression totale",
      kpiTimeAvg: "Temps (moy. / question)",
      kpiSicherFalsch: "Sûr mais faux",
      kpiTypeSplit: "Type A / Type K\u2019",
      revByModule: "Réussite & erreurs par module",
      revByErrorType: "Erreurs par type d'erreur",
      exportHeading: "Export des erreurs pour votre journal d'étude",
      btnCopyErrors: "Copier les erreurs",
      incSkipped: "incl. ignorées",
      btnDownloadMd: "Télécharger .md",
      btnDownloadCsv: "Télécharger .csv",
      calibSummary: "Afficher le calibrage de difficulté vs annales UNIFR",
      filterAttempted: "Traitées",
      filterAll: "Toutes (50)",
      filterWrong: "Erreurs & partiels",
      filterFlagged: "Marquées",
      filterSicherFalsch: "Sûr mais faux",
      filterSlowest: "Plus lentes",
      submitModalTitle: "Rendre l'Examen blanc 2 maintenant ?",
      submitModalDesc: "Les 50 questions seront évaluées et les explications ainsi que l'export des erreurs seront débloqués.",
      statAnswered: "Répondues",
      statUnanswered: "Ouvertes / Part.",
      statFlagged: "Marquées",
      statTime: "Temps",
      btnCancelSubmit: "Continuer l'examen",
      btnConfirmSubmit: "Rendre définitivement",
      lbHint: "Zoom par molette ou + / \u2212 \u00b7 Glisser pour déplacer \u00b7 Échap pour fermer",
      qWord: "Question",
      answeredWord: "répondues",
      runningExamPrefix: "Examen en cours : Question ",
      pauseWord: "Pause",
      continueWord: "Continuer",
      typeANegLabel: "Type A · Exclusion",
      typeALabel: "Type A (1 sur 5)",
      typeKLabel: "Type K' (4× V/F)",
      trueWord: "Vrai",
      falseWord: "Faux",
      passedWord: "Réussi",
      failedWord: "Échoué",
      onTrackPass: "En voie de réussite (>= 60 %)",
      belowPass: "Sous le seuil de 60 %",
      noAnswersYet: "Aucune réponse pour l'instant",
      pktShort: "pts",
      earlyStopKicker: "Arrêt anticipé (",
      attemptedOf: " traitées)",
      earlyStopTitlePrefix: "Arrêt anticipé — Évaluation des ",
      earlyStopTitleSuffix: " questions traitées",
      earlyStopSubPrefix: "Vous pouvez analyser/exporter toutes les erreurs actuelles ou reprendre l'examen exactement à la question #",
      earlyStopSubSuffix: ".",
      projectedGradeLabel: "Note SME projetée",
      regularKicker: "Remise régulière · Barème officiel UNIFR",
      regularTitle: "Examen blanc 2 terminé — Évaluation globale",
      regularSub: "Évaluation complète des 50 questions par module, type d'erreur et source de cours.",
      officialGradeLabel: "Note officielle SME",
      errPartialShort: " err./part.",
      errOfAttemptedMid: " err./part. (sur ",
      errOfAttemptedEnd: " trait.)",
      errExportSummarySuffix: " erreurs / points partiels enregistrés — avec votre réponse, la solution, l'explication et la source PDF.",
      noErrExportSummary: "0 erreur ou point partiel dans les questions traitées jusqu'ici !",
      allModules: "Tous les modules",
      allErrorTypes: "Tous les types d'erreurs",
      noFilterMatch: "Aucune question ne correspond au filtre actuel.",
      openWord: "Ouvert",
      correctTag: " · Correct",
      yourChoiceTag: " · Votre choix",
      yourChoiceLabel: "Votre choix :",
      correctLabel: "Correct :",
      explanationLabel: "Explication :",
      sourceLabel: "Source :",
      noMistakesExport: "Aucune erreur à exporter",
      copyRemNotePrefix: "Copier les erreurs pour RemNote",
      copiedWord: "Copié !",
      gradeWord: "Note ",
      mistakesWord: " erreurs",
      attemptSavedOne: " tentative enregistrée",
      attemptSavedMany: " tentatives enregistrées",
      bestGradePrefix: " · Meilleure note : ",
      firstAttempt: "Première tentative",
      vsLastAttempt: " % vs dernière tentative",
      confirmNewAttempt: "Voulez-vous réinitialiser votre progression et redémarrer l'Examen blanc 2 ?"
    }
  };
  var TIMER_MODES = {
    defaultMinutes: 100,
    officialMinutes: 125,
    untimedMinutes: 0,
    allowedMinutes: [100, 125, 0]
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

  // -------------------- Pure Scoring, Evaluation & Export --------------------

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

  function isQuestionAttempted(question, answer) {
    return isQuestionFullyAnswered(question, answer) || isQuestionPartiallyAnswered(question, answer);
  }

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

  function formatUserChoiceSummary(question, answer) {
    if (!isQuestionAttempted(question, answer)) return "Nicht beantwortet";
    if (question.type === "A") {
      var opt = null;
      for (var i = 0; i < question.options.length; i++) {
        if (question.options[i].key === answer) {
          opt = question.options[i];
          break;
        }
      }
      return answer + (opt ? " — " + opt.text : "");
    }
    return question.statements
      .map(function (st) {
        var val = answer && typeof answer[st.key] === "boolean" ? (answer[st.key] ? "Wahr" : "Falsch") : "—";
        return st.key + ":" + val;
      })
      .join(" | ");
  }

  function formatCorrectSummary(question) {
    if (question.type === "A") {
      var opt = null;
      for (var i = 0; i < question.options.length; i++) {
        if (question.options[i].key === question.correct) {
          opt = question.options[i];
          break;
        }
      }
      return question.correct + (opt ? " — " + opt.text : "");
    }
    return question.statements
      .map(function (st) {
        return st.key + ":" + (st.correct ? "Wahr" : "Falsch");
      })
      .join(" | ");
  }

  function computeEvaluation(examData, state, options) {
    var opts = options || {};
    var earlyStop = opts.earlyStop !== undefined ? Boolean(opts.earlyStop) : Boolean(state.stoppedEarly);
    var questions = examData.questions;

    var totalScore = 0;
    var answeredEarned = 0;
    var attemptedCount = 0;
    var fullyAnsweredCount = 0;
    var totalTimeSec = 0;
    var attemptedTimeSec = 0;
    var sicherFalschCount = 0;
    var kPartialCount = 0;
    var typeAScore = 0;
    var typeATotal = 0;
    var typeAAttempted = 0;
    var typeKScore = 0;
    var typeKTotal = 0;
    var typeKAttempted = 0;

    var moduleMap = {};
    var modOrder = examData.meta.modules.map(function (m) {
      moduleMap[m.key] = {
        key: m.key,
        label: m.label,
        totalMax: 0,
        attemptedCount: 0,
        earnedAll: 0,
        earnedAttempted: 0,
        errorCount: 0,
        partialCount: 0
      };
      return m.key;
    });

    var errTypeMap = {};
    var errTypeOrder = (examData.meta.errorTypes || []).map(function (et) {
      errTypeMap[et] = { key: et, attemptedCount: 0, errorCount: 0, partialCount: 0, lostPoints: 0 };
      return et;
    });

    var perQuestion = [];
    var errorItems = [];

    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var ans = state.answers[q.id];
      var attempted = isQuestionAttempted(q, ans);
      var fullyAnswered = isQuestionFullyAnswered(q, ans);
      var pts = scoreQuestion(q, ans);
      var tSec = Number(state.timeSpentSec[q.id] || 0);
      var conf = state.confidence[q.id] || null;
      var flagged = Boolean(state.flagged[q.id]);
      var sicherFalsch = attempted && conf === "sicher" && pts < 1.0;

      totalScore += pts;
      totalTimeSec += tSec;
      if (attempted) {
        attemptedCount++;
        answeredEarned += pts;
        attemptedTimeSec += tSec;
      }
      if (fullyAnswered) fullyAnsweredCount++;
      if (sicherFalsch) sicherFalschCount++;
      if (attempted && q.type === "K'" && pts === 0.5) kPartialCount++;

      if (q.type === "A") {
        typeATotal++;
        typeAScore += pts;
        if (attempted) typeAAttempted++;
      } else {
        typeKTotal++;
        typeKScore += pts;
        if (attempted) typeKAttempted++;
      }

      if (!moduleMap[q.module]) {
        moduleMap[q.module] = {
          key: q.module,
          label: q.module,
          totalMax: 0,
          attemptedCount: 0,
          earnedAll: 0,
          earnedAttempted: 0,
          errorCount: 0,
          partialCount: 0
        };
        modOrder.push(q.module);
      }
      var modBucket = moduleMap[q.module];
      modBucket.totalMax += 1;
      modBucket.earnedAll += pts;
      if (attempted) {
        modBucket.attemptedCount += 1;
        modBucket.earnedAttempted += pts;
        if (pts === 0) modBucket.errorCount += 1;
        else if (pts < 1.0) modBucket.partialCount += 1;
      }

      var etKey = q.error_type || "Allgemein";
      if (!errTypeMap[etKey]) {
        errTypeMap[etKey] = { key: etKey, attemptedCount: 0, errorCount: 0, partialCount: 0, lostPoints: 0 };
        errTypeOrder.push(etKey);
      }
      var etBucket = errTypeMap[etKey];
      if (attempted) {
        etBucket.attemptedCount += 1;
        if (pts < 1.0) {
          etBucket.lostPoints += 1.0 - pts;
          if (pts === 0) etBucket.errorCount += 1;
          else etBucket.partialCount += 1;
        }
      }

      var item = {
        question: q,
        answer: ans,
        attempted: attempted,
        fullyAnswered: fullyAnswered,
        score: pts,
        timeSec: tSec,
        confidence: conf,
        flagged: flagged,
        sicherAberFalsch: sicherFalsch
      };
      perQuestion.push(item);

      if (attempted && pts < 1.0) {
        errorItems.push(item);
      } else if (!earlyStop && !attempted) {
        errorItems.push(item);
      }
    }

    var maxPoints = questions.length;
    var exactPercentAll = maxPoints > 0 ? (totalScore / maxPoints) * 100 : 0;
    var overallGrade = calculateSmeGrade(exactPercentAll);

    var hitRatePercent = attemptedCount > 0 ? (answeredEarned / attemptedCount) * 100 : 0;
    var projectedGrade = attemptedCount > 0 ? calculateSmeGrade(hitRatePercent) : null;
    var avgTimeSec = attemptedCount > 0 ? attemptedTimeSec / attemptedCount : 0;

    var modules = modOrder.map(function (k) {
      var m = moduleMap[k];
      m.percentAll = m.totalMax > 0 ? (m.earnedAll / m.totalMax) * 100 : 0;
      m.percentAttempted = m.attemptedCount > 0 ? (m.earnedAttempted / m.attemptedCount) * 100 : 0;
      return m;
    });

    var errorTypes = errTypeOrder.map(function (k) {
      var et = errTypeMap[k];
      et.issueCount = et.errorCount + et.partialCount;
      et.errorRatePercent = et.attemptedCount > 0 ? (et.lostPoints / et.attemptedCount) * 100 : 0;
      return et;
    });

    return {
      earlyStop: earlyStop,
      maxPoints: maxPoints,
      totalScore: totalScore,
      exactPercentAll: exactPercentAll,
      overallGrade: overallGrade,
      passedOverall: overallGrade >= 4.0,
      attemptedCount: attemptedCount,
      fullyAnsweredCount: fullyAnsweredCount,
      answeredEarned: answeredEarned,
      hitRatePercent: hitRatePercent,
      projectedGrade: projectedGrade,
      passedProjected: projectedGrade !== null && projectedGrade >= 4.0,
      totalTimeSec: totalTimeSec,
      avgTimeSec: avgTimeSec,
      sicherFalschCount: sicherFalschCount,
      kPartialCount: kPartialCount,
      typeAScore: typeAScore,
      typeATotal: typeATotal,
      typeAAttempted: typeAAttempted,
      typeKScore: typeKScore,
      typeKTotal: typeKTotal,
      typeKAttempted: typeKAttempted,
      modules: modules,
      errorTypes: errorTypes,
      errorItems: errorItems,
      perQuestion: perQuestion
    };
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

  function getRemNoteMistakeItems(evalData, options) {
    if (!evalData) return [];
    var includeSkipped = Boolean(options && options.includeSkipped);
    var source = Array.isArray(evalData.perQuestion)
      ? evalData.perQuestion
      : Array.isArray(evalData.errorItems)
      ? evalData.errorItems
      : [];
    return source.filter(function (item) {
      if (item.score >= 1.0) return false;
      if (includeSkipped) return true;
      return isQuestionAttempted(item.question, item.answer);
    });
  }

  function getSkippedQuestionCount(evalData) {
    if (!evalData || !Array.isArray(evalData.perQuestion)) return 0;
    var cnt = 0;
    for (var i = 0; i < evalData.perQuestion.length; i++) {
      var item = evalData.perQuestion[i];
      if (!isQuestionAttempted(item.question, item.answer)) cnt++;
    }
    return cnt;
  }

  function buildRemNoteMistakesMarkdown(examData, evalData, options) {
    var mistakes = getRemNoteMistakeItems(evalData, options);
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
    var early = Boolean(currentState.stoppedEarly);
    var evalData = computeEvaluation(examData, currentState, { earlyStop: early });
    return {
      phase: "review",
      durationMinutes: currentState.durationMinutes,
      remainingSeconds: currentState.remainingSeconds,
      elapsedUntimedSec: currentState.elapsedUntimedSec || 0,
      stoppedEarly: early,
      answers: currentState.answers || {},
      flagged: currentState.flagged || {},
      confidence: currentState.confidence || {},
      timeSpentSec: currentState.timeSpentSec || {},
      submittedAtIso: currentState.submittedAtIso || new Date().toISOString(),
      summary: {
        grade: early && evalData.projectedGrade !== null ? evalData.projectedGrade : evalData.overallGrade,
        totalScore: early ? evalData.answeredEarned : evalData.totalScore,
        maxPoints: early ? evalData.attemptedCount : evalData.maxPoints,
        exactPercent: early ? evalData.hitRatePercent : evalData.exactPercentAll,
        mistakeCount: getRemNoteMistakeItems(evalData).length
      }
    };
  }

  function buildHistoryEntry(examData, currentState) {
    var early = Boolean(currentState.stoppedEarly);
    var evalData = computeEvaluation(examData, currentState, { earlyStop: early });
    var grade = early && evalData.projectedGrade !== null ? evalData.projectedGrade : evalData.overallGrade;
    var pct = early ? evalData.hitRatePercent : evalData.exactPercentAll;
    return {
      submittedAtIso: currentState.submittedAtIso || new Date().toISOString(),
      stoppedEarly: early,
      grade: grade,
      passed: grade >= 4.0,
      totalScore: early ? evalData.answeredEarned : evalData.totalScore,
      maxPoints: early ? evalData.attemptedCount : evalData.maxPoints,
      exactPercent: pct,
      mistakeCount: getRemNoteMistakeItems(evalData, { includeSkipped: false }).length,
      answeredCount: evalData.attemptedCount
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

  function buildErrorExportMarkdown(examData, evalData) {
    var lines = [];
    lines.push("# " + examData.meta.title + " — Fehlerprotokoll");
    lines.push("");
    lines.push(
      "- **Modus:** " +
        (evalData.earlyStop
          ? "Vorzeitiger Stopp (" + evalData.attemptedCount + " / " + evalData.maxPoints + " Fragen bearbeitet)"
          : "Reguläre Abgabe (" + evalData.maxPoints + " / " + evalData.maxPoints + " Fragen)")
    );
    lines.push(
      "- **Trefferquote (bearbeitet):** " +
        evalData.answeredEarned.toFixed(1) +
        " / " +
        evalData.attemptedCount +
        " Pkt. (" +
        evalData.hitRatePercent.toFixed(1) +
        " %)"
    );
    lines.push(
      "- **SME-Note" +
        (evalData.earlyStop ? " (hochgerechnet)" : "") +
        ":** " +
        (evalData.projectedGrade !== null ? evalData.projectedGrade.toFixed(1) : "—")
    );
    lines.push("- **Sicher aber Falsch:** " + evalData.sicherFalschCount);
    lines.push("");

    if (evalData.errorItems.length === 0) {
      lines.push("Keine Fehler in den bisher beantworteten Fragen!");
      return lines.join("\n");
    }

    lines.push("## Fehler & Teilpunkte (" + evalData.errorItems.length + ")");
    lines.push("");

    for (var i = 0; i < evalData.errorItems.length; i++) {
      var item = evalData.errorItems[i];
      var q = item.question;
      lines.push(
        "### #" +
          String(q.id).padStart(2, "0") +
          " · " +
          q.module +
          " — " +
          q.topic +
          " [" +
          (q.error_type || "Allgemein") +
          "]"
      );
      lines.push(
        "- **Ergebnis:** " +
          item.score.toFixed(1) +
          " / 1.0 Pkt." +
          (item.sicherAberFalsch ? " *(Sicher aber Falsch)*" : "") +
          " · Zeit: " +
          Math.round(item.timeSec) +
          "s"
      );
      lines.push("- **Frage:** " + q.stem);
      lines.push("- **Deine Antwort:** " + formatUserChoiceSummary(q, item.answer));
      lines.push("- **Richtige Antwort:** " + formatCorrectSummary(q));
      lines.push("- **Erklärung:** " + q.explanation);
      lines.push("- **Quelle:** " + q.source_ref);
      lines.push("");
    }
    return lines.join("\n");
  }

  function csvEscape(val) {
    var s = String(val == null ? "" : val).replace(/\r?\n/g, " ");
    if (s.indexOf('"') !== -1 || s.indexOf(",") !== -1 || s.indexOf(";") !== -1) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function buildErrorExportCsv(examData, evalData) {
    var headers = [
      "Frage_Nr",
      "Modul",
      "Typ",
      "Thema",
      "Fehlerart",
      "Punkte",
      "Sicher_aber_Falsch",
      "Zeit_Sek",
      "Deine_Antwort",
      "Richtige_Antwort",
      "Erklaerung",
      "Quelle"
    ];
    var rows = [headers.join(",")];
    for (var i = 0; i < evalData.errorItems.length; i++) {
      var item = evalData.errorItems[i];
      var q = item.question;
      rows.push(
        [
          q.id,
          q.module,
          q.type,
          q.topic,
          q.error_type || "",
          item.score.toFixed(1),
          item.sicherAberFalsch ? "Ja" : "Nein",
          Math.round(item.timeSec),
          formatUserChoiceSummary(q, item.answer),
          formatCorrectSummary(q),
          q.explanation,
          q.source_ref
        ]
          .map(csvEscape)
          .join(",")
      );
    }
    return rows.join("\n");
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
    var title = (examData && examData.meta && examData.meta.title) || "Probeklausur 2 — SME.01202";
    var lines = [
      "# " + title + " — Prüfungsbogen (ohne Lösungen)",
      "",
      "> Modul: SME.01202 (UNIFR BMS 1) · " + examData.questions.length + " Fragen · Typ A (1 aus 5) & Typ K' (4× Wahr/Falsch)",
      ""
    ];
    examData.questions.forEach(function (q, idx) {
      var idTag = "#" + String(q.id || idx + 1).padStart(2, "0");
      var typ = q.type === "A" ? "Typ A (1 aus 5)" : "Typ K' (4× Wahr/Falsch)";
      lines.push("## Frage " + idTag + " [" + q.module + " · " + typ + "]");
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
    var title = (examData && examData.meta && examData.meta.title) || "Probeklausur 2 — SME.01202";
    var lines = [
      "# " + title + " — Lösungsschlüssel & Erklärungen",
      "",
      "> Vollständige Lösungen, Mechanismen, Distraktoren-Analyse & Quellen (" + examData.questions.length + " Fragen)",
      ""
    ];
    examData.questions.forEach(function (q, idx) {
      var idTag = "#" + String(q.id || idx + 1).padStart(2, "0");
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
      lines.push("## Frage " + idTag + " (" + q.module + ", " + q.type + ")");
      lines.push("");
      lines.push("- **Lösung:** " + ansStr);
      lines.push("- **Erklärung:** " + q.explanation);
      lines.push("- **Quelle:** " + q.source_ref);
      lines.push("");
    });
    return lines.join("\n");
  }

  function commitElapsedToQuestion(state, nowMs) {
    if (state.phase !== "exam" || state.paused || !state.activeQuestionEnteredAtMs) return 0;
    var deltaSec = Math.max(0, (nowMs - state.activeQuestionEnteredAtMs) / 1000);
    var qid = state.currentQuestionId;
    if (qid != null) {
      state.timeSpentSec[qid] = (state.timeSpentSec[qid] || 0) + deltaSec;
    }
    state.activeQuestionEnteredAtMs = nowMs;
    return deltaSec;
  }

  // -------------------- Node.js Export Hook --------------------

  if (typeof document === "undefined") {
    if (typeof module !== "undefined" && module.exports) {
      module.exports = {
        STORAGE_KEY: STORAGE_KEY,
        LAST_RESULT_KEY: LAST_RESULT_KEY,
        HISTORY_KEY: HISTORY_KEY,
        TIMER_MODES: TIMER_MODES,
        SME_GRADE_SCALE: SME_GRADE_SCALE,
        scoreQuestion: scoreQuestion,
        calculateSmeGrade: calculateSmeGrade,
        isQuestionAttempted: isQuestionAttempted,
        isQuestionFullyAnswered: isQuestionFullyAnswered,
        isQuestionPartiallyAnswered: isQuestionPartiallyAnswered,
        computeEvaluation: computeEvaluation,
        buildErrorExportMarkdown: buildErrorExportMarkdown,
        buildErrorExportCsv: buildErrorExportCsv,
        normalizeRemNoteText: normalizeRemNoteText,
        getRemNoteMistakeItems: getRemNoteMistakeItems,
        buildRemNoteMistakesMarkdown: buildRemNoteMistakesMarkdown,
        buildLastResultSnapshot: buildLastResultSnapshot,
        buildHistoryEntry: buildHistoryEntry,
        computeHistoryStats: computeHistoryStats,
        svgToDataUri: svgToDataUri,
        buildExamPaperMarkdown: buildExamPaperMarkdown,
        buildAnswerKeyMarkdown: buildAnswerKeyMarkdown,
        commitElapsedToQuestion: commitElapsedToQuestion,
        formatCountdown: formatCountdown
      };
    }
    return;
  }

  // -------------------- Browser UI Controller --------------------

  var currentLang = "de";

  function t(key) {
    var dict = I18N[currentLang] || I18N.de;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.de[key] || key);
  }

  function getExamData(lang) {
    var l = lang || currentLang;
    if (l === "fr" && global.SME01202_EXAM_2_FR && Array.isArray(global.SME01202_EXAM_2_FR.questions)) {
      return global.SME01202_EXAM_2_FR;
    }
    return global.SME01202_EXAM_2;
  }

  var EXAM_DATA = getExamData("de");
  if (!EXAM_DATA || !Array.isArray(EXAM_DATA.questions)) {
    alert("Fehler: ./data/exam_2.js konnte nicht geladen werden.");
    return;
  }

  var state = {
    phase: "start", // "start" | "exam" | "review"
    durationMinutes: TIMER_MODES.defaultMinutes, // 100, 125, or 0 (untimed)
    remainingSeconds: TIMER_MODES.defaultMinutes * 60,
    elapsedUntimedSec: 0,
    paused: false,
    stoppedEarly: false,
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
    reviewModule: "ALL",
    reviewErrorType: "ALL"
  };

  var timerInterval = null;

  var els = {
    viewStart: document.getElementById("view-start"),
    viewExam: document.getElementById("view-exam"),
    viewReview: document.getElementById("view-review"),

    startBlueprintBody: document.getElementById("start-blueprint-body"),
    startTotalCount: document.getElementById("start-total-count"),
    startCalibrationGrid: document.getElementById("start-calibration-grid"),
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
    examProgressFill: document.getElementById("exam-progress-fill"),
    examTimer: document.getElementById("exam-timer"),
    btnPauseTimer: document.getElementById("btn-pause-timer"),
    btnOpenDrawer: document.getElementById("btn-open-drawer"),
    btnStopExam: document.getElementById("btn-stop-exam"),
    btnFinishExam: document.getElementById("btn-finish-exam"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    navigatorPanel: document.getElementById("navigator-panel"),
    btnCloseDrawer: document.getElementById("btn-close-drawer"),
    navigatorGrid: document.getElementById("navigator-grid"),
    pauseOverlay: document.getElementById("pause-overlay"),
    btnResumeFromOverlay: document.getElementById("btn-resume-from-overlay"),

    qNumBadge: document.getElementById("q-num-badge"),
    qTypeBadge: document.getElementById("q-type-badge"),
    qModuleBadge: document.getElementById("q-module-badge"),
    qErrortypeBadge: document.getElementById("q-errortype-badge"),
    btnFlag: document.getElementById("btn-flag"),
    btnConfSicher: document.getElementById("btn-conf-sicher"),
    btnConfGeraten: document.getElementById("btn-conf-geraten"),
    qStem: document.getElementById("q-stem"),
    qFigure: document.getElementById("q-figure"),
    btnOpenLightbox: document.getElementById("btn-open-lightbox"),
    qImage: document.getElementById("q-image"),
    qSvgWrap: document.getElementById("q-svg-wrap"),
    qImageCaption: document.getElementById("q-image-caption"),
    qInteractionArea: document.getElementById("q-interaction-area"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),

    revModeKicker: document.getElementById("rev-mode-kicker"),
    revMainTitle: document.getElementById("rev-main-title"),
    revSubtitle: document.getElementById("rev-subtitle"),
    btnContinueExam: document.getElementById("btn-continue-exam"),
    btnExportPaper: document.getElementById("btn-export-paper"),
    btnExportKey: document.getElementById("btn-export-key"),
    btnNewAttempt: document.getElementById("btn-new-attempt"),
    revGradeLabel: document.getElementById("rev-grade-label"),
    revGrade: document.getElementById("rev-grade"),
    revPassPill: document.getElementById("rev-pass-pill"),
    revScoreSub: document.getElementById("rev-score-sub"),
    kpiHitrate: document.getElementById("kpi-hitrate"),
    kpiPoints: document.getElementById("kpi-points"),
    kpiTotalProgress: document.getElementById("kpi-total-progress"),
    kpiTimeSummary: document.getElementById("kpi-time-summary"),
    kpiSicherFalsch: document.getElementById("kpi-sicher-falsch"),
    kpiTypeSplit: document.getElementById("kpi-type-split"),
    revModuleBars: document.getElementById("rev-module-bars"),
    revErrortypeBars: document.getElementById("rev-errortype-bars"),
    exportSummaryText: document.getElementById("export-summary-text"),
    btnCopyErrors: document.getElementById("btn-copy-errors"),
    btnCopyRemNote: document.getElementById("btn-copy-remnote"),
    remNoteSkippedWrap: document.getElementById("remnote-skipped-wrap"),
    chkRemNoteSkipped: document.getElementById("chk-remnote-skipped"),
    remNoteSkippedCount: document.getElementById("remnote-skipped-count"),
    btnDownloadMd: document.getElementById("btn-download-md"),
    btnDownloadCsv: document.getElementById("btn-download-csv"),
    copyFeedback: document.getElementById("copy-feedback"),
    revCalibrationGrid: document.getElementById("rev-calibration-grid"),
    revFilterPills: document.querySelectorAll(".filter-pill"),
    revModuleFilter: document.getElementById("rev-module-filter"),
    revErrortypeFilter: document.getElementById("rev-errortype-filter"),
    reviewList: document.getElementById("review-list"),

    modalSubmit: document.getElementById("modal-submit"),
    subStatAnswered: document.getElementById("sub-stat-answered"),
    subStatUnanswered: document.getElementById("sub-stat-unanswered"),
    subStatFlagged: document.getElementById("sub-stat-flagged"),
    subStatTime: document.getElementById("sub-stat-time"),
    btnCancelSubmit: document.getElementById("btn-cancel-submit"),
    btnConfirmSubmit: document.getElementById("btn-confirm-submit"),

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
        elapsedUntimedSec: state.elapsedUntimedSec,
        paused: state.paused,
        stoppedEarly: state.stoppedEarly,
        currentIndex: state.currentIndex,
        currentQuestionId: state.currentQuestionId,
        answers: state.answers,
        flagged: state.flagged,
        confidence: state.confidence,
        timeSpentSec: state.timeSpentSec,
        submittedAtIso: state.submittedAtIso
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
    } catch (e) {}
  }

  function loadSavedState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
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
    } catch (e) {}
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
          (cur.stoppedEarly ? " (Stopp)" : "") +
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

  function countAnswered(answersMap) {
    var cnt = 0;
    for (var i = 0; i < EXAM_DATA.questions.length; i++) {
      var q = EXAM_DATA.questions[i];
      if (isQuestionFullyAnswered(q, answersMap[q.id])) cnt++;
    }
    return cnt;
  }

  function renderCalibrationCards(container) {
    var notes = EXAM_DATA.meta.calibrationNotes || [];
    container.innerHTML = notes
      .map(function (n) {
        return (
          '<div class="calibration-item">' +
          "<strong>" +
          escapeHtml(n.title) +
          "</strong>" +
          "<p>" +
          escapeHtml(n.detail) +
          "</p>" +
          "</div>"
        );
      })
      .join("");
  }

  // -------------------- Start Screen --------------------

  function renderStartScreen() {
    var modCounts = {};
    EXAM_DATA.questions.forEach(function (q) {
      modCounts[q.module] = (modCounts[q.module] || 0) + 1;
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
    els.startTotalCount.textContent = String(EXAM_DATA.questions.length);
    renderCalibrationCards(els.startCalibrationGrid);

    var saved = loadSavedState();
    if (saved && saved.phase === "exam") {
      var answeredCnt = countAnswered(saved.answers || {});
      var statusTxt =
        t("runningExamPrefix") +
        ((saved.currentIndex || 0) + 1) +
        "/50 · " +
        answeredCnt +
        " " +
        t("answeredWord");
      els.resumeSummary.textContent = statusTxt;
      els.btnResume.textContent = t("btnResume");
      els.resumeBanner.classList.remove("hidden");
    } else {
      els.resumeBanner.classList.add("hidden");
    }

    var lastResult = loadLastResult();
    if (els.lastResultBanner && lastResult && lastResult.answers) {
      var lastEval = computeEvaluation(EXAM_DATA, {
        stoppedEarly: Boolean(lastResult.stoppedEarly),
        answers: lastResult.answers || {},
        timeSpentSec: lastResult.timeSpentSec || {},
        confidence: lastResult.confidence || {},
        flagged: lastResult.flagged || {}
      }, { earlyStop: Boolean(lastResult.stoppedEarly) });
      var lastMistakes = getRemNoteMistakeItems(lastEval, { includeSkipped: false }).length;
      var dispGrade = lastResult.stoppedEarly && lastEval.projectedGrade !== null
        ? lastEval.projectedGrade
        : lastEval.overallGrade;
      var dispEarned = lastResult.stoppedEarly ? lastEval.answeredEarned : lastEval.totalScore;
      var dispMax = lastResult.stoppedEarly ? lastEval.attemptedCount : lastEval.maxPoints;
      var dispPct = lastResult.stoppedEarly ? lastEval.hitRatePercent : lastEval.exactPercentAll;
      var ts = formatSavedTimestamp(lastResult.submittedAtIso);
      var summaryParts = [
        t("gradeWord") + dispGrade.toFixed(1),
        dispEarned.toFixed(1) + "/" + dispMax + " " + t("pktShort") + " (" + dispPct.toFixed(2) + " %)",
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
    els.viewStart.classList.toggle("hidden", phase !== "start");
    els.viewExam.classList.toggle("hidden", phase !== "exam");
    els.viewReview.classList.toggle("hidden", phase !== "review");
    window.scrollTo(0, 0);
  }

  function stopTimerLoop() {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    els.examTimer.classList.remove("is-warning", "is-danger", "is-paused");
    if (state.paused) {
      els.examTimer.textContent =
        state.durationMinutes > 0
          ? formatCountdown(state.remainingSeconds)
          : formatCountdown(state.elapsedUntimedSec);
      els.examTimer.classList.add("is-paused");
      return;
    }
    if (state.durationMinutes > 0) {
      els.examTimer.textContent = formatCountdown(state.remainingSeconds);
      if (state.remainingSeconds <= 300) {
        els.examTimer.classList.add("is-danger");
      } else if (state.remainingSeconds <= 900) {
        els.examTimer.classList.add("is-warning");
      }
    } else {
      els.examTimer.textContent = formatCountdown(state.elapsedUntimedSec);
    }
  }

  function startTimerLoop() {
    stopTimerLoop();
    state.lastTickMs = Date.now();
    updateTimerDisplay();

    timerInterval = setInterval(function () {
      if (state.phase !== "exam" || state.paused) return;
      var now = Date.now();
      var elapsed = Math.floor((now - state.lastTickMs) / 1000);
      if (elapsed >= 1) {
        state.lastTickMs += elapsed * 1000;
        if (state.durationMinutes > 0) {
          state.remainingSeconds = Math.max(0, state.remainingSeconds - elapsed);
          updateTimerDisplay();
          saveState();
          if (state.remainingSeconds === 0) {
            finalizeExam(false);
          }
        } else {
          state.elapsedUntimedSec += elapsed;
          updateTimerDisplay();
          saveState();
        }
      }
    }, 500);
  }

  function setPaused(paused) {
    if (state.phase !== "exam") return;
    if (paused && !state.paused) {
      commitElapsedToQuestion(state, Date.now());
      state.paused = true;
      els.btnPauseTimer.textContent = t("continueWord");
      els.btnPauseTimer.setAttribute("aria-pressed", "true");
      els.pauseOverlay.classList.remove("hidden");
      updateTimerDisplay();
      saveState();
    } else if (!paused && state.paused) {
      state.paused = false;
      state.lastTickMs = Date.now();
      state.activeQuestionEnteredAtMs = Date.now();
      els.btnPauseTimer.textContent = t("pauseWord");
      els.btnPauseTimer.setAttribute("aria-pressed", "false");
      els.pauseOverlay.classList.add("hidden");
      updateTimerDisplay();
      saveState();
    }
  }

  // -------------------- Exam Execution --------------------

  function startNewExam() {
    state.phase = "exam";
    state.remainingSeconds = state.durationMinutes * 60;
    state.elapsedUntimedSec = 0;
    state.paused = false;
    state.stoppedEarly = false;
    state.lastTickMs = Date.now();
    state.currentIndex = 0;
    state.currentQuestionId = EXAM_DATA.questions[0].id;
    state.activeQuestionEnteredAtMs = Date.now();
    state.answers = {};
    state.flagged = {};
    state.confidence = {};
    state.timeSpentSec = {};
    state.submittedAtIso = null;
    state.reviewFilter = "all";
    state.reviewModule = "ALL";
    state.reviewErrorType = "ALL";

    els.btnPauseTimer.textContent = t("pauseWord");
    els.btnPauseTimer.setAttribute("aria-pressed", "false");
    els.pauseOverlay.classList.add("hidden");

    saveState();
    showView("exam");
    renderExamQuestion();
    renderNavigatorGrid();
    startTimerLoop();
  }

  function resumeSavedAttempt(saved) {
    state.durationMinutes =
      saved.durationMinutes !== undefined ? Number(saved.durationMinutes) : TIMER_MODES.defaultMinutes;
    state.remainingSeconds = Number(saved.remainingSeconds || 0);
    state.elapsedUntimedSec = Number(saved.elapsedUntimedSec || 0);
    state.paused = false;
    state.stoppedEarly = Boolean(saved.stoppedEarly);
    state.currentIndex = Math.min(
      EXAM_DATA.questions.length - 1,
      Math.max(0, Number(saved.currentIndex || 0))
    );
    state.currentQuestionId = EXAM_DATA.questions[state.currentIndex].id;
    state.answers = saved.answers || {};
    state.flagged = saved.flagged || {};
    state.confidence = saved.confidence || {};
    state.timeSpentSec = saved.timeSpentSec || {};
    state.submittedAtIso = saved.submittedAtIso || null;

    if (saved.phase === "review") {
      showEvaluationView(state.stoppedEarly);
    } else {
      state.activeQuestionEnteredAtMs = Date.now();
      els.btnPauseTimer.textContent = t("pauseWord");
      els.btnPauseTimer.setAttribute("aria-pressed", "false");
      els.pauseOverlay.classList.add("hidden");
      showView("exam");
      renderExamQuestion();
      renderNavigatorGrid();
      startTimerLoop();
    }
  }

  function goToQuestion(index) {
    if (index < 0 || index >= EXAM_DATA.questions.length) return;
    if (!state.paused) {
      commitElapsedToQuestion(state, Date.now());
    }
    state.currentIndex = index;
    state.currentQuestionId = EXAM_DATA.questions[index].id;
    state.activeQuestionEnteredAtMs = Date.now();
    saveState();
    renderExamQuestion();
    renderNavigatorGrid();
    closeDrawer();
  }

  function renderExamHeaderProgress() {
    var total = EXAM_DATA.questions.length;
    var answered = countAnswered(state.answers);
    var attempted = 0;
    for (var i = 0; i < total; i++) {
      if (isQuestionAttempted(EXAM_DATA.questions[i], state.answers[EXAM_DATA.questions[i].id])) {
        attempted++;
      }
    }
    els.examProgressText.textContent = t("qWord") + " " + (state.currentIndex + 1) + " / " + total;
    els.examAnsweredText.textContent = answered + " / " + total + " " + t("answeredWord");
    els.examProgressFill.style.width = ((attempted / total) * 100).toFixed(1) + "%";
  }

  function renderExamQuestion() {
    var q = EXAM_DATA.questions[state.currentIndex];
    renderExamHeaderProgress();

    els.qNumBadge.textContent = "#" + String(q.id).padStart(2, "0") + " / " + EXAM_DATA.questions.length;
    els.qModuleBadge.textContent = q.module;
    els.qErrortypeBadge.textContent = q.error_type || "Transfer";

    els.qTypeBadge.classList.remove("type-badge", "neg-badge");
    if (q.subtype === "A-neg") {
      els.qTypeBadge.textContent = t("typeANegLabel");
      els.qTypeBadge.classList.add("neg-badge");
    } else if (q.type === "A") {
      els.qTypeBadge.textContent = t("typeALabel");
      els.qTypeBadge.classList.add("type-badge");
    } else {
      els.qTypeBadge.textContent = t("typeKLabel");
      els.qTypeBadge.classList.add("type-badge");
    }

    var isFlagged = Boolean(state.flagged[q.id]);
    els.btnFlag.setAttribute("aria-pressed", isFlagged ? "true" : "false");
    els.btnFlag.classList.toggle("is-flag", isFlagged);

    var conf = state.confidence[q.id] || null;
    els.btnConfSicher.setAttribute("aria-pressed", conf === "sicher" ? "true" : "false");
    els.btnConfSicher.classList.toggle("is-sicher", conf === "sicher");
    els.btnConfGeraten.setAttribute("aria-pressed", conf === "geraten" ? "true" : "false");
    els.btnConfGeraten.classList.toggle("is-geraten", conf === "geraten");

    els.qStem.textContent = q.stem;

    if (q.image && els.qFigure && els.qImage) {
      els.qImage.src = q.image;
      els.qImage.alt = q.image_caption || "Abbildung #" + String(q.id).padStart(2, "0");
      els.qImage.classList.remove("hidden");
      if (els.qSvgWrap) {
        els.qSvgWrap.innerHTML = "";
        els.qSvgWrap.classList.add("hidden");
      }
      if (els.qImageCaption) {
        els.qImageCaption.textContent = q.image_caption || "Abbildung #" + String(q.id).padStart(2, "0");
      }
      els.qFigure.classList.remove("hidden");
    } else if (q.svg && els.qFigure && els.qSvgWrap) {
      if (els.qImage) {
        els.qImage.src = "";
        els.qImage.classList.add("hidden");
      }
      els.qSvgWrap.innerHTML = q.svg;
      els.qSvgWrap.classList.remove("hidden");
      if (els.qImageCaption) {
        els.qImageCaption.textContent = q.image_caption || "Diagramm #" + String(q.id).padStart(2, "0");
      }
      els.qFigure.classList.remove("hidden");
    } else if (els.qFigure) {
      if (els.qImage) {
        els.qImage.src = "";
        els.qImage.classList.add("hidden");
      }
      if (els.qSvgWrap) {
        els.qSvgWrap.innerHTML = "";
        els.qSvgWrap.classList.add("hidden");
      }
      els.qFigure.classList.add("hidden");
    }

    if (q.type === "A") {
      var curAns = state.answers[q.id] || null;
      els.qInteractionArea.innerHTML =
        '<div class="options-list" role="radiogroup" aria-label="Antwortoptionen">' +
        q.options
          .map(function (opt) {
            var sel = curAns === opt.key ? " selected" : "";
            return (
              '<button type="button" class="option-btn' +
              sel +
              '" data-opt="' +
              opt.key +
              '" aria-pressed="' +
              (curAns === opt.key ? "true" : "false") +
              '">' +
              '<span class="option-key">' +
              opt.key +
              "</span>" +
              "<span>" +
              escapeHtml(opt.text) +
              "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div>";

      els.qInteractionArea.querySelectorAll(".option-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var chosen = btn.getAttribute("data-opt");
          state.answers[q.id] = state.answers[q.id] === chosen ? null : chosen;
          saveState();
          renderExamQuestion();
          renderNavigatorGrid();
        });
      });
    } else {
      var kMap = state.answers[q.id] && typeof state.answers[q.id] === "object" ? state.answers[q.id] : {};
      els.qInteractionArea.innerHTML =
        '<div class="kprime-list">' +
        q.statements
          .map(function (st) {
            var val = kMap[st.key];
            return (
              '<div class="kprime-row">' +
              '<div class="kprime-text">' +
              '<span class="kprime-key">' +
              st.key +
              ")</span>" +
              "<span>" +
              escapeHtml(st.text) +
              "</span>" +
              "</div>" +
              '<div class="kprime-buttons">' +
              '<button type="button" class="tf-btn' +
              (val === true ? " selected-true" : "") +
              '" data-stmt="' +
              st.key +
              '" data-val="true" aria-pressed="' +
              (val === true ? "true" : "false") +
              '">' +
              escapeHtml(t("trueWord")) +
              "</button>" +
              '<button type="button" class="tf-btn' +
              (val === false ? " selected-false" : "") +
              '" data-stmt="' +
              st.key +
              '" data-val="false" aria-pressed="' +
              (val === false ? "true" : "false") +
              '">' +
              escapeHtml(t("falseWord")) +
              "</button>" +
              "</div>" +
              "</div>"
            );
          })
          .join("") +
        "</div>";

      els.qInteractionArea.querySelectorAll(".tf-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var stmtKey = btn.getAttribute("data-stmt");
          var nextVal = btn.getAttribute("data-val") === "true";
          if (!state.answers[q.id] || typeof state.answers[q.id] !== "object") {
            state.answers[q.id] = {};
          }
          if (state.answers[q.id][stmtKey] === nextVal) {
            delete state.answers[q.id][stmtKey];
          } else {
            state.answers[q.id][stmtKey] = nextVal;
          }
          saveState();
          renderExamQuestion();
          renderNavigatorGrid();
        });
      });
    }

    els.btnPrev.disabled = state.currentIndex === 0;
    els.btnNext.textContent =
      state.currentIndex === EXAM_DATA.questions.length - 1 ? t("btnNextFinish") : t("btnNext");
  }

  function renderNavigatorGrid() {
    els.navigatorGrid.innerHTML = EXAM_DATA.questions
      .map(function (q, idx) {
        var ans = state.answers[q.id];
        var cls = ["nav-cell"];
        if (idx === state.currentIndex) cls.push("is-current");
        if (isQuestionFullyAnswered(q, ans)) cls.push("is-answered");
        else if (isQuestionPartiallyAnswered(q, ans)) cls.push("is-partial");
        if (state.flagged[q.id]) cls.push("is-flagged");
        return (
          '<button type="button" class="' +
          cls.join(" ") +
          '" data-idx="' +
          idx +
          '" aria-label="Frage ' +
          q.id +
          '">' +
          q.id +
          "</button>"
        );
      })
      .join("");

    els.navigatorGrid.querySelectorAll(".nav-cell").forEach(function (cell) {
      cell.addEventListener("click", function () {
        goToQuestion(Number(cell.getAttribute("data-idx")));
      });
    });
  }

  function openDrawer() {
    els.navigatorPanel.classList.add("open");
    els.drawerBackdrop.classList.add("open");
  }

  function closeDrawer() {
    els.navigatorPanel.classList.remove("open");
    els.drawerBackdrop.classList.remove("open");
  }

  // -------------------- Stop & Submit Flows --------------------

  function openSubmitModal() {
    if (!state.paused) {
      commitElapsedToQuestion(state, Date.now());
      saveState();
    }
    var total = EXAM_DATA.questions.length;
    var answered = countAnswered(state.answers);
    var flaggedCnt = 0;
    EXAM_DATA.questions.forEach(function (q) {
      if (state.flagged[q.id]) flaggedCnt++;
    });
    els.subStatAnswered.textContent = String(answered);
    els.subStatUnanswered.textContent = String(total - answered);
    els.subStatFlagged.textContent = String(flaggedCnt);
    els.subStatTime.textContent =
      state.durationMinutes > 0
        ? formatCountdown(state.remainingSeconds)
        : formatCountdown(state.elapsedUntimedSec);
    els.modalSubmit.classList.remove("hidden");
  }

  function closeSubmitModal() {
    els.modalSubmit.classList.add("hidden");
  }

  function finalizeExam(stoppedEarly) {
    if (!state.paused) {
      commitElapsedToQuestion(state, Date.now());
    }
    stopTimerLoop();
    closeSubmitModal();
    closeDrawer();
    state.paused = false;
    state.stoppedEarly = Boolean(stoppedEarly);
    state.phase = "review";
    state.submittedAtIso = new Date().toISOString();
    state.reviewModule = "ALL";
    state.reviewErrorType = "ALL";
    state.reviewFilter = stoppedEarly ? "attempted" : "all";
    saveState();
    saveLastResult();
    appendAttemptHistory();
    showEvaluationView(state.stoppedEarly);
  }

  function continueAfterStop() {
    state.stoppedEarly = false;
    state.paused = false;
    state.phase = "exam";
    state.activeQuestionEnteredAtMs = Date.now();
    state.lastTickMs = Date.now();
    els.btnPauseTimer.textContent = "Pause";
    els.btnPauseTimer.setAttribute("aria-pressed", "false");
    els.pauseOverlay.classList.add("hidden");
    saveState();
    showView("exam");
    renderExamQuestion();
    renderNavigatorGrid();
    startTimerLoop();
  }

  // -------------------- Evaluation & Error Export View --------------------

  function showEvaluationView(earlyStop) {
    showView("review");
    var evalData = computeEvaluation(EXAM_DATA, state, { earlyStop: earlyStop });

    if (evalData.earlyStop) {
      els.revModeKicker.textContent =
        t("earlyStopKicker") + evalData.attemptedCount + " / " + evalData.maxPoints + t("attemptedOf");
      els.revMainTitle.textContent =
        t("earlyStopTitlePrefix") + evalData.attemptedCount + t("earlyStopTitleSuffix");
      els.revSubtitle.textContent =
        t("earlyStopSubPrefix") +
        (state.currentIndex + 1) +
        t("earlyStopSubSuffix");
      els.btnContinueExam.classList.remove("hidden");
      els.revGradeLabel.textContent = t("projectedGradeLabel");
    } else {
      els.revModeKicker.textContent = t("regularKicker");
      els.revMainTitle.textContent = t("regularTitle");
      els.revSubtitle.textContent = t("regularSub");
      els.btnContinueExam.classList.add("hidden");
      els.revGradeLabel.textContent = t("officialGradeLabel");
    }

    if (evalData.attemptedCount === 0 && evalData.earlyStop) {
      els.revGrade.textContent = "—";
      els.revPassPill.textContent = t("noAnswersYet");
      els.revPassPill.className = "status-pill neutral";
      els.revScoreSub.textContent = "0.0 / 0.0 " + t("pktShort") + " (— %)";
    } else {
      var shownGrade = evalData.earlyStop ? evalData.projectedGrade : evalData.overallGrade;
      var shownPass = evalData.earlyStop ? evalData.passedProjected : evalData.passedOverall;
      var shownEarned = evalData.earlyStop ? evalData.answeredEarned : evalData.totalScore;
      var shownDenom = evalData.earlyStop ? evalData.attemptedCount : evalData.maxPoints;
      var shownPct = evalData.earlyStop ? evalData.hitRatePercent : evalData.exactPercentAll;

      els.revGrade.textContent = shownGrade.toFixed(1);
      els.revPassPill.textContent = shownPass
        ? evalData.earlyStop
          ? t("onTrackPass")
          : t("passedWord")
        : evalData.earlyStop
          ? t("belowPass")
          : t("failedWord");
      els.revPassPill.className = "status-pill " + (shownPass ? "pass" : "fail");
      els.revScoreSub.textContent =
        shownEarned.toFixed(1) + " / " + shownDenom.toFixed(1) + " " + t("pktShort") + " (" + shownPct.toFixed(2) + " %)";
    }

    els.kpiHitrate.textContent =
      evalData.attemptedCount > 0 ? evalData.hitRatePercent.toFixed(1) + " %" : "—";
    els.kpiPoints.textContent =
      evalData.answeredEarned.toFixed(1) + " / " + evalData.attemptedCount;
    els.kpiTotalProgress.textContent =
      evalData.attemptedCount + " / " + evalData.maxPoints;
    els.kpiTimeSummary.textContent =
      formatDurationVerbose(evalData.totalTimeSec) +
      " (" +
      (evalData.attemptedCount > 0 ? Math.round(evalData.avgTimeSec) + "s/Fr." : "—") +
      ")";
    els.kpiSicherFalsch.textContent = String(evalData.sicherFalschCount);
    els.kpiTypeSplit.textContent =
      evalData.typeAScore.toFixed(1) +
      "/" +
      evalData.typeAAttempted +
      " · " +
      evalData.typeKScore.toFixed(1) +
      "/" +
      evalData.typeKAttempted;

    // Module bars
    els.revModuleBars.innerHTML = evalData.modules
      .map(function (m) {
        var denom = evalData.earlyStop ? m.attemptedCount : m.totalMax;
        var earned = evalData.earlyStop ? m.earnedAttempted : m.earnedAll;
        var pct = denom > 0 ? (earned / denom) * 100 : 0;
        var errTxt = m.errorCount + m.partialCount > 0 ? " · " + (m.errorCount + m.partialCount) + t("errPartialShort") : "";
        return (
          '<div class="module-bar-item">' +
          '<div class="module-bar-head"><span>' +
          escapeHtml(m.label) +
          '</span><span class="tabular">' +
          earned.toFixed(1) +
          " / " +
          denom +
          " (" +
          (denom > 0 ? pct.toFixed(0) + "%" : "—") +
          ")" +
          errTxt +
          "</span></div>" +
          '<div class="module-bar-track"><div class="module-bar-fill" style="width:' +
          pct.toFixed(1) +
          '%"></div></div>' +
          "</div>"
        );
      })
      .join("");

    // Error-type breakdown bars
    els.revErrortypeBars.innerHTML = evalData.errorTypes
      .map(function (et) {
        var rate = et.attemptedCount > 0 ? et.errorRatePercent : 0;
        return (
          '<div class="module-bar-item">' +
          '<div class="module-bar-head"><span>' +
          escapeHtml(et.key) +
          '</span><span class="tabular">' +
          et.issueCount +
          t("errOfAttemptedMid") +
          et.attemptedCount +
          t("errOfAttemptedEnd") +
          "</span></div>" +
          '<div class="module-bar-track"><div class="module-bar-fill is-err" style="width:' +
          rate.toFixed(1) +
          '%"></div></div>' +
          "</div>"
        );
      })
      .join("");

    els.exportSummaryText.textContent =
      evalData.errorItems.length > 0
        ? evalData.errorItems.length +
          t("errExportSummarySuffix")
        : t("noErrExportSummary");

    var skippedCount = getSkippedQuestionCount(evalData);
    if (els.remNoteSkippedWrap) {
      els.remNoteSkippedWrap.classList.toggle("hidden", skippedCount === 0);
    }
    if (els.remNoteSkippedCount) {
      els.remNoteSkippedCount.textContent = String(skippedCount);
    }
    if (els.chkRemNoteSkipped) {
      els.chkRemNoteSkipped.checked = false;
    }
    if (els.btnCopyRemNote) {
      var remNoteCount = getRemNoteMistakeItems(evalData, { includeSkipped: false }).length;
      if (remNoteCount === 0) {
        els.btnCopyRemNote.disabled = true;
        els.btnCopyRemNote.textContent = t("noMistakesExport");
      } else {
        els.btnCopyRemNote.disabled = false;
        els.btnCopyRemNote.textContent = t("copyRemNotePrefix") + " (" + remNoteCount + ")";
      }
    }

    renderCalibrationCards(els.revCalibrationGrid);

    // Filter selects
    els.revModuleFilter.innerHTML =
      '<option value="ALL">' + escapeHtml(t("allModules")) + "</option>" +
      evalData.modules
        .map(function (m) {
          return '<option value="' + escapeHtml(m.key) + '">' + escapeHtml(m.label) + "</option>";
        })
        .join("");
    els.revModuleFilter.value = state.reviewModule;

    els.revErrortypeFilter.innerHTML =
      '<option value="ALL">' + escapeHtml(t("allErrorTypes")) + "</option>" +
      evalData.errorTypes
        .map(function (et) {
          return '<option value="' + escapeHtml(et.key) + '">' + escapeHtml(et.key) + "</option>";
        })
        .join("");
    els.revErrortypeFilter.value = state.reviewErrorType;

    // Update filter pills
    els.revFilterPills.forEach(function (pill) {
      var f = pill.getAttribute("data-filter");
      if (f === "attempted") {
        pill.textContent = t("filterAttempted") + " (" + evalData.attemptedCount + ")";
      }
      pill.classList.toggle("active", f === state.reviewFilter);
    });

    els.copyFeedback.textContent = "";
    renderReviewList(evalData);
  }

  function renderReviewList(evalData) {
    var items = evalData.perQuestion.slice();

    if (state.reviewModule !== "ALL") {
      items = items.filter(function (it) {
        return it.question.module === state.reviewModule;
      });
    }
    if (state.reviewErrorType !== "ALL") {
      items = items.filter(function (it) {
        return it.question.error_type === state.reviewErrorType;
      });
    }

    if (state.reviewFilter === "attempted") {
      items = items.filter(function (it) {
        return it.attempted;
      });
    } else if (state.reviewFilter === "wrong") {
      items = items.filter(function (it) {
        return it.attempted ? it.score < 1.0 : !evalData.earlyStop;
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
      items = items
        .filter(function (it) {
          return it.timeSec > 0;
        })
        .sort(function (a, b) {
          return b.timeSec - a.timeSec;
        });
    }

    if (items.length === 0) {
      els.reviewList.innerHTML =
        '<div class="card" style="text-align:center;color:var(--ink-muted);">' + escapeHtml(t("noFilterMatch")) + "</div>";
      return;
    }

    els.reviewList.innerHTML = items
      .map(function (it) {
        var q = it.question;
        var cardCls = !it.attempted
          ? "is-unanswered"
          : it.score === 1.0
            ? "is-correct"
            : it.score === 0.5
              ? "is-partial"
              : "is-wrong";
        var chipCls = !it.attempted
          ? "blank"
          : it.score === 1.0
            ? "full"
            : it.score === 0.5
              ? "half"
              : "zero";
        var scoreTxt = !it.attempted ? t("openWord") : it.score.toFixed(1) + " / 1.0 " + t("pktShort");

        var bodyHtml = "";
        if (q.type === "A") {
          bodyHtml =
            '<div class="review-answers-box">' +
            q.options
              .map(function (opt) {
                var isRight = opt.key === q.correct;
                var isUserWrong = it.answer === opt.key && !isRight;
                var cls = "rev-opt-line" + (isRight ? " is-right" : isUserWrong ? " is-user-wrong" : "");
                var tag = isRight ? t("correctTag") : isUserWrong ? t("yourChoiceTag") : "";
                return (
                  '<div class="' +
                  cls +
                  '"><strong>' +
                  opt.key +
                  ")</strong> " +
                  escapeHtml(opt.text) +
                  (tag ? " <em>(" + tag.slice(3) + ")</em>" : "") +
                  "</div>"
                );
              })
              .join("") +
            "</div>";
        } else {
          var kMap = it.answer && typeof it.answer === "object" ? it.answer : {};
          bodyHtml =
            '<div class="review-answers-box">' +
            q.statements
              .map(function (st) {
                var u = kMap[st.key];
                var ok = typeof u === "boolean" && u === st.correct;
                var uMissing = typeof u !== "boolean";
                var cls = "rev-opt-line" + (ok ? " is-right" : !uMissing ? " is-user-wrong" : "");
                var uTxt = uMissing ? "—" : u ? t("trueWord") : t("falseWord");
                var cTxt = st.correct ? t("trueWord") : t("falseWord");
                return (
                  '<div class="' +
                  cls +
                  '"><strong>' +
                  st.key +
                  ")</strong> " +
                  escapeHtml(st.text) +
                  '<div style="font-size:0.82rem;margin-top:4px;color:var(--ink-muted);">' +
                  escapeHtml(t("yourChoiceLabel")) +
                  " <strong>" +
                  uTxt +
                  "</strong> · " +
                  escapeHtml(t("correctLabel")) +
                  " <strong>" +
                  cTxt +
                  "</strong></div></div>"
                );
              })
              .join("") +
            "</div>";
        }

        var extraTags = "";
        if (it.sicherAberFalsch) {
          extraTags += '<span class="tag-pill" style="background:var(--crimson-soft);color:var(--crimson);border-color:var(--crimson-border);">' + escapeHtml(t("kpiSicherFalsch")) + "</span>";
        }
        if (it.flagged) {
          extraTags += '<span class="tag-pill" style="background:var(--amber-soft);color:var(--amber);border-color:var(--amber-border);">' + escapeHtml(t("btnFlag")) + "</span>";
        }

        var figHtml = "";
        if (q.image) {
          figHtml =
            '<figure class="question-figure" style="margin-bottom:14px;">' +
            '<button type="button" class="figure-btn rev-zoom-btn" data-qid="' +
            q.id +
            '" data-cap="' +
            escapeHtml(q.image_caption || "Abbildung #" + String(q.id).padStart(2, "0")) +
            '">' +
            '<img src="' +
            escapeHtml(q.image) +
            '" alt="' +
            escapeHtml(q.image_caption || "Abbildung #" + String(q.id).padStart(2, "0")) +
            '"></button>' +
            '<figcaption class="figure-caption-bar"><span>' +
            escapeHtml(q.image_caption || "") +
            '</span><span class="zoom-hint">' +
            escapeHtml(t("zoomHint")) +
            "</span></figcaption></figure>";
        } else if (q.svg) {
          figHtml =
            '<figure class="question-figure" style="margin-bottom:14px;">' +
            '<button type="button" class="figure-btn rev-zoom-btn" data-qid="' +
            q.id +
            '" data-cap="' +
            escapeHtml(q.image_caption || "Diagramm #" + String(q.id).padStart(2, "0")) +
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

        return (
          '<article class="review-item ' +
          cardCls +
          '">' +
          '<div class="review-item-head">' +
          '<div class="meta-badges">' +
          '<span class="q-num-badge tabular">#' +
          String(q.id).padStart(2, "0") +
          "</span>" +
          '<span class="tag-pill">' +
          escapeHtml(q.module) +
          "</span>" +
          '<span class="tag-pill pk2-tag">' +
          escapeHtml(q.error_type || "Allgemein") +
          "</span>" +
          '<span class="tag-pill">' +
          escapeHtml(q.topic) +
          "</span>" +
          extraTags +
          "</div>" +
          '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span class="tag-pill tabular">' +
          Math.round(it.timeSec) +
          "s</span>" +
          '<span class="review-score-chip ' +
          chipCls +
          ' tabular">' +
          scoreTxt +
          "</span>" +
          "</div>" +
          "</div>" +
          '<p style="margin:0 0 10px;font-weight:500;">' +
          escapeHtml(q.stem) +
          "</p>" +
          figHtml +
          bodyHtml +
          '<div class="explanation-box"><strong>' +
          escapeHtml(t("explanationLabel")) +
          "</strong> " +
          escapeHtml(q.explanation) +
          "</div>" +
          '<div class="source-badge">' +
          escapeHtml(t("sourceLabel")) +
          " " +
          escapeHtml(q.source_ref) +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    els.reviewList.querySelectorAll(".rev-zoom-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = Number(btn.getAttribute("data-qid"));
        var found = EXAM_DATA.questions.filter(function (qq) {
          return qq.id === qid;
        })[0];
        if (found && found.image) {
          openLightbox(found.image, btn.getAttribute("data-cap") || found.image_caption || "Abbildung");
        } else if (found && found.svg) {
          openLightbox(svgToDataUri(found.svg), btn.getAttribute("data-cap") || found.image_caption || "Diagramm");
        }
      });
    });
  }

  // -------------------- Zoomable Diagram Lightbox --------------------

  var lb = { scale: 1, tx: 0, ty: 0, dragging: false, startX: 0, startY: 0 };

  function applyLightboxTransform() {
    if (!els.lbImg) return;
    els.lbImg.style.transform =
      "translate3d(" + lb.tx + "px, " + lb.ty + "px, 0) scale(" + lb.scale + ")";
    if (els.lbZoomReset) els.lbZoomReset.textContent = Math.round(lb.scale * 100) + "%";
  }

  function resetLightboxTransform() {
    lb.scale = 1;
    lb.tx = 0;
    lb.ty = 0;
    applyLightboxTransform();
  }

  function setLightboxScale(next) {
    lb.scale = Math.max(1, Math.min(5, next));
    if (lb.scale === 1) {
      lb.tx = 0;
      lb.ty = 0;
    }
    applyLightboxTransform();
  }

  function openLightbox(src, caption) {
    if (!src || !els.modalLightbox) return;
    els.lbImg.src = src;
    if (els.lbCaption) els.lbCaption.textContent = caption || "Diagramm";
    resetLightboxTransform();
    els.modalLightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    if (!els.modalLightbox) return;
    els.modalLightbox.classList.add("hidden");
    if (els.lbImg) els.lbImg.src = "";
    resetLightboxTransform();
  }

  if (els.lbStage) {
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
        setLightboxScale(lb.scale + (e.deltaY < 0 ? 0.25 : -0.25));
      },
      { passive: false }
    );
    els.lbStage.addEventListener("click", function (e) {
      if (e.target === els.lbStage && lb.scale === 1) closeLightbox();
    });
  }

  // -------------------- Export Actions --------------------

  function copyErrorsToClipboard() {
    var evalData = computeEvaluation(EXAM_DATA, state, { earlyStop: state.stoppedEarly });
    var md = buildErrorExportMarkdown(EXAM_DATA, evalData);

    function showCopied(msg) {
      els.copyFeedback.textContent = msg;
      setTimeout(function () {
        if (els.copyFeedback.textContent === msg) els.copyFeedback.textContent = "";
      }, 2800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(md)
        .then(function () {
          showCopied("Fehlerliste kopiert!");
        })
        .catch(function () {
          fallbackCopy(md, showCopied);
        });
    } else {
      fallbackCopy(md, showCopied);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      cb("Fehlerliste kopiert!");
    } catch (e) {
      cb("Kopieren fehlgeschlagen — bitte .md/.csv laden.");
    }
  }

  function triggerDownload(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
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

  // -------------------- Event Wiring --------------------

  els.durationCards.forEach(function (card) {
    card.addEventListener("click", function () {
      selectDuration(Number(card.getAttribute("data-duration")));
    });
  });

  els.btnStartExam.addEventListener("click", startNewExam);

  els.btnResume.addEventListener("click", function () {
    var saved = loadSavedState();
    if (saved) resumeSavedAttempt(saved);
  });

  els.btnDiscardSaved.addEventListener("click", function () {
    clearSavedState();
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
    } else if (state.phase === "review") {
      showEvaluationView(state.stoppedEarly);
    }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  setLanguage(getSavedLang(), { skipRender: true });
  renderStartScreen();
  });

  if (els.btnOpenLastResult) {
    els.btnOpenLastResult.addEventListener("click", function () {
      var last = loadLastResult();
      if (!last) return;
      stopTimerLoop();
      state.durationMinutes = last.durationMinutes !== undefined ? last.durationMinutes : TIMER_MODES.defaultMinutes;
      state.remainingSeconds = typeof last.remainingSeconds === "number" ? last.remainingSeconds : 0;
      state.elapsedUntimedSec = last.elapsedUntimedSec || 0;
      state.paused = false;
      state.stoppedEarly = Boolean(last.stoppedEarly);
      state.answers = last.answers || {};
      state.flagged = last.flagged || {};
      state.confidence = last.confidence || {};
      state.timeSpentSec = last.timeSpentSec || {};
      state.submittedAtIso = last.submittedAtIso || null;
      state.reviewModule = "ALL";
      state.reviewErrorType = "ALL";
      state.reviewFilter = state.stoppedEarly ? "attempted" : "all";
      showEvaluationView(state.stoppedEarly);
    });
  }

  if (els.btnCopyLastRemNote) {
    els.btnCopyLastRemNote.addEventListener("click", function () {
      var last = loadLastResult();
      if (!last) return;
      var lastEval = computeEvaluation(EXAM_DATA, {
        stoppedEarly: Boolean(last.stoppedEarly),
        answers: last.answers || {},
        timeSpentSec: last.timeSpentSec || {},
        confidence: last.confidence || {},
        flagged: last.flagged || {}
      }, { earlyStop: Boolean(last.stoppedEarly) });
      var md = buildRemNoteMistakesMarkdown(EXAM_DATA, lastEval);
      if (!md) return;

      function showLastFeedback(msg) {
        if (!els.lastResultCopyFeedback) return;
        els.lastResultCopyFeedback.textContent = msg;
        setTimeout(function () {
          if (els.lastResultCopyFeedback && els.lastResultCopyFeedback.textContent === msg) {
            els.lastResultCopyFeedback.textContent = "";
          }
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(md)
          .then(function () {
            showLastFeedback("Kopiert!");
          })
          .catch(function () {
            showLastFeedback("Kopieren fehlgeschlagen.");
          });
      } else {
        showLastFeedback("Zwischenablage nicht verfügbar.");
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

  els.btnPauseTimer.addEventListener("click", function () {
    setPaused(!state.paused);
  });
  els.btnResumeFromOverlay.addEventListener("click", function () {
    setPaused(false);
  });

  els.btnStopExam.addEventListener("click", function () {
    finalizeExam(true);
  });

  els.btnContinueExam.addEventListener("click", continueAfterStop);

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

  els.btnFinishExam.addEventListener("click", openSubmitModal);
  els.btnCancelSubmit.addEventListener("click", closeSubmitModal);
  els.btnConfirmSubmit.addEventListener("click", function () {
    finalizeExam(false);
  });

  if (els.btnOpenLightbox) {
    els.btnOpenLightbox.addEventListener("click", function () {
      var q = EXAM_DATA.questions[state.currentIndex];
      if (q && q.image) {
        openLightbox(q.image, q.image_caption || "Abbildung #" + String(q.id).padStart(2, "0"));
      } else if (q && q.svg) {
        openLightbox(svgToDataUri(q.svg), q.image_caption || "Diagramm #" + String(q.id).padStart(2, "0"));
      }
    });
  }
  if (els.lbZoomIn) {
    els.lbZoomIn.addEventListener("click", function () {
      setLightboxScale(lb.scale + 0.5);
    });
  }
  if (els.lbZoomOut) {
    els.lbZoomOut.addEventListener("click", function () {
      setLightboxScale(lb.scale - 0.5);
    });
  }
  if (els.lbZoomReset) {
    els.lbZoomReset.addEventListener("click", resetLightboxTransform);
  }
  if (els.lbClose) {
    els.lbClose.addEventListener("click", closeLightbox);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (els.modalLightbox && !els.modalLightbox.classList.contains("hidden")) closeLightbox();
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
      renderReviewList(computeEvaluation(EXAM_DATA, state, { earlyStop: state.stoppedEarly }));
    });
  });

  els.revModuleFilter.addEventListener("change", function () {
    state.reviewModule = els.revModuleFilter.value;
    renderReviewList(computeEvaluation(EXAM_DATA, state, { earlyStop: state.stoppedEarly }));
  });

  els.revErrortypeFilter.addEventListener("change", function () {
    state.reviewErrorType = els.revErrortypeFilter.value;
    renderReviewList(computeEvaluation(EXAM_DATA, state, { earlyStop: state.stoppedEarly }));
  });

  els.btnCopyErrors.addEventListener("click", copyErrorsToClipboard);
  if (els.btnStartExportPaper) {
    els.btnStartExportPaper.addEventListener("click", function () {
      triggerDownload(
        "SME01202_Probeklausur2_Pruefungsbogen.md",
        buildExamPaperMarkdown(EXAM_DATA),
        "text/markdown;charset=utf-8"
      );
    });
  }
  if (els.btnExportPaper) {
    els.btnExportPaper.addEventListener("click", function () {
      triggerDownload(
        "SME01202_Probeklausur2_Pruefungsbogen.md",
        buildExamPaperMarkdown(EXAM_DATA),
        "text/markdown;charset=utf-8"
      );
    });
  }
  if (els.btnExportKey) {
    els.btnExportKey.addEventListener("click", function () {
      triggerDownload(
        "SME01202_Probeklausur2_Loesungsschluessel.md",
        buildAnswerKeyMarkdown(EXAM_DATA),
        "text/markdown;charset=utf-8"
      );
    });
  }
  if (els.chkRemNoteSkipped) {
    els.chkRemNoteSkipped.addEventListener("change", function () {
      var evalData = computeEvaluation(EXAM_DATA, state, { earlyStop: state.stoppedEarly });
      var includeSkipped = Boolean(els.chkRemNoteSkipped.checked);
      var remNoteCount = getRemNoteMistakeItems(evalData, { includeSkipped: includeSkipped }).length;
      if (els.btnCopyRemNote) {
        if (remNoteCount === 0) {
          els.btnCopyRemNote.disabled = true;
          els.btnCopyRemNote.textContent = "Keine Fehler zum Exportieren";
        } else {
          els.btnCopyRemNote.disabled = false;
          els.btnCopyRemNote.textContent = "Fehler für RemNote kopieren (" + remNoteCount + ")";
        }
      }
    });
  }

  if (els.btnCopyRemNote) {
    els.btnCopyRemNote.addEventListener("click", function () {
      var evalData = computeEvaluation(EXAM_DATA, state, { earlyStop: state.stoppedEarly });
      var includeSkipped = Boolean(els.chkRemNoteSkipped && els.chkRemNoteSkipped.checked);
      var md = buildRemNoteMistakesMarkdown(EXAM_DATA, evalData, { includeSkipped: includeSkipped });
      if (!md) return;

      function showRemNoteFeedback(msg) {
        if (!els.copyFeedback) return;
        els.copyFeedback.textContent = msg;
        setTimeout(function () {
          if (els.copyFeedback && els.copyFeedback.textContent === msg) {
            els.copyFeedback.textContent = "";
          }
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(md)
          .then(function () {
            showRemNoteFeedback("Kopiert!");
          })
          .catch(function () {
            showRemNoteFeedback("Kopieren fehlgeschlagen — bitte .md/.csv laden.");
          });
      } else {
        showRemNoteFeedback("Zwischenablage nicht verfügbar.");
      }
    });
  }

  els.btnDownloadMd.addEventListener("click", function () {
    var evalData = computeEvaluation(EXAM_DATA, state, { earlyStop: state.stoppedEarly });
    triggerDownload(
      "SME01202_Probeklausur2_Fehler.md",
      buildErrorExportMarkdown(EXAM_DATA, evalData),
      "text/markdown;charset=utf-8"
    );
  });
  els.btnDownloadCsv.addEventListener("click", function () {
    var evalData = computeEvaluation(EXAM_DATA, state, { earlyStop: state.stoppedEarly });
    triggerDownload(
      "SME01202_Probeklausur2_Fehler.csv",
      "\uFEFF" + buildErrorExportCsv(EXAM_DATA, evalData),
      "text/csv;charset=utf-8"
    );
  });

  els.btnNewAttempt.addEventListener("click", function () {
    if (confirm(t("confirmNewAttempt"))) {
      clearSavedState();
      showView("start");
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
    } else if (state.phase === "review") {
      showEvaluationView(state.stoppedEarly);
    }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  setLanguage(getSavedLang(), { skipRender: true });
  renderStartScreen();
    }
  });

  document.addEventListener("visibilitychange", function () {
    if (state.phase === "exam" && !state.paused) {
      commitElapsedToQuestion(state, Date.now());
      state.lastTickMs = Date.now();
      saveState();
    }
  });

  window.addEventListener("beforeunload", function () {
    if (state.phase === "exam" && !state.paused) {
      commitElapsedToQuestion(state, Date.now());
      saveState();
    }
  });

  // Boot
  // Respect shared PIN gate when hosted under /pk2/ on GitHub Pages
  try {
    if (
      window.location.protocol !== "file:" &&
      window.location.pathname.indexOf("/pk2/") !== -1 &&
      sessionStorage.getItem(PIN_SESSION_KEY) !== "1"
    ) {
      window.location.replace("../index.html");
      return;
    }
  } catch (e) {}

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
    } else if (state.phase === "review") {
      showEvaluationView(state.stoppedEarly);
    }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  setLanguage(getSavedLang(), { skipRender: true });
  renderStartScreen();
})(typeof window !== "undefined" ? window : globalThis);
