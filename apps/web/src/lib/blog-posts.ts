import type { Post } from "./types";

// The public blog reads from this file, not the API. To add a weekly article,
// copy one block, put it at the top (newest first) and give it a new slug.
const entry = (slug: string, date: string, category: string, title: string, excerpt: string, content: string): Post => ({
  id: slug, slug, category, title, excerpt, content: content.trim(),
  publishAt: `${date}T10:00:00+05:45`, author: "Nexora", coverUrl: null, isPublished: true, views: 0, likes: 0,
});

export const blogPosts: Post[] = [
  entry(
    "month-end-payroll-checklist", "2026-12-20", "Payroll",
    "A month-end payroll checklist",
    "Five things to confirm before salaries go out, so corrections do not spill into next month.",
    `
Most payroll mistakes start before the calculation, with records that were never confirmed. Check these before you run it.

## 1. Attendance is closed

Set a cut-off date and tell everyone. Missing check-ins and check-outs should be corrected before that date, not after payday.

## 2. Leave is approved

Every leave request for the month should be approved or rejected. A pending request leaves the paid days unclear.

## 3. Changes are recorded

- New joiners and their start dates
- Employees who left and their last working day
- Salary revisions and the date they apply from

## 4. Additions and deductions have a reason

Overtime, allowances, advances and fines should each have a note saying who approved them.

## 5. A second person has looked

Compare the totals with last month. Any large difference should be explained before payment.
`),
  entry(
    "writing-a-clear-leave-policy", "2026-12-13", "Leave",
    "Writing a leave policy people understand",
    "A short, clear policy prevents most disagreements about time off. Here is what it should answer.",
    `
A leave policy works when an employee can read it once and know what to do.

## Questions it should answer

1. Which kinds of leave are there, and how many days of each?
2. How far ahead should planned leave be requested?
3. Who approves it, and how long can they take to reply?
4. What happens in an emergency?
5. Do unused days carry over to next year?

## Keep it current

Check the policy against the labour rules that apply to you at least once a year, and tell staff what changed.

> If managers answer the same question differently, the policy needs another sentence.
`),
  entry(
    "reducing-attendance-disputes", "2026-12-06", "Attendance",
    "How to reduce attendance disputes",
    "Disputes usually come from unclear rules or records nobody checked in time. Both can be fixed.",
    `
Arguments about attendance tend to surface on payday, when it is hardest to remember what happened.

## Write the rules down

State the office hours, the grace period for late arrival, and what counts as a half day.

## Let employees see their own record

People notice their own missing check-ins quickly. The sooner they can see them, the sooner they can be corrected.

## Correct within a week

Ask for corrections while memories are fresh, and record who approved each one.

## Apply the rules evenly

The same rule for every team is easier to defend than exceptions agreed in conversation.
`),
  entry(
    "signs-you-have-outgrown-spreadsheets", "2026-11-29", "HR Software",
    "Signs your team has outgrown HR spreadsheets",
    "Spreadsheets work well for a small team. These are the signs that it is time for an HR management system.",
    `
A spreadsheet is a sensible start. It becomes a problem when the business depends on one file that only one person understands.

## Common warning signs

- The same employee details are typed into several sheets
- Nobody is sure which copy is the latest
- Leave balances are worked out by hand when someone asks
- Preparing payroll takes days of chasing and checking
- Salary information is visible to people who should not see it

## What an HRMS changes

An HR management system keeps one record for each employee. Attendance, leave and payroll read from that record, so a change is made once.

## Before you move

Clean your data first. Remove duplicates, confirm joining dates and agree opening leave balances. A new system cannot correct records that were wrong when they went in.
`),
  entry(
    "choosing-biometric-attendance", "2026-11-22", "Attendance",
    "Choosing a biometric attendance device",
    "Fingerprint, face or card? What to ask before you buy, so the device suits how your people work.",
    `
The best device is the one your staff can use quickly at the busiest time of the morning.

## Match the method to the workplace

- **Fingerprint** is familiar, but can struggle with wet, dusty or worn fingers
- **Face recognition** needs no contact, and works best with steady lighting
- **Cards** are fast, but can be lent to a colleague

## Questions to ask the supplier

1. Does it keep recording if the internet or power drops?
2. Can its records be transferred to your HR software?
3. How many people can it store?
4. Who repairs it, and how long does that take?

## Protect the data

Biometric data is sensitive. Tell employees what is collected and why, limit who can access it, and remove it when someone leaves.
`),
  entry(
    "onboarding-first-week", "2026-11-15", "Onboarding",
    "A first-week onboarding plan for new employees",
    "A simple day-by-day plan that helps a new joiner feel prepared instead of lost.",
    `
A good first week is mostly preparation done before the person arrives.

## Before day one

Prepare the desk, accounts, ID card and attendance enrolment. Tell the team who is joining and when.

## Day one

Welcome them, show them around and introduce one person they can ask anything. Collect documents and bank details.

## Days two to four

Explain office hours, leave rules and how salary is paid. Give them a small, real task.

## Day five

Sit down for half an hour. Ask what was unclear, then fix it for the next person.
`),
  entry(
    "planning-shift-rosters", "2026-11-08", "Shifts",
    "Planning shift rosters that people can rely on",
    "Fair, early and visible rosters reduce last-minute swaps and missed shifts.",
    `
Staff can plan their lives around a roster only if it arrives early and rarely changes.

## Publish early

Share the roster at least a week ahead, in one place everyone can check.

## Spread the hard shifts

Rotate nights, weekends and holidays so the same people do not carry them every time.

## Allow rest

Leave enough time between shifts for proper sleep, and check the working-hour rules that apply to you.

## Set a swap rule

Decide who can approve a swap, and record it. An agreement made in a corridor is easy to forget when attendance is checked.
`),
  entry(
    "employee-self-service", "2026-11-01", "HR Software",
    "What employee self-service saves your HR team",
    "When staff can find their own leave balance and payslips, HR gets time back for people.",
    `
Many HR interruptions are simple questions: how much leave do I have, was my check-in recorded, can I have last month's payslip?

## What self-service usually covers

- Viewing attendance records
- Requesting leave and checking balances
- Downloading payslips
- Updating a phone number or address

## Making it work

Show people how to use it, and keep the information current. Staff stop checking a system that is out of date.

## Keep approval where it matters

Changes to bank details or salary should still be checked by a person before they take effect.
`),
  entry(
    "protecting-employee-data", "2026-10-25", "HR Software",
    "Keeping employee data safe",
    "HR records include identity, salary and bank details. A few habits protect most of it.",
    `
Every organisation that pays people holds information that could cause harm in the wrong hands.

## Give access by role

A manager may need to see attendance without seeing salary. Give each person only what their work requires.

## One account per person

Shared passwords make it impossible to tell who changed a record.

## Remove access quickly

Close accounts on the day someone leaves or changes role.

## Keep backups

Back up regularly, and test that a backup can actually be restored.
`),
];

export const newestPosts = [...blogPosts].sort((a, b) => b.publishAt.localeCompare(a.publishAt));
