const color = document.getElementById("color");
const size = document.getElementById("frame-size");
const generate = document.getElementById("generate");
const download = document.getElementById("download");
const typeBtn = document.querySelectorAll(".type-btn");
const qrBox = document.querySelector(".qr-box");
let qrText = document.getElementById("texturlinput")
let ismail = false;

typeBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        typeBtn.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        if (btn.innerText == "Email") {
            document.getElementById("email").classList.remove("d-none");
            document.getElementById("text").classList.add("d-none");
            ismail = true;
        } else {
            ismail = false;
            let ip = document.getElementById("texturlinput")
            if (btn.innerText == "Text") { ip.placeholder = "Enter your text" }
            else { ip.placeholder = "Enter your url" }
            document.getElementById("email").classList.add("d-none");
            document.getElementById("text").classList.remove("d-none");
        }
    });
});

function createMailLink(email, subject, body) {
    let encodedSubject = encodeURIComponent(subject);
    let encodedBody = encodeURIComponent(body);

    return `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`;
}

generate.addEventListener("click", generateQR)

function generateQR() {
    let text = qrText.value
    if (ismail) {
        let subject = document.getElementById("subject").value
        let mailMsg = document.getElementById("mail-msg").value
        let mail = document.getElementById("mail").value
        if (!mail) {
            alert("please enter mail id");
            return;
        }
        text = createMailLink(mail, subject, mailMsg)
    }
    if (!text) {
        alert("please enter Text/Url");
        return;
    }

    qrBox.innerHTML = ""
    new QRCode(qrBox, {
        text: text,
        width: size.value,
        height: size.value,
        colorDark: color.value,
        colorLight: "#ffffff",
    });

     setTimeout(() => {
        let canvas = qrBox.querySelector("canvas");
        if (!canvas) return;

        let url = canvas.toDataURL("image/png");

        download.onclick = function () {
            let tempLink = document.createElement("a");
            tempLink.href = url;
            tempLink.download = "qr-code.png";
            document.body.appendChild(tempLink);
            tempLink.click();
            document.body.removeChild(tempLink);
        };
    }, 300);
}