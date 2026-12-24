# 🎄 Giáng Sinh An Lành, Trà My

Trang web tĩnh (HTML5, CSS3, Vanilla JavaScript thuần — không cần backend) mang chủ đề Giáng Sinh lãng mạn, tối ưu **Mobile-First** (khung hình dọc 390×844px, `100dvh`) dành riêng cho **Trà My**.

## ✨ Các tính năng nổi bật
- **Bầu trời đêm cực quang & Tuyết rơi đa lớp (Canvas):** Tuyết có chiều sâu, đổi hướng gió khi vuốt trái/phải hoặc nghiêng điện thoại (`DeviceOrientation`).
- **Vệt bụi phép thuật:** Chạm hoặc rê ngón tay tỏa ra sao vàng và trái tim lấp lánh.
- **Nhạc hộp Giáng Sinh (Web Audio API):** Tự tổng hợp giai điệu *We Wish You a Merry Christmas* không cần file MP3 ngoài, có nút quả cầu pha lê xoay để bật/tắt.
- **Kính phủ băng mở màn:** Lau sạch lớp sương tuyết bằng ngón tay (hoặc bấm nút mở khóa) để bung pháo hoa và lời chào.
- **Cây thông Noel tương tác:** Ngôi sao đỉnh cây tạo sóng ánh sáng & đổi màu đèn; 8 quả châu đung đưa theo vật lý chứa lời chúc riêng; chế độ tự trang trí cây thông.
- **Easter Egg:** Chạm vào xe tuần lộc ông già Noel bay ngang trời để thả mưa hộp quà và trái tim.
- **3 Hộp quà 3D:**
  1. **Lá thư tay 3D:** Phong bì mở ra kèm hiệu ứng chữ gõ dần (typewriter).
  2. **Thẻ cào điều ước (Scratch Card Canvas):** Cào lớp nhũ bạc để lộ voucher bí mật.
  3. **Bộ ảnh Polaroid:** Vuốt trái/phải để lật thẻ ảnh kỷ niệm.
- **Thả đèn trời:** Nhập điều ước và thả đèn lồng phát sáng bay lên bầu trời sao.

## 🛠️ Tùy biến nhanh trong 1 phút
Mở file `script.js` và chỉnh sửa đối tượng `const CONFIG = { ... }` ở ngay đầu file:
- `recipientName`: Tên người nhận (`'Trà My'`).
- `senderName`: Tên của bạn (mặc định `'Anh'`).
- `letterLines`: Nội dung lá thư tay trong Hộp quà 1.
- `ornamentMessages`: 8 lời chúc / lời khen trong 8 quả châu.
- `scratchVoucher`: Nội dung voucher bí mật trong Hộp quà 2.
- `polaroids`: Đường dẫn ảnh, chú thích và ngày kỷ niệm trong Hộp quà 3.

## 📸 Cách thay ảnh Polaroid thật
1. Chép 4 ảnh của hai bạn (tỉ lệ vuông hoặc dọc nhẹ sẽ đẹp nhất) vào thư mục `assets/`, ví dụ: `anh-1.jpg`, `anh-2.jpg`, `anh-3.jpg`, `anh-4.jpg`.
2. Trong `script.js`, sửa mảng `CONFIG.polaroids`:
   ```js
   polaroids: [
     { image: 'assets/anh-1.jpg', caption: 'Chú thích của bạn', date: '24 · 12 · 2026' },
     // ...
   ]
   ```
3. Commit và push lên nhánh `main` — GitHub Pages sẽ tự động cập nhật sau ~30 giây.

## 💻 Chạy thử trên máy
```bash
python3 -m http.server 8080
```
Sau đó mở `http://localhost:8080` trên trình duyệt (khuyến nghị bật chế độ Mobile 390×844px).
