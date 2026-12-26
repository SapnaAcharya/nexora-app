// Built-in website text. It is shown until the same block is saved in Admin > Website.
export const defaults = {
  "announcement": {
    "enabled": true,
    "text": "Want to see Nexora HRMS in action?",
    "linkText": "Request a demo",
    "href": "#demo",
    "startDate": "",
    "endDate": ""
  },
  "hero": {
    "badge": "HR software for Nepal",
    "words": [
      "Attendance",
      "Leave",
      "Payroll"
    ],
    "headline": "in one place",
    "text": "Nexora HRMS helps your team manage people, shifts and attendance terminals from any web browser."
  },
  "login": {
    "badge": "Nepal's leading HR platform",
    "title": "About Nexora HRMS",
    "paragraphs": [
      {
        "text": "Nexora HRMS is an innovative web-based time attendance software which provides stable communication for devices through LAN/WAN/Wi-Fi/GPRS/3G/4G. Users can access the software anywhere by web browser to remotely manage thousands of T&A terminals under complex networks (WLAN).",
        "highlights": [
          "LAN/WAN/Wi-Fi/GPRS/3G/4G",
          "web browser"
        ]
      },
      {
        "text": "With its user-friendly UI, managing timetables, shifting schedules, and generating attendance reports have become effortless. An Automatic Synchronization function keeps data between devices and server always in sync.",
        "highlights": [
          "timetables",
          "shifting schedules",
          "attendance reports",
          "Automatic Synchronization"
        ]
      },
      {
        "text": "It also features an optional Payroll Management solution that eliminates excessive workload in calculating employee hours and wages.",
        "highlights": [
          "Payroll Management",
          "hours and wages"
        ]
      }
    ]
  },
  "contacts": [
    {
      "title": "New Registration",
      "phones": [
        "9802265909",
        "9802265910"
      ]
    },
    {
      "title": "Support",
      "phones": [
        "9802265909",
        "9802265910"
      ]
    },
    {
      "title": "Renew / Billing",
      "phones": [
        "9802200113"
      ]
    }
  ],
  "modules": [
    {
      "name": "Attendance",
      "text": "See who is in, who is late and who is away.",
      "points": [
        "Daily and monthly views",
        "Manual corrections",
        "Terminal list by branch"
      ],
      "preview": [
        {
          "label": "Sample Employee A",
          "status": "Present"
        },
        {
          "label": "Sample Employee B",
          "status": "Late"
        },
        {
          "label": "Sample Employee C",
          "status": "Present"
        }
      ]
    },
    {
      "name": "Leave",
      "text": "Apply, approve and track balances.",
      "points": [
        "Leave types and balances",
        "Self-service requests",
        "Approval flow"
      ],
      "preview": [
        {
          "label": "Annual leave · 2 days",
          "status": "Pending"
        },
        {
          "label": "Sick leave · 1 day",
          "status": "Approved"
        },
        {
          "label": "Casual leave · 1 day",
          "status": "Approved"
        }
      ]
    },
    {
      "name": "Payroll",
      "text": "Turn attendance into payslips with less manual work.",
      "points": [
        "Salary structure",
        "Payslips",
        "Monthly summaries"
      ],
      "preview": [
        {
          "label": "Payslip · Sample Employee A",
          "status": "Paid"
        },
        {
          "label": "Payslip · Sample Employee B",
          "status": "Paid"
        },
        {
          "label": "Payslip · Sample Employee C",
          "status": "Pending"
        }
      ]
    },
    {
      "name": "Shifts",
      "text": "Plan timetables for every team and branch.",
      "points": [
        "Fixed and rotating shifts",
        "Weekly off days",
        "Branch timetables"
      ],
      "preview": [
        {
          "label": "General · 10:00–18:00",
          "status": "Active"
        },
        {
          "label": "Morning · 06:00–14:00",
          "status": "Active"
        },
        {
          "label": "Evening · 14:00–22:00",
          "status": "Scheduled"
        }
      ]
    }
  ],
  "plans": [
    {
      "name": "Starter",
      "audience": "Small teams",
      "monthly": "",
      "yearly": "",
      "featured": false,
      "items": [
        "Attendance",
        "Leave",
        "Basic reports"
      ]
    },
    {
      "name": "Business",
      "audience": "Growing companies",
      "monthly": "",
      "yearly": "",
      "featured": true,
      "items": [
        "Everything in Starter",
        "Shifts and branches",
        "Payroll"
      ]
    },
    {
      "name": "Enterprise",
      "audience": "Large organizations",
      "monthly": "",
      "yearly": "",
      "featured": false,
      "items": [
        "Everything in Business",
        "Multi-level approvals",
        "Priority support"
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which attendance devices can be used?",
      "answer": "Nexora HRMS is designed to work with terminals such as ZKTeco and Hikvision. Contact us to confirm your model."
    },
    {
      "question": "How do devices connect?",
      "answer": "Over LAN, WAN, Wi-Fi or mobile data."
    },
    {
      "question": "Do I need to install software?",
      "answer": "No. Nexora HRMS is web-based, so you use it from a browser."
    },
    {
      "question": "Is payroll included?",
      "answer": "Payroll management is an optional solution. Contact sales for details."
    },
    {
      "question": "Can I manage more than one branch?",
      "answer": "Yes. Branches can be managed from one place."
    },
    {
      "question": "How do I get support?",
      "answer": "Call 9802265909 or 9802265910."
    }
  ]
};

export type Content = typeof defaults;
export type ContentKey = keyof Content;

/** True when saved data still has the shape the pages expect. */
export function conforms(value: unknown, sample: unknown): boolean {
  if (Array.isArray(sample)) return Array.isArray(value) && value.every((v) => conforms(v, sample[0]));
  if (sample && typeof sample === "object") {
    return !!value && typeof value === "object" && Object.entries(sample).every(([k, s]) => conforms((value as Record<string, unknown>)[k], s));
  }
  return typeof value === typeof sample;
}
