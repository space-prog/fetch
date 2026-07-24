const body = document.getElementById("body"),
    body1 = document.getElementById("body1")

function sendAjax(method, requestURL, params = null) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest()
        xhr.open(method, requestURL)
        xhr.responseType = "json"
        xhr.onerror = () => {
            reject(xhr.response)
        }
        xhr.onload = () => {
            resolve(xhr.response)
        }
        xhr.send(params)
    })
}

sendAjax("GET", 'https://jsonplaceholder.typicode.com/posts')
    .then(data => {
        body.innerHTML = data.map(post => `
            <div class="card">
                <span class="userId">${post.id}</span>
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </div>
        `).join("")
    })
    .catch(err => console.error(err))

sendAjax("GET", 'https://jsonplaceholder.typicode.com/todos')
    .then(todos => {
        body1.innerHTML = todos.map(todo => `
            <div class="card">
                <div class="flex">
                    <span class="userId">${todo.userId}</span>
                    <span class="userId" style="background-color: green">${todo.id}</span>
                </div>
                <h3>${todo.title}</h3>
                <span class="complete">${todo.completed ? "✅" : "❌"}</span>
            </div>
        `).join("")
    })
    .catch(err => console.log(err))