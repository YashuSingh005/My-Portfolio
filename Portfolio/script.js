
        // Typing Effect
        const typingText = document.getElementById('typingText');
        const typingStrings = [
            "Web Developer",
            "Game Developer",
            "Problem Solver",
            "4th Sem CS Student",
            "UI/UX Enthusiast",
            "Full Stack Learner"
        ];
        let stringIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeEffect() {
            const currentString = typingStrings[stringIndex];
            
            if (isDeleting) {
                // Delete character
                typingText.textContent = currentString.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                // Type character
                typingText.textContent = currentString.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            // If word is complete
            if (!isDeleting && charIndex === currentString.length) {
                isDeleting = true;
                typingSpeed = 1000; // Pause at end
            } 
            // If word is deleted
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                stringIndex = (stringIndex + 1) % typingStrings.length;
                typingSpeed = 500; // Pause before next word
            }

            setTimeout(typeEffect, typingSpeed);
        }

        // Initialize typing effect
        setTimeout(typeEffect, 1000);

        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');

        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Skills Data - ADD YOUR SKILLS HERE
        const skillsData = [
            {
                name: "HTML",
                description: "Semantic markup, accessibility, modern HTML5 features. I build clean, structured web pages.",
                icon: "fab fa-html5"
            },
            {
                name: "CSS",
                description: "Responsive design, flexbox, grid, animations. I create visually appealing interfaces.",
                icon: "fab fa-css3-alt"
            },
            {
                name: "JavaScript",
                description: "ES6+, DOM manipulation, async programming, game development with HTML5 Canvas.",
                icon: "fab fa-js"
            },
            {
                name: "SQL",
                description: "Database design, complex queries, optimization, and efficient data modeling.",
                icon: "fas fa-database"
            },
            {
                name: "C++",
                description: "Object-oriented programming, algorithms, data structures, and problem-solving.",
                icon: "fas fa-cogs"
            },
            {
                name: "Game Development",
                description: "HTML5 Canvas games with physics, collision detection, and particle systems.",
                icon: "fas fa-gamepad"
            }
            // ADD MORE SKILLS HERE - Copy the format above
        ];

        // Projects Data - ADD YOUR PROJECTS HERE
        const projectsData = [
            {
                name: "Calculator",
                description: "A fully interactive space shooter game built with HTML5 Canvas, featuring jet effects, particle systems, and enemy AI. Includes proper UI/UX with smooth animations.",
                technologies: "HTML5, CSS3, JavaScript, Canvas API",
                githubLink: "https://github.com/YashuSingh005/My-Portfolio/tree/406eb41e320eed7fe2a095792a64837f684adfb3/Calculator",
                icon: "fas fa-rocket"
            },
            {
                name: "Code Editor",
                description: "A responsive portfolio website with dark theme, typing effects, and project showcase. Features smooth animations and a contact form.",
                technologies: "HTML5, CSS3, JavaScript",
                githubLink: "https://github.com/YashuSingh005/My-Portfolio/tree/406eb41e320eed7fe2a095792a64837f684adfb3/Code_Editer",
                icon: "fas fa-laptop-code"
            }
            // ADD MORE PROJECTS HERE - Copy the format above
            // Example:
            // {
            //     name: "Project Name",
            //     description: "Project description here",
            //     technologies: "Tech used",
            //     githubLink: "https://github.com/yourusername/project",
            //     icon: "fas fa-icon-name"
            // }
        ];

        // Render Skills
        const skillsContainer = document.getElementById('skillsContainer');

        function renderSkills() {
            skillsContainer.innerHTML = '';
            skillsData.forEach((skill, index) => {
                const skillCard = document.createElement('div');
                skillCard.className = 'skill-card';
                skillCard.innerHTML = `
                    <div class="skill-icon">
                        <i class="${skill.icon}"></i>
                    </div>
                    <h3>${skill.name}</h3>
                    <p>${skill.description}</p>
                `;
                skillsContainer.appendChild(skillCard);
            });
            
            // Animate skill cards on scroll
            animateOnScroll('.skill-card');
        }

        // Render Projects
        const projectsContainer = document.getElementById('projectsContainer');

        function renderProjects() {
            projectsContainer.innerHTML = '';
            projectsData.forEach((project, index) => {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card';
                projectCard.innerHTML = `
                    <div class="project-header">
                        <h3><i class="${project.icon}"></i> ${project.name}</h3>
                        <div class="tech">${project.technologies}</div>
                    </div>
                    <div class="project-content">
                        <p class="project-description">${project.description}</p>
                        <div class="project-link-container">
                            <a href="${project.githubLink}" target="_blank" class="project-link">
                                <i class="fab fa-github"></i> View Code on GitHub
                            </a>
                        </div>
                    </div>
                `;
                projectsContainer.appendChild(projectCard);
            });
            
            // Animate project cards on scroll
            animateOnScroll('.project-card');
        }

        // Animate elements on scroll
        function animateOnScroll(selector) {
            const observerOptions = {
                threshold: 0.2
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, observerOptions);

            setTimeout(() => {
                document.querySelectorAll(selector).forEach(element => {
                    observer.observe(element);
                });
            }, 300);
        }

        // Contact form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // In a real implementation, you would send this data to a server
            alert(`Thank you, ${name}! Your message has been sent. I'll get back to you at ${email} soon.`);
            
            // Reset form
            this.reset();
        });

        // Scroll to top functionality
        const scrollTopBtn = document.getElementById('scrollTop');

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('active');
            } else {
                scrollTopBtn.classList.remove('active');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Set current year in footer
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        // Smooth scrolling for navigation links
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

        // Initialize everything when DOM loads
        document.addEventListener('DOMContentLoaded', () => {
            // Render skills and projects
            renderSkills();
            renderProjects();
        });
  