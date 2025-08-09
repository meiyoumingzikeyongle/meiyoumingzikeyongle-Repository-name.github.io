// source/js/index-navigator.js
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.content__panel')) return; // 只在index.html运行

    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link || link.href.startsWith('#') || link.href.startsWith('javascript:')) return;

        // 处理index.html中的链接
        if (link.closest('.content__panel')) {
            e.preventDefault();
            const rawPath = link.getAttribute('href');
            
            // 创建新窗口并传递参数
            const newWindow = window.open('', '_blank');
            newWindow.location.href = `page.html?content=${encodeURIComponent(rawPath)}&container=directorycontent`;
        }
    });
});