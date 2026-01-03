// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏切换
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // 关闭导航菜单当点击链接
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // 设置活动链接
            document.querySelectorAll('.nav-link').forEach(item => {
                item.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // 返回顶部按钮
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 专辑数据
    const albums = [
        {
            id: 1,
            title: "孙燕姿 (同名专辑)",
            year: "2000",
            description: "首张专辑，收录了《天黑黑》《爱情证书》等经典歌曲，一举获得台湾金曲奖最佳新人奖。",
            category: "early",
            image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 2,
            title: "我要的幸福",
            year: "2000",
            description: "第二张专辑，延续了首张专辑的成功，收录了《我要的幸福》《开始懂了》等经典曲目。",
            category: "early",
            image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 3,
            title: "风筝",
            year: "2001",
            description: "第三张专辑，展现了更加成熟的音乐风格，收录了《风筝》《任性》《绿光》等经典歌曲。",
            category: "early",
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 4,
            title: "Start 自选集",
            year: "2002",
            description: "第四张专辑，翻唱了多首经典英文歌曲，展现了孙燕姿对不同音乐风格的驾驭能力。",
            category: "early",
            image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 5,
            title: "Stefanie",
            year: "2004",
            description: "第八张专辑，以她的英文名字命名，收录了《我的爱》《我也很想他》《听见》等歌曲。",
            category: "mid",
            image: "https://images.unsplash.com/photo-1517230878791-4d28214057c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 6,
            title: "逆光",
            year: "2007",
            description: "第十张专辑，收录了《逆光》《我怀念的》《咕叽咕叽》等经典歌曲。",
            category: "mid",
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 7,
            title: "是时候",
            year: "2011",
            description: "第十一张专辑，时隔四年发行的全新专辑，收录了《世说心语》《愚人的国度》等歌曲。",
            category: "mid",
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 8,
            title: "克卜勒",
            year: "2014",
            description: "第十二张专辑，回归乐坛的力作，收录了《克卜勒》《无限大》《天使的指纹》等歌曲。",
            category: "recent",
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 9,
            title: "No. 13 作品：跳舞的梵谷",
            year: "2017",
            description: "第十三张专辑，尝试更加艺术化的音乐表达，展现了更加成熟的音乐理念。",
            category: "recent",
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        }
    ];
    
    // 时间线数据
    const timelineData = [
        {
            year: "2000",
            title: "发行首张专辑《孙燕姿》",
            description: "签约华纳音乐，发行首张同名专辑《孙燕姿》，凭借专辑主打歌《天黑黑》一举成名，获得第12届金曲奖最佳新人奖。"
        },
        {
            year: "2002",
            title: "首次举办大型个人演唱会",
            description: "在台北市立体育场举办'Start世界巡回演唱会'，成为首位在该场地举办演唱会的新加坡歌手。"
        },
        {
            year: "2005",
            title: "凭借《Stefanie》获得金曲奖",
            description: "凭专辑《Stefanie》获得第16届金曲奖最佳国语女演唱人奖，达到事业新高峰。"
        },
        {
            year: "2011",
            title: "暂别歌坛与结婚",
            description: "宣布暂别歌坛一年，同年与相恋5年的男友纳迪姆结婚，婚后逐渐减少公开演出。"
        },
        {
            year: "2014",
            title: "发行《克卜勒》回归乐坛",
            description: "发行第12张个人专辑《克卜勒》，正式回归乐坛，并启动'克卜勒世界巡回演唱会'。"
        },
        {
            year: "2017",
            title: "发行《No. 13 作品：跳舞的梵谷》",
            description: "发行第13张个人专辑，尝试更加艺术化的音乐表达，展现了更加成熟的音乐理念。"
        }
    ];
    
    // 相册数据
    const galleryData = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            title: "孙燕姿舞台表演"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w-600&q=80",
            title: "专辑封面拍摄"
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            title: "音乐会现场"
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            title: "录音室工作"
        },
        {
            id: 5,
            image: "https://images.unsplash.com/photo-1517230878791-4d28214057c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            title: "媒体采访"
        },
        {
            id: 6,
            image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
            title: "粉丝见面会"
        }
    ];
    
    // 音乐播放器数据
    const songs = [
        {
            id: 1,
            title: "天黑黑",
            album: "《孙燕姿》同名专辑 (2000)",
            duration: "4:10",
            albumCover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 2,
            title: "我怀念的",
            album: "《逆光》专辑 (2007)",
            duration: "4:40",
            albumCover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 3,
            title: "开始懂了",
            album: "《我要的幸福》专辑 (2000)",
            duration: "4:28",
            albumCover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 4,
            title: "绿光",
            album: "《风筝》专辑 (2001)",
            duration: "3:55",
            albumCover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 5,
            title: "遇见",
            album: "《The Moment》专辑 (2003)",
            duration: "3:50",
            albumCover: "https://images.unsplash.com/photo-1517230878791-4d28214057c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80"
        }
    ];
    
    // 渲染专辑
    const albumGrid = document.querySelector('.album-grid');
    
    function renderAlbums(filter = 'all') {
        albumGrid.innerHTML = '';
        
        const filteredAlbums = filter === 'all' 
            ? albums 
            : albums.filter(album => album.category === filter);
        
        filteredAlbums.forEach(album => {
            const albumCard = document.createElement('div');
            albumCard.className = 'album-card';
            albumCard.setAttribute('data-category', album.category);
            
            let categoryText = '';
            switch(album.category) {
                case 'early':
                    categoryText = '早期作品';
                    break;
                case 'mid':
                    categoryText = '中期作品';
                    break;
                case 'recent':
                    categoryText = '近期作品';
                    break;
            }
            
            albumCard.innerHTML = `
                <div class="album-img">
                    <img src="${album.image}" alt="${album.title}">
                </div>
                <div class="album-info">
                    <h3>${album.title}</h3>
                    <p>${album.description}</p>
                    <span class="album-year">${album.year}年</span>
                </div>
                <div class="album-category">${categoryText}</div>
            `;
            
            albumGrid.appendChild(albumCard);
        });
    }
    
    // 渲染时间线
    const timeline = document.querySelector('.timeline');
    
    function renderTimeline() {
        timeline.innerHTML = '';
        
        timelineData.forEach((item, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            
            timelineItem.innerHTML = `
                <div class="timeline-date">${item.year}</div>
                <div class="timeline-content">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
                <div class="timeline-dot"></div>
            `;
            
            timeline.appendChild(timelineItem);
        });
    }
    
    // 渲染相册
    const galleryGrid = document.querySelector('.gallery-grid');
    
    function renderGallery() {
        galleryGrid.innerHTML = '';
        
        galleryData.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="gallery-overlay">
                    <p>${item.title}</p>
                </div>
            `;
            
            galleryGrid.appendChild(galleryItem);
        });
    }
    
    // 初始化渲染
    renderAlbums();
    renderTimeline();
    renderGallery();
    
    // 专辑过滤功能
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的active类
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // 为当前点击的按钮添加active类
            this.classList.add('active');
            
            // 获取过滤条件
            const filter = this.getAttribute('data-filter');
            // 重新渲染专辑
            renderAlbums(filter);
        });
    });
    
    // 音乐播放器功能
    const musicPlayer = document.getElementById('musicPlayer');
    const currentSongElement = document.getElementById('currentSong');
    const currentAlbumElement = document.getElementById('currentAlbum');
    const currentAlbumCover = document.getElementById('currentAlbumCover');
    const currentTimeElement = document.getElementById('currentTime');
    const durationElement = document.getElementById('duration');
    const progressBar = document.getElementById('progressBar');
    const progress = document.getElementById('progress');
    const playBtn = document.getElementById('playBtn');
    const playIcon = document.getElementById('playIcon');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const closePlayer = document.getElementById('closePlayer');
    
    let currentSongIndex = 0;
    let isPlaying = false;
    let progressInterval;
    
    // 显示音乐播放器
    function showMusicPlayer() {
        musicPlayer.classList.add('show');
    }
    
    // 隐藏音乐播放器
    closePlayer.addEventListener('click', function() {
        musicPlayer.classList.remove('show');
    });
    
    // 加载歌曲
    function loadSong(index) {
        const song = songs[index];
        currentSongElement.textContent = song.title;
        currentAlbumElement.textContent = song.album;
        currentAlbumCover.src = song.albumCover;
        durationElement.textContent = song.duration;
        currentTimeElement.textContent = "0:00";
        progress.style.width = "0%";
        
        // 如果正在播放，重置播放状态
        if (isPlaying) {
            clearInterval(progressInterval);
            isPlaying = false;
            playIcon.classList.remove('fa-pause');
            playIcon.classList.add('fa-play');
        }
        
        // 显示播放器
        showMusicPlayer();
    }
    
    // 播放/暂停功能
    playBtn.addEventListener('click', function() {
        if (!isPlaying) {
            // 开始播放
            isPlaying = true;
            playIcon.classList.remove('fa-play');
            playIcon.classList.add('fa-pause');
            
            // 模拟进度条前进
            let currentSeconds = 0;
            const durationParts = songs[currentSongIndex].duration.split(':');
            const totalSeconds = parseInt(durationParts[0]) * 60 + parseInt(durationParts[1]);
            
            progressInterval = setInterval(() => {
                currentSeconds++;
                
                // 更新当前时间显示
                const minutes = Math.floor(currentSeconds / 60);
                const seconds = currentSeconds % 60;
                currentTimeElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
                
                // 更新进度条
                const progressPercent = (currentSeconds / totalSeconds) * 100;
                progress.style.width = `${progressPercent}%`;
                
                // 如果歌曲播放完毕
                if (currentSeconds >= totalSeconds) {
                    clearInterval(progressInterval);
                    isPlaying = false;
                    playIcon.classList.remove('fa-pause');
                    playIcon.classList.add('fa-play');
                    
                    // 自动播放下一首
                    setTimeout(() => {
                        currentSongIndex = (currentSongIndex + 1) % songs.length;
                        loadSong(currentSongIndex);
                        playBtn.click(); // 自动播放下一首
                    }, 1000);
                }
            }, 1000);
        } else {
            // 暂停播放
            clearInterval(progressInterval);
            isPlaying = false;
            playIcon.classList.remove('fa-pause');
            playIcon.classList.add('fa-play');
        }
    });
    
    // 上一首
    prevBtn.addEventListener('click', function() {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        loadSong(currentSongIndex);
        
        // 如果之前是播放状态，自动播放新歌曲
        if (isPlaying) {
            setTimeout(() => playBtn.click(), 100);
        }
    });
    
    // 下一首
    nextBtn.addEventListener('click', function() {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        loadSong(currentSongIndex);
        
        // 如果之前是播放状态，自动播放新歌曲
        if (isPlaying) {
            setTimeout(() => playBtn.click(), 100);
        }
    });
    
    // 点击进度条跳转
    progressBar.addEventListener('click', function(e) {
        if (!isPlaying) return;
        
        const rect = progressBar.getBoundingClientRect();
        const clickPosition = e.clientX - rect.left;
        const progressBarWidth = rect.width;
        const percentage = clickPosition / progressBarWidth;
        
        // 更新进度条
        progress.style.width = `${percentage * 100}%`;
        
        // 更新当前时间
        const durationParts = songs[currentSongIndex].duration.split(':');
        const totalSeconds = parseInt(durationParts[0]) * 60 + parseInt(durationParts[1]);
        const newSeconds = Math.floor(totalSeconds * percentage);
        
        const minutes = Math.floor(newSeconds / 60);
        const seconds = newSeconds % 60;
        currentTimeElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    });
    
    // 初始化第一首歌
    loadSong(currentSongIndex);
    
    // 点击专辑卡片播放歌曲
    document.addEventListener('click', function(e) {
        const albumCard = e.target.closest('.album-card');
        if (albumCard) {
            // 随机选择一首歌
            const randomIndex = Math.floor(Math.random() * songs.length);
            currentSongIndex = randomIndex;
            loadSong(currentSongIndex);
            
            // 自动播放
            setTimeout(() => {
                if (!isPlaying) {
                    playBtn.click();
                }
            }, 500);
        }
    });
    
    // 订阅表单提交
    const newsletterForm = document.getElementById('newsletterForm');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (email) {
            alert(`感谢订阅！我们将发送孙燕姿的最新资讯到: ${email}`);
            emailInput.value = '';
        }
    });
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 页面滚动时高亮当前部分
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});