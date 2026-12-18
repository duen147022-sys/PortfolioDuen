// รอให้หน้าเว็บโหลดโครงสร้าง HTML เสร็จก่อนแล้วค่อยเริ่มทำงาน
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // ฟังก์ชันสร้างป้ายแจ้งเตือนแบบเด้งขึ้น (Toast)
    // ==========================================
    function showToast(message) {
        const toastBox = document.getElementById("toast-box");
        const toast = document.createElement("div"); // สร้างกล่องแจ้งเตือนใหม่
        toast.className = "toast";
        toast.innerText = message; // ใส่ข้อความ
        toastBox.appendChild(toast);

        // ค่อยๆ จางหายและลบออกหลังแสดงครบ 3.2 วินาที
        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transition = "0.3s";
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    }


    // ==========================================
    // 1. ประกายวิบวับตามปลายเมาส์ (Cursor Sparkle Trail)
    // ==========================================
    let lastSparkleTime = 0; // เก็บเวลาที่สร้างประกายล่าสุด
    const sparkleIcons = ["✦", "♡", "✿", "✧"];
    const sparkleColors = ["#72b9e7", "#f3a8ce", "#9ed6fa", "#ffb7db"];

    document.addEventListener("mousemove", (e) => {
        const now = Date.now();
        // เว้นระยะห่างอย่างน้อย 45ms ต่อการสร้าง 1 จุด เพื่อไม่ให้เกิดเยอะเกินไปจนเครื่องหน่วง
        if (now - lastSparkleTime < 45) return;
        lastSparkleTime = now;

        const sparkle = document.createElement("span");
        sparkle.className = "cursor-sparkle";
        sparkle.innerText = sparkleIcons[Math.floor(Math.random() * sparkleIcons.length)]; // สุ่มสัญลักษณ์
        sparkle.style.color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)]; // สุ่มสี
        sparkle.style.left = e.clientX + "px"; // วางตามพิกัด X ของเมาส์
        sparkle.style.top = e.clientY + "px";  // วางตามพิกัด Y ของเมาส์

        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800); // ลบออกเมื่อแอนิเมชันจบ (0.8 วิ)
    });


    // ==========================================
    // 2. ปุ่มสลับโหมดกลางวัน / กลางคืน (Day & Night Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById("theme-toggle");

    // โหลดธีมที่เคยเลือกไว้จาก localStorage ตอนเปิดเว็บ
    if (localStorage.getItem("portfolio-theme") === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggleBtn) themeToggleBtn.innerText = "☀️";
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode"); // สลับโหมด
            const isDark = document.body.classList.contains("dark-mode");
            
            themeToggleBtn.innerText = isDark ? "☀️" : "🌙"; // เปลี่ยนไอคอนปุ่ม
            localStorage.setItem("portfolio-theme", isDark ? "dark" : "light"); // จำค่าธีมไว้
            showToast(isDark ? "เปลี่ยนเป็นโหมดกลางคืนละมุนแล้วค่ะ 🌙" : "เปลี่ยนเป็นโหมดกลางวันสดใสแล้วค่ะ ☀️");
        });
    }


    // ==========================================
    // 3. การ์ดเอียง 3 มิติตามตำแหน่งเมาส์ (3D Card Tilt)
    // ==========================================
    document.querySelectorAll(".tilt-card").forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect(); // ขนาดและตำแหน่งของการ์ดบนจอ
            const x = e.clientX - rect.left; // ตำแหน่งเมาส์เทียบกับขอบซ้ายของการ์ด
            const y = e.clientY - rect.top;  // ตำแหน่งเมาส์เทียบกับขอบบนของการ์ด

            const centerX = rect.width / 2;  // จุดกึ่งกลางแนวนอน
            const centerY = rect.height / 2; // จุดกึ่งกลางแนวตั้ง

            // คำนวณมุมเอียง X และ Y (สูงสุด ±8 องศา)
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        // รีเซ็ตการ์ดกลับแนวปกติเมื่อเลื่อนเมาส์ออก
        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0)";
        });
    });


    // ==========================================
    // 4. เปิด-ปิดเมนูบนหน้าจอมือถือ
    // ==========================================
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");
        });

        // พับเมนูมือถือปิดอัตโนมัติเมื่อกดเลือกลิงก์
        document.querySelectorAll(".nav-menu a").forEach(link => {
            link.addEventListener("click", () => navMenu.classList.remove("open"));
        });
    }


    // ==========================================
    // 5. เอฟเฟกต์หัวใจและดอกไม้โปรยลงมา
    // ==========================================
    const heartContainer = document.createElement("div");
    heartContainer.className = "heart-rain";
    document.body.appendChild(heartContainer);

    const heartSymbols = ["♡", "♥", "✿", "✦"];
    const heartColors = ["#83c5f4", "#f3a8ce", "#a2d8fc", "#ffb7db"];

    function createFallingHeart() {
        const heart = document.createElement("span");
        heart.className = "falling-heart";
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        heart.style.left = Math.random() * 100 + "vw"; // สุ่มตำแหน่งแนวนอน
        heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)]; // สุ่มสี
        heart.style.fontSize = (Math.random() * 12 + 13) + "px"; // สุ่มขนาด
        
        const duration = Math.random() * 4 + 5; // สุ่มเวลาตก (5-9 วินาที)
        heart.style.animationDuration = duration + "s";

        heartContainer.appendChild(heart);
        setTimeout(() => heart.remove(), duration * 1000); // ลบออกเมื่อตกพ้นจอ
    }

    setInterval(createFallingHeart, 850); // สร้างใหม่ทุก 0.85 วินาที


    // ==========================================
    // 6. เอฟเฟกต์พิมพ์ข้อความสลับไปมา (Typing Effect)
    // ==========================================
    const subtitleElement = document.querySelector(".hero-text h2");
    const roles = [
        "Digital Business Technology Student",
        "Creative Graphic Designer ✿",
        "Web Design Enthusiast ♡"
    ];
    let roleIndex = 0;    // ลำดับข้อความปัจจุบัน
    let charIndex = 0;    // จำนวนตัวอักษรที่แสดงอยู่
    let isDeleting = false; // กำลังลบข้อความอยู่หรือไม่

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            subtitleElement.textContent = currentRole.substring(0, charIndex - 1); // ลบทีละตัว
            charIndex--;
        } else {
            subtitleElement.textContent = currentRole.substring(0, charIndex + 1); // พิมพ์ทีละตัว
            charIndex++;
        }

        let typeSpeed = isDeleting ? 45 : 85;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000; // หยุดค้างให้อ่าน 2 วินาที
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length; // เปลี่ยนไปข้อความถัดไป
            typeSpeed = 450;
        }

        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();


    // ==========================================
    // 7. ระบบกรองผลงานตามหมวดหมู่ (Portfolio Filter)
    // ==========================================
    const filterBtns = document.querySelectorAll(".filter-btn");
    const workCards = document.querySelectorAll(".work-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active")); // ล้างปุ่ม active เก่า
            btn.classList.add("active"); // ตั้งปุ่มที่กดเป็น active

            const filterValue = btn.getAttribute("data-filter"); // หมวดหมู่ของปุ่มที่กด

            workCards.forEach(card => {
                const category = card.getAttribute("data-category"); // หมวดหมู่ของการ์ด
                if (filterValue === "all" || filterValue === category) {
                    card.classList.remove("hide"); // แสดงการ์ด
                } else {
                    card.classList.add("hide"); // ซ่อนการ์ด
                }
            });
        });
    });


    // ==========================================
    // 8. หน้าต่างคลิกดูรูปผลงานแบบขยายใหญ่ (Image Lightbox)
    // ==========================================
    const modal = document.createElement("div");
    modal.id = "image-modal";
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" title="ปิดหน้าต่าง">&times;</span>
            <img id="modal-img" src="" alt="ผลงานขยายใหญ่">
            <h3 id="modal-title"></h3>
            <p id="modal-desc"></p>
        </div>
    `;
    document.body.appendChild(modal);

    const modalImg = document.getElementById("modal-img");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const closeModal = document.querySelector(".close-modal");

    // นำข้อมูลจากการ์ดที่คลิกมาใส่ในหน้าต่างขยายรูป
    workCards.forEach(card => {
        card.addEventListener("click", () => {
            modalImg.src = card.querySelector("img").src;
            modalTitle.innerText = card.querySelector("h3").innerText;
            modalDesc.innerText = card.querySelector("p").innerText;
            modal.classList.add("show");
        });
    });

    // ปิดหน้าต่างเมื่อกดปุ่มกากบาท คลิกพื้นหลังมืด หรือกดปุ่ม Esc
    closeModal.addEventListener("click", () => modal.classList.remove("show"));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("show");
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") modal.classList.remove("show");
    });


    // ==========================================
    // 9. การทำงานขณะเลื่อนหน้าจอ (Progress Bar, เมนู Active, Reveal, ปุ่มขึ้นบนสุด)
    // ==========================================
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-menu a");
    const reveals = document.querySelectorAll(".reveal");
    const backToTopBtn = document.getElementById("back-to-top");
    const scrollProgress = document.getElementById("scroll-progress");

    function handleScroll() {
        const scrollY = window.scrollY;

        // คำนวณ % ความคืบหน้าการเลื่อนหน้าเว็บเพื่อปรับความกว้างแถบด้านบน
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0 && scrollProgress) {
            const scrollPercent = (scrollY / docHeight) * 100;
            scrollProgress.style.width = scrollPercent + "%";
        }

        // เปลี่ยนสถานะ .active บนเมนูตามตำแหน่ง Section ที่กำลังเลื่อนดู
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 180;
            if (scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (current && link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });

        // เปิดแอนิเมชันลอยขึ้นเมื่อส่วนนั้นเลื่อนเข้ามาในระยะสายตา
        reveals.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < window.innerHeight - 80) {
                el.classList.add("active");
            }
        });

        // แสดงปุ่มกลับขึ้นด้านบนเมื่อเลื่อนลงมาเกิน 400px
        if (scrollY > 400) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // ทำงานทันทีตั้งแต่เปิดหน้าเว็บ

    // เลื่อนกลับขึ้นบนสุดแบบนุ่มนวลเมื่อกดปุ่ม
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });


    // ==========================================
    // 10. คัดลอกอีเมลอัตโนมัติเมื่อคลิก
    // ==========================================
    const copyEmailBtn = document.getElementById("copy-email");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", () => {
            navigator.clipboard.writeText("duen147022@email.com");
            showToast("คัดลอกอีเมล duen147022@email.com เรียบร้อยแล้วค่ะ ♡");
        });
    }


    // ==========================================
    // 11. จัดการตอนกดส่งฟอร์มติดต่อ
    // ==========================================
    const contactForm = document.querySelector(".contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // กันหน้าเว็บรีเฟรช
            const nameInput = contactForm.querySelector('input[name="name"]').value;
            showToast(`ขอบคุณคุณ ${nameInput} มากๆ นะคะ ♡ เดือนได้รับข้อความเรียบร้อยแล้วค่ะ ✿`);
            contactForm.reset(); // ล้างข้อมูลในฟอร์ม
        });
    }
});