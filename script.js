// Doktor qo'shish
let form = document.querySelector(".form")
let nameInp = document.querySelector("#name")
let Select = document.querySelector("#specialty")
let exp = document.querySelector("#experience")
let imageInp = document.querySelector("#img")
let priceInp = document.querySelector("#price")

// Mijoz qo'shish
let formC = document.querySelector(".formCons")
let doctorName = document.querySelector("#doctorName")
let nameCostumer = document.querySelector("#nameCostumer")
let phone = document.querySelector("#phone")
let disease = document.querySelector("#disease")
let date = document.querySelector("#date")
let price = document.querySelector("#priceC")

// Doktor uchun Jadval
let tdlist = document.querySelector(".td")
let listCostumer = document.querySelector(".list")

// catch uchun va err uchun
let error = document.querySelector(".error")
let err = document.querySelector(".err")
let erro = document.querySelector(".erro")
erro.style.display = "none"
err.style.display = "none"

// Doktorlar arrayi
let docktors = []
let costumer = []

// API link
const API = `https://6b2c422d8ba0cd654a3f18bb.mockapi.io/docktors`
const APICos = `https://6b2c422d8ba0cd654a3f18bb.mockapi.io/costumer`

    function render(){
        tdlist.innerHTML =``
        docktors.forEach((item, index) => {
        tdlist.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>${item.specialty}</td>
                <td>${item.experience}</td>
                <td>${item.price}</td>
            </tr>
             `
        })
    }

    async function GetDoktor() {
        try{
            let res = await fetch(API)
            docktors = await res.json()
            render()
        }catch (err){
            error.textContent = "Internet error!"
        }
    }

    form.addEventListener("submit", async (e) =>{
        e.preventDefault()
        let nameValue = nameInp.value
        let selectValue = Select.value
        let expValue = Number(exp.value)
        let imageValue = imageInp.value
        let priceValue = Number(priceInp.value)

        if(nameValue == "" || selectValue == "" || expValue <= 0 || priceValue <= 0){
            err.style.display = "block"
            err.style.color = "red"
        }else{
            if(imageValue == ""){
                imageValue = `https://png.pngtree.com/png-vector/20220901/ourmid/pngtree-male-doctor-avatar-icon-illustration-png-image_6134271.png`
            }
            err.style.display = "none"
            let res = await fetch(API, {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({name: nameValue, specialty: selectValue, experience:expValue, avatar: imageValue, price: priceValue})
            })
            form.reset()
        }
        GetDoktor()
    })

        function renderCos(){
            listCostumer.innerHTML = ``
            costumer.forEach((item, index) =>{
                listCostumer.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.doctorName}</td>
                <td>${item.name}</td>
                <td>${item.phone}</td>
                <td>${item.price}</td>
                <td>${item.disease}</td>
                <td>${item.date}</td>
            </tr>`
            })
        }

        async function GetCostumer() {
        try{
            let result = await fetch(APICos)
            costumer = await result.json()
            renderCos()
            
        }catch (err){
            error.textContent = "Internet error!"
        }
    }

    formC.addEventListener("submit", async (e) =>{
        e.preventDefault()

        let priceValue = Number(price.value)
        let doctorNameValue = doctorName.value
        let namecValue = nameCostumer.value
        let phoneValue = phone.value
        let diseaseValue = disease.value
        let dateValue = date.value

        if(doctorNameValue == "" || namecValue == "" || diseaseValue == "" || dateValue == ""|| priceValue <= 0 || phoneValue.length != 13 || phoneValue.slice(0, 4) != "+998" || isNaN(phoneValue.slice(1))){
            erro.style.display = "block"
            erro.style.color = "red"
        }else{
            erro.style.display = "none"
            let result = await fetch(APICos, {
                method: "POST",
                headers: {"Content-type":"application/json"},
                body: JSON.stringify({doctorName: doctorNameValue, name: namecValue, phone: phoneValue, date: dateValue, price: priceValue, disease: diseaseValue})
            }) 
            formC.reset()
            GetCostumer()
        }
    })
    GetCostumer()
    GetDoktor()