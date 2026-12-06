document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const video = document.getElementById('myVideo');
    const playBtn = document.getElementById('playBtn');
    const progressContainer = document.getElementById('progressContainer');
    const progressBar = document.getElementById('progressBar');
    const timeDisplay = document.getElementById('timeDisplay');
    const videoContainer = document.getElementById('videoPlayerContainer');

    // 格式化时间函数：将秒数转换为 MM:SS 格式
    function formatTime(seconds) {
        if (isNaN(seconds)) return "00:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    // 1. 播放/暂停功能
    function togglePlay() {
        if (video.paused || video.ended) {
            video.play();
            playBtn.textContent = '⏸'; // 暂停图标
        } else {
            video.pause();
            playBtn.textContent = '▶'; // 播放图标
        }
    }

    playBtn.addEventListener('click', togglePlay);
    
    // 点击视频画面也可以暂停/播放
    video.addEventListener('click', togglePlay);

    // 2. 更新进度条和时间
    video.addEventListener('timeupdate', function() {
        const current = video.currentTime;
        const duration = video.duration;
        
        if (!isNaN(duration)) {
            // 更新进度条宽度
            const progressPercent = (current / duration) * 100;
            progressBar.style.width = `${progressPercent}%`;
            
            // 更新时间显示
            timeDisplay.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
        }
    });

    // 3. 进度条拖拽与点击跳转
    function setProgress(e) {
        const width = this.clientWidth;
        // 兼容点击和拖拽事件
        const clickX = e.offsetX !== undefined ? e.offsetX : e.clientX - this.getBoundingClientRect().left;
        const duration = video.duration;
        
        if(!isNaN(duration)) {
            video.currentTime = (clickX / width) * duration;
        }
    }

    let isDragging = false;

    progressContainer.addEventListener('mousedown', function(e) {
        isDragging = true;
        setProgress.call(this, e);
    });

    // 全局监听移动，防止鼠标移出进度条导致拖拽失效
    document.addEventListener('mousemove', function(e) {
        if (isDragging) {
            // 计算相对于进度条容器的位置
            const rect = progressContainer.getBoundingClientRect();
            let x = e.clientX - rect.left;
            // 限制范围
            if (x < 0) x = 0;
            if (x > rect.width) x = rect.width;
            
            // 模拟一个事件对象传进去
            setProgress.call(progressContainer, { offsetX: x }); 
        }
    });

    document.addEventListener('mouseup', function() {
        isDragging = false;
    });

    // 4. 初始化与结束处理
    video.addEventListener('loadedmetadata', function() {
        timeDisplay.textContent = `00:00 / ${formatTime(video.duration)}`;
    });

    video.addEventListener('ended', function() {
        playBtn.textContent = '▶';
        progressBar.style.width = '0%';
    });

    console.log('视频播放器脚本加载成功');
});