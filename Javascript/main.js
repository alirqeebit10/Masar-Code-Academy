
const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector("#site-navigation");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle?.querySelector("i");
const storedTheme = (() => {
    try {
        return localStorage.getItem("masar-code-theme");
    } catch (error) {
        return null;
    }
})();
let currentTheme = storedTheme === "dark" ? "dark" : "light";

const applyTheme = (theme) => {
    currentTheme = theme;
    document.documentElement.dataset.theme = theme;

    if (themeToggle && themeIcon) {
        const isDark = theme === "dark";
        themeIcon.className = isDark ? "fa-solid fa-moon" : "fa-solid fa-sun";
        themeToggle.setAttribute("aria-label", isDark ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي");
        themeToggle.setAttribute("title", isDark ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي");
    }
};

applyTheme(currentTheme);

themeToggle?.addEventListener("click", () => {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
        localStorage.setItem("masar-code-theme", nextTheme);
    } catch (error) {
        // The current page still changes theme when persistent storage is unavailable.
    }
});

if (menuToggle && siteNavigation) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "فتح القائمة");
        siteNavigation.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.setAttribute("aria-label", isExpanded ? "فتح القائمة" : "إغلاق القائمة");
        siteNavigation.classList.toggle("is-open", !isExpanded);
    });

    siteNavigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });
}

function runCode() {
    let code = document.getElementById("code").value;
    document.getElementById("result").srcdoc = code;
}

function copyCode() {
    const codeArea = document.getElementById("code");
    const copyButton = document.querySelector(".copy-btn");
    const originalText = copyButton.textContent;

    codeArea.focus();
    codeArea.select();

    try {
        navigator.clipboard.writeText(codeArea.value)
            .then(() => {
                copyButton.textContent = "تم النسخ";
                setTimeout(() => {
                    copyButton.textContent = originalText;
                }, 1200);
            })
            .catch(() => {
                document.execCommand("copy");
                copyButton.textContent = "تم النسخ";
                setTimeout(() => {
                    copyButton.textContent = originalText;
                }, 1200);
            });
    } catch (error) {
        document.execCommand("copy");
        copyButton.textContent = "تم النسخ";
        setTimeout(() => {
            copyButton.textContent = originalText;
        }, 1200);
    }
}

const cssCodeEditor = document.querySelector("#css-code");
const cssPreview = document.querySelector("#css-preview");
const runCssButton = document.querySelector("#run-css");
const resetCssButton = document.querySelector("#reset-css");

if (cssCodeEditor && cssPreview && runCssButton && resetCssButton) {
    const defaultCss = cssCodeEditor.value;
    const previewDocument = `<!doctype html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        * { box-sizing: border-box; }
        body {
            display: grid;
            min-height: 100vh;
            margin: 0;
            padding: 24px;
            place-items: center;
            background: #f3f7f5;
            color: #183247;
            font-family: sans-serif;
        }
        .demo-card { width: 100%; }
        .demo-label { color: #4b6471; font-size: 14px; }
        .notice, .panel { padding: 12px; background: #e8f1ed; }
        .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
        .card { padding: 12px; border: 1px solid #cbd8d4; border-radius: 8px; }
        .toolbar { display: flex; align-items: center; gap: 12px; }
        #user-css { display: block; }
    </style>
    <style id="user-css"></style>
</head>
<body>
    <article class="demo-card">
        <span class="demo-label">معاينة مباشرة</span>
        <h1 id="page-title">بطاقة تعليمية</h1>
        <p class="article-text">غيّر الألوان والمسافات والحدود في المحرر، ثم شغّل CSS لمشاهدة النتيجة.</p>
        <div class="notice">مثال على عنصر تنبيه</div>
        <section class="cards">
            <article class="card profile"><h2>بطاقة أولى</h2><p>محتوى تجريبي</p></article>
            <article class="card"><h2>بطاقة ثانية</h2><p>محتوى إضافي</p></article>
        </section>
        <div class="toolbar">
            <a href="#preview-link">رابط تجريبي</a>
            <button class="demo-button" type="button">زر تجريبي</button>
        </div>
    </article>
</body>
</html>`;

    const applyCss = () => {
        const userStyle = cssPreview.contentDocument?.querySelector("#user-css");
        if (!userStyle) return false;
        userStyle.textContent = cssCodeEditor.value;
        return true;
    };

    cssPreview.addEventListener("load", () => {
        applyCss();
        document.querySelector("#playground-status").textContent = "المعاينة جاهزة.";
    });
    cssPreview.srcdoc = previewDocument;

    runCssButton.addEventListener("click", () => {
        const applied = applyCss();
        document.querySelector("#playground-status").textContent = applied
            ? "تم تطبيق CSS على عناصر المعاينة."
            : "المعاينة قيد التحميل، وسيتم تطبيق CSS عند جاهزيتها.";
    });

    resetCssButton.addEventListener("click", () => {
        cssCodeEditor.value = defaultCss;
        const applied = applyCss();
        document.querySelector("#playground-status").textContent = applied
            ? "تمت استعادة المثال الافتراضي."
            : "ستتم استعادة المثال عند جاهزية المعاينة.";
    });
}

const cppCodeEditor = document.querySelector("#cpp-code");
const cppInputEditor = document.querySelector("#cpp-input");
const cppOutput = document.querySelector("#cpp-output");
const cppStatus = document.querySelector("#cpp-status");
const runCppButton = document.querySelector("#run-cpp");
const resetCppButton = document.querySelector("#reset-cpp");

if (cppCodeEditor && cppInputEditor && cppOutput && cppStatus && runCppButton && resetCppButton) {
    const defaultCppCode = cppCodeEditor.value;
    const defaultCppInput = cppInputEditor.value;
    const outputLimit = 12000;

    runCppButton.addEventListener("click", () => {
        if (!window.JSCPP) {
            cppStatus.textContent = "تعذر تحميل مفسر C++؛ تحقق من اتصال الإنترنت وأعد تحميل الصفحة.";
            return;
        }

        let output = "";
        let outputWasLimited = false;
        cppStatus.textContent = "جارٍ التنفيذ...";

        try {
            const exitCode = window.JSCPP.run(cppCodeEditor.value, cppInputEditor.value, {
                maxTimeout: 3000,
                stdio: {
                    write(chunk) {
                        if (output.length >= outputLimit) {
                            outputWasLimited = true;
                            return;
                        }
                        const remaining = outputLimit - output.length;
                        output += String(chunk).slice(0, remaining);
                        if (String(chunk).length > remaining) outputWasLimited = true;
                    }
                }
            });

            cppOutput.textContent = output || "انتهى البرنامج دون طباعة مخرجات.";
            if (outputWasLimited) cppOutput.textContent += "\n... تم اختصار المخرجات الطويلة.";
            cppStatus.textContent = `اكتمل التنفيذ (رمز الخروج: ${exitCode?.v ?? exitCode ?? 0}).`;
        } catch (error) {
            cppOutput.textContent = output ? `${output}\n` : "";
            cppOutput.textContent += `خطأ أثناء التنفيذ: ${error.message || error}`;
            cppStatus.textContent = "انتهى التنفيذ بسبب خطأ.";
        }
    });

    resetCppButton.addEventListener("click", () => {
        cppCodeEditor.value = defaultCppCode;
        cppInputEditor.value = defaultCppInput;
        cppOutput.textContent = "ستظهر نتيجة البرنامج هنا.";
        cppStatus.textContent = "تمت استعادة المثال.";
    });
}