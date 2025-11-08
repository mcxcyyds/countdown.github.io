// 获取DOM元素
const navbarButton = document.querySelector('.navbar_button');
const settingsPage = document.getElementById('settings_page');
const closeSettings = document.querySelector('#settings_page .settings_item_close div:last-child');
const bgColorInput = document.getElementById('bg_color');
const textColorInput = document.getElementById('text_color');
const themeSelect = document.getElementById('theme');
const countdownTimeInput = document.getElementById('countdown_time');
const saveSettingsBtn = document.getElementById('save_settings');
const resetSettingsBtn = document.getElementById('reset_settings');
const fontSelect = document.getElementById('font');

// 弹窗提示相关元素
const tipPage = document.getElementById('tip_page');
const closeTip = document.querySelector('#tip_page .settings_item_close div:last-child');
const dontShowTipCheckbox = document.getElementById('dont_show_tip');
const confirmTipBtn = document.getElementById('confirm_tip');

// 倒计时显示元素
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');

// 默认隐藏设置页面和弹窗提示
settingsPage.style.display = 'none';
tipPage.style.display = 'none';

// Cookie操作函数
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') {
            c = c.substring(1, c.length);
        }
        if (c.indexOf(nameEQ) === 0) {
            return c.substring(nameEQ.length, c.length);
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;";
}

// 保存设置到Cookie
function saveSettings() {
    setCookie('countdown_time', countdownTimeInput.value, 365);
    setCookie('bg_color', bgColorInput.value, 365);
    setCookie('text_color', textColorInput.value, 365);
    setCookie('theme', themeSelect.value, 365);
    setCookie('font', fontSelect.value, 365);
    
    // 显示保存成功提示
    const originalText = saveSettingsBtn.textContent;
    saveSettingsBtn.textContent = '已保存！';
    setTimeout(() => {
        saveSettingsBtn.textContent = originalText;
    }, 2000);
}

// 从Cookie加载设置
function loadSettings() {
    const savedCountdownTime = getCookie('countdown_time');
    const savedBgColor = getCookie('bg_color');
    const savedTextColor = getCookie('text_color');
    const savedTheme = getCookie('theme');
    const savedFont = getCookie('font');
    
    // 首先加载倒计时时间
    if (savedCountdownTime) {
        countdownTimeInput.value = savedCountdownTime;
    }
    
    // 加载字体设置
    if (savedFont) {
        fontSelect.value = savedFont;
        // 触发字体改变事件以应用字体
        const fontEvent = new Event('change');
        fontSelect.dispatchEvent(fontEvent);
    }
    
    // 然后加载主题
    if (savedTheme) {
        themeSelect.value = savedTheme;
        // 触发主题改变事件以应用主题
        const event = new Event('change');
        themeSelect.dispatchEvent(event);
    }
    
    // 最后加载自定义颜色，这样它们会覆盖主题的默认颜色
    if (savedBgColor) {
        bgColorInput.value = savedBgColor;
        document.body.style.backgroundColor = savedBgColor;
    }
    
    if (savedTextColor) {
        textColorInput.value = savedTextColor;
        // 设置文本颜色到所有相关元素
        document.body.style.color = savedTextColor;
        daysElement.style.color = savedTextColor;
        hoursElement.style.color = savedTextColor;
        minutesElement.style.color = savedTextColor;
        secondsElement.style.color = savedTextColor;
    }
}

// 重置设置到默认值
function resetSettings() {
    // 删除所有Cookie
    deleteCookie('countdown_time');
    deleteCookie('bg_color');
    deleteCookie('text_color');
    deleteCookie('theme');
    deleteCookie('font');
    
    // 重置到默认值
    countdownTimeInput.value = '2026-01-01T00:00';
    bgColorInput.value = '#f5391c';
    textColorInput.value = '#fecc11';
    themeSelect.value = 'default';
    fontSelect.value = 'default';
    
    // 重置字体
    const existingFontLink = document.getElementById('dynamic_font_css');
    if (existingFontLink) {
        existingFontLink.remove();
    }
    document.body.style.fontFamily = '';
    
    // 应用默认主题
    const event = new Event('change');
    themeSelect.dispatchEvent(event);
    
    // 显示重置成功提示
    const originalText = resetSettingsBtn.textContent;
    resetSettingsBtn.textContent = '已重置！';
    setTimeout(() => {
        resetSettingsBtn.textContent = originalText;
    }, 2000);
}

// 显示弹窗提示
function showTip() {
    // 检查是否设置了不显示提示
    const dontShowTip = getCookie('dont_show_tip');
    if (dontShowTip !== 'true') {
        tipPage.style.display = 'block';
    }
}

// 隐藏弹窗提示
function hideTip() {
    tipPage.style.display = 'none';
}

// 确认弹窗提示
function confirmTip() {
    // 如果勾选了"下次进入不在显示"，则保存设置
    if (dontShowTipCheckbox.checked) {
        setCookie('dont_show_tip', 'true', 365);
    }
    hideTip();
}

// 点击导航栏按钮显示设置页面
navbarButton.addEventListener('click', function() {
    settingsPage.style.display = 'block';
});

// 点击关闭按钮隐藏设置页面
closeSettings.addEventListener('click', function() {
    settingsPage.style.display = 'none';
});

// 点击关闭按钮隐藏弹窗提示
closeTip.addEventListener('click', function() {
    hideTip();
});

// 点击确定按钮确认弹窗提示
confirmTipBtn.addEventListener('click', function() {
    confirmTip();
});

// 点击设置页面外部区域也可以关闭设置页面
document.addEventListener('click', function(event) {
    // 检查点击是否在设置页面或导航栏按钮外部
    if (!settingsPage.contains(event.target) && !navbarButton.contains(event.target)) {
        settingsPage.style.display = 'none';
    }
    
    // 检查点击是否在弹窗提示外部
    if (!tipPage.contains(event.target)) {
        hideTip();
    }
});

// 背景颜色改变事件
bgColorInput.addEventListener('change', function() {
    document.body.style.backgroundColor = this.value;
});

// 文本颜色改变事件
textColorInput.addEventListener('change', function() {
    // 设置文本颜色到所有相关元素
    document.body.style.color = this.value;
    daysElement.style.color = this.value;
    hoursElement.style.color = this.value;
    minutesElement.style.color = this.value;
    secondsElement.style.color = this.value;
});

// 倒计时目标时间改变事件
countdownTimeInput.addEventListener('change', function() {
    updateCountdown();
});

// 字体改变事件
fontSelect.addEventListener('change', function() {
    const fontValue = this.value;
    
    // 移除已存在的字体CSS
    const existingFontLink = document.getElementById('dynamic_font_css');
    if (existingFontLink) {
        existingFontLink.remove();
    }
    
    // 如果选择的不是默认字体，则动态加载对应的CSS
    if (fontValue !== 'default') {
        const fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = `https://fontsapi.zeoseven.com/446/main/result.css`;
        fontLink.id = 'dynamic_font_css';
        document.head.appendChild(fontLink);
        
        // 应用字体到页面元素
        document.body.style.fontFamily = 'YFFYT, sans-serif';
    } else {
        // 恢复默认字体
        document.body.style.fontFamily = '';
    }
});

// 保存按钮点击事件
saveSettingsBtn.addEventListener('click', saveSettings);

// 重置按钮点击事件
resetSettingsBtn.addEventListener('click', resetSettings);

// 主题改变事件
themeSelect.addEventListener('change', function() {
    const theme = this.value;
    
    // 重置所有背景样式
    document.body.style.backgroundImage = '';
    
    switch(theme) {
        case 'default':
            document.body.style.backgroundColor = '#f5391c';
            document.body.style.color = '#fecc11';
            // 设置时间显示元素的文本颜色
            daysElement.style.color = '#fecc11';
            hoursElement.style.color = '#fecc11';
            minutesElement.style.color = '#fecc11';
            secondsElement.style.color = '#fecc11';
            break;
        case 'light':
            document.body.style.backgroundColor = '#f5f5f5';
            document.body.style.color = '#333';
            // 设置时间显示元素的文本颜色
            daysElement.style.color = '#333';
            hoursElement.style.color = '#333';
            minutesElement.style.color = '#333';
            secondsElement.style.color = '#333';
            break;
        case 'dark':
            document.body.style.backgroundColor = '#161616';
            document.body.style.color = '#ffffff';
            // 设置时间显示元素的文本颜色
            daysElement.style.color = '#ffffff';
            hoursElement.style.color = '#ffffff';
            minutesElement.style.color = '#ffffff';
            secondsElement.style.color = '#ffffff';
            break;
        case 'grid':
            document.body.style.backgroundColor = '#191a1a';
            document.body.style.setProperty('--color', 'rgba(114, 114, 114, 0.3)');
            document.body.style.backgroundImage = 
                'linear-gradient(0deg, transparent 24%, var(--color) 25%, var(--color) 26%, transparent 27%, transparent 74%, var(--color) 75%, var(--color) 76%, transparent 77%, transparent),' +
                'linear-gradient(90deg, transparent 24%, var(--color) 25%, var(--color) 26%, transparent 27%, transparent 74%, var(--color) 75%, var(--color) 76%, transparent 77%, transparent)';
            document.body.style.backgroundSize = '55px 55px';
            document.body.style.color = '#fff';
            // 设置时间显示元素的文本颜色
            daysElement.style.color = '#fff';
            hoursElement.style.color = '#fff';
            minutesElement.style.color = '#fff';
            secondsElement.style.color = '#fff';
            break;
    }
    
    // 更新颜色选择器的值
    bgColorInput.value = rgbToHex(document.body.style.backgroundColor);
    textColorInput.value = rgbToHex(document.body.style.color);
});

// RGB颜色转换为十六进制
function rgbToHex(rgb) {
    if (!rgb || rgb.indexOf('rgb') !== 0) {
        return '#000000';
    }
    
    const values = rgb.match(/\d+/g);
    if (!values || values.length < 3) {
        return '#000000';
    }
    
    const r = parseInt(values[0]);
    const g = parseInt(values[1]);
    const b = parseInt(values[2]);
    
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// 倒计时功能
function updateCountdown() {
    // 获取目标时间
    const targetDate = new Date(countdownTimeInput.value);
    
    // 获取当前时间
    const now = new Date();
    
    // 计算时间差（毫秒）
    const difference = targetDate - now;
    
    // 如果目标时间已过，显示0
    if (difference <= 0) {
        daysElement.textContent = '0天';
        hoursElement.textContent = '0时';
        minutesElement.textContent = '0分';
        secondsElement.textContent = '0秒';
        return;
    }
    
    // 计算天数、小时、分钟和秒数
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    // 更新显示
    daysElement.textContent = days + '天';
    hoursElement.textContent = hours + '时';
    minutesElement.textContent = minutes + '分';
    secondsElement.textContent = seconds + '秒';
}

// 每秒更新一次倒计时
setInterval(updateCountdown, 1000);

// 页面加载时初始化
window.addEventListener('load', function() {
    // 加载保存的设置
    loadSettings();
    // 初始化倒计时
    updateCountdown();
    // 显示弹窗提示
    showTip();
});