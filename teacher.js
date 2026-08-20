const SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbwmKxxZ-iBeGxCsRWfW3mGDBMwlt11ehx6mKMfzDc2e9Bd_-jRi6Fi7NH4fqm7L2qnt/exec";


function markAbsent(){


let url = SCRIPT_URL + "?action=markAbsent";


window.open(url,"_blank");


}

const absentBtn = document.getElementById("absentBtn");

const loading = document.getElementById("loadingOverlay");


async function markAbsent(){


    absentBtn.disabled = true;

    absentBtn.innerText = "جاري التسجيل...";


    loading.style.display = "flex";


    try{


        const response = await fetch(
            "YOUR_SCRIPT_URL?action=markAbsent"
        );


        const result = await response.text();



        loading.style.display = "none";


        showToast("تم تسجيل الغياب بنجاح ✅");


        absentBtn.innerText = "تم تسجيل الغياب ✔";



    }
    catch(error){


        console.log(error);


        loading.style.display = "none";


        absentBtn.disabled = false;


        absentBtn.innerText = "تسجيل الغياب";


        alert("حدث خطأ أثناء تسجيل الغياب");


    }


}

function showToast(message){

    const toast = document.getElementById("toast");

    toast.innerHTML = message;

    toast.classList.add("show");


    setTimeout(()=>{

        toast.classList.remove("show");

    },3000);

}