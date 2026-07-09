// Password Protection

const PASSWORD = "Shallu";

const unlockBtn = document.getElementById("unlockBtn");
const passwordInput = document.getElementById("password");
const passwordPage = document.getElementById("passwordPage");
const mainWebsite = document.getElementById("mainWebsite");
const wrongPassword = document.getElementById("wrongPassword");

wrongPassword.style.display = "none";

unlockBtn.addEventListener("click", function(){

    if(passwordInput.value === PASSWORD){

        passwordPage.style.display = "none";
        mainWebsite.style.display = "block";

    }else{

        wrongPassword.style.display = "block";

    }

});