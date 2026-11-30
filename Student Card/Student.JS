//Student Form
const studentForm =document.querySelector('form.userinput')
const nameInput =studentForm.querySelector('.nameinput')
const addressInput = studentForm.querySelector('.addressinput')
const phoneInput = studentForm.querySelector('.numberinput')
const ageInput = studentForm.querySelector('.ageinput')
const statusInput = studentForm.querySelector('.statusinput')
const educationInput = studentForm.querySelector('.educationinput')
const studentAddBtn = studentForm.querySelector('.add-btn')
const studentCancelBtn = studentForm.querySelector('.cancel-btn')
const studentBody = document.querySelector('#studenttable tbody')

//College Form
const collegeForm =document.querySelector('form.input')
const collegeInput=collegeForm.querySelector('.college')
const courseInput=collegeForm.querySelector('.course')
const feesInput = collegeForm.querySelector('.fees')
const classInput =collegeForm.querySelector('.class')
const dateInput =collegeForm.querySelector('.date')
const collegeAddBtn = collegeForm.querySelector('.submit-btn')
const collegeCancelBtn = collegeForm.querySelector('.deny-btn')

//Students and College

let students =JSON.parse(localStorage.getItem('students'))||[]

function saveStudents(){
    localStorage.setItem('students',JSON.stringify(students))
}

let editstudentindex=null

const collegeBody =document.querySelector('#collegetable tbody')

let colleges =JSON.parse(localStorage.getItem('colleges'))||[]

function saveColleges(){
    localStorage.setItem('colleges',JSON.stringify(colleges))
}

let editcollegeindex=null


                                   //Students
//Read Students
 function renderStudents(){

    studentBody.innerHTML=''
    students.forEach((s,index) => {
        const tr=document.createElement('tr')
        tr.innerHTML=`
            <td>${s.name}</td>
            <td>${s.address}</td>
            <td>${s.phone}</td>
            <td>${s.age}</td>
            <td>${s.education}</td>
            <td>${s.gender}</td>
            <td>
            <button class ='edit-btn' data-index='${index}'>Edit</button>
            <button class ='delete-btn' data-index='${index}'>Delete</button>
            </td>
        `
        studentBody.appendChild(tr)
    });
 }
 renderStudents()

 //Add Students
 studentForm.addEventListener('submit',(e)=>{
    e.preventDefault()

    const student={

        name:nameInput.value.trim(),
        address:addressInput.value.trim(),
        phone:phoneInput.value.trim(),
        age:ageInput.value.trim(),
        education:educationInput.value,
        gender:statusInput.value
    }

    if(editstudentindex===null){
        students.push(student)
    }
    else{

        students[editstudentindex]=student
        editstudentindex=null
        studentAddBtn.textContent='Add'
        studentCancelBtn.classList.add('hidden')
    }
    saveStudents()
    renderStudents()
    studentForm.reset()
 })

 //Delete and Edit

 studentBody.addEventListener('click',function(e){

    if (e.target.classList.contains('delete-btn')) {
        const index = Number(e.target.dataset.index)
        students.splice(index,1)
        saveStudents()
        renderStudents()
    }
    if (e.target.classList.contains('edit-btn')) {
        const index =Number(e.target.dataset.index)
        const s =students[index]

        nameInput.value=s.name
        addressInput.value=s.address
        phoneInput.value=s.phone
        ageInput.value=s.age
        educationInput.value=s.education
        statusInput.value=s.gender

        editstudentindex=index
        studentAddBtn.textContent='Update'
        studentCancelBtn.classList.remove('hidden')
        
    }
 })

 //Cancel Button

 studentCancelBtn.addEventListener('click',function(){
    studentForm.reset()
    editstudentindex=null
    studentAddBtn.textContent='Add'
    studentCancelBtn.classList.add('hidden')
 })

                                            //College
 
//Read College

 function rendercollege(){

    collegeBody.innerHTML=''
    colleges.forEach((c,index) => {
        const tr=document.createElement('tr')
        tr.innerHTML=`
            <td>${c.college}</td>
            <td>${c.course}</td>
            <td>${c.fees}</td>
            <td>${c.class}</td>
            <td>${c.date}</td>
            <td>
            <button class ='edit-btn' data-index='${index}'>Edit</button>
            <button class ='delete-btn' data-index='${index}'>Delete</button>
            </td>
        `
        collegeBody.appendChild(tr)
    });
 }
 rendercollege()

  //Add College
 collegeForm.addEventListener('submit',(e)=>{
    e.preventDefault()

    const college={

        college:collegeInput.value.trim(),
        course:courseInput.value.trim(),
        fees:feesInput.value.trim(),
        class:classInput.value.trim(),
        date:dateInput.value
    }

    if(editcollegeindex===null){
        colleges.push(college)
    }
    else{

        colleges[editcollegeindex]=college
        editcollegeindex=null
        collegeAddBtn.textContent='Add'
        collegeCancelBtn.classList.add('hidden')
    }
    saveColleges()
    rendercollege()
    collegeForm.reset()
 })

 //Edit and Delete

 collegeBody.addEventListener('click',function(e){

    if (e.target.classList.contains('delete-btn')) {
        const index = Number(e.target.dataset.index)
        colleges.splice(index,1)
        saveColleges()
        rendercollege()
    }
    if (e.target.classList.contains('edit-btn')) {
        const index =Number(e.target.dataset.index)
        const c =colleges[index]

        collegeInput.value=c.college
        courseInput.value=c.course
        feesInput.value=c.fees
        classInput.value=c.class
        dateInput.value=c.date

        editcollegeindex=index
        collegeAddBtn.textContent='Update'
        collegeCancelBtn.classList.remove('hidden')
        
    }
 })

 collegeCancelBtn.addEventListener('click',function(){
    collegeForm.reset()
    editcollegeindex=null
    collegeAddBtn.textContent='Add'
    collegeCancelBtn.classList.add('hidden')
 })


//Save and View Buttons
const saveBtn = document.querySelector('.save-btn')
const viewBtn = document.querySelector('.record-btn')

//Save Record: saves one student + their colleges as one register entry
saveBtn.addEventListener('click',function(){
    if(students.length!==1){
        alert('Add exactly one student before saving.')
        return
    }
    if(colleges.length===0){
        alert('Add at least one college before saving.')
        return
    }

    const registers = JSON.parse(localStorage.getItem('registers'))||[]

    registers.push({
        student: students[0],
        college: colleges
    })
    localStorage.setItem('registers',JSON.stringify(registers))

    //Clear the working lists so the next student starts fresh
    students=[]
    colleges=[]
    saveStudents()
    saveColleges()
    renderStudents()
    rendercollege()

    alert('Record saved successfully!')
})

//View Record: opens the Register page
viewBtn.addEventListener('click',function(){
    window.location.href='Register.HTML'
})


 