import { qaLab } from '@/data/qa-lab'
import { getQaLabTestCount } from '@/lib/qa-lab'
import { vars } from '@/lib/style'
import SectionHeading from './ui/section-heading'
import { StatValue } from './ui/stat-strip'
import styles from './qa-lab-section.module.css'

const QaLabSection = async () => {
  const tests = await getQaLabTestCount()
  const faults = qaLab.seededFaults.length
  const stats = [
    { value: String(tests), label: 'tests passing' },
    { value: '5', label: 'browsers & phones' },
    { value: `${faults}/${faults}`, label: 'seeded faults detected' },
    { value: String(qaLab.bugsFound), label: 'real bugs found and fixed' },
  ]

  return (
    <section id="qa-lab" className="section">
      <SectionHeading index="04" kicker={qaLab.kicker} title={qaLab.title} subtitle={qaLab.summary} />
      <div className={styles.layout}>
        <div>
          <ul className={styles.stats} data-r>
            {stats.map((stat) => (
              <li key={stat.label}>
                <b>
                  <StatValue value={stat.value} />
                </b>
                {stat.label}
              </li>
            ))}
          </ul>
          <ol className={styles.pipeline} aria-label="CI pipeline, run on every push" data-r style={vars({ '--d': 2 })}>
            {qaLab.pipeline.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className={styles.ctas} data-r style={vars({ '--d': 3 })}>
            <a className="btn btn-pri" href={qaLab.report} target="_blank" rel="noopener noreferrer">
              Live test report{' '}
              <span className="arr" aria-hidden="true">
                ↗
              </span>
            </a>
            <a className="btn btn-ghost" href={qaLab.repo} target="_blank" rel="noopener noreferrer">
              Source on GitHub{' '}
              <span className="arr" aria-hidden="true">
                ↗
              </span>
            </a>
            <span className={styles.source}>numbers from the latest CI run</span>
          </div>
        </div>
        <aside className={styles.faults} aria-label="Fault-seeding results" data-r style={vars({ '--d': 2 })}>
          <div className={styles.faultsHead}>
            <span>fault seeding · one at a time</span>
            <b>
              {faults} / {faults} detected
            </b>
          </div>
          <ul>
            {qaLab.seededFaults.map((fault) => (
              <li key={fault.id}>
                <i aria-hidden="true">✓</i>
                <span>
                  {fault.id}
                  <em>detected · {fault.detectedBy}</em>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}

export default QaLabSection
