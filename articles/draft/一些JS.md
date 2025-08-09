# 方块频闪亮片
```js
// 花瓣飘落效果
const petalSVGs = [
    // 樱花花瓣
    (color) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M50,0 Q60,30 90,50 Q60,70 50,100 Q40,70 10,50 Q40,30 50,0 Z" 
              fill="${color}" 
              opacity="0.85"/>
    </svg>`,
    
    // 梅花花瓣
    (color) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M50,0 Q60,20 70,10 Q80,30 90,50 Q70,60 80,80 Q60,80 50,100 Q40,80 20,80 Q30,60 10,50 Q20,30 30,10 Q40,20 50,0 Z" 
              fill="${color}" 
              opacity="0.9"/>
    </svg>`,
    
    // 简单花瓣
    (color) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M50,0 Q70,30 100,50 Q70,70 50,100 Q30,70 0,50 Q30,30 50,0 Z" 
              fill="${color}" 
              opacity="0.8"/>
    </svg>`,
    
    // 心形花瓣
    (color) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M50,20 Q30,0 20,20 Q10,40 30,60 L50,80 L70,60 Q90,40 80,20 Q70,0 50,20 Z" 
              fill="${color}" 
              opacity="0.75"/>
    </svg>`
];

const petalColors = [
    // 粉色系
    '#FFB6C1', '#FF69B4', '#FF1493', '#DB7093', '#FFC0CB',
    // 红色系
    '#FF6347', '#FF4500', '#FF0000', '#DC143C', '#B22222',
    // 白色系
    '#FFF5EE', '#FFFAFA', '#F8F8FF', '#F5F5F5', '#FFFAF0',
    // 紫色系
    '#D8BFD8', '#DDA0DD', '#EE82EE', '#DA70D6', '#BA55D3'
];

function createPetal() {
    const petal = document.createElement('div');
    const size = 0.8 + Math.random() * 1.5;
    const duration = 12 + Math.random() * 18;
    const delay = Math.random() * 10;
    const direction = (Math.random() - 0.5) * 2;
    const swayAmount = 10 + Math.random() * 20;
    const rotationSpeed = 0.8 + Math.random() * 1.2;
    const initialRotation = Math.random() * 360;
    const petalType = Math.floor(Math.random() * petalSVGs.length);
    const color = petalColors[Math.floor(Math.random() * petalColors.length)];
    const startX = Math.random() * 100;
    const endX = startX + (direction * (15 + Math.random() * 40));
    const opacity = 0.4 + Math.random() * 0.6;
    const svgFunction = petalSVGs[petalType];
    
    petal.className = 'falling-petal';
    petal.style.cssText = `
        left: ${startX}vw;
        width: ${25 * size}px;
        height: ${25 * size}px;
        opacity: ${opacity};
        animation: 
            petal-fall ${duration}s ease-in-out ${delay}s forwards,
            petal-sway ${swayAmount / 5}s ease-in-out ${delay}s infinite alternate,
            petal-rotate ${rotationSpeed}s linear ${delay}s infinite;
        --direction: ${direction};
        --sway-amount: ${swayAmount}px;
        --start-x: ${startX}vw;
        --end-x: ${endX}vw;
        background-image: url('data:image/svg+xml;utf8,${encodeURIComponent(svgFunction(color))}');
        transform: rotate(${initialRotation}deg);
        filter: drop-shadow(0 0 2px rgba(0,0,0,0.1));
    `;

    document.body.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove());
}

// 添加花瓣动画样式
const petalStyle = document.createElement('style');
petalStyle.textContent = `
    @keyframes petal-fall {
        0% {
            transform: translateX(calc(var(--start-x) * 1px)) translateY(-100px) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: ${0.6 + Math.random() * 0.4};
        }
        90% {
            opacity: ${0.2 + Math.random() * 0.3};
        }
        100% {
            transform: translateX(calc(var(--end-x) * 1px)) translateY(100vh) rotate(${360 + Math.random() * 360}deg);
            opacity: 0;
        }
    }
    
    @keyframes petal-sway {
        0%, 100% {
            transform: translateX(calc(var(--sway-amount) * -1));
        }
        50% {
            transform: translateX(var(--sway-amount));
        }
    }
    
    @keyframes petal-rotate {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
    
    .falling-petal {
        position: fixed;
        top: 0;
        background-repeat: no-repeat;
        background-position: center;
        background-size: contain;
        z-index: 50;
        pointer-events: none;
        will-change: transform, opacity;
    }
`;
document.head.appendChild(petalStyle);

// 初始化花瓣
function initializePetals() {
    const count = 15 + Math.floor(Math.random() * 15);
    for(let i = 0; i < count; i++) {
        setTimeout(() => createPetal(), i * 200);
    }
}

// 随机生成花瓣
function startPetalGeneration() {
    const baseInterval = 500 + Math.random() * 1000;
    setInterval(() => {
        if (Math.random() > 0.2) { // 20%几率不生成新花瓣
            createPetal();
        }
    }, baseInterval);
}

// 启动效果
initializePetals();
startPetalGeneration();
```

🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲
# emoji花瓣飘落
```js
function createFallingPetals(options = {}) {
  // 默认配置
  const defaults = {
    count: 15,          // 花瓣数量
    speed: 5,           // 飘落速度 (1-10)
    swing: 2,           // 摇摆幅度 (1-5)
    size: 20,           // 花瓣大小 (px)
    colors: ['#ffb6c1', '#ff69b4', '#ff1493', '#db7093'], // 花瓣颜色
    types: ['🌸', '🍁', '❀', '✿', '❁'], // 花瓣类型 (可以使用emoji或字符)
    zIndex: 9999,       // CSS z-index
    opacity: 0.7,       // 花瓣透明度
    rotation: true      // 是否旋转
  };
  
  // 合并用户配置
  const config = {...defaults, ...options};
  
  // 创建花瓣容器
  const petalContainer = document.createElement('div');
  petalContainer.style.position = 'fixed';
  petalContainer.style.top = '0';
  petalContainer.style.left = '0';
  petalContainer.style.width = '100%';
  petalContainer.style.height = '100%';
  petalContainer.style.pointerEvents = 'none';
  petalContainer.style.zIndex = config.zIndex;
  petalContainer.style.overflow = 'hidden';
  document.body.appendChild(petalContainer);
  
  // 创建花瓣
  for (let i = 0; i < config.count; i++) {
    createPetal(petalContainer, config);
  }
  
  // 窗口大小改变时调整花瓣位置
  window.addEventListener('resize', () => {
    const petals = petalContainer.querySelectorAll('.petal');
    petals.forEach(petal => {
      if (parseFloat(petal.style.left) > window.innerWidth) {
        petal.style.left = Math.random() * window.innerWidth + 'px';
      }
    });
  });
}

function createPetal(container, config) {
  const petal = document.createElement('div');
  petal.className = 'petal';
  
  // 随机选择花瓣类型和颜色
  const type = config.types[Math.floor(Math.random() * config.types.length)];
  const color = config.colors[Math.floor(Math.random() * config.colors.length)];
  
  // 设置花瓣样式
  petal.innerHTML = type;
  petal.style.position = 'absolute';
  petal.style.fontSize = (config.size + Math.random() * 10) + 'px';
  petal.style.color = color;
  petal.style.opacity = config.opacity;
  petal.style.userSelect = 'none';
  petal.style.willChange = 'transform, top, left';
  
  // 初始位置
  const startLeft = Math.random() * window.innerWidth;
  const startTop = -50 - Math.random() * 100;
  
  petal.style.left = startLeft + 'px';
  petal.style.top = startTop + 'px';
  
  container.appendChild(petal);
  
  // 动画参数
  const duration = 10 + Math.random() * 20 / config.speed;
  const swingRange = config.swing * 50;
  let swingDirection = Math.random() > 0.5 ? 1 : -1;
  
  // 动画
  let startTime = null;
  let rotation = 0;
  
  function animate(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsedTime = (currentTime - startTime) / 1000;
    const progress = elapsedTime / duration;
    
    if (progress > 1) {
      // 重置花瓣位置
      petal.style.top = -50 - Math.random() * 100 + 'px';
      petal.style.left = Math.random() * window.innerWidth + 'px';
      startTime = null;
      swingDirection = Math.random() > 0.5 ? 1 : -1;
      requestAnimationFrame(animate);
      return;
    }
    
    // 下落位置
    const newTop = startTop + progress * (window.innerHeight + 100);
    petal.style.top = newTop + 'px';
    
    // 摇摆效果
    const swing = swingDirection * swingRange * Math.sin(progress * Math.PI * 2);
    petal.style.left = (startLeft + swing) + 'px';
    
    // 旋转效果
    if (config.rotation) {
      rotation += 2;
      petal.style.transform = `rotate(${rotation}deg)`;
    }
    
    requestAnimationFrame(animate);
  }
  
  requestAnimationFrame(animate);
}

// 使用示例
createFallingPetals({
  count: 20,
  speed: 3,
  swing: 3,
  size: 25,
  colors: ['#ffb6c1', '#ff69b4', '#ffc0cb', '#ff9999'],
  types: ['🌸', '🌸', '❀', '✿', '❁']
});
```


🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲🪲

# svg随机花瓣飘落
```js
// 花瓣SVG形状 [保持不变...]
const petalSVGs = [
    (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
        <path d="M15,5 Q20,0 25,5 Q30,15 20,20 Q10,15 15,5" 
              fill="${color}" stroke="rgba(0,0,0,0.1)" stroke-width="0.3"/>
    </svg>`,
    // ...其他SVG形状保持不变
];

const petalColors = [
    'rgba(210,146,146,0.7)', 'rgba(217,136,128,0.7)',
    'rgba(194,157,156,0.7)', 'rgba(183,144,142,0.7)',
    'rgba(226,176,172,0.6)', 'rgba(255,192,203,0.6)'
];

// 花瓣池管理 [保持不变...]
const petalPool = {
    columns: 8,
    rows: [],
    activePetals: 0,
    maxPetals: 30,
    init() {
        const colWidth = window.innerWidth / this.columns;
        this.rows = Array(this.columns).fill().map((_, i) => i * colWidth);
    },
    getRandomColumn() {
        if (this.rows.length === 0) this.init();
        const randomIndex = Math.floor(Math.random() * this.rows.length);
        return this.rows.splice(randomIndex, 1)[0];
    },
    incrementCount() { this.activePetals++; },
    decrementCount() { this.activePetals--; }
};

// 修改后的createPetal函数 - 添加弧线运动
function createPetal() {
    const petal = document.createElement('div');
    const size = 12 + Math.random() * 18;
    const duration = 8 + Math.random() * 12;
    const delay = Math.random() * 3;
    const color = petalColors[Math.floor(Math.random() * petalColors.length)];
    const svgType = Math.floor(Math.random() * petalSVGs.length);
    const initialRotation = Math.random() * 360;
    
    // 运动参数调整 - 增加弧线效果
    const direction = Math.random() > 0.5 ? 1 : -1;
    const curveIntensity = 0.8 + Math.random() * 1.2;
    const horizontalDistance = 200 + Math.random() * 300;
    const rotationSpeed = 0.5 + Math.random() * 1;
    const swingFrequency = 2 + Math.random() * 3;
    const swingAmplitude = 5 + Math.random() * 10;
    
    // 新增弧线控制参数
    const arcHeight = 50 + Math.random() * 100; // 弧线高度
    const arcDirection = Math.random() > 0.5 ? 1 : -1; // 弧线方向
    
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
    
    const startTime = Date.now();
    
    function animate() {
        const elapsed = (Date.now() - startTime) / 1000;
        const progress = Math.min(elapsed / duration, 1);
        
        if (progress >= 1) {
            petal.remove();
            petalPool.decrementCount();
            return;
        }
        
        // 垂直下落 - 添加缓动
        const verticalProgress = customEase(progress);
        const currentY = startY + (window.innerHeight - startY + size) * verticalProgress;
        
        // 水平移动 - 改为弧线运动
        const horizontalProgress = bezierEase(progress, [0.4, 0.1, 0.6, 0.9]);
        const currentX = startX + direction * horizontalDistance * horizontalProgress;
        
        // 弧线偏移量 - 使花瓣呈抛物线运动
        const arcOffset = arcHeight * Math.sin(progress * Math.PI) * arcDirection;
        
        // 旋转效果
        const rotation = initialRotation + rotationSpeed * 360 * progress;
        
        // 自然摆动
        const swing = Math.sin(progress * Math.PI * swingFrequency) * swingAmplitude;
        
        // 应用所有运动效果
        petal.style.left = `${currentX + swing + arcOffset * 0.5}px`;
        petal.style.top = `${currentY - arcOffset}px`;
        petal.style.transform = `rotate(${rotation}deg)`;
        
        // 动态透明度
        if (progress > 0.85) {
            petal.style.opacity = `${0.7 * (1 - (progress - 0.85) / 0.15)}`;
        }
        
        requestAnimationFrame(animate);
    }
    
    // 更柔和的缓动函数
    function customEase(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    
    // 贝塞尔缓动 - 调整曲线参数
    function bezierEase(t, [p1, p2, p3, p4]) {
        const ct = 1 - t;
        return 3 * ct * ct * t * p1 + 3 * ct * t * t * p3 + t * t * t;
    }
    
    setTimeout(() => requestAnimationFrame(animate), delay * 1000);
}

// 初始化和管理函数 [保持不变...]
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

function initPetals() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => petalManager.addPetal(), i * 300);
    }
}

function maintainPetals() {
    const checkInterval = setInterval(() => {
        if (petalPool.activePetals < 15) {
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
petalPool.init();
initPetals();
const maintainInterval = maintainPetals();

window.addEventListener('resize', () => {
    petalPool.init();
    document.querySelectorAll('.falling-petal').forEach(p => p.remove());
    petalPool.activePetals = 0;
    clearInterval(maintainInterval);
    initPetals();
    maintainPetals();
});
```