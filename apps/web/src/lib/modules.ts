import { CalendarCheck, GraduationCap, Target, UserPlus, Users, Wallet } from "lucide-react";

// The six product areas. The hero, the Features section and About Us all read this list.
export const modules = [
  { id: "hr", name: "HR Management", short: "HR", icon: Users, tone: "from-blue-600 to-blue-500",
    points: ["Centralized employee records", "Employee profiles and documentation", "Department and designation management", "Employee lifecycle management"] },
  { id: "payroll", name: "Payroll Management", short: "Payroll", icon: Wallet, tone: "from-violet-600 to-violet-500",
    points: ["Salary and payroll processing", "Allowances and deductions", "Payslip management", "Payroll reporting"] },
  { id: "attendance", name: "Attendance Management", short: "Attendance", icon: CalendarCheck, tone: "from-sky-600 to-blue-500",
    points: ["Real-time attendance monitoring", "Check-in and check-out tracking", "Shift and working-hour management", "Attendance reports", "ZKTeco and Hikvision device integration"] },
  { id: "appraisal", name: "Performance Appraisal", short: "Appraisal", icon: Target, tone: "from-indigo-600 to-violet-500",
    points: ["Employee performance evaluation", "Goal and KPI tracking", "Performance review management", "Appraisal reports"] },
  { id: "training", name: "Training and Resources", short: "Training", icon: GraduationCap, tone: "from-blue-700 to-indigo-500",
    points: ["Employee training management", "Learning and development tracking", "Training schedules", "Employee resource management"] },
  { id: "recruitment", name: "Recruitment and Onboarding", short: "Recruitment", icon: UserPlus, tone: "from-violet-700 to-indigo-500",
    points: ["Vacancy management", "Recruitment tracking", "Candidate information management", "Employee onboarding", "New employee documentation"] },
];
