// Các khối dựng trang kiểu "bảng điều khiển" vừa 1 màn hình:
// Kpi (ô số có biểu tượng màu + so với kỳ trước), Khoi (khung có tiêu đề — trên máy tính cao bằng hàng, nội dung cuộn trong khung),
// OXuLy (ô nhỏ "cần xử lý"), DaiTyLe (dải tỷ lệ), NutChuyen (2 nút chuyển bảng cạnh nhau), soSanh (tính tăng / giảm).
import React from 'react';
import { MAU, KHOI_STYLE } from './mauSac';

export const card = KHOI_STYLE;

// So với kỳ trước: số → %; tỷ lệ → điểm (diem: true). xau = tăng là xấu (chi phí, huỷ). Trả { chu, mau, mui } hoặc null.
export function soSanh(nay, truoc, { diem = false, xau = false } = {}) {
  if (nay == null || truoc == null || !Number.isFinite(nay) || !Number.isFinite(truoc)) return null;
  let v, chu;
  if (diem) { v = nay - truoc; chu = `${Math.abs(v).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} điểm`; }
  else { if (!truoc) return null; v = (nay - truoc) / Math.abs(truoc) * 100; chu = `${Math.abs(v).toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%`; }
  if (Math.abs(v) < 0.05) return { chu: 'không đổi', mau: MAU.khongDoi, mui: '' };
  const tot = xau ? v < 0 : v > 0;
  return { chu, mau: tot ? MAU.tot : MAU.xau, mui: v > 0 ? '▲' : '▼' };
}

// Dòng "▲ 12% so với kỳ trước" — chữ "so với kỳ trước" chỉ hiện ở màn ≥ 1600px (đầu trang đã ghi kỳ so sánh)
export const DongSoSanh = ({ s, gon = false }) => (s ? (
  <span className="text-[11px] font-semibold whitespace-nowrap" style={{ color: s.mau }}>
    {s.mui} {s.chu}{!gon && <span className="font-normal hidden min-[1600px]:inline" style={{ color: MAU.chuMo }}> so với kỳ trước</span>}
  </span>
) : null);

// Ô số. noi = ô nổi (nền màu nhạt theo loại chỉ số) — dùng cho 1–2 ô quan trọng nhất mỗi hàng
export function Kpi({ icon: Icon, mau, nen, ten, gia_tri, phu, s, noi, canh_bao, title }) {
  return (
    <div className="rounded-2xl p-3 lg:[@media(max-height:860px)]:py-2 flex items-start gap-3 min-w-0 overflow-hidden" title={title}
      style={noi ? { ...card, backgroundColor: nen, borderColor: `${mau}55` } : card}>
      <span className="hidden md:flex w-10 h-10 rounded-xl items-center justify-center flex-shrink-0" style={{ backgroundColor: mau }}><Icon className="w-5 h-5 text-white" /></span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide flex items-center gap-1.5" style={{ color: MAU.chuPhu }}>
          <span className="md:hidden w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: mau }}><Icon className="w-3 h-3 text-white" /></span>
          <span className="md:truncate leading-tight">{ten}</span>
        </p>
        <p className="text-xl md:text-[22px] font-bold tabular-nums leading-tight" style={{ color: MAU.chu }}>{gia_tri}</p>
        {canh_bao && <p className="text-[11px] font-medium leading-snug" style={{ color: MAU.canhBao }}>{canh_bao}</p>}
        {phu && <p className="text-[11px] leading-snug" style={{ color: MAU.chuPhu }}>{phu}</p>}
        <DongSoSanh s={s} />
      </div>
    </div>
  );
}

// Khung có tiêu đề. phai = phần bên phải tiêu đề (ghi chú nhỏ, nút chuyển…)
export const Khoi = ({ ten, phai, children, className = '' }) => (
  <section className={`rounded-2xl p-3.5 min-w-0 lg:h-full lg:min-h-0 lg:overflow-hidden flex flex-col ${className}`} style={card}>
    <div className="flex items-center justify-between gap-x-2 gap-y-1.5 mb-2 flex-shrink-0 flex-wrap">
      <h2 className="text-[13px] font-bold uppercase tracking-wide min-w-0" style={{ color: MAU.chu }}>{ten}</h2>
      {phai}
    </div>
    {children}
  </section>
);

// 2+ nút chuyển bảng nằm cạnh nhau — nút đang chọn nền đen chữ trắng
export function NutChuyen({ ds, chon, onChon }) {
  return (
    <div className="flex rounded-lg overflow-hidden text-xs" style={{ border: `1px solid ${MAU.vien}` }}>
      {ds.map(({ ma, ten, icon: I }) => (
        <button key={ma} type="button" onClick={() => onChon(ma)} className="px-3 py-1.5 font-semibold flex items-center gap-1.5 whitespace-nowrap"
          style={chon === ma ? { backgroundColor: MAU.nutChon, color: '#fff' } : { color: MAU.nutThuong }}>
          {I && <I className="w-3.5 h-3.5" />}{ten}
        </button>
      ))}
    </div>
  );
}

// Ô nhỏ trong khung "Theo dõi & cần xử lý": biểu tượng màu + tên + số (+ dòng phụ). bao = tô cam (cần làm)
export function OXuLy({ icon: Icon, mau, ten, v, phu, bao }) {
  return (
    <div className="flex items-start gap-2.5 min-w-0">
      <span className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: mau }}><Icon className="w-4 h-4 xl:w-5 xl:h-5 text-white" /></span>
      <div className="min-w-0">
        <p className="text-[11px] xl:text-xs leading-tight" style={{ color: MAU.chuPhu }}>{ten}</p>
        <p className="text-base xl:text-lg font-bold tabular-nums whitespace-nowrap" style={{ color: bao ? MAU.canhBao : MAU.chu }}>{v}</p>
        {phu && <p className="text-[10px] tabular-nums" style={{ color: MAU.chuPhu }}>{phu}</p>}
      </div>
    </div>
  );
}

// Dải tỷ lệ: mỗi ô = biểu tượng tròn + tên + số + so với kỳ trước (gọn). do = tô đỏ biểu tượng (chỉ số đang xấu)
export function DaiTyLe({ ds }) {
  return (
    <div className={`rounded-2xl grid grid-cols-2 sm:grid-cols-3 ${ds.length >= 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-4'} lg:flex-shrink-0`} style={card}>
      {ds.map((x, i) => (
        <div key={x.ten} className="flex items-center gap-3 px-4 py-2.5" style={{ borderLeft: i ? `1px solid ${MAU.boNgang}` : 'none' }} title={x.title}>
          <span className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: x.do ? MAU.bangVienLo : MAU.boNgang }}>
            <x.icon className="w-4 h-4" style={{ color: x.do ? '#fff' : MAU.nutThuong }} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px]" style={{ color: MAU.chuPhu }}>{x.ten}</p>
            <p className="text-base font-bold tabular-nums leading-tight" style={{ color: MAU.chu }}>{x.gia_tri}</p>
            <DongSoSanh s={x.s} gon />
          </div>
        </div>
      ))}
    </div>
  );
}

// Thanh tỷ trọng mảnh dưới một dòng (vd sản phẩm chiếm 23% doanh thu)
export const ThanhTyTrong = ({ pt, mau = '#059669' }) => (
  <div className="h-1.5 rounded-full mt-1 overflow-hidden" style={{ backgroundColor: MAU.boNgang }}>
    <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(100, pt || 0))}%`, backgroundColor: mau }} />
  </div>
);

// KHUNG TRANG: máy tính (≥1024px) vừa đúng 1 màn — trang không cuộn, các hàng co theo chiều cao; điện thoại cuộn bình thường.
// Trừ 3rem = khoảng đệm trên + dưới của vùng nội dung (đổi theo layout của bạn).
export const KHUNG_TRANG = 'space-y-3 lg:space-y-0 lg:flex lg:flex-col lg:gap-3 lg:h-[calc(100dvh-3rem)] lg:min-h-[640px] w-full';
// Hàng co giãn lấp phần còn lại (thường là bảng lớn cuối trang)
export const HANG_CO_GIAN = 'lg:flex-1 lg:min-h-[150px]';
// Hàng biểu đồ gọn: cao theo màn nhưng có trần / sàn
export const HANG_BIEU_DO = 'lg:flex-shrink-0 lg:h-[clamp(165px,25vh,270px)]';
