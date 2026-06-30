import { jsPDF } from 'jspdf';
import {
  currency,
  customerBalance,
  formatDate,
  loanBalance,
} from './loanUtils';
export function exportCustomerStatement(customer) {
  const doc = new jsPDF();
  doc.setFillColor(15, 157, 148);
  doc.rect(0, 0, 210, 32, 'F');
  doc.setTextColor(255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('CrediKhaata Statement', 16, 20);
  doc.setTextColor(31, 41, 55);
  doc.setFontSize(15);
  doc.text(customer.name, 16, 46);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`${customer.email}  |  ${customer.phone}`, 16, 53);
  doc.setFont('helvetica', 'bold');
  doc.text(
    `Outstanding Balance: ${currency(customerBalance(customer))}`,
    16,
    62
  );
  let y = 76;
  customer.loans.forEach((loan, i) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }
    doc.setFillColor(245, 246, 250);
    doc.roundedRect(14, y - 7, 182, 18, 3, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text(`${i + 1}. ${loan.item}`, 18, y);
    doc.setFont('helvetica', 'normal');
    doc.text(
      `Original: ${currency(loan.amount)}  |  Remaining: ${currency(loanBalance(loan))}  |  Due: ${formatDate(loan.dueDate)}`,
      18,
      y + 7
    );
    y += 20;
    loan.repayments.forEach((r) => {
      doc.text(
        `Repayment: ${currency(r.amount)} on ${formatDate(r.date)}`,
        22,
        y
      );
      y += 7;
    });
    y += 5;
  });
  doc.save(`${customer.name.replace(/\s+/g, '-').toLowerCase()}-statement.pdf`);
}
