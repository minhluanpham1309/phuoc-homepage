# Hướng dẫn cập nhật website TS. Trần Thanh Phước

Site viết bằng Astro, deploy trên Vercel. Mọi nội dung nằm trong thư mục `src/data/` (file YAML) và được
sửa qua trang quản trị **`/admin`**. Không có database: mỗi lần bấm Save, admin commit vào GitHub và
Vercel tự build lại trong khoảng 1 phút.

## 1. Đăng nhập trang admin

1. Mở `https://phuoc-homepage.vercel.app/admin/`.
2. Bấm **Sign In with Token**.
3. Tạo **Fine-grained personal access token** trên GitHub (Settings → Developer settings → Personal access tokens → Fine-grained):
   - *Repository access*: Only select repositories → `phuoc-homepage`.
   - *Permissions → Repository permissions → Contents*: **Read and write**.
4. Dán token vào ô đăng nhập. Trình duyệt sẽ nhớ token.

> Token tương đương mật khẩu ghi vào repo: không gửi cho ai.

## 2. Các mục trong admin

| Mục | Sửa gì | File |
|---|---|---|
| Hồ sơ cá nhân | tên, chức danh, ảnh chân dung, tiểu sử, hướng nghiên cứu, link Scholar/ORCID/DBLP, CV PDF | `src/data/profile.yml` |
| Bài báo | thêm/sửa/xoá, loại (quốc tế/hội nghị/trong nước), chỉ mục SCIE/Scopus, DOI, PDF, code, dữ liệu | `src/data/publications.yml` |
| Kho ngữ liệu / Dataset | tên, nhóm, link tải, bài cần trích dẫn | `src/data/datasets.yml` |
| Dự án | đề tài nghiên cứu và dự án ứng dụng | `src/data/projects.yml` |
| NCS & Học viên cao học | họ tên, bậc, trường, đề tài, đã bảo vệ hay đang thực hiện | `src/data/students.yml` |
| Hoạt động KHCN | ban chương trình, phản biện tạp chí/hội nghị, công tác quản lý | `src/data/service.yml` |
| Tin tức | ngày + nội dung | `src/data/news.yml` |
| CV học thuật | học vấn, công tác, đề tài, giải thưởng, phản biện | `src/data/cv.yml` |

## 3. Quy ước khi nhập bài báo

- **Tác giả liên hệ**: thêm dấu `*` ngay sau tên, ví dụ `Tam Khoi Tran, Phuoc Tran*`.
- **Tên in đậm**: trường *Tên in đậm* trong Hồ sơ đang là `Phuoc Tran|Trần Thanh Phước`; tên trong ô Tác giả phải viết giống hệt.
- **Chỉ mục**: ghi `SCIE`, `Scopus`, `ESCI`… cách nhau bởi dấu phẩy. Bảng *Table 1* đếm bài SCIE theo trường này.
- **Mã [J], [C], [N]** ở trang Publications được đánh tự động theo loại và năm.
- **BibTeX**: để trống thì nút BibTeX tự sinh từ tiêu đề, tác giả, nơi đăng, năm, DOI.
- Tick **Selected** để bài hiện ở trang chủ.

## 4. Chạy thử trên máy (không bắt buộc)

```bash
npm install
npm run dev      # mở http://localhost:4321
npm run build    # build thử, kết quả nằm trong dist/
```

## Song ngữ Anh – Việt

- Trên web có nút **EN | VI** ở thanh menu. Trình duyệt nhớ lựa chọn của người xem; lần đầu sẽ theo ngôn ngữ của trình duyệt.
- Trong /admin, các ô có chữ **(tiếng Việt)** là bản tiếng Việt (trường `_vi` trong file YAML). Để trống thì web hiện bản tiếng Anh.
- Tên bài báo, tên đề tài, tên luận văn/luận án, tên tạp chí/hội nghị giữ nguyên một bản, không cần dịch.
- Chữ cố định của giao diện (menu, tiêu đề mục, nút bấm) nằm trong `src/data/i18n.yml`, mỗi mục có `en` và `vi`.
