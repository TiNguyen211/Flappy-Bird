<h1> Flappy Bird </h1>

<h2> Giới thiệu </h2>

- Game 2D đơn giản viết bằng JavaScript.
- Người chơi điều khiển chim bay qua ống, không chạm ống.
- Mục tiêu: đạt điểm cao nhất.

<h2> Cách chơi </h2>

- Space: Bay lên
- Thả phím: Rơi xuống
- Play / Restart để bắt đầu hoặc chơi lại

<h2> Tính năng </h2>

- Trọng lực, va chạm, điểm số tự động
- Ống ngẫu nhiên, nền có hình background
- Hiển thị “Game Over” và nút Restart

<h2> Giải thích ngắn </h2>

- `updateGameArea()` cập nhật và vẽ game mỗi 20ms
- `accelerate(n)` điều chỉnh trọng lực để chim bay/rơi
- `Control.js` tách riêng phần điều khiển bàn phím
