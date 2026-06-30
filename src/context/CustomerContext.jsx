import { createContext, useContext, useMemo, useState } from "react";
import { initialCustomers } from "../data/mockData";
const CustomerContext = createContext(null),
  KEY = "credikhaata-customers";
export function CustomerProvider({ children }) {
  const [customers, setCustomers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(saved) ? saved : initialCustomers;
    } catch {
      return initialCustomers;
    }
  });
  const commit = (updater) =>
    setCustomers((previous) => {
      const next = updater(previous);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  const addCustomer = (data) =>
    commit((all) => [...all, { id: crypto.randomUUID(), ...data, loans: [] }]);
  const addLoan = (customerId, data) =>
    commit((all) =>
      all.map((c) =>
        c.id === customerId
          ? {
              ...c,
              loans: [
                ...c.loans,
                {
                  id: crypto.randomUUID(),
                  item: data.item,
                  amount: Number(data.amount),
                  dueDate: data.dueDate,
                  repayments: [],
                },
              ],
            }
          : c,
      ),
    );
  const addRepayment = (customerId, loanId, data) =>
    commit((all) =>
      all.map((c) =>
        c.id === customerId
          ? {
              ...c,
              loans: c.loans.map((l) =>
                l.id === loanId
                  ? {
                      ...l,
                      repayments: [
                        ...l.repayments,
                        {
                          id: crypto.randomUUID(),
                          amount: Number(data.amount),
                          date: data.date,
                        },
                      ],
                    }
                  : l,
              ),
            }
          : c,
      ),
    );
  return (
    <CustomerContext.Provider
      value={useMemo(
        () => ({ customers, addCustomer, addLoan, addRepayment }),
        [customers],
      )}
    >
      {children}
    </CustomerContext.Provider>
  );
}
export const useCustomers = () => useContext(CustomerContext);
