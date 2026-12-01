const form = document.querySelector('.book-form')
const titleInput = document.querySelector('.title')
const authorInput = document.querySelector('.author')
const statusInput = document.querySelector('.status')
const bookList = document.querySelector('.book-list')
const submitBtn = document.querySelector('.submit-btn')
const cancelBtn = document.querySelector('.cancel-btn')

let books = JSON.parse(localStorage.getItem('books')) || []
let editingID = null

function saveBooks() {
    localStorage.setItem('books', JSON.stringify(books))
}

// Read
function renderBooks() {
    bookList.innerHTML = ''

    books.forEach(book => {
        const row = document.createElement('tr')

        row.innerHTML = `
            <td></td>
            <td></td>
            <td>${book.status}</td>
            <td>
                <button class="edit-btn" onclick="editBook(${book.id})">Edit</button>
                <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
            </td>
        `
        // textContent keeps user input from being parsed as HTML
        row.children[0].textContent = book.title
        row.children[1].textContent = book.author

        bookList.appendChild(row)
    })
}

// Create and Update
form.addEventListener('submit', function (e) {
    e.preventDefault()

    const title = titleInput.value.trim()
    const author = authorInput.value.trim()
    const status = statusInput.value

    if (editingID === null) {
        books.push({ id: Date.now(), title, author, status })
    } else {
        const book = books.find(b => b.id === editingID)
        book.title = title
        book.author = author
        book.status = status
    }

    saveBooks()
    renderBooks()
    resetForm()
})

// Edit
function editBook(id) {
    const book = books.find(b => b.id === id)

    titleInput.value = book.title
    authorInput.value = book.author
    statusInput.value = book.status

    editingID = id
    submitBtn.textContent = 'Update Book'
    cancelBtn.classList.remove('hidden')
}

// Reset
function resetForm() {
    editingID = null
    submitBtn.textContent = 'Add Book'
    cancelBtn.classList.add('hidden')
    form.reset()
}
cancelBtn.addEventListener('click', resetForm)

// Delete
function deleteBook(id) {
    if (!confirm('Delete this book?')) return

    books = books.filter(b => b.id !== id)
    if (editingID === id) resetForm()   // avoid editing a deleted book
    saveBooks()
    renderBooks()
}

renderBooks()