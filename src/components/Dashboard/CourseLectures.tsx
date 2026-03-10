import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, CheckCircle, Clock, ChevronLeft, FileText, Lock, BookOpen } from 'lucide-react';
import LectureCanvas from './LectureCanvas';

interface Lecture {
  id: number | string;
  title: string;
  duration: string;
  isCompleted: boolean;
  isLocked: boolean;
  data?: any;
}

interface CourseLecturesProps {
  courseTitle: string;
  onBack: () => void;
  onProgressUpdate?: (progress: number, lectureId?: string | number) => void;
  initialCompletedLectures?: (string | number)[];
}

const lecture2Data = {
  "course": "Discrete Structures",
  "university": "Iqra University",
  "semester": "2nd Semester",
  "credit_hours": "3(3-0)",
  "lecture": {
    "number": 2,
    "title": "Logical Connectives & Truth Tables",
    "contents": [
      "Symbolic representation of statements",
      "Symbolic representation of logical connectors",
      "Translating from statements to statement forms and vice versa",
      "Truth Tables for AND, OR, NOT, XOR"
    ]
  },
  "sections": [
    {
      "id": 1,
      "title": "Logical Connectives and Compound Statements",
      "subsections": [
        {
          "id": "1.1",
          "title": "Propositional Variables",
          "definition": "In logic, letters p, q, r, ... are used as propositional variables — variables that can be replaced by statements (sentences that are either true or false).",
          "analogy": "Just like algebraic variables represent unknown numbers, propositional variables represent unknown statements.",
          "examples": [
            "p: 'The sun is shining today'",
            "q: 'It is cold'"
          ]
        },
        {
          "id": "1.2",
          "title": "Compound Statements",
          "definition": "Statements or propositional variables can be combined using logical connectives to form compound statements.",
          "key_point": "The truth value of a compound statement depends only on the truth values of the individual statements being combined and the type of connective used.",
          "example": "p AND q → 'The sun is shining today AND it is cold'"
        },
        {
          "id": "1.3",
          "title": "Symbolic Representation of Logical Connectors",
          "connectives": [
            {
              "name": "Negation",
              "symbol": "~",
              "word": "NOT",
              "meaning": "Reverses the truth value"
            },
            {
              "name": "Conjunction",
              "symbol": "∧",
              "word": "AND",
              "meaning": "True only when both are true"
            },
            {
              "name": "Disjunction",
              "symbol": "∨",
              "word": "OR (Inclusive)",
              "meaning": "True when at least one is true"
            },
            {
              "name": "Exclusive OR",
              "symbol": "⊕",
              "word": "XOR",
              "meaning": "True when exactly one is true (not both)"
            }
          ],
          "examples": [
            "AND: '3 + 2 = 5' AND 'Lahore is a city in Pakistan'",
            "OR: 'The grass is green' OR 'It is hot today'",
            "NOT: 'Discrete Mathematics is NOT difficult to me'"
          ]
        }
      ]
    },
    {
      "id": 2,
      "title": "Examples — Compound Statements with Symbols",
      "subsections": [
        {
          "id": "2.1",
          "title": "Example 1: Forming Compound Statements",
          "given": {
            "p": "Islamabad is the capital of Pakistan",
            "q": "17 is divisible by 3"
          },
          "find": ["p ∧ q", "p ∨ q", "~p"],
          "solution": [
            {
              "expression": "p ∧ q",
              "english": "Islamabad is the capital of Pakistan AND 17 is divisible by 3",
              "truth_value": "FALSE (p is TRUE, q is FALSE)"
            },
            {
              "expression": "p ∨ q",
              "english": "Islamabad is the capital of Pakistan OR 17 is divisible by 3",
              "truth_value": "TRUE (p is TRUE)"
            },
            {
              "expression": "~p",
              "english": "Islamabad is NOT the capital of Pakistan",
              "truth_value": "FALSE (since p is TRUE)"
            }
          ]
        }
      ]
    },
    {
      "id": 3,
      "title": "Translating Between English and Symbolic Form",
      "subsections": [
        {
          "id": "3.1",
          "title": "Translating English to Symbols",
          "given": {
            "p": "It is hot",
            "q": "It is sunny"
          },
          "translations": [
            { "english": "It is not hot.", "symbolic": "~p" },
            { "english": "It is hot and sunny.", "symbolic": "p ∧ q" },
            { "english": "It is hot or sunny.", "symbolic": "p ∨ q" },
            { "english": "It is not hot but sunny.", "symbolic": "~p ∧ q" },
            { "english": "It is neither hot nor sunny.", "symbolic": "~p ∧ ~q" }
          ]
        },
        {
          "id": "3.2",
          "title": "Translating Symbols to English",
          "given": {
            "m": "Ali is good in Mathematics",
            "c": "Ali is a Computer Science student"
          },
          "translations": [
            { "symbolic": "~c", "english": "Ali is NOT a Computer Science student." },
            { "symbolic": "c ∨ m", "english": "Ali is a Computer Science student OR good in Mathematics." },
            { "symbolic": "m ∧ ~c", "english": "Ali is good in Mathematics BUT NOT a Computer Science student." }
          ]
        },
        {
          "id": "3.3",
          "title": "Example 2 — Zia's Properties",
          "given": {
            "h": "Zia is healthy",
            "w": "Zia is wealthy",
            "s": "Zia is wise"
          },
          "translations": [
            {
              "english": "Zia is healthy and wealthy but not wise.",
              "symbolic": "(h ∧ w) ∧ (~s)"
            },
            {
              "english": "Zia is not wealthy but he is healthy and wise.",
              "symbolic": "~w ∧ (h ∧ s)"
            },
            {
              "english": "Zia is neither healthy, wealthy, nor wise.",
              "symbolic": "~h ∧ ~w ∧ ~s"
            }
          ]
        }
      ]
    },
    {
      "id": 4,
      "title": "Truth Tables",
      "subsections": [
        {
          "id": "4.0",
          "title": "Definition",
          "definition": "A truth table specifies the truth value of a compound proposition for ALL possible truth values of its constituent propositions.",
          "note": "For n variables, there are 2ⁿ rows in a truth table."
        },
        {
          "id": "4.1",
          "title": "Negation (~) — NOT",
          "rules": [
            "If p is TRUE, then ~p is FALSE",
            "If p is FALSE, then ~p is TRUE"
          ],
          "truth_table": {
            "headers": ["p", "~p"],
            "rows": [
              ["T", "F"],
              ["F", "T"]
            ]
          },
          "examples": [
            {
              "given": "p: '2 + 3 > 1'  (TRUE)",
              "result": "~p: '2 + 3 is NOT greater than 1'  (FALSE)"
            },
            {
              "given": "q: 'It is cold'",
              "result": "~q: 'It is NOT cold'"
            }
          ]
        },
        {
          "id": "4.2",
          "title": "Conjunction (∧) — AND",
          "rules": [
            "p ∧ q is TRUE only when BOTH p and q are TRUE",
            "If either p or q is FALSE (or both), then p ∧ q is FALSE"
          ],
          "truth_table": {
            "headers": ["p", "q", "p ∧ q"],
            "rows": [
              ["T", "T", "T"],
              ["T", "F", "F"],
              ["F", "T", "F"],
              ["F", "F", "F"]
            ]
          },
          "examples": [
            {
              "p": "It is snowing",
              "q": "I am feeling cold",
              "result": "p ∧ q: 'It is snowing AND I am feeling cold'"
            },
            {
              "p": "2 < 3  (TRUE)",
              "q": "-5 > -8  (TRUE)",
              "result": "p ∧ q: TRUE (both are TRUE)"
            }
          ]
        },
        {
          "id": "4.3",
          "title": "Disjunction (∨) — Inclusive OR",
          "rules": [
            "p ∨ q is TRUE if at least one of p or q is TRUE",
            "p ∨ q is FALSE only when BOTH p and q are FALSE"
          ],
          "truth_table": {
            "headers": ["p", "q", "p ∨ q"],
            "rows": [
              ["T", "T", "T"],
              ["T", "F", "T"],
              ["F", "T", "T"],
              ["F", "F", "F"]
            ]
          },
          "examples": [
            {
              "p": "2 is a positive integer  (TRUE)",
              "q": "√2 is a rational number  (FALSE)",
              "result": "p ∨ q: TRUE (at least one is TRUE)"
            },
            {
              "p": "2 + 3 ≠ 5  (FALSE)",
              "q": "London is the capital of France  (FALSE)",
              "result": "p ∨ q: FALSE (both are FALSE)"
            }
          ]
        },
        {
          "id": "4.4",
          "title": "Exclusive OR (⊕) — XOR",
          "formal_definition": "(p ∨ q) ∧ ~(p ∧ q)",
          "rules": [
            "p ⊕ q is TRUE when exactly ONE of p or q is TRUE",
            "p ⊕ q is FALSE when BOTH are TRUE or BOTH are FALSE"
          ],
          "truth_table": {
            "headers": ["p", "q", "p ⊕ q"],
            "rows": [
              ["T", "T", "F"],
              ["T", "F", "T"],
              ["F", "T", "T"],
              ["F", "F", "F"]
            ]
          },
          "key_difference": "Inclusive OR (∨) is TRUE even when both are TRUE. Exclusive OR (⊕) is FALSE when both are TRUE."
        }
      ]
    },
    {
      "id": 5,
      "title": "Exercises — Truth Tables",
      "exercises": [
        {
          "id": "E1",
          "expression": "~p ∧ q",
          "variables": ["p", "q"],
          "num_rows": 4,
          "truth_table": {
            "headers": ["p", "q", "~p", "~p ∧ q"],
            "rows": [
              ["T", "T", "F", "F"],
              ["T", "F", "F", "F"],
              ["F", "T", "T", "T"],
              ["F", "F", "T", "F"]
            ]
          },
          "conclusion": "Result is TRUE only when p is FALSE and q is TRUE."
        },
        {
          "id": "E2",
          "expression": "~p ∧ (q ∨ ~r)",
          "variables": ["p", "q", "r"],
          "num_rows": 8,
          "truth_table": {
            "headers": ["p", "q", "r", "~p", "~r", "q ∨ ~r", "~p ∧ (q ∨ ~r)"],
            "rows": [
              ["T", "T", "T", "F", "F", "T", "F"],
              ["T", "T", "F", "F", "T", "T", "F"],
              ["T", "F", "T", "F", "F", "F", "F"],
              ["T", "F", "F", "F", "T", "T", "F"],
              ["F", "T", "T", "T", "F", "T", "T"],
              ["F", "T", "F", "T", "T", "T", "T"],
              ["F", "F", "T", "T", "F", "F", "F"],
              ["F", "F", "F", "T", "T", "T", "T"]
            ]
          },
          "conclusion": "Result is TRUE only when p is FALSE and (q ∨ ~r) is TRUE."
        },
        {
          "id": "E3",
          "expression": "(p ∨ q) ∧ ~(p ∧ q)",
          "variables": ["p", "q"],
          "num_rows": 4,
          "truth_table": {
            "headers": ["p", "q", "p ∨ q", "p ∧ q", "~(p ∧ q)", "(p ∨ q) ∧ ~(p ∧ q)"],
            "rows": [
              ["T", "T", "T", "T", "F", "F"],
              ["T", "F", "T", "F", "T", "T"],
              ["F", "T", "T", "F", "T", "T"],
              ["F", "F", "F", "F", "T", "F"]
            ]
          },
          "conclusion": "This expression is equivalent to p ⊕ q (XOR). It confirms that (p ∨ q) ∧ ~(p ∧ q) is the formal definition of Exclusive OR."
        }
      ]
    }
  ],
  "summary": {
    "key_takeaways": [
      "Propositional variables (p, q, r) represent statements that are either TRUE or FALSE.",
      "Logical connectives combine propositions to form compound statements.",
      "Negation (~): Flips the truth value. ~T = F, ~F = T",
      "Conjunction (∧ / AND): TRUE only when BOTH are TRUE.",
      "Disjunction (∨ / OR): TRUE when AT LEAST ONE is TRUE.",
      "Exclusive OR (⊕ / XOR): TRUE when EXACTLY ONE is TRUE, but NOT BOTH.",
      "Truth tables show ALL possible truth value combinations for a compound statement.",
      "For n variables, there are 2ⁿ rows in a truth table.",
      "(p ∨ q) ∧ ~(p ∧ q) is the formal symbolic form of XOR."
    ]
  }
};

const lecture3And4Data = {
  "course": "Discrete Structures",
  "university": "Iqra University",
  "semester": "2nd Semester",
  "credit_hours": "3(3-0)",
  "lecture": {
    "number": "03 & 04",
    "title": "Logical Equivalence, Tautology, Contradiction, Contingency & Satisfiability",
    "contents": [
      "Tautology",
      "Contradiction",
      "Contingency",
      "Satisfiability",
      "Logical equivalence involving tautology",
      "Logical equivalence involving contradiction",
      "Examples"
    ]
  },
  "sections": [
    {
      "id": 1,
      "slide": 3,
      "title": "Logical Equivalence",
      "definition": "If two logical expressions have the same logical values in the truth table, then we say that the two logical expressions are logically equivalent.",
      "notation": "~(~p) ≡ p",
      "notation_meaning": "The symbol ≡ means logically equivalent",
      "key_point": "In the following example, ~(~p) is logically equivalent to p. So it is written as ~(~p) ≡ p",
      "subsections": [
        {
          "id": "1.1",
          "slide": 4,
          "title": "Double Negative Property",
          "law": "~(~p) ≡ p",
          "explanation": "Applying negation twice to any statement returns the original statement.",
          "truth_table": {
            "title": "Double Negative Property: ~(~p) ≡ p",
            "headers": ["p", "~p", "~(~p)"],
            "rows": [
              ["T", "F", "T"],
              ["F", "T", "F"]
            ],
            "note": "Arrows shown in slide pointing from p column and ~(~p) column confirming they are identical",
            "conclusion": "Column p and column ~(~p) are identical — confirming logical equivalence."
          },
          "example": {
            "title": "Example",
            "problem": "Rewrite in a simpler form: 'It is not true that I am not happy.'",
            "solution": {
              "step_1": "Let p = 'I am happy'",
              "step_2": "then ~p = 'I am not happy'",
              "step_3": "and ~(~p) = 'It is not true that I am not happy'",
              "step_4": "Since ~(~p) ≡ p",
              "conclusion": "Hence the given statement is equivalent to 'I am happy'"
            }
          }
        }
      ]
    },
    {
      "id": 2,
      "slide": 5,
      "title": "Tautology",
      "definition": "A tautology is a statement form that is always TRUE regardless of the truth values of the statement variables.",
      "symbol": "t",
      "represented_by": "The symbol 't'",
      "classic_example_statement": "The statement form p ∨ ~p is a tautology.",
      "classic_example_expression": "p ∨ ~p",
      "truth_table": {
        "expression": "p ∨ ~p",
        "headers": ["p", "~p", "p ∨ ~p"],
        "rows": [
          ["T", "F", "T"],
          ["F", "T", "T"]
        ],
        "conclusion": "Final column is ALL TRUE — p ∨ ~p is always TRUE, confirming it is a tautology."
      },
      "example": {
        "slide": 7,
        "title": "Example",
        "problem": "Use truth table to show that (p ∧ q) ∨ (~p ∨ (p ∧ ~q)) is a tautology.",
        "truth_table": {
          "headers": [
            "p",
            "q",
            "p ∧ q",
            "~p",
            "~q",
            "p ∧ ~q",
            "~p ∨ (p ∧ ~q)",
            "(p ∧ q) ∨ (~p ∨ (p ∧ ~q))"
          ],
          "rows": [
            ["T", "T", "T", "F", "F", "F", "F", "T"],
            ["T", "F", "T", "F", "T", "T", "T", "T"],
            ["F", "T", "F", "T", "F", "F", "T", "T"],
            ["F", "F", "F", "T", "T", "F", "T", "T"]
          ],
          "conclusion": "The final column (p ∧ q) ∨ (~p ∨ (p ∧ ~q)) is TRUE for ALL four rows — therefore it is a TAUTOLOGY."
        }
      }
    },
    {
      "id": 3,
      "slide": 6,
      "title": "Contradiction",
      "definition": "A contradiction is a statement form that is always FALSE regardless of the truth values of the statement variables.",
      "symbol": "c",
      "represented_by": "The symbol 'c'",
      "classic_example_statement": "The statement form p ∧ ~p is a contradiction.",
      "classic_example_expression": "p ∧ ~p",
      "truth_table": {
        "expression": "p ∧ ~p",
        "headers": ["p", "~p", "p ∧ ~p"],
        "rows": [
          ["T", "F", "F"],
          ["F", "T", "F"]
        ],
        "conclusion": "Final column is ALL FALSE — p ∧ ~p is always FALSE, confirming it is a contradiction."
      },
      "example": {
        "slide": 8,
        "title": "Example",
        "problem": "Use truth table to show that (p ∧ ~q) ∧ (~p ∨ q) is a contradiction.",
        "truth_table": {
          "headers": [
            "p",
            "q",
            "~q",
            "p ∧ ~q",
            "~p",
            "~p ∨ q",
            "(p ∧ ~q) ∧ (~p ∨ q)"
          ],
          "rows": [
            ["T", "T", "F", "F", "F", "T", "F"],
            ["T", "F", "T", "T", "F", "F", "F"],
            ["F", "T", "F", "F", "T", "T", "F"],
            ["F", "F", "T", "F", "T", "T", "F"]
          ],
          "conclusion": "The final column (p ∧ ~q) ∧ (~p ∨ q) is FALSE for ALL four rows — therefore it is a CONTRADICTION."
        }
      }
    },
    {
      "id": 4,
      "slide": 9,
      "title": "Contingency",
      "definition": "A contingency is a compound proposition that is sometimes TRUE and sometimes FALSE.",
      "key_note": "Neither always TRUE (not a tautology) nor always FALSE (not a contradiction).",
      "classic_example_expression": "p ∧ q",
      "truth_table": {
        "expression": "p ∧ q",
        "headers": ["p", "q", "p ∧ q"],
        "rows": [
          ["T", "T", "T"],
          ["T", "F", "F"],
          ["F", "T", "F"],
          ["F", "F", "F"]
        ],
        "conclusion": "Result is TRUE in row 1 but FALSE in rows 2, 3, 4 — sometimes TRUE, sometimes FALSE — therefore p ∧ q is a CONTINGENCY."
      }
    },
    {
      "id": 5,
      "slide": 9,
      "title": "Satisfiability",
      "note": "Satisfiability appears in the title of slide 9 alongside Tautology, Contradiction and Contingency",
      "definition": "A compound proposition is satisfiable if there exists at least one assignment of truth values to its variables that makes the proposition TRUE.",
      "satisfiability_by_type": [
        {
          "type": "Tautology",
          "satisfiable": true,
          "reason": "Always TRUE — satisfiable under every assignment."
        },
        {
          "type": "Contingency",
          "satisfiable": true,
          "reason": "Sometimes TRUE — at least one assignment makes it TRUE."
        },
        {
          "type": "Contradiction",
          "satisfiable": false,
          "reason": "Always FALSE — NO assignment makes it TRUE. Contradictions are the ONLY type that is unsatisfiable."
        }
      ]
    },
    {
      "id": 6,
      "slide": 9,
      "title": "Summary — Tautology, Contradiction, Contingency and Satisfiability",
      "summary_table": [
        {
          "type": "Tautology",
          "definition": "Compound proposition which is always TRUE",
          "symbol": "t",
          "example_expression": "p ∨ ~p",
          "truth_table": {
            "headers": ["p", "~p", "p ∨ ~p"],
            "rows": [
              ["T", "F", "T"],
              ["F", "T", "T"]
            ]
          }
        },
        {
          "type": "Contradiction",
          "definition": "Compound proposition which is always FALSE",
          "symbol": "c",
          "example_expression": "p ∧ ~p",
          "truth_table": {
            "headers": ["p", "~p", "p ∧ ~p"],
            "rows": [
              ["T", "F", "F"],
              ["F", "T", "F"]
            ]
          }
        },
        {
          "type": "Contingency",
          "definition": "Compound proposition which is sometimes TRUE and sometimes FALSE",
          "symbol": "neither t nor c",
          "example_expression": "p ∧ q",
          "truth_table": {
            "headers": ["p", "q", "p ∧ q"],
            "rows": [
              ["T", "T", "T"],
              ["T", "F", "F"],
              ["F", "T", "F"],
              ["F", "F", "F"]
            ]
          }
        }
      ]
    },
    {
      "id": 7,
      "title": "Logical Equivalence Laws",
      "intro": "These laws hold for ALL truth value assignments and can be used to simplify or rewrite logical expressions without building a full truth table.",
      "subsections": [
        {
          "id": "7.1",
          "title": "Logical Equivalence Involving Tautology (t)",
          "laws": [
            { "name": "Identity Law (AND)", "expression": "p ∧ t ≡ p" },
            { "name": "Annihilation Law (OR)", "expression": "p ∨ t ≡ t" },
            { "name": "Negation Law", "expression": "p ∨ ~p ≡ t" }
          ]
        },
        {
          "id": "7.2",
          "title": "Logical Equivalence Involving Contradiction (c)",
          "laws": [
            { "name": "Identity Law (OR)", "expression": "p ∨ c ≡ p" },
            { "name": "Annihilation Law (AND)", "expression": "p ∧ c ≡ c" },
            { "name": "Negation Law", "expression": "p ∧ ~p ≡ c" }
          ]
        },
        {
          "id": "7.3",
          "title": "All Logical Equivalence Laws — Full Reference",
          "laws": [
            { "name": "Double Negation", "expression": "~(~p) ≡ p" },
            { "name": "Idempotent Law (AND)", "expression": "p ∧ p ≡ p" },
            { "name": "Idempotent Law (OR)", "expression": "p ∨ p ≡ p" },
            { "name": "Identity Law (AND)", "expression": "p ∧ t ≡ p" },
            { "name": "Identity Law (OR)", "expression": "p ∨ c ≡ p" },
            { "name": "Annihilation Law (AND)", "expression": "p ∧ c ≡ c" },
            { "name": "Annihilation Law (OR)", "expression": "p ∨ t ≡ t" },
            { "name": "Negation Law (Tautology)", "expression": "p ∨ ~p ≡ t" },
            { "name": "Negation Law (Contradiction)", "expression": "p ∧ ~p ≡ c" },
            { "name": "Commutative Law (AND)", "expression": "p ∧ q ≡ q ∧ p" },
            { "name": "Commutative Law (OR)", "expression": "p ∨ q ≡ q ∨ p" },
            { "name": "Associative Law (AND)", "expression": "(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)" },
            { "name": "Associative Law (OR)", "expression": "(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)" },
            { "name": "Distributive Law (AND over OR)", "expression": "p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)" },
            { "name": "Distributive Law (OR over AND)", "expression": "p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)" },
            { "name": "De Morgan's Law (AND)", "expression": "~(p ∧ q) ≡ ~p ∨ ~q" },
            { "name": "De Morgan's Law (OR)", "expression": "~(p ∨ q) ≡ ~p ∧ ~q" },
            { "name": "Absorption Law (AND)", "expression": "p ∧ (p ∨ q) ≡ p" },
            { "name": "Absorption Law (OR)", "expression": "p ∨ (p ∧ q) ≡ p" }
          ]
        }
      ]
    },
    {
      "id": 8,
      "title": "Truth Table Row Count Rule",
      "rule": "If a compound statement has n propositional variables, the truth table will have 2ⁿ rows.",
      "cases": [
        { "variables": 1, "rows": 2, "calculation": "2¹ = 2" },
        { "variables": 2, "rows": 4, "calculation": "2² = 4" },
        { "variables": 3, "rows": 8, "calculation": "2³ = 8" },
        { "variables": 4, "rows": 16, "calculation": "2⁴ = 16" }
      ]
    }
  ],
  "summary": {
    "key_takeaways": [
      "Logical Equivalence (≡): Two expressions with identical truth tables are logically equivalent.",
      "Double Negation: ~(~p) ≡ p — negating twice gives back the original statement.",
      "Tautology (t): Always TRUE. Represented by symbol t. Example: p ∨ ~p",
      "Contradiction (c): Always FALSE. Represented by symbol c. Example: p ∧ ~p",
      "Contingency: Sometimes TRUE, sometimes FALSE. Example: p ∧ q",
      "Satisfiability: A proposition is satisfiable if AT LEAST ONE assignment makes it TRUE.",
      "Tautologies and contingencies ARE satisfiable. Contradictions are NOT satisfiable.",
      "Identity Laws: p ∧ t ≡ p  and  p ∨ c ≡ p",
      "Annihilation Laws: p ∧ c ≡ c  and  p ∨ t ≡ t",
      "De Morgan's Laws: ~(p ∧ q) ≡ ~p ∨ ~q  and  ~(p ∨ q) ≡ ~p ∧ ~q",
      "To prove a tautology: final column of truth table must be ALL TRUE (T).",
      "To prove a contradiction: final column of truth table must be ALL FALSE (F).",
      "Number of rows in truth table = 2ⁿ where n = number of variables."
    ],
    "must_memorize_for_exam": [
      "~(~p) ≡ p  — Double Negation",
      "p ∨ ~p ≡ t  — Tautology (Negation Law)",
      "p ∧ ~p ≡ c  — Contradiction (Negation Law)",
      "~(p ∧ q) ≡ ~p ∨ ~q  — De Morgan's AND",
      "~(p ∨ q) ≡ ~p ∧ ~q  — De Morgan's OR",
      "p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)  — Distributive",
      "p ∨ t ≡ t  and  p ∧ c ≡ c  — Annihilation",
      "p ∧ t ≡ p  and  p ∨ c ≡ p  — Identity",
      "Contradiction is the ONLY type that is NOT satisfiable."
    ]
  }
};

const discreteLectures: Lecture[] = [
  { 
    id: 2, 
    title: 'Logical Connectives & Truth Tables', 
    duration: '45:00', 
    isCompleted: false, 
    isLocked: false,
    data: lecture2Data
  },
  { 
    id: '3 & 4', 
    title: 'Logical Equivalence, Tautology, Contradiction, Contingency & Satisfiability', 
    duration: '90:00', 
    isCompleted: false, 
    isLocked: false,
    data: lecture3And4Data
  },
];

export default function CourseLectures({ courseTitle, onBack, onProgressUpdate, initialCompletedLectures = [] }: CourseLecturesProps) {
  const [lectures, setLectures] = useState<Lecture[]>(() => {
    const completedIds = initialCompletedLectures.map(String);
    return discreteLectures.map(l => ({
      ...l,
      isCompleted: completedIds.includes(String(l.id))
    }));
  });
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);

  const completedCount = lectures.filter(l => l.isCompleted).length;
  const totalCount = lectures.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const handleComplete = (id: number | string) => {
    const updatedLectures = lectures.map(l => l.id === id ? { ...l, isCompleted: true } : l);
    setLectures(updatedLectures);
    setSelectedLecture(null);
    
    if (onProgressUpdate) {
      const newCompletedCount = updatedLectures.filter(l => l.isCompleted).length;
      const newProgress = Math.round((newCompletedCount / totalCount) * 100);
      onProgressUpdate(newProgress, id);
    }
  };

  if (selectedLecture) {
    return (
      <LectureCanvas 
        data={selectedLecture.data} 
        onClose={() => setSelectedLecture(null)} 
        onComplete={() => handleComplete(selectedLecture.id)}
      />
    );
  }

  return (
    <div className="space-y-8">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-primary font-bold transition-colors group"
      >
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Courses
      </button>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{courseTitle}</h1>
          <p className="text-sm sm:text-base text-slate-500 font-medium max-w-xl">Master the foundations of computer science through discrete structures.</p>
        </div>
        <div className="bg-primary/10 px-4 sm:px-6 py-3 rounded-2xl flex items-center gap-4 shrink-0 w-fit">
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Progress</p>
            <p className="text-base sm:text-lg font-black text-primary">{progressPercent}%</p>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-primary/20 border-t-primary flex items-center justify-center text-[10px] font-black text-primary shrink-0">
            {completedCount}/{totalCount}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Lecture List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Course Content</h3>
          {lectures.map((lecture, idx) => (
            <motion.div 
              key={lecture.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedLecture(lecture)}
              className={`p-5 rounded-3xl border flex items-center justify-between transition-all ${
                lecture.isLocked 
                  ? 'bg-slate-50 border-slate-100 opacity-60' 
                  : 'bg-white border-slate-100 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 cursor-pointer group'
              }`}
            >
              <div className="flex items-center gap-3 lg:gap-5 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  lecture.isCompleted ? 'bg-green-100 text-green-600' : 
                  lecture.isLocked ? 'bg-slate-200 text-slate-400' : 'bg-primary/10 text-primary'
                }`}>
                  {lecture.isCompleted ? <CheckCircle size={20} /> : 
                   lecture.isLocked ? <Lock size={20} /> : <Play size={20} fill="currentColor" />}
                </div>
                <div className="min-w-0">
                  <h4 className={`text-sm font-bold truncate ${lecture.isLocked ? 'text-slate-400' : 'text-slate-900 group-hover:text-primary transition-colors'}`}>
                    Lecture {lecture.id}: {lecture.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[10px] sm:text-xs text-slate-400">
                    <span className="flex items-center gap-1 whitespace-nowrap"><Clock size={12} /> {lecture.duration}</span>
                    <span className="flex items-center gap-1 whitespace-nowrap"><BookOpen size={12} /> Interactive Content</span>
                  </div>
                </div>
              </div>
              {!lecture.isLocked && (
                <button className="text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                  Open Lecture
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
