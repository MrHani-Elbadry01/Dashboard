const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwmKxxZ-iBeGxCsRWfW3mGDBMwlt11ehx6mKMfzDc2e9Bd_-jRi6Fi7NH4fqm7L2qnt/exec";

let students = [];

const FEES = 250;

const loading = document.getElementById("loadingOverlay");

// ================= تحميل البيانات =================

async function loadFees(){

    loading.style.display = "flex";

    try{

        const response = await fetch(SCRIPT_URL,{
            method:"POST",
            body:JSON.stringify({
                action:"getFees"
            })
        });

        const data = await response.json();

        students = data.students;

        document.getElementById("paidCount").innerHTML = data.paid;
        document.getElementById("unpaidCount").innerHTML = data.unpaid;

        drawTable(students);

    }catch(err){

        console.log(err);

        alert("حدث خطأ أثناء تحميل البيانات");

    }finally{

        loading.style.display = "none";

    }

}

// ================= رسم الجدول =================

function drawTable(list){

    const table = document.getElementById("paymentsTable");

    table.innerHTML = "";

    list.forEach(student=>{

        let status="";
        let action="";

        if(student.payment=="مدفوع"){

            status="<span class='paid'>🟢 مدفوع</span>";

            action="<span class='done'>✔ تم الدفع</span>";

        }else{

            status="<span class='unpaid'>🔴 غير مدفوع</span>";

            action=`
            <button
                class="payBtn"
                onclick="payFees('${student.code}')">
                💰 تسجيل دفع
            </button>
            `;

        }

        table.innerHTML += `

        <tr>

        <td>${student.code}</td>

        <td>${student.name}</td>

        <td>${status}</td>

        <td>${student.month || "-"}</td>

        <td>${action}</td>

        </tr>

        `;

    });

}

// ================= تسجيل الدفع =================

async function payFees(code){

    if(!confirm("تأكيد تسجيل الدفع؟"))
        return;

    loading.style.display = "flex";

    try{

        const month = new Date().toLocaleString("ar-EG",{
            month:"long",
            year:"numeric"
        });

        const response = await fetch(SCRIPT_URL,{

            method:"POST",

            body:JSON.stringify({

                action:"payFees",

                code:code,

                month:month

            })

        });

        const data = await response.json();

        alert(data.message);

        if(data.success){

            loadFees();

        }

    }catch(err){

        console.log(err);

        alert("تعذر الاتصال بالسيرفر");

    }finally{

        loading.style.display = "none";

    }

}

// ================= البحث =================

document.getElementById("searchInput").addEventListener("keyup", function () {

    const value = this.value.trim().toLowerCase();

    const filtered = students.filter(student =>

        String(student.name || "").toLowerCase().includes(value) ||

        String(student.code || "").toLowerCase().includes(value) ||

        String(student.payment || "").toLowerCase().includes(value) ||

        String(student.month || "").toLowerCase().includes(value) ||

        String(student.paymentDate || "").toLowerCase().includes(value)

    );

    drawTable(filtered);

});

// ================= الفلترة =================

document.getElementById("filterStatus").addEventListener("change",function(){

    const value = this.value;

    if(value=="all"){

        drawTable(students);

        return;

    }

    if(value=="paid"){

        drawTable(

            students.filter(x=>x.payment=="مدفوع")

        );

        return;

    }

    drawTable(

        students.filter(x=>x.payment!="مدفوع")

    );

});

// ================= تشغيل الصفحة =================

window.addEventListener("load",()=>{

    loadFees();

});