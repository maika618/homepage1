document.addEventListener("DOMContentLoaded", () => {
    
    // GSAP & ScrollTriggerの登録
    gsap.registerPlugin(ScrollTrigger);

    // ロード時はスクロールをロック
    document.body.style.overflow = "hidden";

    /* ==========================================================================
       1. オープニング演出 (GSAP)
       ========================================================================== */
    const introTl = gsap.timeline({
        onComplete: () => {
            // 演出終了後にスクロールを解放
            document.body.style.overflow = "auto";
            document.getElementById("intro-overlay").style.display = "none";
        }
    });

    introTl
        .to(".intro-light", { opacity: 1, scale: 1.6, duration: 1.3, ease: "power2.out" })
        .to(".intro-logo", { opacity: 1, scale: 1, duration: 1.6, ease: "power3.out" }, "-=1.1")
        .to({}, { duration: 0.7 }) // 余韻
        .to(".intro-logo-wrap", { opacity: 0, y: -40, duration: 0.8, ease: "power3.in" })
        .to("#intro-overlay", { opacity: 0, duration: 0.6, ease: "power2.inOut" }, "-=0.4")
        .to(".site-header", { opacity: 1, duration: 0.8 }, "-=0.2")
        .from(".animate-fade", { 
            opacity: 0, 
            y: 40, 
            stagger: 0.2, 
            duration: 1.1, 
            ease: "power3.out" 
        }, "-=0.6");


    /* ==========================================================================
       2. スクロールフェードイン効果 (GSAP ScrollTrigger)
       ========================================================================== */
    const revealItems = document.querySelectorAll(".reveal-item");

    revealItems.forEach((item) => {
        gsap.to(item, {
            opacity: 1,
            y: 0,
            duration: 1.3,
            ease: "power2.out",
            scrollTrigger: {
                trigger: item,
                start: "top 88%", 
                end: "bottom 20%",
                toggleActions: "play none none none"
            }
        });
    });

    // パララックス（背景球体移動）
    gsap.to(".glow-sphere", {
        y: 200,
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });
    gsap.to(".glow-sphere.secondary", {
        y: -100,
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });


    /* ==========================================================================
       【新規】3. スマホ用ハンバーガーメニュー制御
       ========================================================================== */
    const menuToggle = document.querySelector(".menu-toggle");
    const headerNav = document.querySelector(".header-nav");
    const navLinks = document.querySelectorAll(".header-nav a");

    // メニューを開閉する関数
    const toggleMenu = () => {
        menuToggle.classList.toggle("is-active");
        headerNav.classList.toggle("is-active");
        
        // メニューが開いているときは背後の画面スクロールを抑止
        if(headerNav.classList.contains("is-active")) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    };

    // ボタンクリックイベント
    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // メニュー内のリンクをタップした際、自動でメニューを閉じて目的の章へスクロール
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if(headerNav.classList.contains("is-active")) {
                toggleMenu();
            }
        });
    });
});
