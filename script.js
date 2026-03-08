document.addEventListener('DOMContentLoaded', function() {
    // Typing animation setup
    // Using backticks (``) allows for multi-line strings without errors
    const text1 = `I enjoy researching users, exploring color systems, and designing interactions that feel simple and natural. I love turning complex ideas into clean, user-friendly digital experiences while continuously learning and improving my design process.`;

    const text2 = `I am currently an IT student pursuing my BE degree, and during my
        studies I explored different areas within the IT field to discover
        what truly interests me. Through that process, I found myself drawn to
        UI/UX design, as I enjoy thinking about how digital products look,
        feel, and work for users. I chose to focus on this field because it
        allows me to combine creativity with problem solving in a meaningful
        way. For my design work, I mainly use Figma to create interfaces and
        prototypes while continuing to learn and improve my skills through
        practice and projects. My goal is to grow into a professional UI/UX
        designer who can contribute to building useful and user-friendly
        digital products. I am committed to developing both my design thinking
        and practical skills as I move forward in this career path.`;

    const speed = 30;
    
    // Function to handle typing for a specific element
    function typeWriter(elementId, content, index) {
        const element = document.getElementById(elementId);
        if (element && index < content.length) {
            element.innerHTML += content.charAt(index);
            setTimeout(() => {
                typeWriter(elementId, content, index + 1);
            }, speed);
        }
    }

    // Start both animations
    typeWriter("typing-text", text1, 0);
    typeWriter("textbox", text2, 0);

    // Smooth scroll navigation
    document.querySelectorAll('.nvd2 a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});