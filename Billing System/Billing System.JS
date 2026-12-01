// Customer form
const customerForm = document.querySelector('form.userinput')
const nameInput = customerForm.querySelector('.nameinput')
const addressInput = customerForm.querySelector('.addressinput')
const phoneInput = customerForm.querySelector('.numberinput')
const mallInput = customerForm.querySelector('.mallinput')
const statusInput = customerForm.querySelector('.statusinput')
const paymentInput = customerForm.querySelector('.payment')
const customerAddBtn = customerForm.querySelector('.add-btn')
const customerCancelBtn = customerForm.querySelector('.cancel-btn')
const customerBody = document.querySelector('#customertable tbody')

// Items form
const itemForm = document.querySelector('form.input')
const itemsInput = itemForm.querySelector('.items')
const quantityInput = itemForm.querySelector('.quantity')
const priceInput = itemForm.querySelector('.price')
const taxInput = itemForm.querySelector('.tax')
const dateInput = itemForm.querySelector('.date')
const itemAddBtn = itemForm.querySelector('.submit-btn')
const itemCancelBtn = itemForm.querySelector('.deny-btn')


//Customers and Grocery
let customers =JSON.parse(localStorage.getItem('customers'))||[]

function saveCustomers(){
    localStorage.setItem('customers',JSON.stringify(customers))
}

const groceryBody=document.querySelector('#grocerytable tbody')

let grocery =JSON.parse(localStorage.getItem('grocery'))||[]

function saveGrocery(){
    localStorage.setItem('grocery',JSON.stringify(grocery))
}

let editcustomerindex =null
let edititemindex =null
//Read Customers
function renderCustomers(){
customerBody.innerHTML=''
customers.forEach((c,index)=>{
  const tr = document.createElement('tr')
    tr.innerHTML=`
    <td>${c.name}</td>
    <td>${c.address}</td>
    <td>${c.phone}</td>
    <td>${c.mall}</td>
    <td>${c.gender}</td>
    <td>${c.payment}</td>
    <td>
    <button class ='edit-btn' data-index='${index}'>Edit</button>
    <button class ='delete-btn' data-index='${index}'>Delete</button>
    </td>
    `
    customerBody.appendChild(tr)
})
}
renderCustomers()
//Read Grocery

function renderGrocery(){
    groceryBody.innerHTML=''
    grocery.forEach((g,index)=>{
        const tr =document.createElement('tr')
        tr.innerHTML=`
        
        <td>${g.item}</td>
        <td>${g.quantity}</td>
        <td>${g.price}</td>
        <td>${g.tax}</td>
        <td>${g.total.toFixed(2)}</td>
        <td>${g.date}</td>
        
        <td>
        <button class='edit-btn' data-index='${index}'>Edit</button>
        <button class='delete-btn' data-index='${index}'>Delete</button>
        </td>
        `
        groceryBody.appendChild(tr)
    })
}
renderGrocery()


//Add
customerForm.addEventListener('submit', function(e){
    e.preventDefault()

    const customer ={
        name:nameInput.value.trim(),
        address:addressInput.value.trim(),
        phone:phoneInput.value.trim(),
        mall:mallInput.value.trim(),
        gender:statusInput.value,
        payment:paymentInput.value
    }
    if (editcustomerindex===null) {
        customers.push(customer)
    } else {
        customers[editcustomerindex]=customer
        editcustomerindex=null
        customerAddBtn.textContent='Add'
        customerCancelBtn.classList.add('hidden')
    }
    saveCustomers()
    renderCustomers()
    customerForm.reset()

})
//Delete and Edit
customerBody.addEventListener('click',function(e){
    if (e.target.classList.contains('delete-btn')) {
        const index = Number(e.target.dataset.index)
        customers.splice(index,1)
        saveCustomers()
        renderCustomers()
    }
    if (e.target.classList.contains('edit-btn')) {
        const index =Number(e.target.dataset.index)
        const c =customers[index]
        
        nameInput.value=c.name
        addressInput.value=c.address
        phoneInput.value=c.phone
        mallInput.value=c.mall
        statusInput.value=c.gender
        paymentInput.value=c.payment

        editcustomerindex=index
        customerAddBtn.textContent='Update'
        customerCancelBtn.classList.remove('hidden')
    }

})
//Cancel Button
customerCancelBtn.addEventListener('click',function(){
    customerForm.reset()
    editcustomerindex=null
    customerAddBtn.textContent='Add'
    customerCancelBtn.classList.add('hidden')
})

//Items

itemForm.addEventListener('submit',function(e){

    e.preventDefault()


    const quantity= Number(quantityInput.value)
    const price = Number(priceInput.value)
    const tax = Number(taxInput.value)
    const total = quantity * price + (quantity * price * tax/100)

    const item ={
        item:itemsInput.value.trim(),
        quantity:quantity,
        price:price,
        tax:tax,
        total:total,
        date:dateInput.value
    }


    if (edititemindex===null) {
        grocery.push(item)
    } else {
        grocery[edititemindex]=item
        edititemindex=null
        itemAddBtn.textContent='Add'
        itemCancelBtn.classList.add('hidden')
    }

saveGrocery()
renderGrocery()
itemForm.reset()
})
//Delete and Edit

groceryBody.addEventListener('click',function(e){

    if (e.target.classList.contains('delete-btn')) {
        const index =Number(e.target.dataset.index)
        grocery.splice(index,1)
        saveGrocery()
        renderGrocery()
    }

    if (e.target.classList.contains('edit-btn')) {
        const index =Number(e.target.dataset.index)
        const g =grocery[index]

        itemsInput.value=g.item
        quantityInput.value=g.quantity
        priceInput.value=g.price
        taxInput.value=g.tax
        dateInput.value=g.date

        edititemindex=index
        itemAddBtn.textContent='Update'
        itemCancelBtn.classList.remove('hidden')
    }
})
//Cancel Button (Items)
itemCancelBtn.addEventListener('click', function () {
    itemForm.reset()
    edititemindex = null
    itemAddBtn.textContent = 'Add'
    itemCancelBtn.classList.add('hidden')
})

//Save Record

const savebtn=document.querySelector('.save-btn')

savebtn.addEventListener('click',function(){
    if (customers.length===0) {
        alert('Add customer')
        return;
    }
    if (grocery.length===0) {
        alert('Add Items')
        return;
    }
    let grandTotal=0
    grocery.forEach(function(g){
        grandTotal=grandTotal+g.total
    })
    const record ={
        customer:customers[0],
        items:grocery,
        grandTotal:grandTotal
    }
   

    const records =JSON.parse(localStorage.getItem('records'))||[]
    records.push(record)
    localStorage.setItem('records',JSON.stringify(records))
    alert('Record is saved')

customers=[]
grocery=[]
saveCustomers()
saveGrocery()
renderCustomers()
renderGrocery()

})