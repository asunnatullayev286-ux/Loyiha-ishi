const xabarCon = document.querySelector('.xabar-con')
const kirish = document.getElementById('kirish')
function xabarnoma(xabar,turi) {
    let xabarMatn = document.createElement('div')
    xabarMatn.classList.add("xabar",turi)
    xabarMatn.innerText = xabar

    setTimeout(() => {
        xabarMatn.remove()
    }, 4000);

    xabarCon.appendChild(xabarMatn)

}
kirish.addEventListener('click',()=>{
    let ism = document.getElementById('ism')
    let parol = document.getElementById('parol')

    if(ism.value === "Abdulaziz" && parol.value == "1234"){
        xabarnoma("Siz tizimga muvaffaqiyatli kirdingiz!!!","success")

        setTimeout(() => {
        window.location.href = 'yangi.html'
            
        }, 3000);

    }
    else if(ism.value === "" && parol.value == ""){
        xabarnoma("Maydonlarni to'ldiring!!!","info")
    }
    else{

        xabarnoma("xatolik yuz berdi","error")

    }

})