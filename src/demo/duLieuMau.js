// SỐ GIẢ cho trang mẫu — thay bằng số thật của bạn. Tiền tính bằng đồng (đ).
export const KY = { nay: 'Hôm nay', truoc: 'hôm qua', khung: 'ngày 20:00 → 20:00' };


// Doanh số theo giờ (khung 20:00 hôm trước → 20:00): [giờ, doanh thu, số đơn]
export const THEO_GIO = [
  [20, 0, 0], [21, 0, 0], [22, 0, 0], [23, 0, 0], [0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [4, 0, 0], [5, 0, 0], [6, 0, 0],
  [7, 1_200_000, 3], [8, 29_700_000, 68], [9, 21_400_000, 47], [10, 15_800_000, 38], [11, 14_900_000, 33], [12, 9_100_000, 21],
  [13, 15_300_000, 35], [14, 16_200_000, 36], [15, 5_942_000, 8],
];

// Nhân viên: doanh thu (đã trừ chiết khấu), doanh số (trước chiết khấu), chiết khấu, đơn chốt, tổng đơn được giao — kỳ này + kỳ trước
const nv = (ten, dt, ck, don, tong, t) => ({
  id: ten, ten, dt, ds: dt + ck, ck, don, tong_don: tong, tl: tong ? don / tong * 100 : null,
  truoc: t && { dt: t[0], ds: t[0] + t[1], ck: t[1], don: t[2], tong_don: t[3], tl: t[3] ? t[2] / t[3] * 100 : null },
});
export const NHAN_VIEN = [
  nv('Nguyễn Thu Hà', 10_255_000, 385_000, 24, 66, [6_195_000, 175_000, 11, 45]),
  nv('Trần Minh Anh', 7_910_000, 490_000, 16, 26, [3_605_000, 70_000, 7, 19]),
  nv('Lê Hoàng Yến', 7_868_000, 147_000, 19, 39, [1_365_000, 0, 3, 14]),
  nv('Phạm Ngọc Lan', 7_567_000, 343_000, 17, 69, [7_665_000, 140_000, 19, 55]),
  nv('Vũ Thanh Tâm', 7_385_000, 210_000, 18, 65, [2_870_000, 0, 6, 35]),
  nv('Đỗ Quỳnh Như', 7_140_000, 945_000, 11, 19, [4_200_000, 525_000, 7, 17]),
  nv('Bùi Khánh Linh', 7_112_000, 210_000, 15, 41, [14_763_000, 462_000, 32, 66]),
  nv('Hoàng Bảo Ngọc', 5_838_000, 280_000, 12, 30, [7_525_000, 525_000, 13, 31]),
  nv('Ngô Gia Hân', 4_900_000, 98_000, 10, 33, [5_775_000, 140_000, 14, 30]),
  nv('Đặng Mai Phương', 3_570_000, 105_000, 9, 31, [2_100_000, 0, 5, 20]),
];

// Sản phẩm: doanh thu, số đơn, số lượng, chi phí quảng cáo — kỳ này + kỳ trước
const sp = (ten, dt, don, sl, qc, t) => ({
  id: ten, ten, dt, don, sl, qc, qcDt: dt ? qc / dt * 100 : null,
  truoc: t && { dt: t[0], don: t[1], sl: t[2], qc: t[3], qcDt: t[0] ? t[3] / t[0] * 100 : null },
});
export const SAN_PHAM = [
  sp('Trà thảo mộc', 30_849_000, 75, 94, 3_281_497, [32_100_000, 80, 101, 2_950_000]),
  sp('Kem dưỡng da', 20_692_000, 39, 53, 2_602_857, [19_400_000, 37, 50, 2_100_000]),
  sp('Gel giảm đau', 18_746_000, 44, 45, 4_273_474, [21_300_000, 49, 51, 3_600_000]),
  sp('Kẹo vitamin', 15_750_000, 32, 39, 2_203_089, [14_900_000, 31, 37, 1_950_000]),
  sp('Đèn ô tô', 12_635_000, 19, 19, 2_428_236, [10_200_000, 16, 16, 2_300_000]),
  sp('Nhỏ mắt', 9_870_000, 28, 33, 1_180_000, [11_300_000, 30, 35, 1_020_000]),
  sp('Đai gối', 8_400_000, 22, 22, 3_910_000, [7_100_000, 19, 19, 2_800_000]),
  sp('Sữa hạt', 7_600_000, 30, 61, 3_020_847, [8_900_000, 33, 66, 2_640_000]),
];

// ── Các tổng PHẢI khớp nhau (quy tắc của bộ): ô Doanh thu = tổng bảng sản phẩm = tổng bảng nhân viên ──
const cong = (ds, lay) => ds.reduce((t, x) => t + (lay(x) || 0), 0);
// Chia lại số của nhân viên theo tỷ lệ cho đúng tổng (tiền làm tròn nghìn, đơn làm tròn 1), phần dư dồn vào dòng lớn nhất
function chiaDung(ds, k, tong, buoc, lay = (x) => x, gan = (x, v) => { x[k] = v; }) {
  const goc = cong(ds, (x) => lay(x)[k]);
  let du = tong;
  ds.forEach((x) => { const v = Math.round(lay(x)[k] / goc * tong / buoc) * buoc; gan(x, v); du -= v; });
  const lon = ds.reduce((a, b) => (lay(b)[k] > lay(a)[k] ? b : a));
  gan(lon, lay(lon)[k] + du);
}
const tongDt = cong(SAN_PHAM, (x) => x.dt), tongDtTruoc = cong(SAN_PHAM, (x) => x.truoc.dt);
const tongDon = cong(SAN_PHAM, (x) => x.don), tongDonTruoc = cong(SAN_PHAM, (x) => x.truoc.don);
for (const x of NHAN_VIEN) for (const o of [x, x.truoc]) o._tyLe = o.tong_don ? o.don / o.tong_don : 0.3;   // giữ tỷ lệ chốt gốc
chiaDung(NHAN_VIEN, 'dt', tongDt, 1000);
chiaDung(NHAN_VIEN, 'don', tongDon, 1);
chiaDung(NHAN_VIEN, 'dt', tongDtTruoc, 1000, (x) => x.truoc, (x, v) => { x.truoc.dt = v; });
chiaDung(NHAN_VIEN, 'don', tongDonTruoc, 1, (x) => x.truoc, (x, v) => { x.truoc.don = v; });
for (const x of NHAN_VIEN) {
  for (const o of [x, x.truoc]) { o.ds = o.dt + o.ck; o.tong_don = Math.max(o.don, Math.round(o.don / o._tyLe)); delete o._tyLe; o.tl = o.tong_don ? o.don / o.tong_don * 100 : null; }
}

export const CHI_SO = {
  doanhThu: [tongDt, tongDtTruoc],                                                    // [kỳ này, kỳ trước] = tổng bảng sản phẩm
  chiPhiQc: [cong(SAN_PHAM, (x) => x.qc), cong(SAN_PHAM, (x) => x.truoc.qc)],
  soDon: [tongDon, tongDonTruoc],
  taiKhoanQc: [10, 11],
  tinNhan: [1_416, 1_079],
  soDienThoai: [1_013, 765],
  donChot: [tongDon, tongDonTruoc],
};
