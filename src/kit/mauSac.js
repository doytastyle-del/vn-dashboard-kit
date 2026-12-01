// HỆ MÀU của bộ giao diện — một chỗ duy nhất, mọi khối lấy màu từ đây.
// Nguyên tắc: nền sáng, chữ số màu ĐEN; màu chỉ để NHẤN (mũi tên tăng/giảm, nhãn mức, biểu tượng ô số, tiêu đề + dòng tổng của bảng).

export const MAU = {
  // Nền & khung
  nenTrang: '#f5f6f8',        // nền cả trang (đầu trang dính cũng dùng màu này)
  nenKhoi: '#ffffff',         // nền khối / ô số
  vien: '#e5e7eb',            // viền khối
  vienNhat: '#f1f5f9',        // viền khung bảng
  boNgang: '#f3f4f6',         // kẻ giữa các dòng bảng, lưới biểu đồ, nền thanh tỷ lệ

  // Chữ
  chu: '#111827',             // chữ chính + MỌI con số
  chuPhu: '#6b7280',          // dòng phụ, nhãn ô số
  chuMo: '#9ca3af',           // ghi chú, trục biểu đồ, số thứ tự
  chuTieuDeBang: '#475569',   // chữ dòng tiêu đề bảng

  // Tăng / giảm so với kỳ trước (chỉ mũi tên + phần trăm có màu, con số vẫn đen)
  tot: '#16a34a',             // tốt: doanh thu tăng, chi phí giảm
  xau: '#dc2626',             // xấu: doanh thu giảm, chi phí tăng
  khongDoi: '#6b7280',
  canhBao: '#b45309',         // dòng cảnh báo / ghi chú cần để ý

  // Bảng
  bangTieuDe: '#eef2ff',      // nền dòng tiêu đề + dòng tổng (tím nhạt)
  bangVienTieuDe: '#c7d2fe',  // vạch dưới tiêu đề / trên dòng tổng
  bangDangXep: '#3730a3',     // chữ cột đang xếp + chữ "Tổng"
  bangDongChan: '#fcfcfd',    // dòng xen kẽ
  bangRePhim: '#f5f7ff',      // rê chuột
  bangDongLo: '#fff7f7',      // dòng lỗ (vd chi phí > doanh thu) + viền trái đỏ
  bangVienLo: '#ef4444',

  // Nút chuyển bảng (2 nút cạnh nhau)
  nutChon: '#111827',         // nút đang chọn: nền đen chữ trắng
  nutThuong: '#374151',
};

// Nhãn theo mức (viên thuốc màu): [nền, chữ]
export const MUC = {
  tot: ['#ecfdf5', '#047857'],
  vua: ['#fffbeb', '#b45309'],
  kem: ['#fef2f2', '#b91c1c'],
  trong: ['#f3f4f6', '#9ca3af'],
};

// Màu biểu tượng ô số theo loại chỉ số (nen = nền khi ô được "nổi" — ô quan trọng nhất của hàng)
export const MAU_CHI_SO = {
  doanhThu: { mau: '#059669', nen: '#ecfdf5' },   // xanh lá
  chiPhi: { mau: '#2563eb', nen: '#eff6ff' },     // xanh dương
  donHang: { mau: '#7c3aed', nen: '#f5f3ff' },    // tím
  giaMoiDon: { mau: '#dc2626', nen: '#fef2f2' },  // đỏ (chi phí / đơn)
  taiKhoan: { mau: '#0891b2', nen: '#ecfeff' },   // xanh ngọc
  tinNhan: { mau: '#0d9488', nen: '#f0fdfa' },    // xanh mòng két
  tyLe: { mau: '#d97706', nen: '#fffbeb' },       // cam
};

// Biểu đồ
export const MAU_BIEU_DO = {
  cot: '#059669',             // cột doanh thu
  duong: '#7c3aed',           // đường số đơn
  luoi: '#f3f4f6',
  truc: '#9ca3af',
  coCau: ['#2563eb', '#f59e0b', '#8b5cf6', '#059669', '#db2777'],   // biểu đồ tròn / cơ cấu
};

// Viền + bóng chuẩn của khối
export const KHOI_STYLE = { backgroundColor: MAU.nenKhoi, border: `1px solid ${MAU.vien}`, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' };
