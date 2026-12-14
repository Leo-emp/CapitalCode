// art/s3d/jobs/incomes3/hud.tsx
// -----------------------------------------------------------------------------
// 2D layer for "One Job, Three Paychecks" (ref7 device: live monospace HUD + title pill + tile reveal).
//   • title pill "1 JOB → 3 PAYCHECKS" over the hook (payoff-first packaging)
//   • HUD row JOB / DRIVEWAY / FUND: each panel lights when its paycheck starts and counts live
//   • s15: three tiles ACTIVE · PASSIVE · PORTFOLIO light up one by one (method named AFTER it is shown)
// -----------------------------------------------------------------------------
import React from 'react'
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion'
import { HudRow, MONO, type PanelSpec } from '../../ui'
import { W, S, END } from './kit'

const easeOut = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3)
const money = (v: number) => '$' + Math.round(v).toLocaleString('en-US')
const GREY = '#5d6670'

// # key times (all from the voice clock)
const T = {
  hookEnd: S('s1b') - 0.2,
  jobOn: W('s3', 'fifteen'), jobDay: W('s4', 'twenty'), jobMonth: W('s4b', 'two'), jobStop: W('s6', 'stops'),
  driveOn: W('s8', 'one'), driveAgain: W('s9b', 'hundred'),
  fundOn: W('s11', 'five'), fundGrow: W('s12', 'grow'), fundPay: W('s13', 'lands'), fundMore: W('s13b', 'pays'),
  drop: W('s17', 'drop'), tiles: W('s15', 'three'), end: END,
}

function panels(t: number): PanelSpec[] {
  // # JOB: counts to $120 on "twenty", then to $2,400 on "two"; greys out on "stops", back on at the machine
  const job = t < T.jobOn ? null : t < T.jobDay ? 15 * easeOut((t - T.jobOn) / 0.6) : t < T.jobMonth ? 15 + 105 * easeOut((t - T.jobDay) / 0.5) : 120 + 2280 * easeOut((t - T.jobMonth) / 0.9)
  const jobStopped = t > T.jobStop && t < S('s8') // # off only while you're out the door; it's back on next shift
  // # DRIVEWAY: $100 / month on "one hundred"; flashes on "same hundred"
  const drive = t < T.driveOn ? null : 100 * easeOut((t - T.driveOn) / 0.4)
  const driveFlash = Math.abs(t - T.driveAgain) < 0.35
  // # FUND: shows its state: 500 COMPANIES → GROWING ↑ → +PROFITS → BAD YEAR ↓ → GROWING ↑
  const fund = t < T.fundOn ? null : t < T.fundGrow ? '500 COS' : t < T.fundPay ? 'GROW ↑' : t < T.drop - 0.1 ? '+PROFIT' : t < T.drop + 1.2 ? 'DROP ↓' : 'GROW ↑'
  return [
    { label: 'JOB / MONTH', value: job == null ? '—' : jobStopped ? 'STOPPED' : money(job), col: job == null ? GREY : jobStopped ? '#ff7a6a' : '#ff9a6a' },
    { label: 'DRIVEWAY', value: drive == null ? '—' : money(drive), col: drive == null ? GREY : driveFlash ? '#ffffff' : '#5eb6ff' },
    { label: 'FUND', value: fund ?? '—', col: fund == null ? GREY : fund.startsWith('DROP') ? '#ff5a4a' : '#5ee08a' },
  ]
}

// # title pill over the hook: pops in, holds, slides up out
function TitlePill({ t }: { t: number }) {
  if (t > T.hookEnd + 0.3) return null
  const k = easeOut(t / 0.35), out = easeOut((t - T.hookEnd) / 0.3)
  return (
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: 330 }}>
      <div style={{ transform: `translateY(${-out * 60}px) scale(${0.7 + 0.3 * k})`, opacity: k * (1 - out), fontFamily: MONO, fontWeight: 800, fontSize: 58, color: '#ffcf3f',
        background: 'rgba(14,18,24,0.86)', border: '4px solid #ffcf3f', borderRadius: 18, padding: '12px 30px', letterSpacing: 2 }}>
        1 JOB → 3 PAYCHECKS
      </div>
    </AbsoluteFill>
  )
}

// # s15 tiles: ACTIVE · PASSIVE · PORTFOLIO light up yellow one by one
function Tiles({ t }: { t: number }) {
  const t0 = T.tiles - 0.15, t1 = S('s16') + 0.1
  if (t < t0 - 0.1 || t > t1 + 0.3) return null
  const fade = 1 - easeOut((t - t1) / 0.3)
  const names = [['1', 'ACTIVE', '#ff7a6a'], ['2', 'PASSIVE', '#5eb6ff'], ['3', 'PORTFOLIO', '#5ee08a']]
  return (
    <AbsoluteFill style={{ flexDirection: 'row', justifyContent: 'center', gap: 22, paddingTop: 330, opacity: fade }}>
      {names.map(([n, w, c], i) => {
        const on = easeOut((t - t0 - i * 0.28) / 0.25)
        return (
          <div key={w} style={{ width: 300, height: 150, borderRadius: 18, fontFamily: MONO, textAlign: 'center', transform: `scale(${0.6 + 0.4 * on})`, opacity: Math.max(0.15, on),
            background: on > 0.5 ? '#ffcf3f' : 'rgba(14,18,24,0.86)', border: `4px solid ${on > 0.5 ? '#ffcf3f' : '#3a424c'}`, boxSizing: 'border-box', paddingTop: 14 }}>
            <div style={{ fontSize: 64, fontWeight: 800, color: on > 0.5 ? '#14181f' : '#9aa3ad', lineHeight: 1 }}>{n}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: on > 0.5 ? '#14181f' : c, marginTop: 10 }}>{w}</div>
          </div>
        )
      })}
    </AbsoluteFill>
  )
}

export function Hud() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps
  return (
    <>
      <HudRow panels={panels(t)} from={0} to={T.end + 2} top={200} />
      <TitlePill t={t} />
      <Tiles t={t} />
    </>
  )
}
