// ==========================================
// main.js
// 个人网站首页交互逻辑
// 当前功能：
// - 语言切换器（English / 简体中文）
// - landing至Main内容的点击切换
// ==========================================


// ==========================================
// 获取页面中的关键元素
// ==========================================

// 获取右上角 🌐 按钮 & 语言下拉菜单
const languageBtn = document.getElementById("languageBtn");
const languageDropdown = document.getElementById("languageDropdown");


// ==========================================
// 点击 🌐 按钮时，展开 / 收起语言菜单
// ==========================================

if (languageBtn) {
    languageBtn.addEventListener("click", () => {
        // toggle() 的作用：如果当前有 "show" 类，就移除，如果当前没有 "show" 类，就添加
        languageDropdown.classList.toggle("show");
    });
}


// ==========================================
// 点击页面其他区域时，自动关闭语言菜单
// ==========================================

document.addEventListener("click", (event) => {
    // 如果点击的地方既不是按钮，也不是菜单本身
    if (
        languageBtn &&
        languageDropdown &&
        !languageBtn.contains(event.target) &&
        !languageDropdown.contains(event.target)
    ) {
        languageDropdown.classList.remove("show");
    }
});


// ==========================================
// 核心函数：设置页面语言
// ==========================================

function setLanguage(lang) {
    const elements = document.querySelectorAll("[data-en][data-zh]");

    elements.forEach((element) => {
        // 根据传入的 lang（"en" 或 "zh"）去取对应的 data-en 或 data-zh 内容
        const translatedText = element.getAttribute(`data-${lang}`);

        // 若成功取到文本，就替换页面显示内容
        if (translatedText) {
            element.textContent = translatedText;
        }
    });

    // 把用户选择的语言存到浏览器本地，下次刷新页面时，还能记住用户上次选的是哪种语言
    localStorage.setItem("language", lang);

    // 同步修改 <html lang="..."> 属性，对浏览器、搜索引擎和无障碍访问（accessibility）更规范
    document.documentElement.lang = lang;

    if (languageDropdown) {
        languageDropdown.classList.remove("show");
    }
}


// ==========================================
// 页面加载完成后，初始化语言
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // 从 localStorage 中读取之前保存的语言设置
    const savedLanguage = localStorage.getItem("language");

    // 如果之前有保存过语言，就用保存的语言，否则默认使用英语 "en"
    const defaultLanguage = savedLanguage || "en";

    setLanguage(defaultLanguage);
});

// 滚动到主内容
function scrollToContent() {
    const section = document.getElementById("main-content");

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// ==========================================
// 以后可以继续在这个文件里添加更多功能，例如：
// - 深色模式 dark mode
// - 手机端导航菜单 mobile menu
// - 滚动动画 scroll animation
// ==========================================