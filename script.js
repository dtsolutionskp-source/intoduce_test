// ==========================================
// 마우스 그라데이션 효과 (Brittany Chiang 스타일)
// ==========================================
document.addEventListener('mousemove', (e) => {
    const gradient = document.getElementById('mouseGradient');
    if (gradient) {
        gradient.style.setProperty('--mouse-x', e.clientX + 'px');
        gradient.style.setProperty('--mouse-y', e.clientY + 'px');
    }
});

// ==========================================
// 네비게이션 활성화 (스크롤 감지)
// ==========================================
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    const scrollPosition = window.scrollY + 200;
    
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach((link) => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', updateActiveNav);

// ==========================================
// 부드러운 스크롤
// ==========================================
navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// 카드 호버 효과 - 3D 틸트
// ==========================================
const cards = document.querySelectorAll('.experience-card, .personality-card, .goal-card');

cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 30;
        const rotateY = (centerX - x) / 30;
        
        card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${-rotateY}deg) translateY(-4px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ==========================================
// 스크롤 시 요소 페이드인 애니메이션
// ==========================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 초기 상태 설정 및 관찰
document.querySelectorAll('.experience-card, .personality-card, .goal-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
    fadeInObserver.observe(el);
});

// ==========================================
// 페이지 로드 애니메이션
// ==========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ==========================================
// 헤더 타이핑 효과 (선택적)
// ==========================================
const tagline = document.querySelector('.tagline');
if (tagline) {
    const originalText = tagline.innerHTML;
    tagline.innerHTML = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            // HTML 태그 처리
            if (originalText.charAt(i) === '<') {
                const closingIndex = originalText.indexOf('>', i);
                tagline.innerHTML += originalText.substring(i, closingIndex + 1);
                i = closingIndex + 1;
            } else {
                tagline.innerHTML += originalText.charAt(i);
                i++;
            }
            setTimeout(typeWriter, 30);
        }
    };
    
    setTimeout(typeWriter, 500);
}

// ==========================================
// 소셜 링크 툴팁
// ==========================================
const socialLinks = document.querySelectorAll('.social-links a');

socialLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
        link.style.transform = 'translateY(-3px)';
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateY(0)';
    });
});

// ==========================================
// 스킬 태그 호버 효과
// ==========================================
const skillTags = document.querySelectorAll('.tech-tags li, .skills-list li');

skillTags.forEach((tag) => {
    tag.addEventListener('mouseenter', () => {
        tag.style.transform = 'scale(1.05)';
        tag.style.transition = 'transform 0.2s ease';
    });
    
    tag.addEventListener('mouseleave', () => {
        tag.style.transform = 'scale(1)';
    });
});

// ==========================================
// 프로필 이미지 효과
// ==========================================
const profileImage = document.querySelector('.profile-image');
const profileGlow = document.querySelector('.profile-image-glow');

if (profileImage && profileGlow) {
    profileImage.addEventListener('mouseenter', () => {
        profileGlow.style.opacity = '1';
        profileGlow.style.animation = 'glowRotate 2s linear infinite';
    });
    
    profileImage.addEventListener('mouseleave', () => {
        profileGlow.style.opacity = '0.5';
        profileGlow.style.animation = 'glowRotate 4s linear infinite';
    });
}

// ==========================================
// 콘솔 이스터에그
// ==========================================
console.log(
    '%c👋 안녕하세요!',
    'font-size: 24px; font-weight: bold; color: #64ffda;'
);
console.log(
    '%c김민수의 포트폴리오에 방문해주셔서 감사합니다.',
    'font-size: 14px; color: #8892b0;'
);
console.log(
    '%c"기술은 사람을 위해 존재한다"',
    'font-size: 12px; color: #64ffda; font-style: italic;'
);
