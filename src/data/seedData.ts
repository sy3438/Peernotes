import type { Course, NoteInput, NoteRequestInput } from '../types';

export interface SeedCourse extends Course {
  isDemo: true;
}

export interface SeedNote extends NoteInput {
  id: string;
  verified: false;
  helpfulCount: 0;
  isDemo: true;
}

export interface SeedRequest extends NoteRequestInput {
  id: string;
  status: 'open';
  isDemo: true;
}

export const seedCourses: SeedCourse[] = [
  {
    id: 'demo-course-chem-2045',
    code: 'CHEM 2045',
    name: 'Organic Chemistry I (demonstration course)',
    professor: 'Prof. Miller',
    section: '001',
    isDemo: true,
  },
  {
    id: 'demo-course-coms-3134',
    code: 'COMS 3134',
    name: 'Data Structures in Java (demonstration course)',
    professor: 'Prof. Bauer',
    section: '002',
    isDemo: true,
  },
  {
    id: 'demo-course-coms-4111',
    code: 'COMS 4111',
    name: 'Introduction to Databases (demonstration course)',
    professor: 'Prof. Ferguson',
    section: '001',
    isDemo: true,
  },
];

export const seedNotes: SeedNote[] = [
  {
    id: 'demo-note-chem-sn1-a',
    courseId: 'demo-course-chem-2045',
    courseCode: 'CHEM 2045',
    professor: 'Prof. Miller',
    section: '001',
    lectureDate: '2024-10-18',
    topic: 'SN1 and SN2 Reaction Mechanisms',
    summary: 'Substitution reactions, stereochemistry, and how to choose between SN1 and SN2.',
    topicsCovered: ['SN1 mechanism', 'SN2 mechanism', 'Stereochemistry', 'Substrate effects'],
    content: `Lecture overview
Today's lecture compared the two main types of nucleophilic substitution reactions. Both replace a leaving group with a nucleophile, but their mechanisms and preferred conditions are different.

SN1 reactions
- Happen in two steps and form a carbocation intermediate.
- Work best with tertiary substrates and weak nucleophiles.
- Polar protic solvents help stabilize the intermediate.
- Can produce a mixture of stereoisomers.

SN2 reactions
- Happen in one step through a backside attack.
- Work best with primary substrates and strong nucleophiles.
- Cause inversion of configuration at the reaction center.
- Polar aprotic solvents make the nucleophile more reactive.`,
    missingExplanation:
      'The professor emphasized that substrate structure should be checked first. A tertiary carbon is too crowded for the backside attack required by SN2, but it can form the stable carbocation needed for SN1. A primary carbon usually follows the opposite pattern.',
    classExample:
      '(CH3)3C—Br + H2O follows SN1 because the substrate is tertiary and water is a weak nucleophile. The leaving group departs first, then water attacks the carbocation.',
    keyTakeaways:
      'Check the substrate, nucleophile, and solvent. Those three factors usually tell you which mechanism is more likely.',
    verified: false,
    helpfulCount: 0,
    isDemo: true,
  },
  {
    id: 'demo-note-chem-sn1-b',
    courseId: 'demo-course-chem-2045',
    courseCode: 'CHEM 2045',
    professor: 'Prof. Miller',
    section: '001',
    lectureDate: '2024-10-18',
    topic: 'SN1 and SN2 Reaction Mechanisms',
    summary: 'Focuses on stereochemistry outcomes and solvent choice, with a worked comparison table.',
    topicsCovered: ['Inversion of configuration', 'Racemization', 'Polar protic solvents', 'Polar aprotic solvents'],
    content: `Stereochemistry notes from the SN1/SN2 lecture

SN2
The nucleophile attacks from the side opposite the leaving group. This backside attack flips the configuration, so a chiral center undergoes inversion.

SN1
The carbocation is planar, so the nucleophile can approach from either face. The product is often a racemic mixture, although the notes mention that ion pairing can leave a slight excess of inversion.

Solvent reminder
- Polar protic solvents such as water and alcohols stabilize ions and favor SN1.
- Polar aprotic solvents such as acetone and DMSO leave the nucleophile less solvated and favor SN2.`,
    missingExplanation:
      'Racemization is not a perfect 50/50 split in every SN1 reaction. The professor explained that the leaving group can briefly shield one face of the carbocation, which is why some inversion can remain.',
    classExample: '',
    keyTakeaways:
      'SN2 inverts configuration. SN1 usually racemizes because the carbocation is planar. Solvent type is a useful clue when the substrate is secondary.',
    verified: false,
    helpfulCount: 0,
    isDemo: true,
  },
  {
    id: 'demo-note-chem-sn1-c',
    courseId: 'demo-course-chem-2045',
    courseCode: 'CHEM 2045',
    professor: 'Prof. Miller',
    section: '001',
    lectureDate: '2024-10-18',
    topic: 'SN1 and SN2 Reaction Mechanisms',
    summary: 'Classroom walkthrough of secondary substrates and the decision steps used on practice problems.',
    topicsCovered: ['Secondary substrates', 'Nucleophile strength', 'Leaving groups', 'Practice problems'],
    content: `Secondary substrates were the difficult cases in this lecture.

If the substrate is secondary, look at the nucleophile and the solvent before choosing a mechanism.
- A strong nucleophile and a polar aprotic solvent point toward SN2.
- A weak nucleophile and a polar protic solvent point toward SN1.

Leaving groups
A better leaving group speeds up both mechanisms. The lecture listed iodide as a better leaving group than chloride.

Practice approach written on the board
1. Classify the carbon attached to the leaving group.
2. Judge whether the nucleophile is strong or weak.
3. Identify the solvent.
4. Predict stereochemistry from the mechanism.`,
    missingExplanation: '',
    classExample:
      'The in-class problem used 2-bromobutane with CH3O− in acetone. The notes record the class answer as SN2 because the nucleophile is strong, the solvent is polar aprotic, and the substrate is secondary rather than tertiary.',
    keyTakeaways:
      'Secondary carbons need the full checklist. Do not decide the mechanism from the substrate alone.',
    verified: false,
    helpfulCount: 0,
    isDemo: true,
  },
  {
    id: 'demo-note-coms-bfs-a',
    courseId: 'demo-course-coms-3134',
    courseCode: 'COMS 3134',
    professor: 'Prof. Bauer',
    section: '002',
    lectureDate: '2024-10-16',
    topic: 'Graph Traversal: BFS and DFS',
    summary: 'Graph traversal algorithms, visited sets, runtime, and examples from class.',
    topicsCovered: ['Breadth-first search', 'Depth-first search', 'Visited sets', 'Runtime'],
    content: `Graph traversal visits each reachable vertex while avoiding repeated work.

Breadth-first search
- Uses a queue.
- Visits vertices in layers, starting from the source.
- Finds a shortest path in an unweighted graph.

Depth-first search
- Uses a stack or recursion.
- Follows one path as far as possible before backtracking.
- Useful for exploring structure, such as detecting cycles.

Both traversals mark vertices as visited so each vertex and edge is processed a constant number of times. For an adjacency list, the runtime is O(V + E).`,
    missingExplanation:
      'The professor clarified that BFS shortest paths are measured by the number of edges, not by edge weights. Weighted shortest paths need a different algorithm.',
    classExample:
      'The class traced BFS on a small campus-map graph. Starting from the library, the queue produced the lecture hall before the farther lab building because the lecture hall was one edge away.',
    keyTakeaways:
      'Use a queue for BFS and a stack or recursion for DFS. Always record visited vertices before exploring their neighbors.',
    verified: false,
    helpfulCount: 0,
    isDemo: true,
  },
  {
    id: 'demo-note-coms-bfs-b',
    courseId: 'demo-course-coms-3134',
    courseCode: 'COMS 3134',
    professor: 'Prof. Bauer',
    section: '002',
    lectureDate: '2024-10-16',
    topic: 'Graph Traversal: BFS and DFS',
    summary: 'Implementation notes covering queue and recursion details, plus common mistakes with visited sets.',
    topicsCovered: ['Queue implementation', 'Recursive DFS', 'Visited set mistakes', 'Adjacency lists'],
    content: `Implementation notes from the graph traversal lecture

BFS outline
1. Mark the start vertex visited and enqueue it.
2. While the queue is not empty, dequeue a vertex.
3. For each neighbor that is not visited, mark it visited and enqueue it.

DFS outline
1. Mark the current vertex visited.
2. Recursively visit each unvisited neighbor.

A common mistake is marking a vertex visited only after it is removed from the queue. That can enqueue the same vertex more than once.`,
    missingExplanation:
      'Marking a vertex when it is discovered, rather than when it is processed, keeps the queue from growing with duplicate entries.',
    classExample: '',
    keyTakeaways:
      'Visited checks belong at discovery time. Adjacency lists keep traversal linear in the size of the graph.',
    verified: false,
    helpfulCount: 0,
    isDemo: true,
  },
  {
    id: 'demo-note-coms-sql',
    courseId: 'demo-course-coms-4111',
    courseCode: 'COMS 4111',
    professor: 'Prof. Ferguson',
    section: '001',
    lectureDate: '2024-10-15',
    topic: 'SQL Joins and Query Plans',
    summary: 'Inner and outer joins with examples, plus an introduction to query optimization.',
    topicsCovered: ['Inner join', 'Left outer join', 'Join conditions', 'Query plans'],
    content: `SQL joins combine rows from two tables using a condition.

Inner join
Returns rows where the join condition matches in both tables.

Left outer join
Returns every row from the left table. If there is no match on the right, the right-side columns are null.

Query plans
The database chooses an execution strategy, such as a nested-loop join or a hash join. The lecture introduced plans as a way to see how a query will be evaluated, not as a syntax students must write by hand.`,
    missingExplanation:
      'An outer join keeps unmatched rows, so filtering the right table in the WHERE clause can accidentally turn the outer join back into an inner join. The matching condition belongs in the ON clause when unmatched rows should remain.',
    classExample:
      'The class joined Students to Enrollments. A left outer join kept students who had not enrolled in any course, while an inner join dropped those students.',
    keyTakeaways:
      'Choose inner join when both sides must match. Choose left outer join when unmatched left-side rows still matter.',
    verified: false,
    helpfulCount: 0,
    isDemo: true,
  },
  {
    id: 'demo-note-chem-alkenes',
    courseId: 'demo-course-chem-2045',
    courseCode: 'CHEM 2045',
    professor: 'Prof. Miller',
    section: '001',
    lectureDate: '2024-10-11',
    topic: 'Alkenes and Addition Reactions',
    summary: 'Markovnikov addition, carbocation stability, hydration, and halogenation.',
    topicsCovered: ['Markovnikov addition', 'Carbocation stability', 'Hydration', 'Halogenation'],
    content: `Alkenes react by addition because the pi bond can form two new sigma bonds.

Markovnikov addition
When HX adds to an unsymmetrical alkene, hydrogen usually attaches to the carbon that already has more hydrogens. The more stable carbocation forms along the way.

Hydration
Water can add across a double bond in the presence of acid, also following Markovnikov orientation.

Halogenation
Br2 or Cl2 adds across the double bond and produces a vicinal dihalide.`,
    missingExplanation:
      'Markovnikov orientation follows from carbocation stability: tertiary carbocations are more stable than secondary, which are more stable than primary. The reaction prefers the path through the more stable intermediate.',
    classExample:
      'Propene plus HBr was drawn in class. The major product places bromine on the middle carbon because that path forms the secondary carbocation.',
    keyTakeaways:
      'Identify the more stable carbocation to predict the major addition product.',
    verified: false,
    helpfulCount: 0,
    isDemo: true,
  },
];

export const seedRequests: SeedRequest[] = [
  {
    id: 'demo-request-chem-ethers',
    courseId: 'demo-course-chem-2045',
    courseCode: 'CHEM 2045',
    lectureDate: '2024-10-21',
    topic: 'Ethers and epoxide reactions',
    question: 'Could someone share the explanation of acid-catalyzed epoxide opening that was not fully written on the slides?',
    status: 'open',
    isDemo: true,
  },
  {
    id: 'demo-request-coms-hashing',
    courseId: 'demo-course-coms-3134',
    courseCode: 'COMS 3134',
    lectureDate: '2024-10-18',
    topic: 'Hash tables and collision handling',
    question: 'I missed the comparison between separate chaining and open addressing.',
    status: 'open',
    isDemo: true,
  },
];
