const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwmKxxZ-iBeGxCsRWfW3mGDBMwlt11ehx6mKMfzDc2e9Bd_-jRi6Fi7NH4fqm7L2qnt/exec";

let scanning = true;

function onScanSuccess(decodedText) {

    if (!scanning) return;

    scanning = false;

    fetch(SCRIPT_URL, {

        method: "POST",

        body: JSON.stringify({

            action: "attendance",

            code: decodedText

        })

    })

    .then(res => res.json())

    .then(data => {

        if (data.success) {

            if (data.already) {

                document.getElementById("studentName").innerHTML = data.name;

                document.getElementById("status").innerHTML =
                "🟡 هذا الطالب سجل حضوره بالفعل";

            } else {

                document.getElementById("studentName").innerHTML = data.name;

                document.getElementById("status").innerHTML =
                "🟢 تم تسجيل الحضور بنجاح";

            }

        } else {

            document.getElementById("studentName").innerHTML = "غير معروف";

            document.getElementById("status").innerHTML =
            "🔴 كود غير صحيح";

        }

        setTimeout(() => {

            scanning = true;

            document.getElementById("status").innerHTML =
            "📷 جاهز للمسح";

        },2000);

    })

    .catch(err=>{

        console.log(err);

        document.getElementById("status").innerHTML =
        "❌ خطأ في الاتصال";

        setTimeout(()=>{

            scanning=true;

        },2000);

    });

}

const html5QrCode = new Html5Qrcode("reader");

Html5Qrcode.getCameras().then(devices=>{

    if(devices.length){

        html5QrCode.start(

            {facingMode:"environment"},

            {

                fps:10,

                qrbox:250

            },

            onScanSuccess

        );

    }

});