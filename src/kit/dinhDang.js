// Định dạng số kiểu Việt Nam.
// Quy tắc: BẢNG hiện số đầy đủ kèm đơn vị (8,612,500đ) — ô số lớn phía trên được viết gọn (129,5 tr).

// Đầy đủ + đơn vị: 8,612,500đ (dấu phẩy ngăn nghìn như phần mềm bán hàng)
export const tienDu = (n, donVi = 'đ') => (n == null || !Number.isFinite(n) ? '—' : `${Math.round(n).toLocaleString('en-US')}${donVi}`);

// Gọn cho ô số lớn: 1,34 tỷ · 56,5 tr · 670.474 đ
export const tienGon = (n) => {
  if (n == null || !Number.isFinite(n)) return '—';
  const a = Math.abs(n), dau = n < 0 ? '−' : '';
  if (a >= 1e9) return `${dau}${(a / 1e9).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ`;
  if (a >= 1e6) return `${dau}${(a / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} tr`;
  return `${dau}${Math.round(a).toLocaleString('vi-VN')} đ`;
};

export const so = (n) => (n == null || !Number.isFinite(n) ? '—' : Math.round(n).toLocaleString('en-US'));
export const phanTram = (v) => (v == null || !Number.isFinite(v) ? '—' : `${v.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%`);
