document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById("overlay");
    const showBtn = document.getElementById("showOverlayBtn");
    const closeBtn = document.getElementById("closeOverlayBtn");
    
    // 切换遮罩层函数
    function toggleOverlay(show) {
        const isActive = overlay.classList.toggle("active", show);
        document.body.style.overflow = isActive ? "hidden" : "";
        
        if (isActive) {
            closeBtn.focus();
        }
    }
    
    // 事件监听
    showBtn.addEventListener("click", () => toggleOverlay(true));
    closeBtn.addEventListener("click", () => toggleOverlay(false));
    
    // 点击遮罩背景关闭
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            toggleOverlay(false);
        }
    });
    
    // 键盘导航支持
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.classList.contains("active")) {
            toggleOverlay(false);
        }
    });

    // 主题切换功能
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // 检查本地存储中的主题偏好
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
    } else {
        // 默认使用light-theme
        body.classList.add('light-theme');
    }
    
    // 主题切换功能
    themeToggle.addEventListener('click', function() {
        if (body.classList.contains('light-theme')) {
            // 切换到暗色主题
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        } else {
            // 切换到亮色主题
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light-theme');
        }
    });

    // 竹叶飘落效果
    const bambooLeafSVG = (color) => `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 50">
            <path d="M5,25 Q30,5 95,25 Q70,45 5,25 Z" fill="${color}" stroke="#2E7D32" stroke-width="0.5"/>
            <path d="M30,25 Q50,15 70,25" stroke="#1B5E20" stroke-width="0.3" fill="none"/>
        </svg>`;

    const leafColors = ['#3a5e3c', '#2e4d30', '#1b3c1f', '#2a5a2e', '#143d18'];

    function createLeaf() {
        const leaf = document.createElement('div');
        const size = 0.5 + Math.random() * 1.5;
        const duration = 8 + Math.random() * 12;
        const delay = Math.random() * 5;
        const direction = Math.random() > 0.5 ? 1 : -1;
        const color = leafColors[Math.floor(Math.random() * leafColors.length)];

        leaf.className = 'bamboo-leaf';
        leaf.style.cssText = `
            left: ${Math.random() * 100}vw;
            width: ${30 * size}px;
            height: ${15 * size}px;
            opacity: ${0.4 + Math.random() * 0.6};
            animation: fall ${duration}s ease-in ${delay}s forwards;
            --direction: ${direction};
            background-image: url('data:image/svg+xml;utf8,${encodeURIComponent(bambooLeafSVG(color))}');
            transform: rotate(${Math.random() * 360}deg);
        `;

        document.body.appendChild(leaf);
        leaf.addEventListener('animationend', () => leaf.remove());
    }

    // 初始化竹叶
    for(let i = 0; i < 15; i++) createLeaf();
    setInterval(() => Math.random() > 0.5 && createLeaf(), 1000);
});