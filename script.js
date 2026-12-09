
let scanner = null;
let isRunning = false;
let isProcessing = false;

// ======================================
// قائمة الشخصيات
// ======================================

const shahidat = {
    "SHAHIDA_01": {
        name: "صليحة واتيكي",
        image: "shahida.jpg",
        info: `ارتبط اسمها بأحداث مظاهرات 11 ديسمبر 1960 بالجزائر العاصمة.
طفلة استشهدت برصاص الاستعمار الفرنسي خلال مظاهرات ديسمبر 1960.`
    },

    "SHAHIDA_02": {
        name: "فريد مغراوي",
        image: "shahid.jpg",
        info: `فريد مغراوي طفل جزائري من مواليد حي كلوس سالمبي (المدنية حالياً) بالجزائر العاصمة، استشهد خلال مظاهرات 11 ديسمبر 1960، وكان يبلغ من العمر حوالي 10 سنوات.

في ذلك اليوم، خرج الجزائريون في مظاهرات شعبية للمطالبة بالحرية والاستقلال. وأثناء المظاهرات، انتزع أحد المظليين الفرنسيين العلم الجزائري من أحد المتظاهرين.

لم يتردد فريد، رغم صغر سنه، في استعادة العلم والانطلاق به ملوّحاً به بفخر. لكن القوات الاستعمارية أطلقت عليه الرصاص، فسقط شهيداً والعلم الجزائري يلتف حول جسده.`
    },

    "SHAHIDA_03": {
        name: "عراس رقية",
        image: "shahida1.jpg",
        info: `استشهدت أثناء مظاهرات 11 ديسمبر برصاص الاستعمار الفرنسي.`
    },

    "SHAHIDA_04": {
        name: "اعتداء الجيش الفرنسي على متظاهرين",
        image: "shahid1.jpg",
        info: `قمع وضرب وتنكيل بالمتظاهرين في 11 ديسمبر 1960.`
    },

    "SHAHIDA_05": {
        name: "القبض على متظاهرين",
        image: "shahid2.jpg",
        info: `الجيش الفرنسي يلقي القبض على متظاهرين.`
    },

    "SHAHIDA_06": {
        name: "الشهيدة السادسة",
        image: "shahida06.jpg",
        info: `ضع هنا معلومات الشهيدة السادسة.`
    },

    "SHAHIDA_07": {
        name: "الشهيدة السابعة",
        image: "shahida07.jpg",
        info: `ضع هنا معلومات الشهيدة السابعة.`
    }
};

// ======================================
// تشغيل الكاميرا
// ======================================

async function startScanner() {
    const message = document.getElementById("scanner-message");
    const startBtn = document.getElementById("startBtn");
    const stopBtn = document.getElementById("stopBtn");

    if (isRunning) return;

    // التأكد من أن المتصفح يدعم الكاميرا
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        message.textContent =
            "الكاميرا غير مدعومة. افتح الموقع باستعمال HTTPS وفي متصفح Chrome.";
        return;
    }

    if (typeof Html5Qrcode === "undefined") {
        message.textContent =
            "تعذر تحميل مكتبة QR. تحقق من اتصال الإنترنت ثم أعد تحميل الصفحة.";
        return;
    }

    try {
        message.textContent = "جاري تشغيل الكاميرا...";

        scanner = new Html5Qrcode("reader");
        isProcessing = false;

        await scanner.start(
            { facingMode: "environment" },
            {
                fps: 10,
                qrbox: { width: 230, height: 230 }
            },

            async (decodedText) => {
                if (isProcessing) return;

                const shahida = shahidat[decodedText.trim()];

                if (shahida) {
                    isProcessing = true;

                    await stopScanner();

                    const photo = document.getElementById("shahida-photo");
                    photo.src = shahida.image;

                    document.getElementById("martyr-name").textContent =
                        shahida.name;

                    document.getElementById("martyr-info").textContent =
                        shahida.info;

                    document.getElementById("result").hidden = false;
                    document.querySelector(".scanner-card").hidden = true;

                    // إظهار رسالة إذا لم يتم العثور على الصورة
                    photo.onerror = function () {
                        message.textContent =
                            "لم يتم العثور على الصورة. تحقق من اسم ملف الصورة.";
                    };

                } else {
                    message.textContent =
                        "هذا الرمز غير معروف. امسح رمز QR الصحيح.";
                }
            },

            () => {}
        );

        isRunning = true;
        startBtn.hidden = true;
        stopBtn.hidden = false;

        message.textContent =
            "الكاميرا تعمل الآن. وجّهها نحو رمز QR.";

    } catch (error) {
        console.error("Camera error:", error);

        message.textContent =
            "تعذر تشغيل الكاميرا. اسمح للمتصفح باستخدام الكاميرا وتأكد من فتح الموقع عبر HTTPS.";

        if (scanner) {
            try {
                await scanner.clear();
            } catch (e) {
                console.log(e);
            }
        }

        scanner = null;
        isRunning = false;
        startBtn.hidden = false;
        stopBtn.hidden = true;
    }
}

// ======================================
// إيقاف الكاميرا
// ======================================

async function stopScanner() {
    if (scanner) {
        try {
            if (isRunning) {
                await scanner.stop();
            }

            await scanner.clear();

        } catch (error) {
            console.log("Scanner stop:", error);
        }
    }

    scanner = null;
    isRunning = false;

    document.getElementById("stopBtn").hidden = true;
    document.getElementById("startBtn").hidden = false;
}

// ======================================
// مسح رمز QR آخر
// ======================================

async function scanAgain() {
    document.getElementById("result").hidden = true;
    document.querySelector(".scanner-card").hidden = false;

    document.getElementById("scanner-message").textContent =
        "اضغط على الزر لفتح الكاميرا وامسح رمز QR.";

    isProcessing = false;

    await startScanner();
}
