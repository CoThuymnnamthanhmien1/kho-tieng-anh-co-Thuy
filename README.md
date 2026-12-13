# LÀM QUEN TIẾNG ANH CÙNG CÔ VÀ TRÒ
## Lớp 4 tuổi B2 – MN Nam Thanh Miện 1 – Team cô Thúy

Ứng dụng web học tiếng Anh mầm non với giao diện Sky Blue.

## Phiên bản hiện tại

- Trang chủ và 11 chủ đề theo đúng danh sách của lớp.
- Khu vực Bé học, Phụ huynh và Quản trị nội dung mẫu.
- Từ vựng minh họa cho chủ đề Trường mầm non.
- Phát âm tiếng Anh bằng Web Speech API của trình duyệt (tùy thiết bị và giọng đọc được cài đặt).
- Trò chơi chọn đáp án tương tác.
- Quản lý chủ đề mẫu bằng localStorage trên trình duyệt hiện tại.

## Chạy thử trên máy tính

Yêu cầu Node.js phiên bản LTS.

1. Tải hoặc clone repository.
2. Chạy `npm install`.
3. Chạy `npm run dev`.
4. Mở địa chỉ localhost do Vite hiển thị.

## Xuất bản GitHub Pages

Repository được cấu hình để xuất bản tại:

`https://cothuymnnamthanhmien1.github.io/kho-tieng-anh-co-Thuy/`

Workflow tự động nằm tại `.github/workflows/deploy.yml`.

Trong GitHub, mở **Settings → Pages** và chọn **Build and deployment → Source: GitHub Actions**. Sau đó workflow sẽ build và deploy khi có commit trên nhánh `main`, hoặc có thể chạy thủ công từ tab **Actions**.

Build command: `npm install && npm run build`  
Output directory: `dist`

## Kho tranh 3D cho 55 từ vựng

The 55 vocabulary illustrations are delivered as individual WebP files in 11 topic folders. Download the pack `Team_Co_Thuy_55_Tranh_3D.zip`, then upload it to `assets-upload/Team_Co_Thuy_55_Tranh_3D.zip` in GitHub. The Pages workflow automatically extracts the ZIP, validates all 55 images, builds the app, and publishes the site. Until the ZIP is uploaded, vocabulary cards show their emoji fallback.

## Kho học liệu hình ảnh và âm thanh

- `public/assets/illustrations.svg` contains 11 topic-cover symbols and 55 vocabulary flashcard illustrations.
- The application displays these illustrations in topic cards, topic detail headers, vocabulary cards, and the teacher's media-library overview.
- `public/assets/audio/manifest.json` indexes 55 vocabulary pronunciations and 33 phrase recordings.
- The app checks for an MP3 in the documented path first; if no MP3 is present, it uses browser SpeechSynthesis. The 88 MP3 files have not yet been generated or uploaded.
- Audio naming conventions and privacy/copyright notes are documented in `public/assets/audio/README.md`.

For teacher-managed shared uploads and replacements, connect a protected backend/storage service with teacher-only write access. Do not store children's personal information or recordings in the public asset folder.

## Song library and external video references

The song section now distinguishes original Team cô Thúy tracks from curated YouTube learning videos. Six topics without a finished original MP3 use an embedded YouTube player from the source channel: plants, transport, Vietnamese Tet, weather, Vietnam culture, and primary-school readiness. The app uses YouTube's privacy-enhanced embed domain and provides a direct YouTube fallback link. These are third-party videos; the app does not download or rehost them.

Five original Team cô Thúy songs have been generated in Suno. The app uses Suno's hosted player embed from each song's direct link, with a fallback link to the song page. This avoids spending download credits and does not publish the songs to the public Suno profile. Because the player is hosted by Suno, its availability depends on Suno's embed and sharing behaviour; test on mobile and desktop, and retain the fallback link.

The older synthetic MP3 pack and automatic video-render step are not used as the live song soundtrack because the teacher requested a better musical version. They remain archived as production material only. Do not deploy those older synthetic songs as the current music.

## Bản làm lại bài mẫu 01 – Hello, My School!

The approved revision brief is `public/assets/music/song-01-hello-my-school-v2-production-brief.md`. It uses the traditional public-domain Frère Jacques melody as a reference with a fresh arrangement, a natural female English (US) neural voice delivered rhythmically over the instrumental bed, bilingual lyrics, and a 12-scene storyboard. The new sample must pass the audio/visual synchronization checklist before replacing the existing live version. The brief is prepared; the new neural voice and final synchronized MP4 still need to be generated with a connected audio/video service.

## Bộ 11 bài hát của Team cô Thúy

Each topic includes original English lyrics, Vietnamese translations, movement suggestions and a local MP3 path in `src/data.ts`. Eleven MP3 tracks have now been generated locally with an offline English female-style synthetic voice (rhythmic sing-song/chant rather than a human singer) and original synthesized accompaniment. Download `Team_Co_Thuy_11_Bai_Hat_MP3.zip` from the conversation, then upload it to `assets-upload/`; GitHub Actions imports and validates all 11 tracks. The website player uses the local MP3 when available. See `public/assets/music/README.md` for the voice/production note.

## Kho bài hát theo 11 chủ đề

The **Bài hát** tab embeds available YouTube music videos inside each topic. Songs remain hosted by their original publishers; the app does not download or rehost copyrighted music. Non-YouTube cultural music resources open their source page. An original topic chant remains available as an optional supplementary activity.

## Bài hát gợi ý theo 11 chủ đề

Mỗi chủ đề có danh sách liên kết video tham khảo trong mục **Bài hát**. Các liên kết mở nội dung bên ngoài (chủ yếu YouTube); ứng dụng không lưu trữ hoặc phân phối lại tệp nhạc. Giáo viên/phụ huynh cần xem trước, đồng hành cùng trẻ và kiểm tra điều kiện sử dụng của từng video.

## PWA và dùng ngoại tuyến

Ứng dụng có web manifest và service worker để lưu bộ khung ứng dụng cùng các tài nguyên đã mở vào bộ nhớ đệm. Lần truy cập đầu cần có Internet; khả năng dùng ngoại tuyến phụ thuộc việc tài nguyên đã được tải và trình duyệt hỗ trợ service worker.

## Giới hạn quan trọng của phiên bản đầu

Đây mới là frontend thử nghiệm. Quản trị chủ đề lưu trong localStorage của trình duyệt đang dùng; thay đổi không đồng bộ giữa các thiết bị.

Chưa có tài khoản giáo viên/phụ huynh, cơ sở dữ liệu dùng chung, lưu kết quả trên máy chủ, xác thực quyền truy cập hoặc quản trị nội dung bảo mật. Không nhập dữ liệu nhận dạng, hình ảnh, giọng nói, sức khỏe hay thông tin riêng tư của trẻ vào phiên bản này.

Trước khi sử dụng chính thức trong trường, cần triển khai backend và xác thực, phân quyền theo lớp/phụ huynh, bảo vệ dữ liệu trẻ, sao lưu và rà soát các yêu cầu pháp lý có liên quan.

## Công nghệ

- React + TypeScript
- Vite
- Lucide React
- Web Speech API
- GitHub Actions + GitHub Pages
