document.getElementById("calcBtn").addEventListener("click", function () {

    let dob = document.getElementById("dob").value;

    if (!dob) {
        alert("Please enter your birth date");
        return;
    }

    let birthDate = new Date(dob);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("output").innerText =
        `Age: ${years} Years, ${months} Months, ${days} Days`;
});