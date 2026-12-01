const customerBody =document.querySelector('#customersTable tbody')
const itemsBody=document.querySelector('#itemsTable tbody')

let records =JSON.parse(localStorage.getItem('records'))||[]

function renderRecords (){
    customerBody.innerHTML=''

    records.forEach(function(r,index){
        const tr =document.createElement('tr')
        tr.innerHTML =`
        <td>${r.customer.name}</td>
        <td>${r.customer.phone}</td>
        <td>${r.customer.address}</td>
        <td>${r.grandTotal.toFixed(2)}(${r.items.length}items)</td>
        <td>
        <button class='view-btn' data-index='${index}'>View</button>
        <button class='delete-btn' data-index='${index}'>Delete</button>
        </td>
        `
        customerBody.appendChild(tr)
    })
}
renderRecords()

function renderItems (index){

    itemsBody.innerHTML=''

    const items =records[index].items

    items.forEach(function(g){
        const tr =document.createElement('tr')
        tr.innerHTML=`
        <td>${g.item}</td>
        <td>${g.quantity}</td>
        <td>${g.price}</td>
        <td>${g.total.toFixed(2)}</td>
        `
        itemsBody.appendChild(tr)
    })
}

customerBody.addEventListener('click',function(e){

    if (e.target.classList.contains('view-btn')) {
        const index =Number(e.target.dataset.index)
        renderItems(index)
        
    }
    if (e.target.classList.contains('delete-btn')) {
        const index = Number(e.target.dataset.index)
        localStorage.setItem('records',JSON.stringify(records))
        renderRecords()
        itemsBody.innerHTML=''


    }

})