// 作品集“查看详情”按钮的交互效果
document.addEventListener('DOMContentLoaded', function() {
    // 为每个'查看详情'按钮添加鼠标悬停效果
    const detailBtns = document.querySelectorAll('.btn-secondary');
    detailBtns.forEach(btn => {
        btn.style.transition = 'background 0.28s cubic-bezier(0.5, 0, 0.8, 1), color 0.28s';

        btn.addEventListener('mouseenter', function() {
            // 鼠标悬停时背景色变为亮橙色，字体变深蓝（和主题色协调）
            btn.style.background = 'linear-gradient(90deg, #ffb400, #ff9600)';
            btn.style.color = '#174ea6';
        });
        btn.addEventListener('mouseleave', function() {
            // 恢复原状
            btn.style.background = '';
            btn.style.color = '';
        });
    });

    // 滚动高亮导航栏当前section
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = Array.from(document.querySelectorAll('.section'));
    const navbar = document.querySelector('.navbar');

    function getCurrentSection() {
        const scrollPosition = window.scrollY + navbar.offsetHeight + 2;
        // 确定距离顶部最近且未超出的section
        let curSectionId = sections[0].id;
        for (let i = 0; i < sections.length; i++) {
            if (sections[i].offsetTop <= scrollPosition) {
                curSectionId = sections[i].id;
            } else {
                break;
            }
        }
        return curSectionId;
    }

    function highlightNav() {
        const curId = getCurrentSection();
        navLinks.forEach(link => {
            if (link.getAttribute('href').replace('#', '') === curId) {
                link.classList.add('active-nav');
            } else {
                link.classList.remove('active-nav');
            }
        });
    }

    // 初始和滚动时高亮
    highlightNav();
    window.addEventListener('scroll', highlightNav);

    // 也在点击跳转后执行一次，避免跳转后高亮不及时
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            setTimeout(highlightNav, 400);
        });
    });
});
document.addEventListener('DOMContentLoaded', function() {
    // 获取所有导航链接
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 为每个导航链接添加点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 获取目标section的ID
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // 计算目标位置（考虑固定导航栏的高度）
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                // 平滑滚动到目标位置
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 导航栏滚动效果（可选：当滚动时改变导航栏样式）
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 如果向下滚动，可以添加一些效果
        if (currentScroll > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    // 高亮当前section对应的导航项（可选功能）
    const sections = document.querySelectorAll('.section');
    
    function highlightNav() {
        const scrollPosition = window.pageYOffset + 150; // 偏移量，考虑导航栏高度
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNav);
    
    // 表单提交处理（可选）
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('感谢您的留言！我会尽快回复您。');
            this.reset();
        });
    }
});

