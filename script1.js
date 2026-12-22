const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', function(){
    document.body.classList.toggle('dark');
});

const message = document.getElementById('message');

const counter = document.getElementById('counter');

message.addEventListener('input', function(){
    const remaining = 200 - message.value.length;

    counter.textContent = "الأحرف المتبقية: " + remaining;
});

const form = document.getElementById('contactForm');

const result = document.getElementById('result');

form.addEventListener('submit', function(event){
    event.preventDefault();

    const name = document.getElementById('fullname').value.trim();

    const email = document.getElementById('email').value.trim();

    if (name.length < 3){
        result.textContent = "الاسم يجب أن يكون على الأقل 3 أحرف";
        result.className = "error";
    } else if (!email.includes('@')){
        result.textContent = "البريد الإلكتروني غير صالح";
        result.className = "error";
    } else {
        result.textContent = "تم إرسال الرسالة بنجاح";
        result.className = "success";
        form.reset();
        counter.textContent = "الأحرف المتبقية: 200";
    }

});