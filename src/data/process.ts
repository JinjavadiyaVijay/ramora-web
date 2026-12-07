// The six stages of a project. Used by the pinned story on How we work, its hero, and the Home teaser.
export const process = [
  {
    name: 'Discover',
    body: 'We write down what the product must do, who uses it, where it runs and how long it has to last. You do not need a finished specification to start.',
    get: 'A written scope you can check us against',
    file: 'scope.md',
  },
  {
    name: 'Plan',
    body: 'Scope, timeline and cost, broken into milestones. You see the whole plan before anything is built.',
    get: 'A milestone plan with a cost for each stage',
    file: 'plan.timeline',
  },
  {
    name: 'Design',
    body: 'Screens, architecture and the riskiest question, answered first on something that works: a clickable app, a board on the bench, or a model running on your real data.',
    get: 'A prototype you can try',
    file: 'prototype',
  },
  {
    name: 'Build',
    body: 'Software, AI and hardware are developed side by side, by people who talk to each other every day. Each build lands where you can try it: TestFlight, a preview link, a device on your desk.',
    get: 'Builds you can try, every milestone',
    file: 'build.log',
  },
  {
    name: 'Test',
    body: 'The product is used where it will actually live, by the people who will use it. We watch the data and fix what shows up.',
    get: 'A field report and the fixes',
    file: 'field/live',
  },
  {
    name: 'Launch',
    body: 'Store release, deployment and production hardware. Then source code, design files, models, documentation and IP are transferred to you. No lock-in.',
    get: 'A live product, and everything in your name',
    file: 'handover/',
  },
];
