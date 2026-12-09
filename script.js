
let scanner = null;
let isRunning = false;


// ======================================
// قائمة الشهيدات السبع
// ======================================

// يمكنك تغيير الاسم والصورة والمعلومات هنا

const shahidat = {

    "SHAHIDA_01": {
        name: "صليحة واتيكي",
        image: "shahida.jpg",
        info: "ارتبط اسمها بأحداث مظاهرات 11 ديسمبر 1960 بالجزائر العاصمة 
 طفلة استشهدت برصاص الاستعمار الفرنسي خلال مظاهرات ديسمبر 1960."
    },

    "SHAHIDA_02": {
        name: "فريد مغراوي",
        image: "shahida.jpg",
        info: "فريد مغراوي طفل جزائري من مواليد حي كلوس سالمبي (المدنية حالياً) بالجزائر العاصمة، استشهد خلال مظاهرات 11 ديسمبر 1960، وكان يبلغ من العمر حوالي 10 سنوات.

في ذلك اليوم، خرج الجزائريون في مظاهرات شعبية للمطالبة بالحرية والاستقلال. وأثناء المظاهرات، انتزع أحد المظليين الفرنسيين العلم الجزائري من أحد المتظاهرين.

لم يتردد فريد، رغم صغر سنه، في استعادة العلم والانطلاق به ملوّحاً به بفخر. لكن القوات الاستعمارية أطلقت عليه الرصاص، فسقط شهيداً والعلم الجزائري يلتف حول جسده.."
    },

    "SHAHIDA_03": {
        name: "عراس رقية",
        image: "shahida1.jpg",
        info: "استشهدات اثناء مظاهرات برصاص الاستعمار الفرنسي ."
    },

    "SHAHIDA_04": {
        name: "اعتداء جيش الفرنسي على متظاهرين",
        image: "shahid1.jpg",
        info: "قمع و ضرب و تنكيل بالمتظاهرين  في 11 ديسمبر 1960."
    },

    "SHAHIDA_05": {
        name: "قبص على متظاهرين",
        image: "shahida05.jpg",
        info: "الجيش الفرنسي يلقي القبض على متظاهرين."
    },

    "SHAHIDA_06": {
        name: "الشهيدة السادسة",
        image: "shahida06.jpg",
        info: "ضع هنا معلومات الشهيدة السادسة."
    },

    "SHAHIDA_07": {
        name: "الشهيدة السابعة",
        image: "shahida07.jpg",
        info: "ضع هنا معلومات الشهيدة السابعة."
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

    scanner = new Html5Qrcode("reader");

    try {

        await scanner.start(

            { facingMode: "environment" },

            {
                fps: 10,
                qrbox: { width: 230, height: 230 }
            },

            async (decodedText) => {

                // البحث عن الشهيدة حسب QR Code
                const shahida = shahidat[decodedText.trim()];

                if (shahida) {

                    // إيقاف الكاميرا
                    await stopScanner();

                    // استخراج الصورة
                    const photo = document.getElementById("shahida-photo");

                    photo.src = shahida.image;

                    // استخراج الاسم
                    document.getElementById("martyr-name").textContent =
                        shahida.name;

                    // استخراج المعلومات
                    document.getElementById("martyr-info").textContent =
                        shahida.info;

                    // إظهار النتيجة
                    document.getElementById("result").hidden = false;

                    // إخفاء الماسح
                    document.querySelector(".scanner-card").hidden = true;

                } else {

                    message.textContent =
                        "هذا الرمز غير معروف. امسح رمز الشهيدة الصحيح.";

                }

            },

            () => {}

        );

        isRunning = true;

        startBtn.hidden = true;

        stopBtn.hidden = false;

        message.textContent =
            "وجه الكاميرا نحو QR Code الشهيدة.";

    } catch (error) {

        message.textContent =
            "تعذر تشغيل الكاميرا. تأكد من السماح باستخدامها.";

        scanner = null;

    }

}


// ======================================
// إيقاف الكاميرا
// ======================================

async function stopScanner() {

    if (scanner && isRunning) {

        await scanner.stop();

        scanner.clear();

        isRunning = false;

        scanner = null;

    }

    document.getElementById("stopBtn").hidden = true;

    document.getElementById("startBtn").hidden = false;

}


// ======================================
// مسح شهيدة أخرى
// ======================================

async function scanAgain() {

    document.getElementById("result").hidden = true;

    document.querySelector(".scanner-card").hidden = false;

    document.getElementById("scanner-message").textContent =
        "اضغط على الزر لفتح الكاميرا وامسح رمز QR.";

    await startScanner();

}
