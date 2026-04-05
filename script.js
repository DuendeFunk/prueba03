document.addEventListener("DOMContentLoaded", () => {
    const tipBtn = document.getElementById("tip-btn");
    const toast = document.getElementById("cyber-toast");

    // --- FUNCIÓN COPIAR AL PORTAPAPELES (GORRA VIRTUAL) ---
    const copyAlias = "repartobuenaonda";

    if (tipBtn) {
        tipBtn.addEventListener("click", () => {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(copyAlias)
                    .then(() => showToast())
                    .catch(err => fallbackCopy(copyAlias));
            } else {
                fallbackCopy(copyAlias);
            }
        });
    }

    function fallbackCopy(text) {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        tempInput.style.position = "fixed";
        tempInput.style.top = "0";
        tempInput.style.left = "0";

        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();

        try {
            document.execCommand("copy");
            showToast();
        } catch (err) {
            console.error("Fallback: El navegador no soporta copiado.", err);
        }
        document.body.removeChild(tempInput);
    }

    // --- MANEJO DEL TOAST ---
    let toastTimer;
    function showToast() {
        if (!toast) return;
        toast.classList.remove("toast-hidden");
        
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { 
            toast.classList.add("toast-hidden"); 
        }, 3500);
    }

    // Efecto de tipeo aleatorio sutil en el texto descriptivo
    const typeWriterBox = document.querySelector('.typewriter-box p');
    if (typeWriterBox) {
        const text = typeWriterBox.innerText;
        typeWriterBox.innerText = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                typeWriterBox.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, Math.random() * 30 + 10);
            }
        }
        
        typeWriter();
    }
});
