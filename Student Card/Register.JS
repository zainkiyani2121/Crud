const studentBody =document.querySelector('#studentTable tbody')
const collegeBody =document.querySelector('#collegeTable tbody')


let registers =JSON.parse(localStorage.getItem('registers'))||[]


function renderregister(){
    studentBody.innerHTML=''

    registers.forEach(function(r,index){
        const tr =document.createElement('tr')

        tr.innerHTML=`
        <td>${r.student.name}</td>
        <td>${r.student.phone}</td>
        <td>${r.student.address}</td>
        <td>${r.student.age}</td>
        <td>
        <button class='view-btn' data-index='${index}'>View</button>
        <button class='delete-btn' data-index='${index}'>Delete</button>
        </td>
        `
        studentBody.appendChild(tr)
    })
}
renderregister()

function renderdetail(index){

    collegeBody.innerHTML=''

    const college = registers[index].college

    college.forEach(function(c){

        const tr =document.createElement('tr')
        tr.innerHTML=`
        <td>${c.college}</td>
        <td>${c.course}</td>
        <td>${c.class}</td>
        <td>${c.fees}</td>
        `
        collegeBody.appendChild(tr)
    })
}

studentBody.addEventListener('click',function(e){
    const index = Number(e.target.dataset.index)

    if(e.target.classList.contains('view-btn')){
        renderdetail(index)
    }

    if(e.target.classList.contains('delete-btn')){
        registers.splice(index,1)
        localStorage.setItem('registers',JSON.stringify(registers))
        collegeBody.innerHTML=''
        renderregister()
    }
})