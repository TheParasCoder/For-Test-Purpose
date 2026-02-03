document.addEventListener('DOMContentLoaded', () => {

    // --- QR Generator Logic ---
    const qrInput = document.getElementById('qr-input');
    const qrBtn = document.getElementById('qr-btn');
    const qrResult = document.getElementById('qr-result');
    const qrImage = document.getElementById('qr-image');
    const qrDownload = document.getElementById('qr-download');

    qrBtn.addEventListener('click', () => {
        const text = qrInput.value.trim();
        if (!text) return;

        // Using a reliable public API for the prototype
        const size = "300x300";
        const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${encodeURIComponent(text)}`;

        qrImage.src = apiUrl;

        qrImage.onload = () => {
            qrResult.classList.remove('hidden');
            qrDownload.href = apiUrl; // Note: Direct download might be blocked by CORS on some browsers without backend proxy, but works for view
        };
    });

    // --- Password Generator Logic ---
    const passBtn = document.getElementById('pass-btn');
    const passLenParams = document.getElementById('pass-len');
    const passLenVal = document.getElementById('pass-len-val');
    const incSym = document.getElementById('inc-sym');
    const incNum = document.getElementById('inc-num');
    const passOutput = document.getElementById('pass-output');
    const passResult = document.getElementById('pass-result');
    const copyBtn = document.getElementById('copy-btn');

    // Update slider label
    passLenParams.addEventListener('input', (e) => {
        passLenVal.textContent = e.target.value;
    });

    passBtn.addEventListener('click', () => {
        const length = parseInt(passLenParams.value);
        const hasSym = incSym.checked;
        const hasNum = incNum.checked;

        const alpha = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numbers = "0123456789";
        const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

        let chars = alpha;
        if (hasNum) chars += numbers;
        if (hasSym) chars += symbols;

        let password = "";
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * chars.length);
            password += chars[randomIndex];
        }

        passOutput.value = password;
        passResult.classList.remove('hidden');
    });

    copyBtn.addEventListener('click', () => {
        if (!passOutput.value) return;

        navigator.clipboard.writeText(passOutput.value).then(() => {
            const originalIcon = copyBtn.innerHTML;
            copyBtn.innerHTML = "✓"; // Feedback
            setTimeout(() => {
                copyBtn.innerHTML = originalIcon;
            }, 1000);
        });
    });

    // --- Facebook Downloader Logic (Gateway) ---
    const fbInput = document.getElementById('fb-input');
    const fbBtn = document.getElementById('fb-btn');

    if (fbBtn) {
        fbBtn.addEventListener('click', () => {
            const url = fbInput.value.trim();
            if (!url) return;
            window.open(`https://fdown.net/download.php?url=${encodeURIComponent(url)}`, '_blank');
        });
    }

    // --- YouTube Downloader Logic (Gateway) ---
    const ytInput = document.getElementById('yt-input');
    const ytBtn = document.getElementById('yt-btn');

    if (ytBtn) {
        ytBtn.addEventListener('click', () => {
            let url = ytInput.value.trim();
            if (!url) return;
            window.open(`https://10downloader.com/download?v=${encodeURIComponent(url)}`, '_blank');
        });
    }

    // --- Text Repeater Logic ---
    const repeatText = document.getElementById('repeat-text');
    const repeatCount = document.getElementById('repeat-count');
    const repeatCountVal = document.getElementById('repeat-count-val');
    const repeatBtn = document.getElementById('repeat-btn');
    const repeatOutput = document.getElementById('repeat-output');
    const repeatResult = document.getElementById('repeat-result');
    const copyRepeatBtn = document.getElementById('copy-repeat-btn');

    if (repeatBtn) {
        repeatCount.addEventListener('input', (e) => {
            repeatCountVal.textContent = e.target.value;
        });

        repeatBtn.addEventListener('click', () => {
            const text = repeatText.value;
            if (!text) return;

            const count = parseInt(repeatCount.value);
            const separator = document.querySelector('input[name="sep"]:checked').value;
            const sepChar = separator === 'newline' ? '\n' : ' ';

            let result = "";
            if (String.prototype.repeat) {
                result = (text + sepChar).repeat(count);
            } else {
                for (let i = 0; i < count; i++) result += text + sepChar;
            }
            // Remove trailing separator
            if (result.length > 0) result = result.slice(0, -sepChar.length);

            repeatOutput.value = result;
            repeatResult.classList.remove('hidden');
        });

        copyRepeatBtn.addEventListener('click', () => {
            if (!repeatOutput.value) return;
            navigator.clipboard.writeText(repeatOutput.value).then(() => {
                const orig = copyRepeatBtn.innerHTML;
                copyRepeatBtn.innerHTML = "Copied! ✓";
                setTimeout(() => { copyRepeatBtn.innerHTML = orig; }, 1500);
            });
        });
    }

});
