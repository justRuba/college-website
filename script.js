const department = "قسم علوم الحاسب";

let studentsCount =120;

studentsCount = studentsCount + 30;

console.log(`عدد الطلاب في ${department} هو ${studentsCount}`);

studentsCount = 100 ;


if ( studentsCount > 100) {
    console.log("القسم كبير");
} else {
    console.log("القسم صغير");
}

const tracks = ["الذكاء الاصطناعي", "علوم الحاسب", "أمن المعلومات", "نظم المعلومات"];

console.log(tracks[2]);

console.log(tracks.length);

for (let i = 0; i < tracks.length; i++){
    console.log((i + 1) + "." + tracks[i]);
}

function welcome(name){
    return "مرحبا " + name + " في " + department;
}

console.log(welcome("أحمد"));
console.log(welcome("حفيظة"));
console.log(welcome("باسل"));

document.getElementById("year").textContent = new Date().getFullYear(); 