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
  photos: [
    "photos/moment01.jpg",
    "photos/moment02.jpg",
    "photos/moment03.jpg",
    "photos/moment04.jpg"
  ],

  // Mỗi người bạn = một sticker quanh bánh kem + một trang riêng.
  //  id      : tên ngắn, không dấu, không khoảng trắng (dùng làm link)
  //  name    : tên hiển thị
  //  label   : chữ trên nhãn sticker
  //  sticker : ảnh sticker (thư mục stickers)
  //  moreStickers: (không bắt buộc) thêm sticker trang trí trên trang riêng
  //  videos  : video tải thẳng lên thư mục videos (mỗi file < 100MB)
  //  youtube : link YouTube (để chế độ "Không công khai")
  //  wish    : lời chúc viết (mỗi đoạn trong một cặp ngoặc kép)
  people: [
    { id: "amber",   name: "Amber",   label: "Happy Birthday!",   sticker: "stickers/amber.webp",
      videos: [], youtube: [], wish: [] },
    { id: "dabin",   name: "Dabin",   label: "My Buddy!",         sticker: "stickers/dabin.webp",
      moreStickers: ["stickers/dabin-2.webp", "stickers/dabin-3.webp"],
      videos: [], youtube: [], wish: [] },
    { id: "dino",    name: "Dino",    label: "You're the best",   sticker: "stickers/dino.webp",
      videos: ["videos/dino.mp4"], youtube: [], wish: [] },
    { id: "chika",   name: "Chika",   label: "Our lovely sister", sticker: "stickers/chika.webp",
      videos: [], youtube: [], wish: [] },
    { id: "sabrina", name: "Sabibi",  label: "Our Intan",         sticker: "stickers/sabrina.webp",
      videos: ["videos/sabrina.mp4"], youtube: [], wish: [] },
    { id: "evelyn",  name: "Evelyn",  label: "Keep shining!",     sticker: "stickers/evelyn.webp",
      videos: [], youtube: [], wish: [] },
    { id: "sua",     name: "Sua",     label: "Stay amazing",      sticker: "stickers/sua.webp",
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

  repo: "nl-gifts/intan"
};
