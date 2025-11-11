document.addEventListener('DOMContentLoaded', function() {
    // ----------------------------------------------------
    // 1. CẤU HÌNH THÔNG TIN CHÍNH XÁC CỦA NGƯỜI NHẬN
    // ******* HÃY THAY ĐỔI 2 GIÁ TRỊ NÀY CHO ĐÚNG VỚI NGƯỜI ẤY! *******
    const CORRECT_NAME = "PHAM THI PHUONG"; // VIẾT HOA VÀ KHÔNG DẤU (VD: PHAM THI PHUONG)
    const CORRECT_DOB = "18/03/2005";    // ĐỊNH DẠNG DD/MM/YYYY (VD: 15/10/2002)
    // ----------------------------------------------------

    // Lấy các phần tử cần thiết
    const loginForm = document.getElementById('login-form');
    const loginScreen = document.getElementById('login-screen');
    const confessionContent = document.getElementById('confession-content');
    const errorMessage = document.getElementById('error-message');
    const heartRainContainer = document.getElementById('heart-rain');

    // Lấy các nút và tin nhắn phản hồi
    const yesButton = document.getElementById('yes-button');
    const noButton = document.getElementById('no-button');
    const responseMessage = document.getElementById('response-message');

    // Lấy các phần tử ảnh
    const initialImage = document.getElementById('initial-image');
    const gameImage = document.getElementById('game-image');
    const sleepyImage = document.getElementById('sleepy-image');

    // ----------------------------------------------------
    // 4. HÀM TẠO HIỆU ỨNG MƯA TIM
    // ----------------------------------------------------
    function createHeartRain() {
        const numHearts = 30; // Số lượng trái tim
        const screenWidth = window.innerWidth;

        for (let i = 0; i < numHearts; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');

            // Random vị trí, kích thước, và tốc độ
            const size = Math.random() * 20 + 10;
            const duration = Math.random() * 5 + 5;

            heart.style.width = `${size}px`;
            heart.style.height = `${size}px`;
            heart.style.left = `${Math.random() * screenWidth}px`;
            heart.style.animation = `fall ${duration}s linear infinite`;
            heart.style.animationDelay = `-${Math.random() * duration}s`;

            heartRainContainer.appendChild(heart);
        }
    }

    // ----------------------------------------------------
    // 2. LOGIC XỬ LÝ FORM ĐĂNG NHẬP (KIỂM TRA)
    // ----------------------------------------------------
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const nameInput = document.getElementById('name').value.trim();
        const dobInput = document.getElementById('dob').value.trim();

        // Chuẩn hóa tên (Viết hoa, không dấu)
        const normalizedName = nameInput
            .toUpperCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/Đ/g, "D")
            .replace(/[^A-Z0-9 ]/g, "")
            .replace(/\s+/g, ' ');

        if (normalizedName === CORRECT_NAME && dobInput === CORRECT_DOB) {
            // Đúng: Bắt đầu chuyển cảnh
            loginScreen.style.opacity = "0";

            setTimeout(() => {
                loginScreen.classList.add('hidden');
                confessionContent.classList.remove('hidden');
                document.body.style.display = 'flex';

                // Kích hoạt hiệu ứng tim
                createHeartRain();

            }, 500);

        } else {
            // Sai: Báo lỗi
            errorMessage.classList.remove('hidden');
        }
    });

    // ----------------------------------------------------
    // 3. LOGIC XỬ LÝ CÁC NÚT PHẢN HỒI
    // ----------------------------------------------------

    // Logic cho nút "Chưa buồn ngủ!" (YES - Chơi game)
    yesButton.addEventListener('click', function() {
        // Ẩn các nút
        yesButton.classList.add('hidden');
        if (noButton) noButton.classList.add('hidden');

        // Ẩn ảnh ban đầu, hiển thị ảnh game
        if (initialImage) initialImage.classList.add('hidden');
        if (sleepyImage) sleepyImage.classList.add('hidden'); // Đảm bảo ảnh kia bị ẩn
        if (gameImage) gameImage.classList.remove('hidden');

        // Hiển thị tin nhắn
        responseMessage.textContent = 'Khum cho ngủ, game đê, chờ hơi lâu ròi đó ❤️';
        responseMessage.classList.remove('hidden');

        // Đổi màu nền
        document.body.style.backgroundColor = '#fff9c4';
    });

    // Logic cho nút "Buồn ngủ rồi, bye!" (NO - Buồn ngủ)
    if (noButton) {
        noButton.addEventListener('click', function() {
            // Ẩn các nút
            yesButton.classList.add('hidden');
            noButton.classList.add('hidden');

            // Ẩn ảnh ban đầu, hiển thị ảnh buồn ngủ
            if (initialImage) initialImage.classList.add('hidden');
            if (gameImage) gameImage.classList.add('hidden'); // Đảm bảo ảnh kia bị ẩn
            if (sleepyImage) sleepyImage.classList.remove('hidden');

            // Hiển thị tin nhắn
            responseMessage.textContent = ' Chơi đê,năn nỉ đó';
            responseMessage.classList.remove('hidden');

            // Đổi màu nền (ví dụ: màu xanh nhạt)
            document.body.style.backgroundColor = '#e0f7fa';
        });
    }
});