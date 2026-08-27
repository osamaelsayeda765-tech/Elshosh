function unlock() {

    const password =
        document.getElementById("password").value;

    const error =
        document.getElementById("error");


    if (password === "Love") {


        // إخفاء شاشة القفل

        document.getElementById("lockScreen").style.display =
            "none";


        // إظهار محتوى الهدية

        document.getElementById("giftContent").style.display =
            "block";


        // تشغيل الأغنية

        const music =
            document.getElementById("music");


        music.volume = 0.7;


        music.play().catch(function () {

            console.log(
                "المتصفح منع التشغيل التلقائي، اضغط Play."
            );

        });


        // تشغيل الرسالة

        typeMessage();


    } else {


        // رسالة الخطأ

        error.innerHTML =
            "الباسورد غلط ❤️";


        // حركة اهتزاز للباسورد

        const passwordInput =
            document.getElementById("password");


        passwordInput.classList.add("wrong");


        setTimeout(function () {

            passwordInput.classList.remove("wrong");

        }, 500);

    }

}



/* =========================
   كتابة الرسالة
========================= */

function typeMessage() {


    const text =
        "كل سنة و انتى طيبه يا شوشو و سنه سعيدة عليكى ان شاء الله السنة الجاية تبقى احسن من السنادى و تبقى عاملة حاجات جديدة فى حياتك و ربنا يوفقك فى حياتك الجاية و تبقى احسن ظابطة او اى ان كان الى بتحلمى بيه و بجد الفترة الى اتكلمنا فيها كانت احسن فترة بالنسبالى و انا قررت ابعد عشان خاطر تشوفى حياتك و مكونش عائق قدامك فى اى حاجة عايزة تعمليها و مشتتش تفكيرك فى الحاجات المهمة و يا رب تكونى سعيدة بالهديه دى بس دى الى اقدر اعملها صراحة المهم";


    const secondText =
        "happy birthday Shahoda ♥️🥰🎉🎂";


    let i = 0;

    let j = 0;


    const typingText =
        document.getElementById("typingText");


    const second =
        document.getElementById("secondText");



    /* كتابة الرسالة الأولى */

    function firstLine() {


        if (i < text.length) {


            typingText.innerHTML +=
                text.charAt(i);


            i++;


            setTimeout(
                firstLine,
                45
            );


        } else {


            // بعد انتهاء الرسالة

            setTimeout(
                secondLine,
                500
            );

        }

    }



    /* كتابة Happy Birthday */

    function secondLine() {


        if (j < secondText.length) {


            second.innerHTML +=
                secondText.charAt(j);


            j++;


            setTimeout(
                secondLine,
                100
            );

        }

    }



    firstLine();

}