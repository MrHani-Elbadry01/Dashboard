const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwmKxxZ-iBeGxCsRWfW3mGDBMwlt11ehx6mKMfzDc2e9Bd_-jRi6Fi7NH4fqm7L2qnt/exec";

const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loadingOverlay");


searchBtn.addEventListener("click", searchStudent);



async function searchStudent(){


    const code = document.getElementById("studentCode").value.trim();



    if(code === ""){

        showToast("اكتب كود الطالب ❌");

        return;

    }



    // تشغيل التحميل

    searchBtn.disabled = true;

    searchBtn.innerText = "جاري البحث...";

    loading.style.display = "flex";



    try{


        const response = await fetch(SCRIPT_URL,{

            method:"POST",

            body:JSON.stringify({

                action:"getStudent",

                code:code

            }),

            headers:{

                "Content-Type":"text/plain;charset=utf-8"

            }

        });



        const data = await response.json();



        // إيقاف التحميل

        loading.style.display = "none";

        searchBtn.disabled = false;

        searchBtn.innerText = "بحث";



        if(!data.success){


            showToast("الطالب غير موجود ❌");


            return;

        }



        const studentInfo = document.getElementById("studentInfo");


        studentInfo.style.display="block";

        studentInfo.style.animation="showStudent .5s ease";



        document.getElementById("studentName").innerHTML = data.name;


        document.getElementById("studentGrade").innerHTML = data.grade;


        document.getElementById("studentDays").innerHTML = data.days;


        document.getElementById("parentPhone").innerHTML = data.parentPhone;


        document.getElementById("attendanceCount").innerHTML = data.attendanceCount;


        document.getElementById("absentCount").innerHTML = data.absentCount;


        document.getElementById("attendanceRate").innerHTML = data.attendanceRate;


        document.getElementById("lastAttendance").innerHTML = data.lastAttendance;



        // إنشاء QR

        const qr = document.getElementById("qrContainer");

        qr.innerHTML="";


        new QRCode(qr,{

            text:code,

            width:220,

            height:220

        });



        showToast("تم تحميل بيانات الطالب ✅");



    }



    catch(err){


        console.log(err);


        loading.style.display = "none";


        searchBtn.disabled = false;


        searchBtn.innerText = "بحث";


        showToast("حدث خطأ في الاتصال ❌");


    }



}




// Toast Message

function showToast(message){


    const toast = document.getElementById("toast");


    toast.innerHTML = message;


    toast.classList.add("show");



    setTimeout(()=>{


        toast.classList.remove("show");


    },3000);


}