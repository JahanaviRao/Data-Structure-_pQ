export const SUMMARY_60_WORDS =
  'Before starting Data Structures theory, you need foundational C programming skills covering variables, control structures, functions, recursion, arrays, strings, structures, and pointers with dynamic memory allocation. Equally important are discrete and basic mathematics—including notations, functions, logarithms, algebraic expressions, and elementary graph concepts—paired with algorithmic thinking to read, write, and trace pseudocode or flowcharts logically before implementing complex structures.';

export const PREREQUISITE_NODES = [
  {
    id: 'c-programming',
    index: '01',
    roman: 'I',
    title: 'Basic Programming in C',
    shortTitle: 'Basic C',
    subtitle:
      'Low-level memory mastery, composite types, and recursive control flow.',
    position: [-3.2, 0.35, 1.4],
    accentAngle: 0,
    topics: [
      'Variables',
      'Loops',
      'Functions',
      'Recursion',
      'Strings',
      'Arrays',
      'Structures',
      'Pointers',
    ],
    explanation:
      'C exposes the concrete memory model behind every classical data structure. Mastering variables, loops, modular functions, and recursion equips you to express traversal and divide-and-conquer logic, while arrays, null-terminated strings, user-defined structures, and pointers with dynamic memory allocation (malloc/free) let you construct linked nodes, stacks, queues, and trees directly in memory.',
    callout:
      'Pointers and structs are the raw timber of Data Structures—without them, linked nodes and dynamic trees cannot take shape.',
    videos: [
      {
        id: 'U3aXWizDbQ4',
        label: 'Overview',
        duration: '2:25',
        title: 'C in 100 Seconds',
        channel: 'Fireship',
      },
      {
        id: 'MOeGnamlUP4',
        label: 'Arrays & Loops',
        duration: '13:04',
        title: 'C Arrays',
        channel: 'Programiz',
      },
      {
        id: 'DplxIq0mc_Y',
        label: 'Pointers',
        duration: '8:04',
        title: 'C pointers explained',
        channel: 'Bro Code',
      },
    ],
  },
  {
    id: 'discrete-math',
    index: '02',
    roman: 'II',
    title: 'Discrete & Basic Mathematics',
    shortTitle: 'Discrete Math',
    subtitle:
      'Symbolic notation, logarithmic scaling, and foundational graph theory.',
    position: [3.2, 0.55, 1.2],
    accentAngle: (Math.PI * 2) / 3,
    topics: [
      'Notations',
      'Functions',
      'Logarithms',
      'Algebraic Expressions',
      'Graphs',
    ],
    explanation:
      'Theoretical Data Structures relies on mathematical precision to reason about correctness and efficiency. Familiarity with formal notations, functions, and algebraic expressions allows you to evaluate loop counts and recurrence relations, logarithms explain binary tree heights and halving algorithms, and elementary graph concepts introduce vertices, edges, and connectivity.',
    callout:
      'Logarithms and algebraic bounds turn intuition into proof—showing precisely why balanced trees scale gracefully.',
    videos: [
      {
        id: 'p2b2Vb-cYCs',
        label: 'Overview',
        duration: '',
        title: 'Introduction to Discrete Mathematics',
        channel: 'Neso Academy',
      },
    ],
  },
  {
    id: 'algorithmic-thinking',
    index: '03',
    roman: 'III',
    title: 'Algorithmic Thinking',
    shortTitle: 'Algorithmic Thinking',
    subtitle:
      'Structured problem decomposition, visual flow, and deterministic tracing.',
    position: [0, -0.3, -2.9],
    accentAngle: (Math.PI * 4) / 3,
    topics: ['Pseudocode', 'Flowcharts', 'Step-by-Step Tracing'],
    explanation:
      'Before writing syntax, strong engineers formalize logic independently of any compiler. Reading and drafting pseudocode clarifies preconditions and loop invariants, flowcharts expose branching paths and termination criteria, and step-by-step tracing (dry-running state tables by hand) catches off-by-one and boundary defects early.',
    callout:
      'If you can trace an algorithm line-by-line on parchment, translating it into C becomes an act of transcription.',
    videos: [
      {
        id: '0IAPZzGSbME',
        label: 'Overview',
        duration: '',
        title: '1. Introduction to Algorithms',
        channel: 'Abdul Bari',
      },
    ],
  },
];
