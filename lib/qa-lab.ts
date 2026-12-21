import { qaLab } from '@/data/qa-lab'

const REVALIDATE_SECONDS = 3600

/** Tests passing in QA Lab's latest published report (Allure's summary widget), or the fallback if it's unreachable. */
export async function getQaLabTestCount(): Promise<number> {
  try {
    const response = await fetch(`${qaLab.report}widgets/summary.json`, { next: { revalidate: REVALIDATE_SECONDS } })
    if (!response.ok) return qaLab.fallbackTests
    const data = (await response.json()) as { statistic?: { passed?: unknown } }
    const passed = data.statistic?.passed
    return typeof passed === 'number' && passed > 0 ? passed : qaLab.fallbackTests
  } catch {
    return qaLab.fallbackTests
  }
}
