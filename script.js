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

// Servis uchun
let crownServis = document.querySelector(".Crownservis")
let ServisInput = document.querySelector("#servisSearch")
let servisFor = document.querySelector(".servis")

// Admin servis
let servisForm = document.querySelector(".servisForm")
let servisInput = document.querySelector("#servisInp")
let image = document.querySelector("#rasm")
let tavsiya = document.querySelector("#tavsiya")
let servisAdmin = document.querySelector(".servisAdmin")
let priceMoney = document.querySelector("#priceMoney")

// boxlar statistikasi
let static = document.querySelector(".static")
let box1 = document.querySelector(".box1")
let box2 = document.querySelector(".box2")
let box3 = document.querySelector(".box3")
let box4 = document.querySelector(".box4")

// pagelarni tekshirish uchun
let adminPanel = document.querySelector(".adminPanel")

// Doctor Page uchun
let doctorPage = document.querySelector(".doctor-page")
let doktors_page = document.querySelector(".doktors_page")
let search_doktor = document.querySelector("#search_doktor")

// search uchun
let shearchCostumer = document.querySelector("#searchC")
let searchDoktor = document.querySelector("#search")

// catch uchun va err uchun
let error = document.querySelector(".error")
let err = document.querySelector(".err")
let erro = document.querySelector(".erro")
let er = document.querySelector(".er")

// arraylar 
let docktors = []
let costumer = []
let adminServis = []

// Static uchun
let boxStatic1 = document.querySelector(".boxStatic-1")
let boxStatic2 = document.querySelector(".boxStatic-2")
let boxStatic3 = document.querySelector(".boxStatic-3")

// Edit uchun
let editId = null
let editIdCostumer = null
let editSer = null

// API link
const APIser = `https://6b2e4a64e8db50601fe208dd.mockapi.io/servises`
const API = `https://6b2c422d8ba0cd654a3f18bb.mockapi.io/docktors`
const APICos = `https://6b2c422d8ba0cd654a3f18bb.mockapi.io/costumer`

if(adminPanel){
er.style.display = "none"
erro.style.display = "none"
err.style.display = "none"

    function render(data = docktors){
        tdlist.innerHTML =``
        data.forEach((item, index) => {
        tdlist.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>${item.specialty}</td>
                <td>${item.experience}</td>
                <td>${item.price}</td>
                <td>
                    <button onclick="editDoctor(${item.id})">Edit</button>
                </td>
                <td>
                    <button onclick="deleteDoctor(${item.id})">Delete</button>
                </td>
            </tr>
             `
        })
    }

    async function GetDoktor() {
        try{
            let res = await fetch(API)
            docktors = await res.json()
            render()
            statistika()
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

            let doctor = {
                name: nameValue,
                specialty: selectValue,
                experience: expValue,
                avatar: imageValue,
                 price: priceValue
            }

            if(editId == null){
                let res = await fetch(API, {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify(doctor)
            })
            }else{
                await fetch(`${API}/${editId}`,{
                    method: "PUT",
                    headers: {"Content-type": "application/json"},
                    body: JSON.stringify(doctor)
                })
                editId = null

                form.querySelector("button").textContent = "Ishga qabul qilish"

            }
            form.reset()
        }
        GetDoktor()
    })

        function renderCos(data = costumer){
            listCostumer.innerHTML = ``
            data.forEach((item, index) =>{
                listCostumer.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.doctorName}</td>
                <td>${item.name}</td>
                <td>${item.phone}</td>
                <td>${item.price}</td>
                <td>${item.disease}</td>
                <td>${item.date}</td>
                <td>
                    <button onclick="editCostumer(${item.id})">Edit</button>
                </td>
                <td>
                    <button onclick="deleteCostumer(${item.id})">Delete</button>
                </td>
            </tr>`
            })
        }

        async function GetCostumer() {
        try{
            let result = await fetch(APICos)
            costumer = await result.json()
            renderCos()
            statistika()
            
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

        let customer = {
            doctorName: doctorNameValue,
            name: namecValue,
            phone: phoneValue,
            date: dateValue,
            price: priceValue,
            disease: diseaseValue
        }
        if(editIdCostumer == null){
            let result = await fetch(APICos, {
                method: "POST",
                headers: {"Content-type":"application/json"},
                body: JSON.stringify(customer)
            }) 
        }else{
            await fetch(`${APICos}/${editIdCostumer}`,{
                method: "PUT",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify(customer)
            })
        }
            editIdCostumer = null
            formC.reset()
            formC.querySelector("button").textContent = "Qo'shish"
            GetCostumer()
        }
    })

    window.deleteDoctor = async function(id) {
        await fetch(`${API}/${id}`,{
        method: "DELETE"
        });
        GetDoktor()
    }

    function editDoctor(id){
    let doctor = docktors.find(item => item.id == id)

    nameInp.value = doctor.name
    Select.value = doctor.specialty
    exp.value = doctor.experience
    imageInp.value = doctor.avatar
    priceInp.value = doctor.price

    editId = id

    form.querySelector("button").textContent = "Saqlash"
}

    window.deleteCostumer = async function(id){
    await fetch(`${APICos}/${id}`,{
        method: "DELETE"
    });
    GetCostumer()
}

    function editCostumer(id){
        let customer = costumer.find((item) => item.id == id)

        doctorName.value = customer.doctorName
        nameCostumer.value = customer.name
        phone.value = customer.phone
        price.value = customer.price
        disease.value = customer.disease
        date.value = customer.date

        editIdCostumer = id
        formC.querySelector("button").textContent = "Saqlash"
    }

    searchDoktor.addEventListener("input", () =>{
        let value = searchDoktor.value.toLowerCase()

        let result = docktors.filter((item) => {
            return item.name.toLowerCase().includes(value)
        })
        render(result)
    })

    shearchCostumer.addEventListener("input", () => {
        let value = shearchCostumer.value.toLowerCase()

        let result = costumer.filter((item) => {
            return item.name.toLowerCase().includes(value)
        })
        renderCos(result)
    })

    function statistika(){
        box1.innerHTML = `<h2>${docktors.length}</h2> <p>Doktorlar soni</p>`
        box2.innerHTML = `<h2>${costumer.length}</h2> <p>Mijozlar soni</p>` 

        let total = costumer.reduce((sum, item) => {
            return sum + Number(item.price)
        },0)
                
        box3.innerHTML = `<h2>${total}</h2> <p>Jami toza foyda</p>`

        let avera = docktors.reduce((sum, item) =>{
            return sum + Number(item.experience)
        },0)
        let average = docktors.length ? (avera / docktors.length).toFixed(1) : 0
        
        box4.innerHTML = `<h2>${average}</h2> <p> O'rtacha tajriba </p>`
        
    }

    function adminrender(){
        servisAdmin.innerHTML = ``
        adminServis.forEach((item, index) =>{
            servisAdmin.innerHTML += `
            <div class = "servisBox">
                <img src="${item.img}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>tavsiya etiladi: ${item.tavsiya}</p>
                <p>${item.price} so'm</p>
                <button onclick="deleteStatic('${item.id}')">Delete</button>
                <button onclick="editStatic(${item.id})">Edit</button>
            </div>
            `
        })
    }

    async function adminSer() {
        try{
            let res = await fetch(APIser)
            adminServis = await res.json()
            adminrender()
        }catch(err){
            error.textContent = "Internet error!"
        }

    }

    servisForm.addEventListener("submit", async (e) =>{
        e.preventDefault()

        let nameSvalue = servisInput.value
        let imageValue = image.value
        let tavsiyaValue = tavsiya.value
        let priceSvalue = Number(priceMoney.value)

        if(imageValue == ""){
            imageValue = `https://cdn-icons-png.flaticon.com/512/3027/3027537.png`
        }

        let servise = {
            name: nameSvalue,
            img: imageValue,
            tavsiya: tavsiyaValue,
            price: priceSvalue
        }

        if(nameSvalue == "" || tavsiyaValue == "" || priceSvalue <= 0){
            er.style.display = "block"
            er.style.color = "red"
        }else{
            er.style.display = "none"
            if(editSer == null){
                let res = await fetch(APIser, {
                    method: "POST",
                    headers: {"Content-type": "application/json"},
                    body: JSON.stringify(servise)
                })
            }else{
                await fetch(`${APIser}/${editSer}`, {
                    method: "PUT",
                    headers: {"Content-type":"application/json"},
                    body: JSON.stringify(servise)
                })
                console.log(editSer);
                editSer = null
                servisForm.querySelector("button").textContent = "Qo'shish"
            }
                adminSer()
                servisForm.reset()
            }
        })

        

    // block scope yechimi

    window.deleteStatic = async function(id){
        await fetch(`${APIser}/${id}`,{
            method: "DELETE"
        })
        adminSer()
    }

        window.editStatic = async function(id) {
        let ser = adminServis.find((item) => item.id == id)

        servisInput.value = ser.name
        image.value = ser.img
        tavsiya.value = ser.tavsiya
        priceMoney.value = ser.price

        editSer = id

        console.log(editSer);
        

        servisForm.querySelector("button").textContent = "Saqlash"

    }

    GetCostumer()
    GetDoktor()
    adminSer()
}   


if(static){


function mainStatistika(){
    boxStatic1.innerHTML = `
        <h2>${docktors.length}</h2>
        <p>Doktorlar</p>
    `

    boxStatic2.innerHTML = `
        <h2>${adminServis.length}</h2>
        <p>Servislar</p>
    `

    boxStatic3.innerHTML = `
        <h2>${costumer.length}</h2>
        <p>Mijozlar</p>
    `
}

async function GetStatic() {
    let res = await fetch(`https://6b2c422d8ba0cd654a3f18bb.mockapi.io/docktors`)
    docktors = await res.json()

    let res1 = await fetch(`https://6b2e4a64e8db50601fe208dd.mockapi.io/servises`)
    adminServis = await res1.json()

    let res2 = await fetch(`https://6b2c422d8ba0cd654a3f18bb.mockapi.io/costumer`)
    costumer = await res2.json()

    mainStatistika()
}
GetStatic()

}

if(crownServis){
    let servisPage = []

    function render(data = servisPage){
    servisFor.innerHTML = ``
    data.forEach((item) => {
        servisFor.innerHTML += `
            <div class = "servisBox">
                <img src="${item.img}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>tavsiya etiladi: ${item.tavsiya}</p>
                <p>${item.price} so'm</p>
            </div>
        `
    })
}

    async function GetServise() {
        try{
            let res = await fetch(`https://6b2e4a64e8db50601fe208dd.mockapi.io/servises`)
            servisPage = await res.json()
            render()
        }catch(err){
            error.textContent = "Internet error!"
        }
    }

    ServisInput.addEventListener("input", () =>{
        let sear = ServisInput.value.toLowerCase()

        let sears = servisPage.filter((item) =>{
            return item.name.toLowerCase().includes(sear)
        })
        render(sears)
    })

    GetServise()
}

if(doktors_page){
    let formConsAdd = document.querySelector(".formConsAdd")
    let PageForDoctor = []
    let selectDoktor = null
    let bookPrice = 0
    // Doctor Page - qabulga yozilish formasi
    let nameCostumer = document.querySelector("#nameCostumer")
    let bookPhone = document.querySelector("#phone")
    let bookDisease = document.querySelector("#disease")
    let bookingDate = document.querySelector("#date")
    let search_doktor = document.querySelector("#search_doktor")

    function render(data = PageForDoctor){
        doctorPage.innerHTML = ``
        data.forEach((item) =>{
            doctorPage.innerHTML += `
                <div class = "DoctorBox">
                <img src = "${item.avatar}" alt = "${item.name}">
                <h3>${item.name}</h3>
                <p>Yo'nalish: ${item.specialty}</p>
                <p>Tajriba: ${item.experience} yil</p>
                <h4>${item.price}</h4>
                <button onclick="openForm(${item.id})">
                    Qabulga yozilish
                </button>
                </div>
            `
        })
    }

    search_doktor.addEventListener("input", () =>{
        let goTo = search_doktor.value.toLowerCase()

        let goTotek = PageForDoctor.filter((item) => {
            return item.name.toLowerCase().includes(goTo)
        })
        render(goTotek)
    })


    async function GetDoctors() {
        try{
            let res = await fetch(`https://6b2c422d8ba0cd654a3f18bb.mockapi.io/docktors`)
            PageForDoctor  = await res.json()
            render()
        }catch(err){
            error.textContent = "Internet Error"
        }
    }

    window.openForm = function(id){
        selectDoktor = PageForDoctor.find((item) => item.id == id)
        bookPrice = selectDoktor.price

        formConsAdd.style.display = "block"
    }

        formConsAdd.addEventListener("submit", async (e) => {
            e.preventDefault()

                let customer = {
                    doctorName: selectDoktor.name,
                    name: nameCostumer.value,
                    phone: bookPhone.value,
                    disease: bookDisease.value,
                    date: bookingDate.value,
                    price: bookPrice
                }
                let res = await fetch(APICos, {
                    method: "POST",
                    headers: {"Content-type": "application/json"},
                    body: JSON.stringify(customer)
                })
                if(res.ok){
                    formConsAdd.reset()
                    formConsAdd.style.display = "none"
                }
        })

    GetDoctors()
}