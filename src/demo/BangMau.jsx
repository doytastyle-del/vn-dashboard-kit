// Trình bày hệ màu (src/kit/mauSac.js) — ô màu + mã + công dụng
import React from 'react';
import { MAU, MUC, MAU_CHI_SO, MAU_BIEU_DO } from '../kit/mauSac';

const CONG_DUNG = {
  nenTrang: 'Nền cả trang', nenKhoi: 'Nền khối / ô số', vien: 'Viền khối', vienNhat: 'Viền khung bảng', boNgang: 'Kẻ dòng, lưới biểu đồ',
  chu: 'Chữ chính + mọi con số', chuPhu: 'Dòng phụ, nhãn ô số', chuMo: 'Ghi chú, trục biểu đồ', chuTieuDeBang: 'Chữ tiêu đề bảng',
  tot: '▲▼ tốt', xau: '▲▼ xấu', khongDoi: 'Không đổi', canhBao: 'Cảnh báo / ghi chú cần để ý',
  bangTieuDe: 'Nền tiêu đề + dòng tổng', bangVienTieuDe: 'Vạch tiêu đề / dòng tổng', bangDangXep: 'Cột đang xếp, chữ "Tổng"',
  bangDongChan: 'Dòng xen kẽ', bangRePhim: 'Rê chuột', bangDongLo: 'Dòng lỗ', bangVienLo: 'Viền trái dòng lỗ',
  nutChon: 'Nút đang chọn', nutThuong: 'Nút thường',
};
const O = ({ mau, ten, ma, nhan }) => (
  <div className="flex items-center gap-2.5 min-w-0">
    <span className="w-9 h-9 rounded-lg flex-shrink-0" style={{ backgroundColor: mau, border: '1px solid #e5e7eb' }} />
    <div className="min-w-0 leading-tight">
      <p className="text-[12px] truncate" style={{ color: MAU.chu }}>{nhan || ten}</p>
      <p className="text-[10px] font-mono" style={{ color: MAU.chuMo }}>{ma || mau}{ten && nhan ? ` · ${ten}` : ''}</p>
    </div>
  </div>
);
const Nhom = ({ ten, children }) => (
  <div>
    <p className="text-[11px] font-semibold uppercase tracking-wide mb-2" style={{ color: MAU.chuPhu }}>{ten}</p>
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">{children}</div>
  </div>
);

export default function BangMau() {
  return (
    <div className="max-h-[60vh] lg:max-h-none lg:flex-1 lg:min-h-0 overflow-auto space-y-4 pr-1">
      <Nhom ten="Nền, chữ, tăng / giảm, bảng, nút">
        {Object.entries(MAU).map(([k, v]) => <O key={k} mau={v} ten={k} nhan={CONG_DUNG[k]} />)}
      </Nhom>
      <Nhom ten="Nhãn theo mức (nền / chữ)">
        {Object.entries(MUC).map(([k, [nen, chu]]) => (
          <div key={k} className="flex items-center gap-2.5">
            <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold" style={{ backgroundColor: nen, color: chu }}>{k === 'tot' ? '10,8%' : k === 'vua' ? '24,0%' : k === 'kem' ? '52,1%' : '—'}</span>
            <p className="text-[10px] font-mono" style={{ color: MAU.chuMo }}>{k} · {nen} / {chu}</p>
          </div>
        ))}
      </Nhom>
      <Nhom ten="Biểu tượng ô số theo loại chỉ số">
        {Object.entries(MAU_CHI_SO).map(([k, v]) => <O key={k} mau={v.mau} ten={`${k} · nền nổi ${v.nen}`} />)}
      </Nhom>
      <Nhom ten="Biểu đồ">
        <O mau={MAU_BIEU_DO.cot} ten="Cột doanh thu" />
        <O mau={MAU_BIEU_DO.duong} ten="Đường số đơn" />
        {MAU_BIEU_DO.coCau.map((m, i) => <O key={m} mau={m} ten={`Cơ cấu ${i + 1}`} />)}
      </Nhom>
    </div>
  );
}
