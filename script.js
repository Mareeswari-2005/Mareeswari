
        
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        
        const links = document.querySelectorAll('.nav-links a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
        
    
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
        
        
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        // Project Management Functions
function openProject(projectId) {
    // You can customize this function to redirect to actual project URLs
    const projectUrls = {
        'bus-attendance': 'https://your-bus-attendance-project.com',
        'sara': 'https://your-sara-project.com'
    };
    
    const url = projectUrls[projectId];
    if (url) {
        window.open(url, '_blank');
    } else {
        showProjectModal(projectId);
    }
}

function openProjectDemo(projectId) {
    const demoUrls = {
        'bus-attendance': 'https://bus-attendance-demo.com',
        'sara': 'https://sara-mobile-app.onrender.com' // Your Render URL
    };
    
    const url = demoUrls[projectId];
    if (url) {
        window.open(url, '_blank');
    }
}

function openProjectCode(projectId) {
    const codeUrls = {
        'bus-attendance': 'https://github.com/Mareeswari-2005/transport-attendence-system',
        'sara': 'https://github.com/Mareeswari-2005/Sara-Mobile-app'
    };
    
    const url = codeUrls[projectId];
    if (url) {
        window.open(url, '_blank');
    }
}

function showProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalProjectTitle');
    const modalDescription = document.getElementById('modalProjectDescription');
    const modalFeatures = document.getElementById('modalProjectFeatures');
    
    const projectData = {
        'bus-attendance': {
            title: 'Bus Attendance System',
            description: 'A comprehensive web-based application designed to streamline student attendance management for college bus services.',
            features: [
                'Real-time attendance tracking',
                'Firebase database integration',
                'Printable attendance reports',
                'Mobile-responsive design'
            ]
        },
        'sara': {
            title: 'SARA - Smart Road Assistance',
            description: 'A full-stack mobile web application connecting users with nearby mechanics for emergency roadside assistance.',
            features: [
                'Mechanic registration and profiles',
                'Direct call and WhatsApp integration',
                'Emergency contact features'
            ]
        }
    };
    
    const data = projectData[projectId];
    if (data && modal) {
        modalTitle.textContent = data.title;
        modalDescription.textContent = data.description;
        
        modalFeatures.innerHTML = data.features.map(feature => 
            `<li>${feature}</li>`
        ).join('');
        
        modal.classList.add('active');
    }
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target === modal) {
        closeProjectModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProjectModal();
    }
});
