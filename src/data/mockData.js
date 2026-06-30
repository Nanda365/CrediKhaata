const daysFromNow = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};
export const initialCustomers = [
  {
    id: 'c1',
    name: 'Ravi Kumar',
    email: 'ravi.kumar@example.com',
    phone: '9876543210',
    loans: [
      {
        id: 'l1',
        item: 'Rice bag',
        amount: 5000,
        dueDate: daysFromNow(-18),
        repayments: [{ id: 'r1', amount: 1000, date: daysFromNow(-22) }],
      },
      {
        id: 'l2',
        item: 'Cooking oil',
        amount: 1200,
        dueDate: daysFromNow(12),
        repayments: [{ id: 'r2', amount: 700, date: daysFromNow(-3) }],
      },
    ],
  },
  {
    id: 'c2',
    name: 'Meena Tailors',
    email: 'meena@example.com',
    phone: '9988776655',
    loans: [
      {
        id: 'l3',
        item: 'Fabric bundle',
        amount: 8000,
        dueDate: daysFromNow(-8),
        repayments: [],
      },
      {
        id: 'l4',
        item: 'Thread set',
        amount: 2200,
        dueDate: daysFromNow(20),
        repayments: [{ id: 'r3', amount: 2200, date: daysFromNow(-2) }],
      },
    ],
  },
  {
    id: 'c3',
    name: 'Arjun Stores',
    email: 'arjun@example.com',
    phone: '9123456780',
    loans: [
      {
        id: 'l5',
        item: 'Grocery supplies',
        amount: 6500,
        dueDate: daysFromNow(7),
        repayments: [{ id: 'r4', amount: 2500, date: daysFromNow(-5) }],
      },
    ],
  },
  {
    id: 'c4',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '9000012345',
    loans: [
      {
        id: 'l6',
        item: 'Home appliances',
        amount: 4500,
        dueDate: daysFromNow(-25),
        repayments: [{ id: 'r5', amount: 4500, date: daysFromNow(-20) }],
      },
    ],
  },
];
