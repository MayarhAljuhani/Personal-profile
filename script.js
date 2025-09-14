
        document.addEventListener('DOMContentLoaded', function() {
            const icons = document.querySelectorAll('.icons i');
            
            // إضافة تأثيرات عند تمرير الماوس
            icons.forEach(icon => {
                icon.addEventListener('mouseenter', function() {
                    this.style.transform = 'translate(-50%, -50%) scale(1.2)';
                });
                
                icon.addEventListener('mouseleave', function() {
                    this.style.transform = 'translate(-50%, -50%)';
                });
            });
        });