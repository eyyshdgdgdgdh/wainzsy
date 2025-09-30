// 页面加载动画
document.addEventListener('DOMContentLoaded', function() {
    // 为时间轴项目添加延迟动画
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.3}s`;
    });
    
    // 添加滚动动画效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll('.timeline-item, .confession, .buttons');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// 按钮点击响应
function showResponse(type) {
    const modal = document.getElementById('response-modal');
    const responseText = document.getElementById('response-text');
    
    if (type === 'yes') {
        responseText.innerHTML = `
            <h2 style="color: #ff6b9d; margin-bottom: 20px;">💕 太好了！💕</h2>
            <p style="font-size: 1.2rem; line-height: 1.6;">
                你的答案让我的心都要飞起来了！<br>
                从今以后，让我们一起创造更多美好的回忆吧！<br>
                我会用我的全部去爱你，保护你，陪伴你。<br><br>
                <strong style="color: #ff6b9d;">我爱你！ ❤️</strong>
            </p>
        `;
        // 添加庆祝效果
        createCelebration();
    } else {
        responseText.innerHTML = `
            <h2 style="color: #4ecdc4; margin-bottom: 20px;">💭 没关系</h2>
            <p style="font-size: 1.2rem; line-height: 1.6;">
                我理解你需要时间思考。<br>
                无论你的决定是什么，我都会尊重。<br>
                我们的友谊永远不会改变，<br>
                你永远是我最珍贵的人。<br><br>
                <strong style="color: #4ecdc4;">慢慢想，不着急 😊</strong>
            </p>
        `;
    }
    
    modal.style.display = 'block';
}

// 关闭弹窗
function closeModal() {
    const modal = document.getElementById('response-modal');
    modal.style.display = 'none';
}

// 点击弹窗外部关闭
window.onclick = function(event) {
    const modal = document.getElementById('response-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// 庆祝动画效果
function createCelebration() {
    const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.animation = 'confettiFall 3s linear forwards';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 50);
    }
}

// 添加彩纸动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 添加键盘事件监听
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// 爱心点击效果
document.addEventListener('click', function(e) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'heartFloat 1s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
});

// 添加爱心浮动动画
const heartStyle = document.createElement('style');
heartStyle.textContent = `
    @keyframes heartFloat {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-50px) scale(1.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(heartStyle);