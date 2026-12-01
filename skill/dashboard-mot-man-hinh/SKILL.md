---
name: dashboard-mot-man-hinh
description: Làm hoặc sửa giao diện trang báo cáo / bảng điều khiển (dashboard) kinh doanh kiểu Việt Nam — vừa 1 màn hình trên máy tính, ô số có ▲/▼ so với kỳ trước, bảng dính tiêu đề + dòng tổng, số màu đen và màu chỉ để nhấn, hiện số đầy đủ kèm đơn vị, bản điện thoại 390px. Dùng khi người dùng nhờ "làm trang tổng quan", "dashboard", "bảng điều khiển", "trang báo cáo", "bảng nhân viên / sản phẩm có so sánh", "làm giao diện cho dễ nhìn", "vừa màn hình", "đổi màu bảng cho có điểm nhấn".
---

# Dashboard một màn hình

Bộ khối mẫu (React + Tailwind) và hệ màu: https://github.com/doytastyle-del/vn-dashboard-kit — chép `src/kit/` vào dự án rồi dùng `Kpi`, `Khoi`, `BangSoSanh`, `NutChuyen`, `soSanh`, `KHUNG_TRANG`, `HANG_BIEU_DO`, `HANG_CO_GIAN`, `MAU`, `MUC`, `MAU_CHI_SO`. Dự án không dùng React thì vẫn làm theo đúng các quy tắc và mã màu dưới đây.

## Bố cục

- **Máy tính (≥1024px): vừa đúng 1 màn, trang không cuộn.** Khung trang `flex flex-col h-[calc(100dvh-<đệm>)]`: đầu trang, các hàng ô số, hàng biểu đồ để `flex-shrink-0`; bảng lớn cuối trang `flex-1 min-h-0` và **cuộn bên trong khung**.
- Không để khoảng trống: dùng hết bề ngang; các khối cùng hàng cao bằng nhau.
- Thứ tự thường dùng: đầu trang (tên + kỳ đang xem + "so với kỳ nào" + bộ lọc) → 1–2 hàng 6 ô số → hàng 3 khối (biểu đồ gọn · bảng so sánh · danh sách có thanh tỷ trọng) → bảng lớn có nút chuyển.
- Hàng biểu đồ **gọn**: cao `clamp(165px,25vh,270px)`. Số mới là chính, không để biểu đồ chiếm màn.
- Hàng có bảng ở giữa: cột giữa rộng hơn `grid-cols-[1fr_1.75fr_1fr]` để bảng đủ cột ở laptop 1366px.
- Màn < 1600px: ẩn chữ phụ (vd "so với kỳ trước", "Cao nhất …") để khối không xuống dòng.
- Nhiều bảng chung một chỗ: **2 nút cạnh nhau**, nút đang chọn nền đen chữ trắng; bảng hay xem nhất đặt trước, là mặc định.

## Bảng

- **Dòng tiêu đề và dòng tổng `sticky`** (tiêu đề top-0, tổng bottom-0); **cột tên `sticky left-0`** để vuốt ngang trên điện thoại.
- **Số màu đen `#111827`**; chỉ dòng ▲/▼ có màu. Không tô màu cả con số.
- **Không in đậm trong thân bảng**; chỉ dòng tổng in đậm.
- **Hiện số đầy đủ kèm đơn vị**: `8,612,500đ` (dấu phẩy ngăn nghìn). Không viết gọn "8,6 tr" trong bảng; ô số lớn phía trên mới viết gọn ("129,5 tr").
- Mỗi ô: số ở trên, dòng nhỏ `text-[10px]` "▲ 12,5%" ở dưới.
- Bỏ cột số thứ tự và dòng chú thích dưới tên nếu không cần.
- Muốn "có điểm nhấn" thì **chỉ đổi màu**: tiêu đề + dòng tổng nền `#eef2ff`, vạch `#c7d2fe`, dòng xen kẽ `#fcfcfd`, nhãn mức (viên thuốc) cho chỉ số quan trọng, dòng lỗ nền `#fff7f7` viền trái `#ef4444`. Không thêm ảnh đại diện, thanh phụ, chữ phụ khi người dùng chỉ nhờ đổi màu.
- Bấm tiêu đề cột để xếp; cột đang xếp chữ `#3730a3` kèm ↓/↑.

## So sánh với kỳ trước

- Kỳ trước = cùng độ dài, liền trước (hôm nay ↔ hôm qua, 7 ngày ↔ 7 ngày trước). Đầu trang ghi "so với dd/mm → dd/mm".
- Số tiền / số lượng: **%**. **Tỷ lệ: điểm** (36,4% vs 24,3% → ▲12,1 điểm).
- Tốt = xanh `#16a34a`, xấu = đỏ `#dc2626`, không đổi = xám. **Chi phí, chiết khấu, huỷ: tăng là xấu.**
- Kỳ trước thiếu số → **không hiện ▲/▼** (đừng so với số rỗng / số đã bị lấy lại sai — dễ ra "▲ 400%" vô lý). Số kỳ trước = 0 mà kỳ này > 0 → ghi "mới".

## Số liệu

- **Các tổng phải khớp**: tổng bảng = ô tổng phía trên. Lấy cùng nguồn, **cùng một lần gọi**; hai lần gọi cách nhau vài phút sẽ lệch và người dùng sẽ hỏi.
- Ghi rõ khung "ngày" nếu không phải 0h→24h (vd 20:00 hôm trước → 20:00).
- Doanh thu nói rõ đã / chưa trừ chiết khấu.

## Hệ màu

| | Mã |
|---|---|
| Nền trang / khối / viền | `#f5f6f8` / `#ffffff` / `#e5e7eb` |
| Chữ chính (mọi con số) / phụ / mờ | `#111827` / `#6b7280` / `#9ca3af` |
| Tốt / xấu / cảnh báo | `#16a34a` / `#dc2626` / `#b45309` |
| Bảng: tiêu đề + tổng / vạch / đang xếp / xen kẽ | `#eef2ff` / `#c7d2fe` / `#3730a3` / `#fcfcfd` |
| Nhãn mức tốt / vừa / kém (nền, chữ) | `#ecfdf5,#047857` / `#fffbeb,#b45309` / `#fef2f2,#b91c1c` |
| Biểu tượng ô số | doanh thu `#059669`, chi phí `#2563eb`, đơn `#7c3aed`, chi phí/đơn `#dc2626`, tài khoản `#0891b2`, tin nhắn `#0d9488`, tỷ lệ `#d97706` |
| Biểu đồ | cột `#059669`, đường `#7c3aed`, lưới `#f3f4f6`, cơ cấu `#2563eb #f59e0b #8b5cf6 #059669 #db2777` |

Ô số: biểu tượng vuông bo góc màu đặc, chữ tên IN HOA nhỏ xám, số to đậm đen, dòng phụ xám, dòng ▲/▼. 1–2 ô quan trọng nhất mỗi hàng là ô "nổi" (nền nhạt cùng màu biểu tượng).

## Điện thoại

- Kiểm ở **390px**: trang không tràn ngang (scrollWidth = innerWidth), ô số 2 cột, bảng vuốt ngang trong khung (cao tối đa ~20rem), đầu trang dính trên cùng.
- Sửa giao diện máy tính thì **sửa luôn bản điện thoại**.

## Trước khi giao

Chụp màn **1800×1000, 1366×768 và 390×844**, tự xem: vừa 1 màn chưa (scrollHeight = innerHeight), bảng có bị cắt cột không, có chỗ trống không, tổng có khớp ô trên không. Sửa xong mới báo.
