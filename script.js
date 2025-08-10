// Bước 1: "Tìm" các phần tử HTML cần thiết
// Tìm cái nút bấm dựa vào ID của nó
const toggleButton = document.querySelector('#darkModeToggle');
// Tìm thẻ body để chúng ta có thể thay đổi màu nền của toàn trang
const body = document.querySelector('body');

// Bước 2: "Lắng nghe" sự kiện
// Bảo cho cái nút rằng: "Này, khi nào có người 'click' vào mày..."
toggleButton.addEventListener('click', () => {
    // "...thì hãy thực hiện hành động bên trong này."
    // Hành động: Thêm hoặc xóa class 'dark-mode' khỏi thẻ body.
    // .toggle() rất thông minh: nếu class đã có, nó sẽ xóa đi; nếu chưa có, nó sẽ thêm vào.
    body.classList.toggle('dark-mode');
});