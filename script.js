document.addEventListener('DOMContentLoaded', () => {
    console.log("Welcome to Kazuteru's Simple Website!");
    
    const items = document.querySelectorAll('.hobbies li');
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(10px)';
        item.style.transition = `opacity 0.5s ease ${index * 0.2 + 0.5}s, transform 0.5s ease ${index * 0.2 + 0.5}s`;
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100);
    });
});
