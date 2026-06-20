/**
 * Brotherhood Studio - Premium Interactivity Script
 * Integrated Libraries: Lenis, GSAP, Three.js, Swiper
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader & Page Reveal
    initLoader();
    
    // 2. Custom Cursor
    initCustomCursor();
    
    // 3. Smooth Scroll (Lenis) & GSAP ScrollTrigger Integration
    const lenis = initSmoothScroll();
    
    // 4. Navbar Scroll Effect
    initNavbarScroll();
    
    // 5. GSAP Scroll Animations & Counters
    initGsapAnimations(lenis);
    
    // 6. Portfolio Filter & Lightbox
    initPortfolio();
    
    // 7. Testimonials Slider (Swiper)
    initTestimonialsSlider();
    
    // 8. Custom Accordion (FAQ)
    initFaqAccordion();
    
    // 9. Three.js - Floating 3D Camera in Hero
    initThreeHeroCamera();
    
    // 10. Three.js - 3D Photo Frame Customizer in Showcase
    initThreeFrameCustomizer();

    // 11. Magnetic Buttons
    initMagneticButtons();

    // 12. PWA Service Worker Registration
    initServiceWorker();

    // 13. Dynamic Instagram Feed
    initInstagramFeed();

    // 14. Interactive Wall Previewer Modal
    initWallPreviewer();

    // 15. Analytics Clicks Tracking
    initAnalyticsTracking();
});

/* =========================================================================
 * 1. Loader & Page Reveal
 * ========================================================================= */
function initLoader() {
    const loader = document.querySelector('.loader-wrapper');
    const heroHeadline = document.querySelector('.hero-headline');
    const heroSubheading = document.querySelector('.hero-subheading');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroLogo = document.querySelector('.hero-logo-box');
    
    // Set timeout to match loader bar animation (2.2s + buffer)
    window.addEventListener('load', () => {
        setTimeout(revealPage, 2200);
    });

    // Fallback if window load takes too long
    setTimeout(() => {
        if (loader && loader.style.opacity !== '0') {
            revealPage();
        }
    }, 4500);

    function revealPage() {
        if (!loader) return;
        
        // Fade out loader
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            
            // GSAP Hero Entry Animation
            if (typeof gsap !== 'undefined') {
                const tl = gsap.timeline();
                
                if (heroLogo) {
                    tl.to(heroLogo, { opacity: 1, scale: 1, duration: 1, ease: 'power4.out' })
                      .to(heroHeadline, { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' }, '-=0.6');
                } else {
                    tl.to(heroHeadline, { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' });
                }
                
                tl.to(heroSubheading, { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }, '-=0.8')
                  .to(heroButtons, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');
            } else {
                // Fallback without GSAP
                if (heroLogo) heroLogo.style.opacity = '1';
                if (heroHeadline) { heroHeadline.style.opacity = '1'; heroHeadline.style.transform = 'translateY(0)'; }
                if (heroSubheading) { heroSubheading.style.opacity = '1'; heroSubheading.style.transform = 'translateY(0)'; }
                if (heroButtons) { heroButtons.style.opacity = '1'; heroButtons.style.transform = 'translateY(0)'; }
            }
        }, 800);
    }
}

/* =========================================================================
 * 2. Custom Cursor
 * ========================================================================= */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.custom-cursor-glow');
    
    if (!cursor || !cursorGlow) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let glowX = 0, glowY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor frame loop
    function animateCursor() {
        // Main cursor follows mouse instantly
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        // Outer glow has inertia/lag for liquid smooth feel
        glowX += (mouseX - glowX) * 0.12;
        glowY += (mouseY - glowY) * 0.12;
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;

        requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Add hover styles
    const hoverElements = document.querySelectorAll('a, button, .filter-btn, .swiper-button-next, .swiper-button-prev, .accordion-header-custom, .insta-item, .portfolio-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });
}

/* =========================================================================
 * 3. Smooth Scroll (Lenis) & GSAP ScrollTrigger Integration
 * ========================================================================= */
function initSmoothScroll() {
    if (typeof Lenis === 'undefined') return null;

    const lenis = new Lenis({
        lerp: 0.1, // Buttery smooth responsive scrolling
        smoothWheel: true,
        smoothTouch: false,
    });

    // Update ScrollTrigger when Lenis scrolls
    if (typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
    }

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Scroll to section links smoothly
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                lenis.scrollTo(targetElement, {
                    offset: -70 // Navbar height offset
                });
            }
        });
    });

    return lenis;
}

/* =========================================================================
 * 4. Navbar Scroll Effect
 * ========================================================================= */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar-premium');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ScrollSpy to update active nav links
    const navLinks = document.querySelectorAll('.nav-link-premium');
    const sections = document.querySelectorAll('section[id], header[id]');

    function updateActiveNavLink() {
        let currentSectionId = 'hero';
        const scrollPosition = window.scrollY + 120; // offset of navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = id;
            }
        });

        // Fallbacks for top and bottom of page
        if (window.scrollY < 100) {
            currentSectionId = 'hero';
        }
        if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 60) {
            currentSectionId = 'contact';
        }

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);
    window.addEventListener('load', updateActiveNavLink);
    updateActiveNavLink();

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

/* =========================================================================
 * 5. GSAP Scroll Animations & Counters
 * ========================================================================= */
function initGsapAnimations(lenis) {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Custom text reveal line-by-line scroll triggers
    const revealTexts = document.querySelectorAll('.reveal-text-trigger');
    revealTexts.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 1.2,
            ease: 'power3.out'
        });
    });

    // About section timeline item scroll reveals
    const timelineCardsRight = document.querySelectorAll('.timeline-item:nth-child(even) .timeline-card');
    timelineCardsRight.forEach(card => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%'
            },
            x: 50,
            opacity: 0,
            duration: 1.0,
            ease: 'power3.out'
        });
    });

    const timelineCardsLeft = document.querySelectorAll('.timeline-item:nth-child(odd) .timeline-card');
    timelineCardsLeft.forEach(card => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%'
            },
            x: -50,
            opacity: 0,
            duration: 1.0,
            ease: 'power3.out'
        });
    });

    // Timeline dots animation
    const timelineDots = document.querySelectorAll('.timeline-dot');
    timelineDots.forEach(dot => {
        gsap.from(dot, {
            scrollTrigger: {
                trigger: dot,
                start: 'top 90%'
            },
            scale: 0,
            duration: 0.6,
            ease: 'back.out(2)'
        });
    });

    // Image reveal animation with sliding wash
    const revealImages = document.querySelectorAll('.reveal-image-container');
    revealImages.forEach(container => {
        const image = container.querySelector('img');
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container,
                start: 'top 80%'
            }
        });

        tl.to(container, {
            onStart: () => container.classList.add('revealed')
        })
        .from(image, {
            scale: 1.2,
            duration: 1.2,
            ease: 'power3.out'
        }, '-=0.2');
    });

    // Why Choose Us Counters
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
        const suffix = counter.getAttribute('data-suffix') || '';
        
        let counterObj = { value: 0 };
        
        gsap.to(counterObj, {
            scrollTrigger: {
                trigger: counter,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            value: target,
            duration: 2.5,
            ease: 'power2.out',
            onUpdate: () => {
                counter.innerText = Math.floor(counterObj.value) + suffix;
            }
        });
    });

    // Parallax background items
    gsap.to('.hero-video-bg', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        yPercent: 30,
        ease: 'none'
    });
}

/* =========================================================================
 * 6. Portfolio Filter & Lightbox
 * ========================================================================= */
function initPortfolio() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    // Lightbox elements
    const lightbox = document.getElementById('portfolio-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (filterButtons.length === 0 || portfolioItems.length === 0) return;

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to current
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCats = item.getAttribute('data-category').split(' ');
                
                if (filterValue === 'all' || itemCats.includes(filterValue)) {
                    item.style.display = 'block';
                    // Trigger fade in animation
                    if (typeof gsap !== 'undefined') {
                        gsap.fromTo(item, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
                    } else {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Lightbox trigger
    const zoomBtns = document.querySelectorAll('.portfolio-zoom-btn');
    zoomBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const parentItem = btn.closest('.portfolio-item');
            const img = parentItem.querySelector('img');
            const title = parentItem.querySelector('.portfolio-title').innerText;
            const cat = parentItem.querySelector('.portfolio-cat').innerText;

            if (lightbox && lightboxImg && lightboxCaption) {
                lightboxImg.src = img.src;
                lightboxCaption.innerText = `${title} (${cat})`;
                lightbox.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Lock scrolling
            }
        });
    });

    // Close lightbox
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });
    }

    // Keyboard ESC close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });

    function closeLightbox() {
        if (lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = ''; // Unlock scrolling
        }
    }
}

/* =========================================================================
 * 7. Testimonials Slider (Swiper)
 * ========================================================================= */
function initTestimonialsSlider() {
    if (typeof Swiper === 'undefined') return;

    new Swiper('.testimonials-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });
}

/* =========================================================================
 * 8. Custom Accordion (FAQ)
 * ========================================================================= */
function initFaqAccordion() {
    const headers = document.querySelectorAll('.accordion-header-custom');
    
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const body = header.nextElementSibling;
            const activeHeader = document.querySelector('.accordion-header-custom.active');
            
            // Collapse open accordion item if clicking a different one
            if (activeHeader && activeHeader !== header) {
                activeHeader.classList.remove('active');
                activeHeader.nextElementSibling.style.maxHeight = '0';
                activeHeader.nextElementSibling.style.paddingTop = '0';
                activeHeader.nextElementSibling.style.paddingBottom = '0';
            }
            
            // Toggle current item
            header.classList.toggle('active');
            
            if (header.classList.contains('active')) {
                body.style.maxHeight = body.scrollHeight + 50 + 'px'; // add buffer for padding
                body.style.paddingTop = '10px';
                body.style.paddingBottom = '24px';
            } else {
                body.style.maxHeight = '0';
                body.style.paddingTop = '0';
                body.style.paddingBottom = '0';
            }
        });
    });
}

/* =========================================================================
 * 9. Three.js - Floating 3D Camera in Hero
 * ========================================================================= */
function initThreeHeroCamera() {
    const canvas = document.getElementById('three-hero-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    try {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        const scene = new THREE.Scene();
        
        // Semi-transparent view
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.z = 8;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create 3D Camera Model Procedurally
        const cameraGroup = new THREE.Group();

        // 1. Camera Main Body
        const bodyGeo = new THREE.BoxGeometry(2.4, 1.5, 0.9);
        const bodyMat = new THREE.MeshStandardMaterial({
            color: 0x121212,
            roughness: 0.5,
            metalness: 0.8
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        cameraGroup.add(body);

        // 2. Camera Top Plate
        const plateGeo = new THREE.BoxGeometry(2.4, 0.2, 0.9);
        const plateMat = new THREE.MeshStandardMaterial({
            color: 0xe0e0e0,
            roughness: 0.2,
            metalness: 0.9
        });
        const plate = new THREE.Mesh(plateGeo, plateMat);
        plate.position.y = 0.85;
        cameraGroup.add(plate);

        // 3. Camera Lens Barrel
        const lensOuterGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.8, 32);
        const lensOuterMat = new THREE.MeshStandardMaterial({
            color: 0x222222,
            roughness: 0.3,
            metalness: 0.8
        });
        const lensOuter = new THREE.Mesh(lensOuterGeo, lensOuterMat);
        lensOuter.rotation.x = Math.PI / 2;
        lensOuter.position.z = 0.7;
        cameraGroup.add(lensOuter);

        // 4. Lens Glass
        const glassGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.1, 32);
        const glassMat = new THREE.MeshStandardMaterial({
            color: 0xF26539, // Brand Accent Orange
            roughness: 0.1,
            metalness: 0.9,
            emissive: 0xF26539,
            emissiveIntensity: 0.2
        });
        const glass = new THREE.Mesh(glassGeo, glassMat);
        glass.rotation.x = Math.PI / 2;
        glass.position.z = 1.1;
        cameraGroup.add(glass);

        // 5. Lens Ring (accent)
        const ringGeo = new THREE.TorusGeometry(0.66, 0.04, 16, 64);
        const ringMat = new THREE.MeshStandardMaterial({
            color: 0xF26539, // Orange Accent Ring
            roughness: 0.2,
            metalness: 0.8
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.z = 1.05;
        cameraGroup.add(ring);

        // 6. Shutter Button
        const buttonGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.15, 16);
        const buttonMat = new THREE.MeshStandardMaterial({
            color: 0xF26539,
            roughness: 0.3,
            metalness: 0.8
        });
        const button = new THREE.Mesh(buttonGeo, buttonMat);
        button.position.set(-0.7, 1.0, 0);
        cameraGroup.add(button);

        // 7. Mode Dial
        const dialGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 16);
        const dialMat = new THREE.MeshStandardMaterial({
            color: 0x333333,
            roughness: 0.4,
            metalness: 0.7
        });
        const dial = new THREE.Mesh(dialGeo, dialMat);
        dial.position.set(0.6, 1.0, 0);
        cameraGroup.add(dial);

        // Scale & Position the camera group
        cameraGroup.position.set(2.2, 0.2, 0);
        cameraGroup.rotation.set(0.2, -0.4, 0.1);
        scene.add(cameraGroup);

        // Adjust positioning based on screen size
        function resizeCameraLayout() {
            if (window.innerWidth < 768) {
                // Mobile: center the camera slightly and scale down
                cameraGroup.position.set(0, -1.2, 0);
                cameraGroup.scale.set(0.7, 0.7, 0.7);
            } else if (window.innerWidth < 1200) {
                // Medium screen
                cameraGroup.position.set(1.5, 0, 0);
                cameraGroup.scale.set(0.9, 0.9, 0.9);
            } else {
                // Large screen
                cameraGroup.position.set(2.4, 0.2, 0);
                cameraGroup.scale.set(1.15, 1.15, 1.15);
            }
        }
        resizeCameraLayout();

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(5, 5, 5);
        scene.add(dirLight);

        // Orange rim light
        const pointLight = new THREE.PointLight(0xF26539, 4, 15);
        pointLight.position.set(-3, -3, 3);
        scene.add(pointLight);

        // Track if canvas is visible on screen to save performance
        let isHeroCanvasVisible = true;
        if (typeof IntersectionObserver !== 'undefined') {
            const heroObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    isHeroCanvasVisible = entry.isIntersecting;
                });
            }, { threshold: 0.05 });
            heroObserver.observe(canvas);
        }

        // Animation loop
        const clock = new THREE.Clock();
        
        // Track mouse to rotate camera model slightly
        let targetRotX = 0.2;
        let targetRotY = -0.4;
        
        window.addEventListener('mousemove', (e) => {
            if (!isHeroCanvasVisible) return;
            // Normalized coordinates (-1 to 1)
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = -(e.clientY / window.innerHeight) * 2 + 1;
            
            // Adjust targets slightly based on screen orientation
            if (window.innerWidth >= 768) {
                targetRotX = 0.2 + y * 0.3;
                targetRotY = -0.4 + x * 0.4;
            }
        });

        function animate() {
            requestAnimationFrame(animate);

            if (!isHeroCanvasVisible) return;

            const elapsedTime = clock.getElapsedTime();

            // Floating movement
            cameraGroup.position.y += Math.sin(elapsedTime * 1.5) * 0.0025;
            
            // Elastic rotate interpolation towards mouse
            cameraGroup.rotation.x += (targetRotX - cameraGroup.rotation.x) * 0.05;
            cameraGroup.rotation.y += (targetRotY - cameraGroup.rotation.y) * 0.05;
            cameraGroup.rotation.z += (Math.sin(elapsedTime * 0.5) * 0.02 - cameraGroup.rotation.z) * 0.05;

            // Extra spin if page scrolls
            if (typeof ScrollTrigger !== 'undefined') {
                const scrollY = window.scrollY;
                cameraGroup.rotation.y = targetRotY + scrollY * 0.0015;
            }

            renderer.render(scene, camera);
        }
        
        animate();

        // Responsive Resize
        window.addEventListener('resize', () => {
            const w = canvas.parentElement.clientWidth;
            const h = canvas.parentElement.clientHeight;
            
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
            resizeCameraLayout();
        });

    } catch (e) {
        console.warn("Three.js Hero Camera error:", e);
    }
}

/* =========================================================================
 * 10. Three.js - 3D Photo Frame Customizer in Showcase
 * ========================================================================= */
function initThreeFrameCustomizer() {
    const canvas = document.getElementById('three-frame-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    try {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        const scene = new THREE.Scene();
        
        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.z = 6;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create the 3D frame group
        const frameGroup = new THREE.Group();

        // Textures
        const textureLoader = new THREE.TextureLoader();
        
        // Load the showcase image as frame texture. If it fails, fallback to simple orange color.
        let photoMat = new THREE.MeshStandardMaterial({
            color: 0x444444,
            roughness: 0.8
        });

        // Use our copied showcase1 image
        textureLoader.load('assets/images/showcase1.jpg', 
            (texture) => {
                texture.wrapS = THREE.ClampToEdgeWrapping;
                texture.wrapT = THREE.ClampToEdgeWrapping;
                texture.minFilter = THREE.LinearFilter;
                photoMat = new THREE.MeshStandardMaterial({
                    map: texture,
                    roughness: 0.1,
                    metalness: 0.1
                });
                photoMesh.material = photoMat;
            },
            undefined,
            (err) => {
                console.warn("Could not load showcase1 texture, using default material.", err);
            }
        );

        // 1. Photo mesh (center panel)
        const photoGeo = new THREE.BoxGeometry(2.0, 2.7, 0.05);
        const photoMesh = new THREE.Mesh(photoGeo, photoMat);
        photoMesh.position.z = 0.025;
        frameGroup.add(photoMesh);

        // 2. Custom Frame Border Mesh
        const borderGeo = new THREE.BoxGeometry(2.3, 3.0, 0.15);
        
        // Frame Material presets
        const frameMaterials = {
            wooden: new THREE.MeshStandardMaterial({
                color: 0x5c4033, // Rich Wood Brown
                roughness: 0.7,
                metalness: 0.1
            }),
            acrylic: new THREE.MeshStandardMaterial({
                color: 0x111111, // Glossy Black Acrylic
                roughness: 0.1,
                metalness: 0.9,
                clearcoat: 1.0,
                clearcoatRoughness: 0.1
            }),
            canvas: new THREE.MeshStandardMaterial({
                color: 0xcccccc, // Matte Canvas Frame Wrap (light gray border)
                roughness: 0.9,
                metalness: 0.0
            }),
            led: new THREE.MeshStandardMaterial({
                color: 0x222222,
                roughness: 0.5,
                metalness: 0.8
            })
        };

        const borderMesh = new THREE.Mesh(borderGeo, frameMaterials.wooden);
        frameGroup.add(borderMesh);

        // LED Neon Strip Mesh (only active in LED mode)
        const ledStripGeo = new THREE.BoxGeometry(2.4, 3.1, 0.05);
        const ledStripMat = new THREE.MeshBasicMaterial({
            color: 0xF26539, // Neon glowing orange border
            visible: false
        });
        const ledStripMesh = new THREE.Mesh(ledStripGeo, ledStripMat);
        ledStripMesh.position.z = -0.05;
        frameGroup.add(ledStripMesh);

        // Matte board inside frame
        const matteGeo = new THREE.BoxGeometry(2.15, 2.85, 0.1);
        const matteMat = new THREE.MeshStandardMaterial({
            color: 0xffffff, // White mat border
            roughness: 0.8
        });
        const matteMesh = new THREE.Mesh(matteGeo, matteMat);
        matteMesh.position.z = 0.01;
        frameGroup.add(matteMesh);

        scene.add(frameGroup);
        
        // Initial rotation
        frameGroup.rotation.set(0.3, -0.4, 0);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
        dirLight.position.set(5, 8, 5);
        scene.add(dirLight);

        const orangeGlowLight = new THREE.PointLight(0xF26539, 0, 10);
        orangeGlowLight.position.set(0, 0, -1);
        scene.add(orangeGlowLight);

        // Interactive Mouse Drag controls (Manual orbit rotation)
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };

        canvas.addEventListener('mousedown', (e) => {
            isDragging = true;
        });

        canvas.addEventListener('mousemove', (e) => {
            const deltaMove = {
                x: e.offsetX - previousMousePosition.x,
                y: e.offsetY - previousMousePosition.y
            };

            if (isDragging) {
                frameGroup.rotation.y += deltaMove.x * 0.008;
                frameGroup.rotation.x += deltaMove.y * 0.008;
            }

            previousMousePosition = {
                x: e.offsetX,
                y: e.offsetY
            };
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        // Touch support for mobile
        canvas.addEventListener('touchstart', (e) => {
            isDragging = true;
            const touch = e.touches[0];
            previousMousePosition = {
                x: touch.clientX,
                y: touch.clientY
            };
        });

        canvas.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const touch = e.touches[0];
            const deltaMove = {
                x: touch.clientX - previousMousePosition.x,
                y: touch.clientY - previousMousePosition.y
            };

            frameGroup.rotation.y += deltaMove.x * 0.008;
            frameGroup.rotation.x += deltaMove.y * 0.008;

            previousMousePosition = {
                x: touch.clientX,
                y: touch.clientY
            };
        });

        window.addEventListener('touchend', () => {
            isDragging = false;
        });

        // Handle frame selection clicks
        const selectorButtons = document.querySelectorAll('.frame-selector-btn');
        selectorButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                selectorButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const type = btn.getAttribute('data-frame-type');
                
                // Hide LED neon by default
                ledStripMesh.material.visible = false;
                orangeGlowLight.intensity = 0;

                // Update frame material and texture logic
                if (type === 'wooden') {
                    borderMesh.material = frameMaterials.wooden;
                    matteMesh.material.color.setHex(0xffffff); // white matting
                } else if (type === 'acrylic') {
                    borderMesh.material = frameMaterials.acrylic;
                    matteMesh.material.color.setHex(0x1a1a1a); // dark dark gray matting
                } else if (type === 'canvas') {
                    borderMesh.material = frameMaterials.canvas;
                    matteMesh.material.color.setHex(0xdddddd);
                } else if (type === 'led') {
                    borderMesh.material = frameMaterials.led;
                    ledStripMesh.material.visible = true;
                    orangeGlowLight.intensity = 5;
                    matteMesh.material.color.setHex(0x0a0a0a); // black matting
                }
            });
        });

        // Track if canvas is visible on screen to save performance
        let isFrameCanvasVisible = true;
        if (typeof IntersectionObserver !== 'undefined') {
            const frameObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    isFrameCanvasVisible = entry.isIntersecting;
                });
            }, { threshold: 0.05 });
            frameObserver.observe(canvas);
        }

        // Render loop
        function animate() {
            requestAnimationFrame(animate);

            if (!isFrameCanvasVisible) return;

            // Auto floating rotation if user is not actively dragging
            if (!isDragging) {
                frameGroup.rotation.y += 0.003;
                // Clamp X rotation to avoid flipping upside down easily
                frameGroup.rotation.x += (0.25 - frameGroup.rotation.x) * 0.02;
            }

            renderer.render(scene, camera);
        }
        animate();

        // Resize handler
        window.addEventListener('resize', () => {
            const w = canvas.parentElement.clientWidth;
            const h = canvas.parentElement.clientHeight;
            
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        });

    } catch (e) {
        console.warn("Three.js Frame Customizer error:", e);
    }
}

/* =========================================================================
 * 11. Magnetic Buttons
 * ========================================================================= */
function initMagneticButtons() {
    const magneticWraps = document.querySelectorAll('.magnetic-wrap');
    
    if (window.innerWidth < 1024) return; // Don't run on tablet/mobile

    magneticWraps.forEach(wrap => {
        const btn = wrap.querySelector('.btn-premium');
        if (!btn) return;

        wrap.addEventListener('mousemove', (e) => {
            const bound = wrap.getBoundingClientRect();
            // Mouse coordinates relative to wrap center
            const x = e.clientX - (bound.left + bound.width / 2);
            const y = e.clientY - (bound.top + bound.height / 2);
            
            // Attract the button towards cursor
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, {
                    x: x * 0.35,
                    y: y * 0.35,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            } else {
                btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
            }
        });

        wrap.addEventListener('mouseleave', () => {
            // Snap back
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, {
                    x: 0,
                    y: 0,
                    duration: 0.6,
                    ease: 'elastic.out(1, 0.4)'
                });
            } else {
                btn.style.transform = 'translate(0px, 0px)';
            }
        });
    });
}

/* =========================================================================
 * 12. PWA Service Worker Registration
 * ========================================================================= */
function initServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js')
                .then(reg => {
                    console.log('Service Worker registered successfully with scope:', reg.scope);
                })
                .catch(err => {
                    console.error('Service Worker registration failed:', err);
                });
        });
    }
}

/* =========================================================================
 * 13. Dynamic Instagram Feed (Phase 2, Point 2)
 * ========================================================================= */
function initInstagramFeed() {
    const grid = document.getElementById('insta-grid');
    if (!grid) return;

    // Secure token configuration pattern
    const ACCESS_TOKEN = window.INSTAGRAM_ACCESS_TOKEN || ''; 

    if (!ACCESS_TOKEN) {
        console.log("Instagram access token not configured. Using static fallback grid.");
        return;
    }

    const url = `https://graph.instagram.com/me/media?fields=id,media_type,media_url,permalink,thumbnail_url,caption&limit=6&access_token=${ACCESS_TOKEN}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data && data.data && data.data.length > 0) {
                grid.innerHTML = '';
                data.data.forEach(post => {
                    const mediaUrl = post.media_type === 'VIDEO' ? (post.thumbnail_url || post.media_url) : post.media_url;
                    const captionText = post.caption ? post.caption.substring(0, 100) + '...' : 'View on Instagram';
                    
                    const item = document.createElement('a');
                    item.href = post.permalink;
                    item.target = '_blank';
                    item.rel = 'noopener noreferrer';
                    item.className = 'insta-item';
                    
                    item.innerHTML = `
                        <img src="${mediaUrl}" alt="${escapeHtml(captionText)}">
                        <div class="insta-overlay">
                            <i class="fab fa-instagram"></i>
                            <span>View Post</span>
                        </div>
                    `;
                    grid.appendChild(item);
                });
            }
        })
        .catch(err => {
            console.warn("Failed to fetch Instagram Graph API feed, using fallback grid:", err);
        });
}

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/* =========================================================================
 * 14. Interactive Wall Previewer Modal (Phase 2, Point 2)
 * ========================================================================= */
function initWallPreviewer() {
    const openBtn = document.getElementById('open-wall-preview-btn');
    const closeBtn = document.getElementById('close-wall-modal-btn');
    const modal = document.getElementById('wall-preview-modal');
    
    if (!openBtn || !closeBtn || !modal) return;
    
    const wallScene = document.getElementById('wall-scene');
    const hangingFrame = document.getElementById('hanging-frame');
    const frameImg = document.getElementById('wall-frame-img');
    const fileUpload = document.getElementById('wall-photo-upload');
    const enquireBtn = document.getElementById('wall-enquire-btn');
    
    let activeBg = 'living-room';
    let activeFrame = 'wooden';
    
    const bgUrls = {
        'living-room': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
        'bedroom': 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
        'workspace': 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80'
    };
    
    // Open Modal
    openBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; 
        if (typeof gtag !== 'undefined') {
            gtag('event', 'open_wall_previewer');
        }
    });
    
    // Close Modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = ''; 
    });
    
    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    // Background changes
    const bgButtons = modal.querySelectorAll('[data-bg]');
    bgButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            bgButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            activeBg = btn.getAttribute('data-bg');
            if (bgUrls[activeBg]) {
                wallScene.style.backgroundImage = `url('${bgUrls[activeBg]}')`;
            }
            updateWhatsAppLink();
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'wall_previewer_change_bg', { 'environment': activeBg });
            }
        });
    });
    
    // Frame finish changes
    const frameButtons = modal.querySelectorAll('[data-frame]');
    frameButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            frameButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            activeFrame = btn.getAttribute('data-frame');
            
            // Remove previous classes
            hangingFrame.className = 'hanging-frame-container';
            
            // Add selected style class
            hangingFrame.classList.add(`${activeFrame}-style`);
            
            updateWhatsAppLink();
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'wall_previewer_change_frame', { 'frame_type': activeFrame });
            }
        });
    });
    
    // Photo upload handler
    if (fileUpload) {
        fileUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    frameImg.src = event.target.result;
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'wall_previewer_custom_upload');
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Update WhatsApp link dynamic message
    function updateWhatsAppLink() {
        const text = encodeURIComponent(`Hi Brotherhood Studio, I would like to order a Custom Frame. Configuration:\n- Frame Type: ${activeFrame.toUpperCase()}\n- Preview Environment: ${activeBg.toUpperCase()}\n\nPlease guide me on sizes and pricing!`);
        enquireBtn.href = `https://wa.me/918248610196?text=${text}`;
    }
    
    updateWhatsAppLink();
}

/* =========================================================================
 * 15. Analytics Clicks Tracking (Phase 5, Point 2)
 * ========================================================================= */
function initAnalyticsTracking() {
    if (typeof gtag === 'undefined') return;

    // Track all WhatsApp links
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', () => {
            gtag('event', 'whatsapp_click', {
                'link_text': link.innerText.trim(),
                'destination': link.getAttribute('href')
            });
        });
    });

    // Track frame Customizer clicks
    const customizerSelectorBtns = document.querySelectorAll('.frame-selector-btn');
    customizerSelectorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            gtag('event', 'customizer_select_material', {
                'material': btn.getAttribute('data-frame-type')
            });
        });
    });

    // Track phone link clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', () => {
            gtag('event', 'phone_call_click', {
                'number': link.getAttribute('href')
            });
        });
    });
}
