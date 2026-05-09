const daysValue = document.querySelector('#days');
const monthValue = document.querySelector('#month');
const yearsValue = document.querySelector('#years');
const SubmitButton = document.querySelector('#submit');

const yearsText = document.querySelector('#years-text');
const monthsText = document.querySelector('#months-text');
const daysText = document.querySelector('#days-text');


SubmitButton.addEventListener('click', function () {
    let ageDays;
    let ageMonths;
    let ageYears;


    const dataYear = new Date().getFullYear();
    const dataMonth = new Date().getMonth() + 1;
    const dataDays = new Date().getDate();

    ageDays = daysValue.value;
    ageMonths = monthValue.value;
    ageYears = yearsValue.value;
    
    yearsText.innerHTML = Math.abs(dataYear - ageYears);
    monthsText.innerHTML = Math.abs(dataMonth - ageMonths);
    daysText.innerHTML = Math.abs(dataDays - ageDays);
})