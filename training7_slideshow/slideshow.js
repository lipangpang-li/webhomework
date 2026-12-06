// ============== 轮播图定时器 ==============

// （1）使用 getElementById 获取轮播图容器的引用
const slideshow = document.getElementById('slideshow');
const slideshowText = document.getElementById('slideshow-text');
const indicatorsBox = document.getElementById('slideshow-indicators');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

// （2）图片列表：每张图片对应一个对象，包含背景图和说明文字
const images = [
    {
        url: 'https://picsum.photos/id/1018/800/400',
        text: '第一张：山河壮丽，自然之美'
    },
    {
        url: 'https://picsum.photos/id/1015/800/400',
        text: '第二张：溪流蜿蜒，宁静致远'
    },
    {
        url: 'https://picsum.photos/id/1019/800/400',
        text: '第三张：广袤天地，心之所向'
    },
    {
        url: 'https://picsum.photos/id/1016/800/400',
        text: '第四张：云海日出，朝气蓬勃'
    }
];

// （3）当前显示图片的索引
//     从 -1 开始，使首次调用 nextImage() 时能正确显示第一张图
let currentIndex = -1;
let timerId = null;        // 定时器 id
let isPaused = false;      // 是否处于暂停状态

// （4）渲染指示器小圆点
function renderIndicators() {
    indicatorsBox.innerHTML = '';
    images.forEach((_, i) => {
        const dot = document.createElement('span');
        if (i === currentIndex) dot.classList.add('active');
        dot.addEventListener('click', () => {
            currentIndex = i;
            showImage(currentIndex);
            resetTimer();
        });
        indicatorsBox.appendChild(dot);
    });
}

// （5）更新指示器的激活状态
function updateIndicators() {
    const dots = indicatorsBox.querySelectorAll('span');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

// （6）切换到下一张图片
function nextImage() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;   // 最后一张播放完成后重新播放
    }
    showImage(currentIndex);
}

// （7）切换到上一张图片
function prevImage() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    showImage(currentIndex);
}

// （8）将指定索引的图片显示到轮播图容器中
function showImage(index) {
    const item = images[index];
    slideshow.style.backgroundImage = `url(${item.url})`;
    slideshowText.textContent = item.text;
    updateIndicators();
}

// （9）启动定时器
function startTimer() {
    if (timerId) clearInterval(timerId);
    timerId = setInterval(nextImage, 1000);   // 每隔1秒切换一张图片
}

// （10）重置定时器（在手动切换后立即重新计时）
function resetTimer() {
    if (!isPaused) startTimer();
}

// （11）停止定时器
function stopTimer() {
    if (timerId) {
        clearInterval(timerId);
        timerId = null;
    }
}

// （12）为轮播图容器添加鼠标事件监听器 —— 悬停暂停、移开继续
slideshow.addEventListener('mouseenter', () => {
    isPaused = true;
    stopTimer();
});

slideshow.addEventListener('mouseleave', () => {
    isPaused = false;
    startTimer();
});

// （13）按钮点击事件
btnPrev.addEventListener('click', () => {
    prevImage();
    resetTimer();
});

btnNext.addEventListener('click', () => {
    nextImage();
    resetTimer();
});

// （14）页面加载完成后，调用一次 nextImage 以显示初始的第一张图片，
//      同时初始化指示器，并启动定时器
window.addEventListener('load', () => {
    renderIndicators();
    nextImage();   // 首次调用：currentIndex 由 -1 自增到 0，显示第一张
    startTimer();
});
