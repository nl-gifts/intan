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
  password: "2024",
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
  //  videos  : video tải thẳng lên thư mục videos (mỗi file < 100MB)
  //  youtube : link YouTube (để chế độ "Không công khai")
  //  wish    : lời chúc viết (mỗi đoạn trong một cặp ngoặc kép)
  people: [
    { id: "friend1", name: "Friend 1", label: "Happy Birthday!",   sticker: "stickers/friend1.webp",
      videos: ["videos/friend1.mp4"], youtube: [], wish: [] },
    { id: "friend2", name: "Friend 2", label: "My Buddy!",         sticker: "stickers/friend2.webp",
      videos: [], youtube: [], wish: [] },
    { id: "friend3", name: "Friend 3", label: "You're the best",   sticker: "stickers/friend3.webp",
      videos: ["videos/friend3.mp4"], youtube: [], wish: [] },
    { id: "friend4", name: "Friend 4", label: "Our lovely sister", sticker: "stickers/friend4.webp",
      videos: [], youtube: [], wish: [] },
    { id: "friend5", name: "Friend 5", label: "Our Intan",         sticker: "stickers/friend5.webp",
      videos: [], youtube: [], wish: [] },
    { id: "friend6", name: "Friend 6", label: "Keep shining!",     sticker: "stickers/friend6.webp",
      videos: ["videos/friend6.mp4"], youtube: [], wish: [] },
    { id: "friend7", name: "Friend 7", label: "Proud of you",      sticker: "stickers/friend7.webp",
      videos: [], youtube: [], wish: [] },
    { id: "friend8", name: "Friend 8", label: "Stay amazing",      sticker: "stickers/friend8.webp",
      videos: [], youtube: [], wish: [] }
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
