import React from 'react';
import { Link } from 'react-router-dom';
import { BellRingIcon, CheckIcon, SettingsIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { StackedBar, type Segment } from '../components/charts/StackedBar';
import {
  currentCycle,
  cycleTimeline,
  performanceReviews,
  ratingDistribution,
  reviewStageMeta,
  reviewStageOrder } from
'../data/performance';
import { employeeName, findEmployee, fullName } from '../data/employees';
import { formatShortDate } from '../utils/format';
import { cn } from '../utils/cn';

export function PerformancePage() {
  const shared = performanceReviews.filter((review) => review.stage === 'Shared').length;
  const segments: Segment[] = ratingDistribution.map((band) => ({
    label: band.band,
    value: band.count,
    tone: band.tone
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Performance reviews"
        description="Where every review sits in the current cycle, and which ones need a nudge to stay on schedule."
        meta={
        <>
            <span className="text-xs font-medium text-ink-soft">{currentCycle} cycle</span>
            <span className="text-xs text-ink-muted">
              {shared} of {performanceReviews.length} shared with employees
            </span>
            <span className="text-xs text-ink-muted">Calibration 11 September</span>
          </>
        }
        actions={
        <>
            <Button icon={SettingsIcon}>Cycle settings</Button>
            <Button variant="primary" icon={BellRingIcon}>
              Nudge outstanding
            </Button>
          </>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
        <Card as="section">
          <CardHeader title="Cycle schedule" description="Five stages between goal-setting and sharing." />
          <ol className="mt-6 grid grid-cols-2 gap-y-6 sm:grid-cols-5 sm:gap-y-0">
            {cycleTimeline.map((stage, index) =>
            <li key={stage.label} className="relative pr-3">
                {index < cycleTimeline.length - 1 ?
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-3 top-[9px] hidden h-px w-full sm:block',
                  stage.state === 'done' ? 'bg-accent/50' : 'bg-line'
                )} /> :

              null}
                <span
                className={cn(
                  'relative z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full',
                  stage.state === 'done' && 'bg-accent text-white',
                  stage.state === 'current' && 'bg-ink text-canvas ring-4 ring-subtle',
                  stage.state === 'todo' && 'border border-line-strong bg-surface'
                )}>
                
                  {stage.state === 'done' ? <CheckIcon className="h-2.5 w-2.5" /> : null}
                </span>
                <p
                className={cn(
                  'mt-2.5 text-xs leading-snug',
                  stage.state === 'current' ? 'font-semibold text-ink' : 'text-ink-soft'
                )}>
                
                  {stage.label}
                </p>
                <p className="mt-0.5 text-2xs text-ink-faint">{stage.date}</p>
              </li>
            )}
          </ol>

          <div className="mt-8 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
            <div>
              <p className="text-2xs uppercase tracking-wide text-ink-faint">Self reviews in</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-ink">6 / 10</p>
            </div>
            <div>
              <p className="text-2xs uppercase tracking-wide text-ink-faint">Manager reviews in</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-ink">3 / 10</p>
            </div>
            <div>
              <p className="text-2xs uppercase tracking-wide text-ink-faint">Overdue</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-clay-ink">2</p>
            </div>
          </div>
        </Card>

        <Card as="section">
          <CardHeader title="Last cycle's ratings" description="H1 2026, sixteen reviews shared." />
          <StackedBar className="mt-5" segments={segments} label="Rating distribution" />
          <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
            The distribution is deliberately not forced. Calibration checks for consistency between managers rather
            than fitting people to a curve.
          </p>
        </Card>
      </div>

      <section aria-label="Reviews by stage">
        <h2 className="text-sm font-semibold tracking-tight text-ink">Reviews by stage</h2>
        <p className="mt-1 text-xs text-ink-muted">
          Every review in {currentCycle}, grouped by where it has got to.
        </p>

        <div className="mt-4 grid gap-4 lg:grid-cols-5">
          {reviewStageOrder.map((stage) => {
            const items = performanceReviews.filter((review) => review.stage === stage);
            return (
              <div key={stage} className="rounded-2xl border border-line bg-surface/60 p-3">
                <div className="flex items-center justify-between gap-2 px-1 pb-3">
                  <h3 className="text-xs font-semibold text-ink">{stage}</h3>
                  <span className="rounded-md bg-subtle px-1.5 py-0.5 text-2xs tabular-nums text-ink-muted">
                    {items.length}
                  </span>
                </div>

                {items.length === 0 ?
                <p className="rounded-xl border border-dashed border-line px-3 py-6 text-center text-2xs text-ink-faint">
                    Nothing at this stage
                  </p> :

                <ul className="space-y-2">
                    {items.map((review) => {
                    const person = findEmployee(review.employeeId);
                    if (!person) return null;
                    const overdue = review.dueDate < '2026-08-28' && review.stage !== 'Shared';
                    return (
                      <li key={review.id}>
                          <Link
                          to={`/employees/${person.id}`}
                          className="block rounded-xl border border-line bg-surface p-3 shadow-card transition-colors duration-150 ease-soft hover:border-line-strong">
                          
                            <div className="flex items-center gap-2">
                              <Avatar name={fullName(person)} size="xs" />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-xs font-medium text-ink">
                                  {fullName(person)}
                                </span>
                                <span className="block truncate text-2xs text-ink-faint">{person.jobTitle}</span>
                              </span>
                            </div>

                            <p className="mt-2.5 line-clamp-3 text-2xs leading-relaxed text-ink-muted">
                              {review.highlight}
                            </p>

                            <div className="mt-3">
                              <div className="flex items-baseline justify-between text-2xs text-ink-faint">
                                <span>Goals</span>
                                <span className="tabular-nums">
                                  {review.goalsMet}/{review.goalsTotal}
                                </span>
                              </div>
                              <Progress
                              className="mt-1"
                              value={review.goalsMet / review.goalsTotal * 100}
                              label={`${fullName(person)} goals met`}
                              tone={review.goalsMet / review.goalsTotal < 0.5 ? 'clay' : 'accent'} />
                            
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <span className="truncate text-2xs text-ink-faint">
                                {employeeName(review.reviewerId)}
                              </span>
                              {review.score !== null ?
                            <Badge tone={reviewStageMeta[review.stage].tone}>
                                  {review.score.toFixed(1)}
                                </Badge> :

                            <span
                              className={cn(
                                'shrink-0 text-2xs tabular-nums',
                                overdue ? 'font-medium text-rose-ink' : 'text-ink-faint'
                              )}>
                              
                                  {overdue ? 'Overdue' : `Due ${formatShortDate(review.dueDate)}`}
                                </span>
                            }
                            </div>
                          </Link>
                        </li>);

                  })}
                  </ul>
                }
              </div>);

          })}
        </div>
      </section>
    </div>);

}