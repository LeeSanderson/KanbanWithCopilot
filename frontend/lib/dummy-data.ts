import { Board, Column, Card } from './types';

// Sample cards data
const sampleCards: Card[] = [
  {
    id: 'card-1',
    title: 'Set up project infrastructure',
    details: 'Initialize Next.js project, install dependencies, and configure development tools.'
  },
  {
    id: 'card-2',
    title: 'Design user interface',
    details: 'Create wireframes and mockups for the kanban board layout and card components.'
  },
  {
    id: 'card-3',
    title: 'Implement drag and drop',
    details: 'Add drag and drop functionality using @dnd-kit library for moving cards between columns.'
  },
  {
    id: 'card-4',
    title: 'Add responsive design',
    details: 'Ensure the application works smoothly on mobile devices with touch interactions.'
  },
  {
    id: 'card-5',
    title: 'Write unit tests',
    details: 'Create comprehensive test suite using Jest and React Testing Library.'
  },
  {
    id: 'card-6',
    title: 'Set up CI/CD pipeline',
    details: 'Configure automated testing and deployment pipeline for the application.'
  },
  {
    id: 'card-7',
    title: 'Performance optimization',
    details: 'Optimize bundle size, loading times, and runtime performance.'
  },
  {
    id: 'card-8',
    title: 'User experience testing',
    details: 'Conduct usability testing with real users to gather feedback and improvements.'
  },
  {
    id: 'card-9',
    title: 'Documentation',
    details: 'Write comprehensive documentation for setup, usage, and maintenance.'
  },
  {
    id: 'card-10',
    title: 'Security review',
    details: 'Perform security audit and implement necessary security measures.'
  }
];

// Create default columns with distributed cards
const createDefaultColumns = (): Column[] => [
  {
    id: 'col-backlog',
    title: 'Backlog',
    cards: [
      sampleCards[0], // Set up project infrastructure
      sampleCards[5], // Set up CI/CD pipeline
      sampleCards[8]  // Documentation
    ]
  },
  {
    id: 'col-todo',
    title: 'To Do',
    cards: [
      sampleCards[1], // Design user interface
      sampleCards[4], // Write unit tests
      sampleCards[9]  // Security review
    ]
  },
  {
    id: 'col-in-progress',
    title: 'In Progress',
    cards: [
      sampleCards[2], // Implement drag and drop
      sampleCards[3]  // Add responsive design
    ]
  },
  {
    id: 'col-review',
    title: 'Code Review',
    cards: [
      sampleCards[6]  // Performance optimization
    ]
  },
  {
    id: 'col-done',
    title: 'Done',
    cards: [
      sampleCards[7]  // User experience testing
    ]
  }
];

// Generate the default board with dummy data
export function generateDummyBoard(): Board {
  return {
    id: 'main-board',
    columns: createDefaultColumns()
  };
}

// Generate a single random card for testing
export function generateRandomCard(): Omit<Card, 'id'> {
  const titles = [
    'Fix navigation bug',
    'Add search functionality',
    'Update dependencies',
    'Improve accessibility',
    'Refactor components',
    'Add loading states',
    'Optimize images',
    'Setup monitoring',
    'Write API documentation',
    'Add error handling'
  ];

  const details = [
    'This task needs immediate attention and should be completed within the next sprint.',
    'Review requirements with the team and implement according to best practices.',
    'Ensure all tests pass and code follows our established coding standards.',
    'Consider performance implications and user experience when implementing.',
    'Document any breaking changes or new features for the team.',
    'Coordinate with other team members to avoid conflicts and overlaps.',
    'Test thoroughly across different browsers and devices before merging.',
    'Update relevant documentation and notify stakeholders of changes.'
  ];

  const randomTitle = titles[Math.floor(Math.random() * titles.length)];
  const randomDetails = details[Math.floor(Math.random() * details.length)];

  return {
    title: randomTitle,
    details: randomDetails
  };
}