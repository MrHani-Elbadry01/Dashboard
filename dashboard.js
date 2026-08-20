const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwmKxxZ-iBeGxCsRWfW3mGDBMwlt11ehx6mKMfzDc2e9Bd_-jRi6Fi7NH4fqm7L2qnt/exec";

let students = [];

// ===================== تحميل البيانات =====================

async function loadStudents() {
    const loading = document.getElementById("loadingOverlay");
    loading.style.display = "flex";
    try {

        const response = await fetch(SCRIPT_URL);

        const data = await response.json();

        students = data.students;

        document.getElementById("studentsCount").innerHTML = data.total;
        document.getElementById("attendanceCount").innerHTML = data.present;
        document.getElementById("absentCount").innerHTML = data.absent;
        document.getElementById("feesCount").innerHTML = data.paid;
        document.getElementById("unpaidCount").innerHTML = data.unpaid;

        drawTable(students);
        loading.style.display = "none";

    } catch (err) {

        console.error(err);
        loading.style.display = "none";
        showToast("حدث خطأ أثناء تحميل البيانات","error");

    }

}

// ===================== رسم الجدول =====================

// ===================== رسم الجدول =====================

function drawTable(list) {

    const table = document.getElementById("studentsTable");

    table.innerHTML = "";

    list.forEach(student => {

        let status = "";

        if (student.status === "حاضر") {

            status = "<span class='present'>🟢 حاضر</span>";

        } else if (student.status === "غايب") {

            status = "<span class='absent'>🔴 غايب</span>";

        } else {

            status = "<span class='notYet'>⚪ لم يسجل</span>";

        }



        table.innerHTML += `

<tr>


<td data-label="الكود">
${student.code}
</td>



<td data-label="الاسم">
${student.name}
</td>



<td data-label="الصف">
${student.grade}
</td>



<td data-label="المجموعة">
${student.days}
</td>



<td data-label="الحالة">
${status}
</td>




<td data-label="واتساب">

<button onclick="sendWhatsApp('${student.parentPhone}','${student.name}','${student.status}')">

📲 واتساب

</button>

</td>

</tr>

`;

    });

}
// ===================== البحث =====================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.trim().toLowerCase();

        const filtered = students.filter(student => {

            return (
                String(student.name || "").toLowerCase().includes(value) ||
                String(student.code || "").toLowerCase().includes(value) ||
                String(student.grade || "").toLowerCase().includes(value) ||
                String(student.days || "").toLowerCase().includes(value) ||
                String(student.payment || "").toLowerCase().includes(value) ||
                String(student.status || "").toLowerCase().includes(value)
            );

        });

        drawTable(filtered);

    });

}

// ===================== Loading =====================

const loading = document.getElementById("loadingOverlay");

function showLoading(text = "جاري تنفيذ العملية...") {

    loading.style.display = "flex";
    loading.querySelector("h3").innerHTML = text;
    loading.querySelector("p").innerHTML = "يرجى الانتظار...";

}

function hideLoading() {

    loading.style.display = "none";

}


// ===================== Confirm Popup =====================

function showConfirm(message){

    return new Promise(resolve=>{

        document.getElementById("confirmMessage").innerHTML=message;

        document.getElementById("confirmOverlay").style.display="flex";

        document.getElementById("confirmYes").onclick=()=>{

            document.getElementById("confirmOverlay").style.display="none";

            resolve(true);

        };

        document.getElementById("confirmNo").onclick=()=>{

            document.getElementById("confirmOverlay").style.display="none";

            resolve(false);

        };

    });

}


// ===================== إنهاء اليوم =====================

const absentBtn = document.getElementById("absentBtn");

if(absentBtn){

absentBtn.addEventListener("click",async()=>{

const ok=await showConfirm("هل تريد إنهاء اليوم وتسجيل جميع الغياب؟");

if(!ok) return;

showLoading("جاري إنهاء اليوم...");

try{

const response=await fetch(SCRIPT_URL,{

method:"POST",

body:JSON.stringify({

action:"markAbsent"

})

});

const data=await response.json();

hideLoading();

showToast(

data.message,

data.success?"success":"error"

);

if(data.success){

loadStudents();

}

}catch(err){

console.error(err);

hideLoading();

showToast("حدث خطأ أثناء إنهاء اليوم","error");

}

});

}



// ===================== إغلاق الشهر =====================

const archiveBtn=document.getElementById("archiveBtn");

if(archiveBtn){

archiveBtn.addEventListener("click",async()=>{

const ok=await showConfirm("سيتم إغلاق الشهر الحالي وأرشفة البيانات، هل أنت متأكد؟");

if(!ok) return;

showLoading("جاري إغلاق الشهر...");

try{

const response=await fetch(SCRIPT_URL,{

method:"POST",

body:JSON.stringify({

action:"archiveAttendance"

})

});

const data=await response.json();

hideLoading();

showToast(

data.message,

data.success?"success":"error"

);

if(data.success){

loadStudents();

}

}catch(err){

console.error(err);

hideLoading();

showToast("حدث خطأ أثناء الأرشفة","error");

}

});

}

// ===================== واتساب =====================

function sendWhatsApp(phone, name, status) {

    phone = phone.toString().trim().replace(/\D/g, "");

    if (phone.length === 10) {

        phone = "20" + phone;

    }

    else if (phone.length === 11 && phone.startsWith("0")) {

        phone = "2" + phone;

    }

    let message = "";

    if (status === "حاضر") {

        message = `السلام عليكم،
نحيطكم علمًا بأن الطالب ${name}
قد حضر حصة اليوم مع الأستاذ هاني البدري.`;

    }

    else if (status === "غايب") {

        message = `السلام عليكم،
نحيطكم علمًا بأن الطالب ${name}
لم يحضر حصة اليوم مع الأستاذ هاني البدري.`;

    }

    else {

        message = `السلام عليكم،
الطالب ${name}
لم يتم تسجيل حضوره حتى الآن.`;

    }

    window.open(
        `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`,
        "_blank"
    );

}

// ===================== تسجيل الدفع =====================

// async function payFees(code){

//     const ok = await showConfirm("هل تريد تسجيل دفع المصروفات لهذا الطالب؟");

//     if(!ok) return;

//     const months = [
//     "يناير",
//     "فبراير",
//     "مارس",
//     "أبريل",
//     "مايو",
//     "يونيو",
//     "يوليو",
//     "أغسطس",
//     "سبتمبر",
//     "أكتوبر",
//     "نوفمبر",
//     "ديسمبر"
// ];

// const now = new Date();

// const month = `${months[now.getMonth()]} ${now.getFullYear()}`;

//     showLoading("جاري تسجيل الدفع...");

//     try{

//         const response = await fetch(SCRIPT_URL,{

//             method:"POST",

//             body:JSON.stringify({

//                 action:"payFees",

//                 code:code,

//                 month:month

//             })

//         });

//         const data = await response.json();

//         hideLoading();

//         showToast(

//             data.message,

//             data.success ? "success" : "error"

//         );

//         if(data.success){

//             loadStudents();

//         }

//     }catch(err){

//         console.error(err);

//         hideLoading();

//         showToast("تعذر الاتصال بالسيرفر","error");

//     }

// }

// ===================== تشغيل الصفحة =====================

window.addEventListener("load", () => {

    loadStudents();

});