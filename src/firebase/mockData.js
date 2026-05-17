import { ROLES, GOAL_STATUS, GOAL_PRIORITY } from '../utils';

export const DEMO_ACCOUNTS = [
  {
    email: 'employee@demo.com',
    passwordHint: 'any 6+ chars',
    role: ROLES.EMPLOYEE,
    label: 'Employee',
  },
  {
    email: 'manager@demo.com',
    passwordHint: 'any 6+ chars',
    role: ROLES.MANAGER,
    label: 'Manager',
  },
  {
    email: 'admin@demo.com',
    passwordHint: 'any 6+ chars',
    role: ROLES.ADMIN,
    label: 'Admin',
  },
];

export const DEMO_USERS = Object.fromEntries(
  DEMO_ACCOUNTS.map(({ email, role, label }) => {
    const local = email.split('@')[0];
    const uid = `dev-${local}`;
    return [
      email.toLowerCase(),
      {
        uid,
        email,
        role,
        displayName: `Demo ${label}`,
      },
    ];
  })
);

export const SEED_GOALS = {
  'dev-employee': [
    {
      id: 'goal-1',
      userId: 'dev-employee',
      title: 'Complete Q2 OKR review',
      description: 'Self-assessment and manager sync',
      status: GOAL_STATUS.IN_PROGRESS,
      priority: GOAL_PRIORITY.HIGH,
      progress: 65,
    },
    {
      id: 'goal-2',
      userId: 'dev-employee',
      title: 'Learn React performance patterns',
      description: 'Finish course modules 4–6',
      status: GOAL_STATUS.NOT_STARTED,
      priority: GOAL_PRIORITY.MEDIUM,
      progress: 0,
    },
    {
      id: 'goal-3',
      userId: 'dev-employee',
      title: 'Ship onboarding checklist',
      description: 'Document first-week tasks for new hires',
      status: GOAL_STATUS.COMPLETED,
      priority: GOAL_PRIORITY.LOW,
      progress: 100,
    },
  ],
};
