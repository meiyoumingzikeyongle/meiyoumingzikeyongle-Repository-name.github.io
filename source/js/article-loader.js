// source/js/article-loader.js
class ArticleLoader {
    static init() {
        if (!document.querySelector('.directorycontent')) return;

        this.bindEvents();
        this.loadInitialContent();
    }

    static bindEvents() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (!link || link.href.startsWith('#') || link.href.startsWith('javascript:')) return;

            e.preventDefault();
            const sourceContainer = link.closest('[data-content-source]');
            const targetContainer = sourceContainer?.classList.contains('directorycontent') 
                ? '.page' 
                : '.page'; // 默认都加载到.page容器
            
            this.loadContent(link.getAttribute('href'), targetContainer, sourceContainer?.dataset.contentSource);
        });
    }

    static async findFileFromCurrent(relativePath, basePath) {
        // 获取基准目录
        const baseDir = basePath ? basePath.substring(0, basePath.lastIndexOf('/')) : '';
        
        // 尝试的路径队列（当前目录 → 上级目录 → 根目录）
        const pathsToTry = [
            `${baseDir}/${relativePath}`,      // 同级目录
            `${baseDir}/../${relativePath}`,   // 上级目录
            `/${relativePath}`                // 根目录
        ];

        // 尝试每个可能的路径
        for (const path of pathsToTry) {
            const normalizedPath = path.replace(/\/+/g, '/').replace(/\/$/, ''); // 标准化路径
            try {
                const response = await fetch(normalizedPath, { method: 'HEAD' });
                if (response.ok) return normalizedPath;
            } catch (e) {
                console.log(`路径不存在: ${normalizedPath}`);
            }
        }
        
        return null; // 未找到
    }

    static async loadContent(rawPath, containerSelector, basePath) {
        try {
            // 优先处理绝对路径
            if (rawPath.startsWith('/')) {
                const response = await fetch(rawPath);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                
                const container = document.querySelector(containerSelector);
                container.innerHTML = await response.text();
                container.dataset.contentSource = rawPath;
                
                window.history.pushState(
                    { url: rawPath, container: containerSelector },
                    '',
                    rawPath
                );
                return;
            }

            // 相对路径：从当前文件位置开始查找
            const foundPath = await this.findFileFromCurrent(rawPath, basePath);
            if (!foundPath) throw new Error(`找不到文件: ${rawPath}`);

            const response = await fetch(foundPath);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            
            const container = document.querySelector(containerSelector);
            container.innerHTML = await response.text();
            container.dataset.contentSource = foundPath;
            
            window.history.pushState(
                { url: foundPath, container: containerSelector },
                '',
                foundPath
            );

        } catch (error) {
            console.error('加载失败:', error);
            document.querySelector(containerSelector).innerHTML = `
                <div class="error">
                    <h3>内容加载失败</h3>
                    <p>原始路径: ${rawPath}</p>
                    <p>基准路径: ${basePath || '无'}</p>
                    <p>错误: ${error.message}</p>
                    <button onclick="window.ArticleLoader.retry('${rawPath}', '${containerSelector}', '${basePath || ''}')">重试</button>
                </div>
            `;
        }
    }

    static loadInitialContent() {
        const urlParams = new URLSearchParams(window.location.search);
        const contentParam = urlParams.get('content');
        const containerParam = urlParams.get('container') || 'directorycontent';
        
        if (contentParam) {
            this.loadContent(
                decodeURIComponent(contentParam),
                `.${containerParam}`
            );
        }
    }

    static retry(rawPath, containerSelector, basePath) {
        this.loadContent(rawPath, containerSelector, basePath);
    }
}

// 初始化
ArticleLoader.init();
window.ArticleLoader = ArticleLoader;