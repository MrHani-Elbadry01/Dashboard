const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwmKxxZ-iBeGxCsRWfW3mGDBMwlt11ehx6mKMfzDc2e9Bd_-jRi6Fi7NH4fqm7L2qnt/exec";


const btn = document.getElementById("attendanceBtn");

const success = document.getElementById("attendanceSuccess");

const loading = document.getElementById("loadingOverlay");



success.style.display = "none";



btn.addEventListener("click", async function(){


    const code = document.getElementById("attendanceCode").value.trim();



    if(code === ""){

        showToast("من فضلك أدخل كود الطالب ❌");

        return;

    }



    // تشغيل التحميل

    btn.disabled = true;

    btn.innerText = "جاري التسجيل...";

    loading.style.display = "flex";



    try{


        const response = await fetch(WEB_APP_URL, {


            method:"POST",


            body:JSON.stringify({


                action:"attendance",


                code:code


            }),


            headers:{


                "Content-Type":"text/plain;charset=utf-8"


            }


        });



        const data = await response.json();



        // إيقاف التحميل

        loading.style.display = "none";


        btn.disabled = false;

        btn.innerText = "تسجيل الحضور";



        if(data.success){



            if(data.already){


                showToast("الطالب سجل حضوره بالفعل اليوم ⚠️");


                return;


            }




            success.innerHTML = 
            
            `
            ✅ تم تسجيل حضور الطالب
            <br>
            <b>${data.name}</b>
            `;



            success.style.display = "block";


            showToast("تم تسجيل الحضور بنجاح ✅");



            document.getElementById("attendanceCode").value = "";



        }else{


            showToast("لم يتم العثور على الطالب ❌");


        }



    }



    catch(error){


        console.log(error);



        loading.style.display = "none";


        btn.disabled = false;


        btn.innerText = "تسجيل الحضور";



        showToast("حدث خطأ في الاتصال ❌");


    }



});




// Toast

function showToast(message){


    const toast = document.getElementById("toast");


    toast.innerHTML = message;


    toast.classList.add("show");



    setTimeout(()=>{


        toast.classList.remove("show");


    },3000);


}