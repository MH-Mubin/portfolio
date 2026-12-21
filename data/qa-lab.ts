/** QA Lab: the open-source test lab shown in its own section. Text only; the live test count comes from lib/qa-lab. */
export const qaLab = {
  repo: 'https://github.com/MH-Mubin/qa-lab',
  report: 'https://mh-mubin.github.io/qa-lab/',
  kicker: 'QA Lab',
  title: 'One wallet app, tested at every layer',
  summary:
    'Ledger is a small wallet app I built to show how I test, in public: money transfers, two-factor login, admin roles and live notifications. Every push runs the full suite on five browsers and phones, and a fault-seeding check switches on eight known faults one at a time to prove the tests detect each one.',
  /** Shown when the live report can't be reached. Update it now and then. */
  fallbackTests: 318,
  /** The CI pipeline, in order. */
  pipeline: [
    'Unit · Jest',
    'Contracts · Pactum + Ajv',
    'API · DB · security · Playwright',
    'UI × 5 browsers',
    'Accessibility · axe',
    'Visual regression',
    'Postman · Newman',
    'Load · JMeter',
    'Security scan · OWASP ZAP',
    'Fault seeding',
  ],
  /** Every seeded fault and the kind of test that detects it. CI fails if any one goes undetected. */
  seededFaults: [
    { id: 'limit-off-by-one', detectedBy: 'API boundary test' },
    { id: 'idor-transaction', detectedBy: 'API access test' },
    { id: 'admin-no-role', detectedBy: 'API role test' },
    { id: 'partial-transfer', detectedBy: 'API + SQL balance check' },
    { id: 'expired-jwt', detectedBy: 'forged-token test' },
    { id: 'note-xss', detectedBy: 'browser XSS test' },
    { id: 'schema-drift', detectedBy: 'contract test' },
    { id: 'ws-duplicate', detectedBy: 'WebSocket test' },
  ],
  /** Listed in the QA Lab README. */
  bugsFound: 10,
}
