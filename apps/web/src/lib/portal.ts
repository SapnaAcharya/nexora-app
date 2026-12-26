// Placeholder content for the UI design. Every name and number here is fictional.
import type { Point } from "@/components/ui/charts";

export type Stat = { label: string; value: string; note: string };
export type Section = {
  slug: string;
  title: string;
  description: string;
  view?: "attendance" | "settings" | "profile" | "notifications" | "tasks";
  stats?: Stat[];
  charts?: { title: string; kind: "bar" | "area" | "donut"; data: Point[] }[];
  table?: { title: string; columns: string[]; rows: string[][]; tabs?: string };
  action?: string;
};
export type Portal = { name: string; user: string; sections: Section[] };

const series = (labels: string[], values: number[]): Point[] => labels.map((label, i) => ({ label, value: values[i] }));
const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const stats = (...s: [string, string, string][]): Stat[] => s.map(([label, value, note]) => ({ label, value, note }));

const people = ["Sample Employee A", "Sample Employee B", "Sample Employee C", "Sample Employee D", "Sample Employee E", "Sample Employee F", "Sample Employee G", "Sample Employee H"];
const companies = ["Demo Traders", "Example Foods", "Sample Hospital", "Test Academy", "Mock Logistics", "Trial Cooperative", "Placeholder Hotel", "Dummy Industries"];
const depts = ["Administration", "Finance", "Operations", "Sales", "IT"];
const pick = (list: string[], i: number) => list[i % list.length];
const make = (names: string[], row: (name: string, i: number) => string[]) => names.map((n, i) => [n, ...row(n, i)]);

const customers = make(companies, (_, i) => [pick(["Starter", "Business", "Enterprise"], i), `${20 + i * 17}`, pick(["Active", "Active", "Trial", "Expired"], i)]);
const subscriptions = make(companies, (_, i) => [pick(["Starter", "Business", "Enterprise"], i), pick(["Monthly", "Yearly"], i), `2027-0${1 + (i % 8)}-15`, pick(["Active", "Due soon", "Active", "Expired"], i)]);
const invoices = make(companies.map((_, i) => `INV-SAMPLE-${1001 + i}`), (_, i) => [pick(companies, i), `NPR ${(i + 2) * 2500}`, `2026-12-${10 + i}`, pick(["Paid", "Pending", "Paid", "Overdue"], i)]);
const reports = [
  ["Monthly summary", "Summary", "2026-12-01", "Completed"],
  ["Renewal forecast", "Forecast", "2026-12-05", "Completed"],
  ["Usage by module", "Usage", "2026-12-12", "Scheduled"],
  ["Outstanding invoices", "Finance", "2026-12-20", "Pending"],
];
const reportTable = { title: "Saved reports", columns: ["Report", "Type", "Date", "Status"], rows: reports };
const settings: Section = { slug: "settings", title: "Settings", description: "Preferences for this workspace (demo only).", view: "settings" };

export const portals: Record<string, Portal> = {
  "super-admin": {
    name: "Super Admin",
    user: "Sample Super Admin",
    sections: [
      {
        slug: "", title: "Overview", description: "Platform at a glance.",
        stats: stats(["Customers", "48", "Sample figure"], ["Resellers", "6", "Sample figure"], ["Active plans", "41", "Sample figure"], ["Renewals due", "5", "Next 30 days"]),
        charts: [
          { title: "New customers", kind: "area", data: series(months, [3, 5, 4, 7, 6, 9]) },
          { title: "Plans", kind: "donut", data: series(["Starter", "Business", "Enterprise"], [22, 18, 8]) },
        ],
        table: { title: "Recent customers", columns: ["Company", "Plan", "Users", "Status"], rows: customers },
      },
      { slug: "customers", title: "Customers", description: "Companies using the platform.", action: "Add customer", table: { title: "All customers", columns: ["Company", "Plan", "Users", "Status"], rows: customers, tabs: "Status" } },
      { slug: "resellers", title: "Resellers", description: "Partners who sell and support.", action: "Add reseller", table: { title: "All resellers", columns: ["Reseller", "Region", "Customers", "Status"], rows: make(["Sample Partner A", "Sample Partner B", "Sample Partner C", "Sample Partner D"], (_, i) => [pick(["Kathmandu", "Pokhara", "Biratnagar", "Butwal"], i), `${4 + i * 3}`, pick(["Active", "Active", "Pending"], i)]) } },
      { slug: "subscriptions", title: "Subscriptions", description: "Plans and renewal dates.", action: "New subscription", table: { title: "Subscriptions", columns: ["Company", "Plan", "Cycle", "Renews", "Status"], rows: subscriptions, tabs: "Status" } },
      { slug: "billing", title: "Billing", description: "Invoices (no real payments).", action: "New invoice", stats: stats(["Invoiced", "NPR 90,000", "Sample figure"], ["Collected", "NPR 62,500", "Sample figure"], ["Outstanding", "NPR 27,500", "Sample figure"]), table: { title: "Invoices", columns: ["Invoice", "Company", "Amount", "Date", "Status"], rows: invoices, tabs: "Status" } },
      { slug: "reports", title: "Reports", description: "Platform reporting.", action: "New report", charts: [{ title: "Invoices per month", kind: "bar", data: series(months, [30, 34, 36, 41, 44, 48]) }], table: reportTable },
      settings,
    ],
  },
  company: {
    name: "Company Admin",
    user: "Sample HR Admin",
    sections: [
      {
        slug: "", title: "Overview", description: "Today in your company.",
        stats: stats(["Employees", "64", "Sample figure"], ["Present today", "52", "Sample figure"], ["On leave", "4", "Sample figure"], ["Late arrivals", "3", "Sample figure"]),
        charts: [
          { title: "Attendance this week", kind: "bar", data: series(days, [55, 58, 52, 57, 54, 49]) },
          { title: "Today", kind: "donut", data: series(["Present", "Absent", "On leave", "Late"], [52, 5, 4, 3]) },
        ],
        table: { title: "Today's check-ins", columns: ["Employee", "Department", "Check in", "Status"], rows: make(people, (_, i) => [pick(depts, i), i === 3 ? "-" : `09:${String(50 + i).slice(-2)}`, pick(["Present", "Present", "Late", "Absent"], i)]) },
      },
      { slug: "employees", title: "Employees", description: "Employee directory.", action: "Add employee", table: { title: "Directory", columns: ["Employee", "Department", "Position", "Branch", "Status"], rows: make(people, (_, i) => [pick(depts, i), pick(["Officer", "Assistant", "Manager", "Engineer"], i), pick(["Head Office", "Branch 2"], i), pick(["Active", "Active", "Active", "On leave"], i)]), tabs: "Status" } },
      { slug: "departments", title: "Departments", description: "Organize your teams.", action: "Add department", charts: [{ title: "Employees by department", kind: "bar", data: series(depts, [8, 10, 24, 14, 8]) }], table: { title: "Departments", columns: ["Department", "Head", "Employees", "Status"], rows: make(depts, (_, i) => [pick(people, i), `${8 + i * 3}`, "Active"]) } },
      { slug: "branches", title: "Branches", description: "Locations and their staff.", action: "Add branch", table: { title: "Branches", columns: ["Branch", "City", "Employees", "Status"], rows: make(["Head Office", "Branch 2", "Branch 3"], (_, i) => [pick(["Kathmandu", "Lalitpur", "Pokhara"], i), `${36 - i * 10}`, "Active"]) } },
      { slug: "attendance", title: "Attendance", description: "Daily records and monthly calendar.", view: "attendance", action: "Manual entry", table: { title: "Daily attendance", columns: ["Employee", "Check in", "Check out", "Hours", "Status"], rows: make(people, (_, i) => [`09:5${i}`, `18:0${i}`, "8h 10m", pick(["Present", "Late", "Present", "Present"], i)]), tabs: "Status" } },
      { slug: "devices", title: "Biometric Devices", description: "Terminal list (design only, not connected).", action: "Add device", table: { title: "Devices", columns: ["Device", "Brand", "Location", "Last sync", "Status"], rows: make(["Main Gate", "Reception", "Warehouse", "Branch 2 Door"], (_, i) => [pick(["ZKTeco", "Hikvision"], i), pick(["Head Office", "Branch 2"], i), `${i + 2} min ago`, pick(["Online", "Online", "Offline"], i)]) } },
      { slug: "shifts", title: "Shift Management", description: "Timetables and rosters.", action: "Add shift", table: { title: "Shifts", columns: ["Shift", "Start", "End", "Employees", "Status"], rows: [["General", "10:00", "18:00", "40", "Active"], ["Morning", "06:00", "14:00", "14", "Active"], ["Evening", "14:00", "22:00", "10", "Active"]] } },
      { slug: "leave", title: "Leave Management", description: "Requests and approvals.", action: "New request", stats: stats(["Pending", "3", "Awaiting approval"], ["Approved", "11", "This month"], ["On leave today", "4", "Sample figure"]), table: { title: "Leave requests", columns: ["Employee", "Type", "From", "Days", "Status"], rows: make(people, (_, i) => [pick(["Casual", "Sick", "Annual"], i), `2026-12-${20 + i}`, `${1 + (i % 3)}`, pick(["Pending", "Approved", "Approved", "Rejected"], i)]), tabs: "Status" } },
      { slug: "payroll", title: "Payroll", description: "Sample pay run (no calculations).", action: "New pay run", stats: stats(["Gross", "NPR 32,00,000", "Sample figure"], ["Deductions", "NPR 3,10,000", "Sample figure"], ["Net pay", "NPR 28,90,000", "Sample figure"]), charts: [{ title: "Net pay (NPR lakh)", kind: "area", data: series(months, [26, 27, 27, 28, 28, 29]) }], table: { title: "Payslips", columns: ["Employee", "Month", "Net pay", "Status"], rows: make(people, (_, i) => ["Dec 2026", `NPR ${35000 + i * 2500}`, pick(["Paid", "Pending"], i)]), tabs: "Status" } },
      { slug: "reports", title: "Reports", description: "Attendance and HR reports.", action: "New report", charts: [{ title: "Late arrivals", kind: "bar", data: series(months, [18, 14, 16, 11, 12, 9]) }], table: reportTable },
      { slug: "recruitment", title: "Recruitment", description: "Openings and candidates.", action: "Add opening", table: { title: "Candidates", columns: ["Candidate", "Position", "Applied", "Stage"], rows: make(["Sample Candidate A", "Sample Candidate B", "Sample Candidate C", "Sample Candidate D"], (_, i) => [pick(["Accountant", "Developer", "HR Officer"], i), `2026-12-0${i + 1}`, pick(["Screening", "Interview", "Pending", "Rejected"], i)]), tabs: "Stage" } },
      { slug: "training", title: "Training", description: "Sessions and participation.", action: "Add session", table: { title: "Sessions", columns: ["Session", "Date", "Participants", "Status"], rows: [["Induction", "2027-01-05", "8", "Scheduled"], ["Workplace safety", "2026-12-18", "22", "Completed"], ["Payroll basics", "2027-01-12", "5", "Scheduled"]] } },
      { slug: "performance", title: "Performance", description: "Reviews and ratings.", action: "Start review", charts: [{ title: "Ratings", kind: "bar", data: series(["1", "2", "3", "4", "5"], [1, 6, 24, 25, 8]) }], table: { title: "Reviews", columns: ["Employee", "Reviewer", "Rating", "Status"], rows: make(people, (_, i) => ["Sample Manager", `${3 + (i % 3)} / 5`, pick(["Completed", "In progress", "Pending"], i)]) } },
      settings,
    ],
  },
  employee: {
    name: "Employee",
    user: "Sample Employee A",
    sections: [
      { slug: "", title: "My Dashboard", description: "Your day and month.", stats: stats(["Days present", "19", "This month"], ["Leave balance", "12", "Days, sample"], ["Open tasks", "3", "Sample figure"], ["Avg. hours", "8h 05m", "Per day"]), charts: [{ title: "Hours this week", kind: "bar", data: series(days, [8, 8.5, 7.5, 8, 9, 4]) }, { title: "This month", kind: "donut", data: series(["Present", "Absent", "On leave"], [19, 1, 2]) }] },
      { slug: "attendance", title: "My Attendance", description: "Your check-ins.", view: "attendance", action: "Request correction", table: { title: "Recent days", columns: ["Date", "Check in", "Check out", "Status"], rows: Array.from({ length: 8 }, (_, i) => [`2026-12-${24 - i}`, `09:5${i}`, `18:0${i}`, pick(["Present", "Present", "Late"], i)]) } },
      { slug: "leave", title: "Leave Requests", description: "Apply and track leave.", action: "Apply for leave", stats: stats(["Annual", "8", "Days left"], ["Sick", "3", "Days left"], ["Casual", "1", "Days left"]), table: { title: "My requests", columns: ["Type", "From", "Days", "Status"], rows: [["Annual", "2027-01-14", "2", "Pending"], ["Sick", "2026-11-03", "1", "Approved"], ["Casual", "2026-10-10", "1", "Approved"]] } },
      { slug: "payslips", title: "Payslips", description: "Monthly payslips (sample).", table: { title: "Payslips", columns: ["Month", "Gross", "Net", "Status"], rows: ["Nov", "Oct", "Sep", "Aug"].map((m) => [`${m} 2026`, "NPR 42,000", "NPR 38,500", "Paid"]) } },
      { slug: "profile", title: "My Profile", description: "Your details.", view: "profile" },
      { slug: "tasks", title: "Tasks", description: "Things assigned to you.", view: "tasks" },
      { slug: "notifications", title: "Notifications", description: "Recent updates.", view: "notifications" },
    ],
  },
  reseller: {
    name: "Reseller",
    user: "Sample Partner A",
    sections: [
      { slug: "", title: "Overview", description: "Your customers and renewals.", stats: stats(["Customers", "12", "Sample figure"], ["Active", "10", "Sample figure"], ["Renewals due", "2", "Next 30 days"], ["Invoiced", "NPR 45,000", "This month"]), charts: [{ title: "Customers over time", kind: "area", data: series(months, [6, 7, 8, 10, 11, 12]) }, { title: "Plans", kind: "donut", data: series(["Starter", "Business", "Enterprise"], [6, 4, 2]) }] },
      { slug: "customers", title: "Customers", description: "Companies you manage.", action: "Add customer", table: { title: "Customers", columns: ["Company", "Plan", "Users", "Status"], rows: customers, tabs: "Status" } },
      { slug: "subscriptions", title: "Subscriptions", description: "Customer plans.", action: "New subscription", table: { title: "Subscriptions", columns: ["Company", "Plan", "Cycle", "Renews", "Status"], rows: subscriptions } },
      { slug: "renewals", title: "Renewals", description: "Upcoming and lapsed renewals.", action: "Send reminder", table: { title: "Renewals", columns: ["Company", "Plan", "Cycle", "Renews", "Status"], rows: subscriptions.filter((r) => r[4] !== "Active"), tabs: "Status" } },
      { slug: "billing", title: "Billing", description: "Invoices (no real payments).", action: "New invoice", table: { title: "Invoices", columns: ["Invoice", "Company", "Amount", "Date", "Status"], rows: invoices, tabs: "Status" } },
      { slug: "reports", title: "Reports", description: "Your performance.", action: "New report", charts: [{ title: "Renewals per month", kind: "bar", data: series(months, [1, 2, 1, 3, 2, 2]) }], table: reportTable },
      { slug: "profile", title: "Profile", description: "Partner details.", view: "profile" },
    ],
  },
};
