// ============================================================
//  NỘI DUNG TRANG SINH NHẬT INTAN — chỉ cần sửa file này
//  Chỉ sửa chữ nằm giữa dấu ngoặc kép "...". Lưu xong chờ 1–2 phút
//  rồi tải lại trang web là thấy thay đổi.
// ============================================================
window.CONTENT = {
  name: "Intan",
  nickname: "Our inspiring girl",
  dateText: "02.12.2026",

  // Mật khẩu ở màn hình đầu (năm cả nhóm gặp nhau ở Hà Lan)
  password: "2025",
  passwordQuestion: "What year did we first meet in the beautiful Netherlands?",

  // Câu cảm ơn ở phần đầu trang
  thankYou: "Thank you for always being the one who brings us all together. Today, we have come together — for you.",

  // Ảnh trái tim: cứ tải ảnh vào thư mục "photos" trên GitHub là web tự hiện.
  // (Danh sách dưới đây chỉ dùng dự phòng khi web không đọc được thư mục.)
  // 4 ảnh nổi bật, luôn nằm ở 4 ô lớn của trái tim
  featuredPhotos: [
    "photos/moment05.jpg",
    "photos/moment40.jpg",
    "photos/moment39.jpg",
    "photos/moment26.jpg"
  ],

  photos: [
    "photos/moment01.jpg",
    "photos/moment02.jpg",
    "photos/moment03.jpg",
    "photos/moment04.jpg",
    "photos/moment05.jpg",
    "photos/moment06.jpg",
    "photos/moment07.jpg",
    "photos/moment08.jpg",
    "photos/moment09.jpg",
    "photos/moment10.jpg",
    "photos/moment11.jpg",
    "photos/moment12.jpg",
    "photos/moment13.jpg",
    "photos/moment14.jpg",
    "photos/moment15.jpg",
    "photos/moment16.jpg",
    "photos/moment17.jpg",
    "photos/moment18.jpg",
    "photos/moment19.jpg",
    "photos/moment20.jpg",
    "photos/moment21.jpg",
    "photos/moment22.jpg",
    "photos/moment23.jpg",
    "photos/moment24.jpg",
    "photos/moment25.jpg",
    "photos/moment26.jpg",
    "photos/moment27.jpg",
    "photos/moment28.jpg",
    "photos/moment29.jpg",
    "photos/moment30.jpg",
    "photos/moment31.jpg",
    "photos/moment32.jpg",
    "photos/moment33.jpg",
    "photos/moment34.jpg",
    "photos/moment35.jpg",
    "photos/moment36.jpg",
    "photos/moment37.jpg",
    "photos/moment38.jpg",
    "photos/moment39.jpg",
    "photos/moment40.jpg",
    "photos/moment41.jpg",
    "photos/moment42.jpg",
    "photos/moment43.jpg",
    "photos/moment44.jpg"
  ],

  // Mỗi người bạn = một sticker quanh bánh kem + một trang riêng.
  //  id      : tên ngắn, không dấu, không khoảng trắng (dùng làm link)
  //  name    : tên hiển thị
  //  label   : chữ trên nhãn sticker (đang để là tên)
  //  sticker : ảnh sticker (thư mục stickers)
  //  moreStickers: (không bắt buộc) thêm sticker trang trí trên trang riêng
  //  videos  : video tải thẳng lên thư mục videos (mỗi file < 100MB)
  //  youtube : link YouTube (để chế độ "Không công khai")
  //  wish    : lời chúc viết (mỗi đoạn trong một cặp ngoặc kép)
  people: [
    { id: "amber",   name: "Amber",   label: "Amber",   sticker: "stickers/amber.webp",
      videos: ["videos/amber.mp4"], youtube: [], wish: [] },
    { id: "dabin",   name: "Dabin",   label: "Dabin",         sticker: "stickers/dabin.webp",
      moreStickers: ["stickers/dabin-2.webp", "stickers/dabin-3.webp"],
      videos: ["videos/dabin.mp4"], youtube: [], wish: [] },
    { id: "dino",    name: "Dino",    label: "Dino",   sticker: "stickers/dino.webp",
      videos: ["videos/dino.mp4"], youtube: [], wish: [] },
    { id: "chika",   name: "Chika",   label: "Chika", sticker: "stickers/chika.webp",
      videos: [], youtube: [], wish: [] },
    { id: "sabrina", name: "Sabrina", label: "Sabrina",         sticker: "stickers/sabrina.webp",
      videos: ["videos/sabrina.mp4"], youtube: [], wish: [] },
    { id: "evelyn",  name: "Evelyn",  label: "Evelyn",     sticker: "stickers/evelyn.webp",
      videos: ["videos/evelyn.mp4"], youtube: [], wish: [] },
    { id: "sua",     name: "Sua",     label: "Sua",      sticker: "stickers/sua.webp",
      videos: ["videos/sua.mp4"], youtube: [], wish: [] }
  ],

  // Sổ lưu bút (Google Form + Google Sheet). Dán 2 link vào đây:
  //  prefilledLink: link "Get pre-filled link" của Google Form, điền sẵn
  //                 PAGE, ID, NAME, MESSAGE, REPLY vào 5 câu hỏi
  //  sheetLink    : link Google Sheet chứa câu trả lời (đã chia sẻ "Anyone with the link")
  guestbook: {
    prefilledLink: "",
    sheetLink: ""
  },

  // Câu hiện ở trang riêng của người chưa có video
  noVideoText: "We wanted our loving words to reach you in person. Afterwards, we will capture those moments and keep them right here.",

  repo: "nl-gifts/intan"
};
