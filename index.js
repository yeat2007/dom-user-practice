const { createElement } = require("react")

const input = document.getElementById('user-name')
const addBtn = document.getElementById('add-user')
const list = document.getElementById('user-list')

addBtn.addEventListener('click', () => {
    const name = input.value
    addUser(name)
})

createElement