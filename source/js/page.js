// 花瓣SVG形状
const petalSVGs = [
    (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
        <path d="M15,5 Q20,0 25,5 Q30,15 20,20 Q10,15 15,5" 
              fill="${color}" stroke="rgba(0,0,0,0.1)" stroke-width="0.3"/>
    </svg>`,
    (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
        <path d="M10,5 L20,2 L30,5 L25,20 L15,20 Z" 
              fill="${color}" stroke="rgba(0,0,0,0.1)" stroke-width="0.3"/>
    </svg>`,
    (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
        <path d="M15,2 Q22,5 15,10 Q8,5 15,2" 
              fill="${color}" stroke="rgba(0,0,0,0.1)" stroke-width="0.3"/>
    </svg>`,
    (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
        <path d="M10,5 Q15,0 20,5 Q25,10 15,15 Q5,10 10,5" 
              fill="${color}" stroke="rgba(0,0,0,0.1)" stroke-width="0.3"/>
    </svg>`
];

const petalColors = [
    'rgba(210,146,146,0.7)', 'rgba(217,136,128,0.7)',
    'rgba(194,157,156,0.7)', 'rgba(183,144,142,0.7)',
    'rgba(226,176,172,0.6)', 'rgba(255,192,203,0.6)'
];

// 花瓣池管理
const petalPool = {
    columns: 8,
    rows: [],
    activePetals: 0,
    maxPetals: 30, // 最大花瓣数量
    init() {
        const colWidth = window.innerWidth / this.columns;
        this.rows = Array(this.columns).fill().map((_, i) => i * colWidth);
    },
    getRandomColumn() {
        if (this.rows.length === 0) this.init();
        const randomIndex = Math.floor(Math.random() * this.rows.length);
        return this.rows.splice(randomIndex, 1)[0];
    },
    incrementCount() {
        this.activePetals++;
    },
    decrementCount() {
        this.activePetals--;
    }
};

// 花瓣动画管理
const petalManager = {
    petals: [],
    addPetal() {
        if (petalPool.activePetals < petalPool.maxPetals) {
            createPetal();
            return true;
        }
        return false;
    },
    removePetal(petal) {
        const index = this.petals.indexOf(petal);
        if (index > -1) {
            this.petals.splice(index, 1);
            petalPool.decrementCount();
        }
    }
};

function createPetal() {
    const petal = document.createElement('div');
    const size = 12 + Math.random() * 18;
    const duration = 8 + Math.random() * 12;
    const delay = Math.random() * 3;
    const color = petalColors[Math.floor(Math.random() * petalColors.length)];
    const svgType = Math.floor(Math.random() * petalSVGs.length);
    const initialRotation = Math.random() * 360;
    
    // 加大斜飘参数
    const direction = Math.random() > 0.5 ? 1 : -1;
    const curveIntensity = 0.8 + Math.random() * 1.2;
    const horizontalDistance = 200 + Math.random() * 300;
    const rotationSpeed = 0.5 + Math.random() * 1;
    const swingFrequency = 2 + Math.random() * 3;
    const swingAmplitude = 5 + Math.random() * 10;
    
    // 起始位置
    const startX = petalPool.getRandomColumn();
    const startY = -size - Math.random() * 100;
    
    petal.className = 'falling-petal';
    petal.style.cssText = `
        position: fixed;
        left: ${startX}px;
        top: ${startY}px;
        width: ${size}px;
        height: ${size}px;
        opacity: ${0.5 + Math.random() * 0.5};
        background-image: url('data:image/svg+xml;utf8,${encodeURIComponent(petalSVGs[svgType](color))}');
        background-size: contain;
        background-repeat: no-repeat;
        pointer-events: none;
        z-index: 9999;
        transform: rotate(${initialRotation}deg);
        will-change: transform, left, top;
    `;

    document.body.appendChild(petal);
    petalPool.incrementCount();
    
    // 动画控制
    const startTime = Date.now();
    
    function animate() {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = Math.min(elapsed / duration, 1);
        
        if (progress >= 1) {
            petal.remove();
            petalManager.removePetal(petal);
            petalPool.init();
            return;
        }
        
        // 垂直下落
        const verticalProgress = customEase(progress);
        const currentY = startY + (window.innerHeight - startY + size) * verticalProgress;
        
        // 水平移动
        const horizontalProgress = bezierEase(progress, [0.17, 0.67, 0.83, 0.67]);
        const currentX = startX + direction * horizontalDistance * horizontalProgress * curveIntensity;
        
        // 旋转效果
        const rotation = initialRotation + rotationSpeed * 360 * progress;
        
        // 自然摆动
        const swing = Math.sin(progress * Math.PI * swingFrequency) * swingAmplitude;
        
        petal.style.left = `${currentX + swing}px`;
        petal.style.top = `${currentY}px`;
        petal.style.transform = `rotate(${rotation}deg)`;
        
        // 动态透明度
        if (progress > 0.85) {
            petal.style.opacity = `${0.7 * (1 - (progress - 0.85) / 0.15)}`;
        }
        
        requestAnimationFrame(animate);
    }
    
    // 自定义缓动函数
    function customEase(t) {
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }
    
    // 贝塞尔缓动
    function bezierEase(t, [p1, p2, p3, p4]) {
        const ct = 1 - t;
        return 3 * ct * ct * t * p1 + 3 * ct * t * t * p3 + t * t * t;
    }
    
    setTimeout(() => {
        petalManager.petals.push(petal);
        requestAnimationFrame(animate);
    }, delay * 1000);
}

// 初始化
petalPool.init();

// 初始批量创建花瓣
function initPetals() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => petalManager.addPetal(), i * 300);
    }
}

// 持续添加花瓣
function maintainPetals() {
    const checkInterval = setInterval(() => {
        if (petalPool.activePetals < 15) { // 如果少于15片，立即补充
            for (let i = 0; i < 5; i++) {
                setTimeout(() => petalManager.addPetal(), i * 200);
            }
        } else if (Math.random() > 0.5 && petalPool.activePetals < petalPool.maxPetals) {
            petalManager.addPetal();
        }
    }, 1000);
    
    return checkInterval;
}

// 启动
initPetals();
const maintainInterval = maintainPetals();

// 窗口大小变化时重置
window.addEventListener('resize', () => {
    petalPool.init();
    petalManager.petals.forEach(p => p.remove());
    petalManager.petals = [];
    petalPool.activePetals = 0;
    clearInterval(maintainInterval);
    initPetals();
    maintainPetals();
});