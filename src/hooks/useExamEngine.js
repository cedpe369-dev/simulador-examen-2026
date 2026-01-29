import { useState, useCallback, useEffect } from 'react';

const OPTIONS = ['A', 'B', 'C', 'D', 'E'];
const TOTAL_QUESTIONS = 100;
const SCORE_CORRECT = 1;
const SCORE_INCORRECT = -0.17;

const generateQuestions = () => {
  return Array.from({ length: TOTAL_QUESTIONS }, (_, i) => ({
    id: i + 1,
    correctAnswer: OPTIONS[Math.floor(Math.random() * OPTIONS.length)],
    selectedOption: null,
    isSafe: false,
    eliminatedOptions: [] // Now per-question
  }));
};

export const useExamEngine = () => {
  const [questions, setQuestions] = useState(generateQuestions);
  const [eliminationLevel, setEliminationLevel] = useState(0); // 0 to 4

  // Stats Calculation
  const stats = (() => {
    let answered = 0;
    let correct = 0;
    let incorrect = 0;
    let rawScore = 0;

    let safeCorrect = 0;
    let probCorrect = 0;
    let probIncorrect = 0;

    questions.forEach(q => {
      // Safe/Locked questions are 100% probability
      if (q.isSafe) {
        answered++;
        correct++;
        safeCorrect++;
        rawScore += SCORE_CORRECT;
        return;
      }

      if (q.selectedOption) {
        answered++;
        if (q.selectedOption === q.correctAnswer) {
          correct++;
          probCorrect++;
          rawScore += SCORE_CORRECT;
        } else {
          incorrect++;
          probIncorrect++;
          rawScore += SCORE_INCORRECT;
        }
      }
    });

    // Fix floating point precision
    rawScore = Math.max(0, parseFloat(rawScore.toFixed(2)));

    // Advanced Probability Stats (Theoretical)
    let weightedProbSum = 0;
    let expectedScoreAccumulator = 0;

    // Calc stats for each question based on its specific elimination state
    questions.forEach(q => {
      if (q.isSafe) {
        weightedProbSum += 1;
        return;
      }

      // For unsafe questions, calculating chance based on remaining options
      const remainingCount = 5 - q.eliminatedOptions.length;
      const prob = remainingCount > 0 ? (1 / remainingCount) : 0;

      weightedProbSum += prob;

      if (!q.selectedOption) {
        // EV calculation
        const ev = (prob * 1) + ((1 - prob) * SCORE_INCORRECT);
        expectedScoreAccumulator += ev;
      }
    });

    const projectedScore = rawScore + expectedScoreAccumulator;
    const avgProbability = (weightedProbSum / TOTAL_QUESTIONS) * 100;

    // Random guess prob for current level (for UI preview)
    const currentLevelProb = eliminationLevel === 0 ? 0.2 : (1 / (5 - eliminationLevel));

    return {
      answered,
      remaining: TOTAL_QUESTIONS - answered,
      correct,
      incorrect,
      safeCorrect, // New separate stat
      probCorrect, // New separate stat
      probIncorrect, // New separate stat (aliased to incorrect effectively, but for consistency)
      scoreBase100: rawScore.toFixed(2),
      scoreBase20: (rawScore / 5).toFixed(2),
      projectedScore: projectedScore.toFixed(2),
      avgProbability: avgProbability.toFixed(1),
      randomGuessProbability: currentLevelProb,
      eliminationLevel
    };
  })();

  // Actions

  const setEliminationStrategy = (level) => {
    // level 0 = reset, 1..4 = eliminate N incorrect options
    setEliminationLevel(level);

    setQuestions(prev => prev.map(q => {
      if (q.isSafe) return q; // Don't touch safe questions

      if (level === 0) {
        return { ...q, eliminatedOptions: [] };
      }

      // Identify incorrect options
      const incorrectOptions = OPTIONS.filter(opt => opt !== q.correctAnswer);

      // Shuffle them to pick random ones to eliminate
      const shuffled = [...incorrectOptions].sort(() => 0.5 - Math.random());

      // Pick 'level' amount
      const toEliminate = shuffled.slice(0, level);

      // If current selection is now eliminated, clear it ? 
      // User said: "el boton aleatorio seleccionara entre las opciones que no han sido eliminadas"
      // It implies we should clear invalid selections or let fillRandomly handle it.
      // Let's clear invalid selections to be clean.
      const newSelected = (toEliminate.includes(q.selectedOption)) ? null : q.selectedOption;

      return {
        ...q,
        eliminatedOptions: toEliminate,
        selectedOption: newSelected
      };
    }));
  };

  const selectOption = (id, option) => {
    setQuestions(prev => prev.map(q => {
      if (q.id !== id) return q;
      if (q.eliminatedOptions.includes(option)) return q; // Cannot select eliminated

      return {
        ...q,
        selectedOption: q.selectedOption === option ? null : option,
      };
    }));
  };

  const setSafeCount = (count) => {
    setQuestions(prev => {
      const safeQuestions = prev.filter(q => q.isSafe);
      const currentSafeCount = safeQuestions.length;

      if (count === currentSafeCount) return prev;

      let newQuestions = [...prev];

      if (count > currentSafeCount) {
        // Add safe questions
        const available = newQuestions.filter(q => !q.isSafe);
        const indices = Array.from({ length: available.length }, (_, i) => i);
        // Shuffle
        for (let i = indices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        const toAdd = count - currentSafeCount;
        const selectedIndices = indices.slice(0, toAdd);
        const idsToMakeSafe = selectedIndices.map(idx => available[idx].id);

        newQuestions = newQuestions.map(q =>
          idsToMakeSafe.includes(q.id)
            ? { ...q, isSafe: true, selectedOption: q.correctAnswer, eliminatedOptions: [] }
            : q
        );
      } else {
        // Remove safe questions
        const safe = newQuestions.filter(q => q.isSafe);
        const indices = Array.from({ length: safe.length }, (_, i) => i);
        // Shuffle
        for (let i = indices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        const toRemove = currentSafeCount - count;
        const selectedIndices = indices.slice(0, toRemove);
        const idsToRemoveSafe = selectedIndices.map(idx => safe[idx].id);

        newQuestions = newQuestions.map(q =>
          idsToRemoveSafe.includes(q.id)
            ? { ...q, isSafe: false, selectedOption: null } // Reset to blank state
            : q
        );
        // note: when un-safing, do we re-apply elimination level?
        // Ideally yes, but logic below handles 'setEliminationStrategy' on all unsafe.
        // For now, simpler to leave them blank/clean. user can re-apply level if needed or we could trigger effect.
        // Let's accept they become 'raw' questions.
      }
      return newQuestions;
    });
  };

  // Re-apply elimination if level > 0 and we just un-safed questions? 
  // It's complex to sync state. Let's trust user flow: Set Safe -> Set Level.
  // If Set Level -> Set Safe (Safe overrides).
  // If Set Safe (reduces) -> Questions become raw. User toggles level to re-apply.

  const fillRandomly = () => {
    setQuestions(prev => prev.map(q => {
      if (q.isSafe) return q;

      const available = OPTIONS.filter(opt => !q.eliminatedOptions.includes(opt));

      // Should not happen if level < 5, but check
      if (available.length === 0) return q;

      const randomOpt = available[Math.floor(Math.random() * available.length)];
      return { ...q, selectedOption: randomOpt };
    }));
  };

  const fillWithOption = (option) => {
    setQuestions(prev => prev.map(q => {
      if (q.isSafe) return q;
      if (q.eliminatedOptions.includes(option)) return q; // Check local elimination
      return { ...q, selectedOption: option };
    }));
  };

  const resetExam = () => {
    setQuestions(generateQuestions());
    setEliminationLevel(0);
  };

  return {
    questions,
    stats,
    actions: {
      selectOption,
      setEliminationStrategy,
      setSafeCount,
      fillRandomly,
      fillWithOption,
      resetExam
    }
  };
};
