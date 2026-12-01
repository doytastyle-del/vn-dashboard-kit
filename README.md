# Bộ giao diện bảng điều khiển (dashboard) — vừa 1 màn hình, so với kỳ trước

Bộ khối giao diện **React + Tailwind** để làm trang báo cáo / bảng điều khiển kinh doanh kiểu Việt Nam: nhìn một màn là đủ số, số nào cũng có ▲/▼ so với kỳ trước, bảng dài thì cuộn bên trong khung, màu sắc chỉ dùng để **nhấn** chỗ cần xem.

Bộ này được rút ra từ một trang tổng quan bán hàng đang dùng thật, sau nhiều vòng góp ý của người dùng (các quy tắc ở dưới là những điều đã được sửa đi sửa lại). Số trong trang mẫu là **số giả**.

👉 **Xem thử:** https://doytastyle-del.github.io/vn-dashboard-kit/

![Máy tính](docs/anh-may-tinh.png)

| Điện thoại (390px) | Bảng vuốt ngang, cột tên đứng yên | Hệ màu |
|---|---|---|
| ![Điện thoại](docs/anh-dien-thoai.png) | ![Bảng trên điện thoại](docs/anh-dien-thoai-bang.png) | ![Bảng màu](docs/anh-bang-mau.png) |

---

## Chạy thử

```bash
npm install
npm run dev        # mở http://localhost:5173
npm run build      # bản tĩnh ở dist/ (đăng lên đâu cũng được)
```

## Có gì trong bộ

```
src/kit/                 ← chép thư mục này vào dự án của bạn
  mauSac.js              hệ màu: nền, chữ, tăng/giảm, bảng, nhãn mức, biểu tượng ô số, biểu đồ
  dinhDang.js            số kiểu VN: tienDu (8,612,500đ) · tienGon (129,5 tr) · so · phanTram
  BangDieuKhien.jsx      Kpi · Khoi · NutChuyen · OXuLy · DaiTyLe · ThanhTyTrong · soSanh · KHUNG_TRANG …
  BangSoSanh.jsx         bảng có ▲/▼ từng ô, xếp theo cột, tiêu đề + dòng tổng + cột tên đứng yên
src/demo/                trang mẫu "Tổng quan bán hàng" + số giả + trang hệ màu
skill/                   kỹ năng cho Claude (Claude Code / Claude.ai) làm giao diện theo đúng kiểu này
```

Cần: `react`, `tailwindcss` (v3), `lucide-react` (biểu tượng), `recharts` (biểu đồ — tuỳ chọn).

## Dùng nhanh

```jsx
import { Kpi, Khoi, soSanh, KHUNG_TRANG, HANG_BIEU_DO, HANG_CO_GIAN } from './kit/BangDieuKhien';
import BangSoSanh from './kit/BangSoSanh';
import { MAU_CHI_SO } from './kit/mauSac';
import { tienDu, tienGon, so, phanTram } from './kit/dinhDang';
import { DollarSign } from 'lucide-react';

<div className={KHUNG_TRANG}>                                  {/* máy tính: vừa đúng 1 màn */}
  <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 lg:flex-shrink-0">
    <Kpi icon={DollarSign} {...MAU_CHI_SO.doanhThu} noi ten="Doanh thu"
         gia_tri={tienGon(nay)} phu="đã trừ chiết khấu" s={soSanh(nay, truoc)} />
    {/* chi phí: tăng là xấu → { xau: true } · tỷ lệ: so bằng điểm → { diem: true } */}
  </div>

  <Khoi className={`lg:!h-auto ${HANG_CO_GIAN}`} ten="Nhân viên sale">   {/* bảng lấp phần còn lại, cuộn trong khung */}
    <BangSoSanh tenCotDau="Nhân viên" dong={dong} cot={[
      { k: 'dt', ten: 'Doanh thu', dang: tienDu },
      { k: 'ck', ten: 'Chiết khấu', dang: tienDu, xau: true },
      { k: 'don', ten: 'Đơn chốt', dang: so },
      { k: 'tl', ten: 'Tỷ lệ chốt', dang: phanTram, diem: true },
    ]} />
  </Khoi>
</div>
```

Mỗi dòng của `dong`: `{ id, ten, dt, ck, don, tl, truoc: { dt, ck, don, tl } }` — `truoc` là số kỳ trước (không có thì ô đó không hiện ▲/▼).
Cột tỷ lệ không cộng được → truyền `tong` / `tongTruoc` cho dòng tổng.

---

## Quy tắc giao diện (đã chốt qua nhiều lần sửa)

**Bố cục**
1. **Máy tính: vừa đúng 1 màn hình**, trang không cuộn. Đầu trang + ô số + hàng biểu đồ giữ cỡ; bảng lớn cuối trang lấp phần còn lại và **cuộn bên trong khung** (`KHUNG_TRANG`, `HANG_CO_GIAN`).
2. **Không để khoảng trống**: dùng hết bề ngang, các khối trong một hàng cao bằng nhau.
3. **Biểu đồ nhỏ gọn**: hàng biểu đồ cao `clamp(165px, 25vh, 270px)` (`HANG_BIEU_DO`) — số mới là chính.
4. Hàng có bảng ở giữa thì **cột giữa rộng hơn** (`lg:grid-cols-[1fr_1.75fr_1fr]`) để bảng đủ cột trên laptop 1366px.
5. Màn < 1600px: ẩn chữ phụ ("so với kỳ trước", "Cao nhất: …") để khối không bị xuống dòng, ép thấp biểu đồ.
6. Nhiều bảng chung một chỗ → **2 nút cạnh nhau** (`NutChuyen`), nút đang chọn nền đen; bảng hay xem nhất đặt trước.

**Bảng**
7. **Dòng tiêu đề và dòng tổng đứng yên** khi cuộn; **cột tên đứng yên** khi vuốt ngang (điện thoại).
8. **Số màu đen**, chỉ dòng ▲/▼ có màu. Không tô xanh cả con số (số xanh + mũi tên xanh rất rối mắt).
9. **Không in đậm trong thân bảng** — chỉ dòng tổng cuối in đậm.
10. **Hiện số đầy đủ kèm đơn vị** trong bảng: `8,612,500đ`, không viết "8,6 tr". Ô số lớn phía trên mới được viết gọn.
11. Bỏ cột / dòng phụ không cần (số thứ tự, dòng chú thích dưới tên) cho bảng gọn.
12. Muốn bảng "có điểm nhấn" thì **chỉ đổi màu** (tiêu đề nền tím nhạt, dòng xen kẽ, nhãn mức xanh/cam/đỏ, dòng lỗ viền đỏ) — không thêm ảnh đại diện, thanh phụ, chữ phụ.
13. Bấm tiêu đề cột để xếp.

**So sánh**
14. Mọi số đều có **▲/▼ so với kỳ trước** (cùng độ dài, liền trước); đầu trang ghi rõ đang so với kỳ nào.
15. Số tiền / số lượng so bằng **%**; **tỷ lệ so bằng điểm** (36,4% so với 24,3% là ▲12,1 điểm, không phải ▲50%).
16. **Chi phí tăng là xấu** (đỏ), doanh thu tăng là tốt (xanh) — truyền `{ xau: true }` cho chi phí, chiết khấu, huỷ.
17. Kỳ trước thiếu số thì **không hiện ▲/▼** — đừng so với số sai (dễ ra "▲ 400%" vô lý).

**Số liệu**
18. **Các tổng phải khớp nhau**: tổng bảng sản phẩm = tổng bảng nhân viên = ô Doanh thu phía trên. Lấy cùng một nguồn, **cùng một lần lấy** — lấy 2 lần cách nhau vài phút là lệch.
19. Ghi rõ khung thời gian của "ngày" (vd 20:00 hôm trước → 20:00) ngay đầu trang.

**Điện thoại (390px)**
20. Trang không tràn ngang; ô số 2 cột; bảng vuốt ngang trong khung, cao tối đa ~20rem.
21. Đầu trang (tên + bộ lọc) **dính trên cùng** khi cuộn.
22. Sửa giao diện thì **sửa cả bản điện thoại** và chụp màn 390px kiểm trước khi giao.

## Hệ màu

Mọi màu nằm ở `src/kit/mauSac.js` — đổi một chỗ là cả bộ đổi theo.

| Nhóm | Màu | Dùng cho |
|---|---|---|
| Nền | `#f5f6f8` · `#ffffff` · viền `#e5e7eb` | nền trang · nền khối · viền khối |
| Chữ | `#111827` · `#6b7280` · `#9ca3af` | chữ chính + **mọi con số** · dòng phụ · ghi chú, trục |
| Tăng / giảm | tốt `#16a34a` · xấu `#dc2626` · không đổi `#6b7280` | chỉ mũi tên + phần trăm |
| Cảnh báo | `#b45309` | ghi chú cần để ý |
| Bảng | tiêu đề + dòng tổng `#eef2ff` · vạch `#c7d2fe` · cột đang xếp `#3730a3` · dòng xen kẽ `#fcfcfd` · dòng lỗ `#fff7f7` + viền `#ef4444` | |
| Nhãn mức | tốt `#ecfdf5`/`#047857` · vừa `#fffbeb`/`#b45309` · kém `#fef2f2`/`#b91c1c` | viên thuốc màu cho chỉ số quan trọng (vd Chi phí QC / Doanh thu) |
| Ô số | doanh thu `#059669` · chi phí `#2563eb` · đơn `#7c3aed` · chi phí/đơn `#dc2626` · tài khoản `#0891b2` · tin nhắn `#0d9488` · tỷ lệ `#d97706` | biểu tượng; ô "nổi" dùng nền nhạt cùng màu |
| Biểu đồ | cột `#059669` · đường `#7c3aed` · lưới `#f3f4f6` · cơ cấu `#2563eb #f59e0b #8b5cf6 #059669 #db2777` | |
| Nút chuyển | đang chọn `#111827` chữ trắng · thường `#374151` | |

## Dùng với Claude

Thư mục `skill/dashboard-mot-man-hinh/` là một **kỹ năng (skill)**: chép vào `~/.claude/skills/` (Claude Code) hoặc tải lên mục Skills của Claude.ai, rồi nhờ Claude "làm trang tổng quan theo kiểu dashboard một màn hình" — Claude sẽ làm theo các quy tắc và hệ màu ở trên.

## Giấy phép

MIT — dùng, sửa, chia sẻ thoải mái.
