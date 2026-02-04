let imgBox = document.getElementById('imgBox');
let qrimage = document.getElementById('qrimage');
let qrtext = document.getElementById('qrtext');
let downloadBtn = document.getElementById('downloadBtn');

function generateQR() {
    if (qrtext.value.length > 0) {
        qrimage.src =
            "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +
            encodeURIComponent(qrtext.value);

        imgBox.classList.add('show-img');

        // show download button after QR is generated
        downloadBtn.style.display = "block";
    } else {
        qrtext.classList.add('error');
        setTimeout(() => {
            qrtext.classList.remove('error');
        }, 2000);
    }
}

function downloadQR() {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = qrimage.src;

    img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext("2d").drawImage(img, 0, 0);

        const link = document.createElement("a");
        link.href = canvas.toDataURL();
        link.download = "qr-code.png";
        link.click();
    };
}


