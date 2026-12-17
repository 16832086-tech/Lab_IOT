
// 1. ระบบเปลี่ยนธีมเว็บไซต์

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

    // เปลี่ยนข้อความบนปุ่ม
    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "เปลี่ยนเป็นธีมมืด";
    } else {
        themeButton.textContent = "เปลี่ยนเป็นธีมสว่าง";
    }

});


// 2. ระบบแสดงวันและเวลาปัจจุบัน

function showClock() {

    const now = new Date();

    const time = now.toLocaleString("th-TH");

    document.getElementById("clock").textContent = time;

}

// เรียกใช้งานนาฬิกาทุก 1 วินาที
showClock();
setInterval(showClock, 1000);


// 3. ระบบปุ่มอ่านเพิ่มเติม

const detailButtons = document.querySelectorAll(".detailButton");

detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const information = button.getAttribute("data-info");

        alert(information);

    });

});
