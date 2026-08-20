export const demoData = {
  student: {
    profile: { name: "Rahul Kumar", grade: "10th", section: "A", rollNo: "42" },
    attendance: { percentage: "91.2%", status: "Good", lastAbsent: "12 Oct 2025" },
    fees: { status: "Paid", nextDue: "15 Mar 2026", amount: "₹45,000", pending: "₹0" },
    exams: [
      { subject: "Mathematics", score: "88/100", grade: "A" },
      { subject: "Science", score: "92/100", grade: "A+" },
      { subject: "English", score: "78/100", grade: "B+" }
    ],
    schedule: "Today: Math (9 AM), Physics (10 AM), English (11 AM)"
  },
  parent: {
    profile: { name: "Mr. Sharma", relation: "Father" },
    children: [
      { name: "Rahul Kumar", grade: "10th A", attendance: "91.2%", alert: "None" },
      { name: "Priya Sharma", grade: "8th B", attendance: "94.5%", alert: "Fee Due Soon" }
    ],
    fees: { totalDue: "₹12,500", dueDate: "10 Feb 2026", lastPaid: "10 Jan 2026" },
    ptm: { nextMeeting: "05 Feb 2026", teacher: "Ms. Verma", time: "10:30 AM" }
  },
  teacher: {
    profile: { name: "Ms. Verma", subject: "Science", classTeacher: "10th A" },
    classes: [
      { name: "10th A Science", time: "09:00 AM", attendanceMarked: true },
      { name: "9th B Science", time: "11:00 AM", attendanceMarked: false },
      { name: "8th C Science", time: "01:00 PM", attendanceMarked: false }
    ],
    pendingGrading: 34,
    alerts: ["2 parents requested PTM", "Submit mid-term grades by Friday"]
  },
  principal: {
    profile: { name: "Dr. A.K. Singh", role: "Principal" },
    analytics: {
      overallAttendance: "92.4%",
      totalStudents: 1250,
      totalTeachers: 45,
      revenueCollection: "85%"
    },
    staff: { present: 42, absent: 3 },
    escalations: ["Parent complaint regarding bus route 4", "Maintenance required in Science Lab"]
  }
};
