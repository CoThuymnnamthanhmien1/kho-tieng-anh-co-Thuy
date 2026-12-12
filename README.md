# Làm quen tiếng Anh cùng cô và trò – Lớp 4 tuổi B2

Ứng dụng web học tiếng Anh mầm non của MN Nam Thanh Miện 1 – Team cô Thúy.

## Mục tiêu phiên bản đầu

- Giao diện Sky Blue thân thiện với trẻ 4 tuổi.
- 11 chủ đề học tập theo danh sách của lớp.
- Khu vực Bé học, Phụ huynh và Quản trị nội dung mẫu.
- Từ vựng mẫu cho chủ đề Trường mầm non.
- Phát âm mẫu bằng chức năng đọc tiếng Anh có sẵn trên trình duyệt.
- Trò chơi chọn đáp án tương tác.
- Có thể thêm, sửa, xóa chủ đề trong bản xem trước trên cùng trình duyệt.

## Chạy thử trên máy tính

Yêu cầu Node.js phiên bản LTS.

1. Tải mã nguồn về máy hoặc mở bằng môi trường phát triển.
2. Chạy npm install.
3. Chạy npm run dev.
4. Mở địa chỉ localhost được Vite hiển thị.

## Build để triển khai

- Chạy npm run build.
- Thư mục kết quả là dist.
- Có thể kết nối repository này với Cloudflare Pages.
- Build command: npm run build
- Build output directory: dist

## Trạng thái và giới hạn hiện tại

Đây là phiên bản frontend khởi đầu. Nội dung chỉnh sửa hiện được lưu trong localStorage của trình duyệt đang sử dụng, chưa đồng bộ giữa các thiết bị.

Chưa tích hợp đăng nhập, cơ sở dữ liệu dùng chung, lưu kết quả học tập trên máy chủ hoặc phân quyền thực tế. Không nhập thông tin cá nhân, hình ảnh, giọng nói hay dữ liệu nhạy cảm của trẻ vào phiên bản này.

Trước khi sử dụng chính thức, cần triển khai backend, xác thực người dùng, chính sách phân quyền dữ liệu, sao lưu và rà soát yêu cầu bảo vệ dữ liệu trẻ em.

## Công nghệ

- React
- TypeScript
- Vite
- Lucide React
- Web Speech API (tùy khả năng hỗ trợ của trình duyệt)

## Chủ đề

1. Trường mầm non
2. Bản thân bé
3. Gia đình bé
4. Nghề nghiệp
5. Động vật
6. Thực vật
7. Giao thông
8. Tết
9. Hiện tượng tự nhiên
10. Quê hương, đất nước, Bác Hồ
11. Trường tiểu học
