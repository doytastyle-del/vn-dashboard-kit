// BẢNG SO SÁNH (vd bảng nhân viên, bảng sản phẩm): mỗi ô = số đầy đủ + dòng ▲/▼ so với kỳ trước.
// - Dòng tiêu đề + dòng tổng đứng yên khi cuộn dọc; cột tên đứng yên khi vuốt ngang (điện thoại)
// - Bấm tiêu đề cột để xếp (bấm lại để đảo chiều)
// - Số màu đen, KHÔNG in đậm trong thân bảng — chỉ dòng tổng in đậm; chỉ ▲/▼ có màu
// - Máy tính: bảng lấp khung (Khoi) và cuộn bên trong; điện thoại: cao tối đa 20rem, vuốt ngang được
//
// cot: [{ k, ten, dang(v) → chữ, xau?: tăng là xấu, diem?: tỷ lệ → so bằng điểm, goi_y?: chú thích khi rê chuột }]
// dong: [{ id, ten, [k]: số, truoc?: { [k]: số kỳ trước } }]   (truoc null/thiếu = không so; truoc = {} → "mới")
// tong / tongTruoc: số dòng tổng (không truyền → cộng các cột; cột tỷ lệ nên truyền vì không cộng được)
import React, { useMemo, useState } from 'react';
import { soSanh } from './BangDieuKhien';
import { MAU } from './mauSac';

const congCot = (dong, cot, lay = (x) => x) => Object.fromEntries(cot.filter((c) => !c.diem).map((c) => {
  let t = 0;
  for (const x of dong) { const v = lay(x)?.[c.k]; if (v === null) return [c.k, null]; t += v || 0; }
  return [c.k, t];
}));

export default function BangSoSanh({ cot, dong, tenCotDau = 'Tên', nhanTong, tong, tongTruoc, xepMacDinh, rongTen = 'max-w-[120px] min-[1600px]:max-w-[170px]' }) {
  const [xep, setXep] = useState({ k: xepMacDinh || cot[0]?.k, giam: true });
  const daXep = useMemo(() => [...dong].sort((a, b) => {
    const x = a[xep.k] ?? -Infinity, y = b[xep.k] ?? -Infinity;
    return xep.giam ? y - x : x - y;
  }), [dong, xep]);
  const coTruoc = dong.some((x) => x.truoc);
  const tongNay = tong || congCot(dong, cot);
  const tongCu = tongTruoc || (coTruoc ? congCot(dong.filter((x) => x.truoc), cot, (x) => x.truoc) : null);

  const SoSanh = ({ nay, truoc, c, dam = false }) => {
    if (truoc === undefined || truoc === null) return null;
    const s = soSanh(nay, truoc, { diem: !!c.diem, xau: !!c.xau });
    if (!s) return truoc === 0 && nay > 0 ? <div className="text-[10px] leading-tight" style={{ color: MAU.chuMo }}>mới</div> : null;
    return <div className={`text-[10px] leading-tight whitespace-nowrap ${dam ? 'font-semibold' : ''}`} style={{ color: s.mau }}>{s.mui} {s.chu}</div>;
  };
  const o = 'px-1 min-[1600px]:px-2 py-1 text-right tabular-nums whitespace-nowrap align-top';
  const thStyle = (dangXep) => ({ backgroundColor: MAU.bangTieuDe, color: dangXep ? MAU.bangDangXep : MAU.chuTieuDeBang, boxShadow: `inset 0 -1px 0 ${MAU.bangVienTieuDe}` });
  const tfStyle = { backgroundColor: MAU.bangTieuDe, boxShadow: `inset 0 1px 0 ${MAU.bangVienTieuDe}` };

  if (!dong.length) return <div className="h-40 lg:h-auto lg:flex-1 flex items-center justify-center text-xs" style={{ color: MAU.chuMo }}>Chưa có dữ liệu trong kỳ</div>;
  return (
    <div className="max-h-80 lg:max-h-none lg:flex-1 lg:min-h-0 overflow-auto rounded-xl" style={{ border: `1px solid ${MAU.vienNhat}` }}>
      <table className="w-full text-[12px] min-w-[460px] lg:min-w-0">
        <thead>
          <tr>
            <th className="sticky top-0 left-0 z-[3] text-left px-1 min-[1600px]:px-2 py-1 text-[11px] font-semibold" style={thStyle(false)}>{tenCotDau}</th>
            {cot.map((c) => (
              <th key={c.k} title={c.goi_y} onClick={() => setXep((x) => ({ k: c.k, giam: x.k === c.k ? !x.giam : true }))}
                className="sticky top-0 z-[2] text-right px-1 min-[1600px]:px-2 py-1 text-[11px] font-semibold whitespace-nowrap cursor-pointer select-none" style={thStyle(xep.k === c.k)}>
                {c.ten}{xep.k === c.k ? (xep.giam ? ' ↓' : ' ↑') : ''}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {daXep.map((x, i) => {
            const nen = i % 2 ? MAU.bangDongChan : '#ffffff';
            return (
              <tr key={x.id ?? x.ten} style={{ borderBottom: `1px solid ${MAU.boNgang}`, backgroundColor: nen }}>
                <td className={`sticky left-0 z-[1] px-1 min-[1600px]:px-2 py-1 align-top ${rongTen}`} style={{ backgroundColor: nen }} title={x.ten}>
                  <div className="truncate leading-tight" style={{ color: MAU.chu }}>{x.ten}</div>
                </td>
                {cot.map((c) => (
                  <td key={c.k} className={o}>
                    <div className="leading-tight" style={{ color: MAU.chu }}>{c.dang(x[c.k])}</div>
                    <SoSanh nay={x[c.k]} truoc={x.truoc ? (x.truoc[c.k] ?? (c.diem ? null : 0)) : null} c={c} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td className="sticky bottom-0 left-0 z-[3] px-1 min-[1600px]:px-2 py-1 align-top text-[11px] font-bold" style={{ ...tfStyle, color: MAU.bangDangXep }}>
              <div className="leading-tight whitespace-nowrap">{nhanTong || `Tổng ${dong.length}`}</div>
            </td>
            {cot.map((c) => (
              <td key={c.k} className={`sticky bottom-0 z-[2] font-bold ${o}`} style={tfStyle}>
                <div className="leading-tight" style={{ color: MAU.chu }}>{c.dang(tongNay[c.k])}</div>
                {tongCu && <SoSanh nay={tongNay[c.k]} truoc={tongCu[c.k] ?? null} c={c} dam />}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
