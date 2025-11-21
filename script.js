// ============================================
// ナビゲーション
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// スクロール時のナビゲーションスタイル変更
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// モバイルメニューのトグル
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// メニューリンククリック時にメニューを閉じる
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ============================================
// スムーズスクロール
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 数字のカウントアップアニメーション
// ============================================
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * (end - start) + start);
        
        // 数値のフォーマット
        if (end >= 1000) {
            element.textContent = currentValue.toLocaleString('ja-JP');
        } else {
            element.textContent = currentValue;
        }
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.textContent = end >= 1000 ? end.toLocaleString('ja-JP') : end;
        }
    };
    window.requestAnimationFrame(step);
}

// Intersection Observerで要素が表示されたときにアニメーション開始
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const targetValue = parseInt(entry.target.getAttribute('data-target'));
            animateValue(entry.target, 0, targetValue, 2000);
        }
    });
}, observerOptions);

// 統計数字の要素を監視
document.querySelectorAll('.stat-number, .support-number').forEach(element => {
    observer.observe(element);
});

// ============================================
// フォーム送信処理
// ============================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // フォームデータの取得
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // ここで実際の送信処理を実装
        // 例: fetch APIを使用した送信
        console.log('フォーム送信:', data);
        
        // 送信成功メッセージ（実際の実装では、サーバーからの応答に基づいて表示）
        alert('お問い合わせありがとうございます。メッセージを送信しました。');
        
        // フォームをリセット
        contactForm.reset();
    });
}

// ============================================
// スクロール時のフェードインアニメーション
// ============================================
const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// フェードイン対象の要素にスタイルを設定
document.querySelectorAll('.project-card, .blog-card, .testimonial-card, .support-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeInObserver.observe(element);
});

// ============================================
// パララックス効果（オプション）
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-background');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ============================================
// 進捗バーのアニメーション
// ============================================
const progressBar = document.querySelector('.progress-fill');
if (progressBar) {
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = targetWidth;
                }, 100);
            }
        });
    }, { threshold: 0.5 });
    
    if (progressBar.parentElement) {
        progressObserver.observe(progressBar.parentElement);
    }
}

// ============================================
// ページ読み込み時のアニメーション
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// カードのホバー効果強化
// ============================================
document.querySelectorAll('.project-card, .blog-card, .support-card, .testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ============================================
// モバイルでのタッチイベント最適化
// ============================================
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// ============================================
// パフォーマンス最適化: 画像の遅延読み込み
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// コンソールメッセージ（開発者向け）
// ============================================
console.log('%c徒歩世界一周プロジェクト', 'font-size: 20px; font-weight: bold; color: #ff6b35;');
console.log('%cこのサイトは武蔵野EMCの学生による徒歩での世界一周プロジェクトのクラウドファンディングサイトです。', 'font-size: 14px; color: #64748b;');

