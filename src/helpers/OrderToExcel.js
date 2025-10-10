import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
export const exportToExcel = (orders) => {
  if (!orders || orders.length === 0) return;
  const formatted = orders.map(o => ({
    ID: o.id,
    Total: o.total,
    Status: o.status,
    User_ID: o.customer_id || '-',
    Created_At: o.created_at ? new Date(o.created_at).toLocaleString() : '-'
  }));

  const ws = XLSX.utils.json_to_sheet(formatted);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Orders");

  const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
  saveAs(blob, `orders_${new Date().toISOString().slice(0, 10)}.xlsx`);
};
