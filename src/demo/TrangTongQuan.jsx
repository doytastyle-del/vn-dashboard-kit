// TRANG MẪU "Tổng quan bán hàng" — vừa đúng 1 màn hình trên máy tính, điện thoại cuộn bình thường. Số giả ở duLieuMau.js.
import React, { useMemo, useState } from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import {
  DollarSign, CreditCard, Target, ShoppingCart, Wallet, MessageCircle, Phone, CheckCircle2, Percent, PieChart, Package, Palette, CalendarDays, RefreshCw,
} from 'lucide-react';
import { Kpi, Khoi, NutChuyen, ThanhTyTrong, soSanh, KHUNG_TRANG, HANG_CO_GIAN, HANG_BIEU_DO } from '../kit/BangDieuKhien';
import BangSoSanh from '../kit/BangSoSanh';
import { MAU, MUC, MAU_CHI_SO, MAU_BIEU_DO } from '../kit/mauSac';
import { tienDu, tienGon, so, phanTram } from '../kit/dinhDang';
import { KY, CHI_SO, THEO_GIO, NHAN_VIEN, SAN_PHAM } from './duLieuMau';
import BangMau from './BangMau';

const ss = ([nay, truoc], o) => soSanh(nay, truoc, o);
const tyLe = (a, b) => [a[0] / b[0] * 100, a[1] / b[1] * 100];
const mucQc = (v) => (v == null ? MUC.trong : v < 15 ? MUC.tot : v < 30 ? MUC.vua : MUC.kem);
const Nhan = ({ muc, children }) => <span className="inline-block px-1.5 rounded-full text-[11px] font-semibold leading-[18px]" style={{ backgroundColor: muc[0], color: muc[1] }}>{children}</span>;

export default function TrangTongQuan() {
  const [bang, setBang] = useState('sp');
  const C = CHI_SO;
  const qcDt = tyLe(C.chiPhiQc, C.doanhThu), cpd = [C.chiPhiQc[0] / C.soDon[0], C.chiPhiQc[1] / C.soDon[1]];
  const giaTin = [C.chiPhiQc[0] / C.tinNhan[0], C.chiPhiQc[1] / C.tinNhan[1]];
  const donSo = tyLe(C.donChot, C.soDienThoai), donTin = tyLe(C.donChot, C.tinNhan);

  const theoGio = THEO_GIO.map(([h, dt, don]) => ({ gio: `${h}h`, doanh_thu: dt, don }));
  const dinh = theoGio.reduce((a, b) => (b.doanh_thu > (a?.doanh_thu || 0) ? b : a), null);
  const tongSp = SAN_PHAM.reduce((t, x) => t + x.dt, 0);

  const cotNv = [
    { k: 'dt', ten: 'Doanh thu', dang: (v) => tienDu(v), goi_y: 'Đã trừ chiết khấu' },
    { k: 'ds', ten: 'Doanh số', dang: (v) => tienDu(v), goi_y: 'Trước chiết khấu' },
    { k: 'ck', ten: 'Chiết khấu', dang: (v) => tienDu(v), xau: true },
    { k: 'don', ten: 'Đơn chốt', dang: so },
    { k: 'tl', ten: 'Tỷ lệ chốt', dang: phanTram, diem: true, goi_y: 'Đơn chốt / tổng đơn được giao' },
  ];
  // Cột tỷ lệ không cộng được → tự tính dòng tổng
  const tongNv = useMemo(() => {
    const t = (lay) => NHAN_VIEN.reduce((a, x) => { const v = lay(x); return v ? { dt: a.dt + v.dt, ds: a.ds + v.ds, ck: a.ck + v.ck, don: a.don + v.don, tong_don: a.tong_don + v.tong_don } : a; }, { dt: 0, ds: 0, ck: 0, don: 0, tong_don: 0 });
    const nay = t((x) => x), truoc = t((x) => x.truoc);
    return [{ ...nay, tl: nay.don / nay.tong_don * 100 }, { ...truoc, tl: truoc.don / truoc.tong_don * 100 }];
  }, []);

  const cotSp = [
    { k: 'dt', ten: 'Doanh thu', dang: (v) => tienDu(v) },
    { k: 'don', ten: 'Đơn hàng', dang: so },
    { k: 'sl', ten: 'Số lượng', dang: so },
    { k: 'qc', ten: 'Chi phí QC', dang: (v) => tienDu(v), xau: true },
    { k: 'qcDt', ten: 'QC / Doanh thu', dang: (v) => <Nhan muc={mucQc(v)}>{phanTram(v)}</Nhan>, diem: true, xau: true, goi_y: 'Xanh < 15% · cam 15–30% · đỏ > 30%' },
  ];
  const tongSpNay = { dt: tongSp, don: SAN_PHAM.reduce((t, x) => t + x.don, 0), sl: SAN_PHAM.reduce((t, x) => t + x.sl, 0), qc: SAN_PHAM.reduce((t, x) => t + x.qc, 0) };
  tongSpNay.qcDt = tongSpNay.qc / tongSpNay.dt * 100;
  const tongSpCu = SAN_PHAM.reduce((t, x) => ({ dt: t.dt + x.truoc.dt, don: t.don + x.truoc.don, sl: t.sl + x.truoc.sl, qc: t.qc + x.truoc.qc }), { dt: 0, don: 0, sl: 0, qc: 0 });
  tongSpCu.qcDt = tongSpCu.qc / tongSpCu.dt * 100;

  return (
    <div className={KHUNG_TRANG}>
      {/* Đầu trang (dính khi cuộn trên điện thoại): tên + kỳ đang xem + kỳ so sánh · bộ lọc bên phải */}
      <div className="dau-dinh lg:flex-shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-xl font-bold flex items-center gap-2" style={{ color: MAU.chu }}><PieChart className="w-5 h-5" style={{ color: '#2563eb' }} /> Tổng quan bán hàng</h1>
            <p className="text-xs" style={{ color: MAU.chuPhu }}>Cả công ty · {KY.nay} · so với {KY.truoc} · {KY.khung} · <b>số giả để minh hoạ</b></p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="h-9 px-3 rounded-lg text-sm flex items-center gap-2 bg-white" style={{ border: `1px solid ${MAU.vien}`, color: MAU.chu }}><CalendarDays className="w-4 h-4" /> Hôm nay</button>
            <button type="button" className="h-9 w-9 rounded-lg flex items-center justify-center bg-white" style={{ border: `1px solid ${MAU.vien}`, color: MAU.chuPhu }} title="Tải lại"><RefreshCw className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Hàng 1: tiền */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 lg:flex-shrink-0">
        <Kpi icon={DollarSign} {...MAU_CHI_SO.doanhThu} noi ten="Doanh thu" gia_tri={tienGon(C.doanhThu[0])} phu="đã trừ chiết khấu" s={ss(C.doanhThu)} />
        <Kpi icon={CreditCard} {...MAU_CHI_SO.chiPhi} ten="Chi phí QC" gia_tri={tienGon(C.chiPhiQc[0])} phu="20h hôm trước → 20h" s={ss(C.chiPhiQc, { xau: true })} />
        <Kpi icon={Target} mau={MUC[qcDt[0] < 15 ? 'tot' : qcDt[0] < 30 ? 'vua' : 'kem'][1]} ten="QC / Doanh thu" gia_tri={phanTram(qcDt[0])} phu="tốt < 15%" s={ss(qcDt, { diem: true, xau: true })} />
        <Kpi icon={ShoppingCart} {...MAU_CHI_SO.donHang} ten="Số đơn hàng" gia_tri={so(C.soDon[0])} s={ss(C.soDon)} />
        <Kpi icon={Target} {...MAU_CHI_SO.giaMoiDon} ten="Chi phí / đơn" gia_tri={tienDu(cpd[0])} s={ss(cpd, { xau: true })} />
        <Kpi icon={Wallet} {...MAU_CHI_SO.taiKhoan} ten="Tài khoản QC" gia_tri={so(C.taiKhoanQc[0])} phu="đang chạy" s={ss(C.taiKhoanQc)} />
      </div>
      {/* Hàng 2: tin nhắn → số → đơn chốt */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 lg:flex-shrink-0">
        <Kpi icon={MessageCircle} {...MAU_CHI_SO.tinNhan} ten="Tin nhắn" gia_tri={so(C.tinNhan[0])} s={ss(C.tinNhan)} />
        <Kpi icon={MessageCircle} {...MAU_CHI_SO.taiKhoan} ten="Giá tin nhắn" gia_tri={tienDu(giaTin[0])} s={ss(giaTin, { xau: true })} />
        <Kpi icon={Phone} {...MAU_CHI_SO.donHang} noi ten="Số điện thoại" gia_tri={so(C.soDienThoai[0])} s={ss(C.soDienThoai)} />
        <Kpi icon={CheckCircle2} {...MAU_CHI_SO.doanhThu} noi ten="Đơn chốt" gia_tri={so(C.donChot[0])} s={ss(C.donChot)} />
        <Kpi icon={Percent} {...MAU_CHI_SO.chiPhi} ten="Đơn / số" gia_tri={phanTram(donSo[0])} s={ss(donSo, { diem: true })} />
        <Kpi icon={Percent} {...MAU_CHI_SO.tyLe} ten="Đơn / tin nhắn" gia_tri={phanTram(donTin[0])} s={ss(donTin, { diem: true })} />
      </div>

      {/* Hàng 3: biểu đồ gọn · bảng nhân viên (rộng hơn) · danh sách sản phẩm */}
      <div className={`grid lg:grid-cols-[1fr_1.75fr_1fr] gap-3 ${HANG_BIEU_DO}`}>
        <Khoi ten="Doanh số theo giờ" phai={<span className="text-[10px] hidden min-[1600px]:inline" style={{ color: MAU.chuMo }}>đơn chốt</span>}>
          <div className="text-[10px] flex items-center gap-3 -mt-1 mb-1 flex-shrink-0 flex-wrap" style={{ color: MAU.chuPhu }}>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: MAU_BIEU_DO.cot }} />Doanh thu</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5" style={{ backgroundColor: MAU_BIEU_DO.duong }} />Số đơn</span>
            {dinh && <span className="ml-auto hidden min-[1600px]:inline">Cao nhất: <b style={{ color: MAU.chu }}>{dinh.gio}</b> · {tienGon(dinh.doanh_thu)}</span>}
          </div>
          <div className="h-52 lg:h-auto lg:flex-1 lg:min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={theoGio} margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
                <CartesianGrid stroke={MAU_BIEU_DO.luoi} vertical={false} />
                <XAxis dataKey="gio" tick={{ fontSize: 10, fill: MAU_BIEU_DO.truc }} axisLine={false} tickLine={false} interval="preserveStartEnd" minTickGap={6} />
                <YAxis yAxisId="t" tickFormatter={(v) => (v >= 1e6 ? `${Math.round(v / 1e6)}tr` : v)} tick={{ fontSize: 10, fill: MAU_BIEU_DO.truc }} axisLine={false} tickLine={false} width={36} />
                <YAxis yAxisId="d" orientation="right" allowDecimals={false} tick={{ fontSize: 10, fill: MAU_BIEU_DO.truc }} axisLine={false} tickLine={false} width={26} />
                <Tooltip formatter={(v, n) => (n === 'Số đơn' ? so(v) : tienDu(v))} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar yAxisId="t" dataKey="doanh_thu" name="Doanh thu" fill={MAU_BIEU_DO.cot} radius={[3, 3, 0, 0]} maxBarSize={18} isAnimationActive={false} />
                <Line yAxisId="d" dataKey="don" name="Số đơn" stroke={MAU_BIEU_DO.duong} strokeWidth={2} dot={false} isAnimationActive={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Khoi>

        <Khoi ten="Nhân viên sale" phai={<span className="text-[10px]" style={{ color: MAU.chuMo }}>bấm tiêu đề để xếp</span>}>
          <BangSoSanh cot={cotNv} dong={NHAN_VIEN} tenCotDau="Nhân viên" nhanTong={`Tổng ${NHAN_VIEN.length} sale`} tong={tongNv[0]} tongTruoc={tongNv[1]} xepMacDinh="dt" />
        </Khoi>

        <Khoi ten="Doanh thu theo sản phẩm" phai={<span className="text-[10px]" style={{ color: MAU.chuMo }}>{SAN_PHAM.length} sản phẩm</span>}>
          <div className="space-y-2.5 max-h-80 lg:max-h-none lg:flex-1 lg:min-h-0 overflow-y-auto pr-1 -mr-1">
            {SAN_PHAM.map((x) => (
              <div key={x.ten}>
                <div className="flex items-baseline gap-2 text-xs">
                  <span className="truncate flex-1 min-w-0" style={{ color: MAU.chu }}>{x.ten}</span>
                  <span className="tabular-nums" style={{ color: MAU.chu }}>{tienGon(x.dt)}</span>
                  <span className="tabular-nums font-semibold w-11 text-right" style={{ color: MAU.chu }}>{phanTram(x.dt / tongSp * 100)}</span>
                </div>
                <ThanhTyTrong pt={x.dt / tongSp * 100} mau={MAU_BIEU_DO.cot} />
                <p className="text-[10px] mt-0.5 tabular-nums" style={{ color: MAU.chuPhu }}>
                  {so(x.don)} đơn · QC {tienGon(x.qc)} · QC/DT <b style={{ color: mucQc(x.qcDt)[1] }}>{phanTram(x.qcDt)}</b>
                </p>
              </div>
            ))}
          </div>
        </Khoi>
      </div>

      {/* Hàng 4: bảng lớn lấp phần còn lại của màn, 2 nút chuyển cạnh nhau */}
      <Khoi className={`lg:!h-auto ${HANG_CO_GIAN}`} ten={bang === 'sp' ? 'Tổng hợp sản phẩm' : 'Hệ màu của giao diện'}
        phai={<NutChuyen chon={bang} onChon={setBang} ds={[{ ma: 'sp', ten: 'Theo sản phẩm', icon: Package }, { ma: 'mau', ten: 'Bảng màu', icon: Palette }]} />}>
        {bang === 'sp'
          ? <BangSoSanh cot={cotSp} dong={SAN_PHAM} tenCotDau="Sản phẩm" nhanTong="Tổng cộng" tong={tongSpNay} tongTruoc={tongSpCu} xepMacDinh="dt" rongTen="max-w-[160px] min-[1600px]:max-w-[260px]" />
          : <BangMau />}
      </Khoi>
    </div>
  );
}
