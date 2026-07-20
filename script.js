fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {
       users.forEach(item => {
            document.write(`
                <div class='user_posts' data-id='${item.id}'>
                    <h2>${item.username}</h2>
                    <p>${item.email}</p>
                </div>
            `)
           fetchPosts(item.id)
        })
    })

function fetchPosts(id) {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
    .then(response => response.json())
    .then(posts => {
        const blockUser = document.querySelector('div[data-id="' + id + '"]')
        console.log(blockUser)
        posts.forEach(item => {
             let title3 = document.createElement("h3")
        title3.textContent = item.title
        blockUser.appendChild(title3)

        let textPost = document.createElement("p")
        textPost.textContent = item.body
        blockUser.appendChild(textPost)
        })
       
        })
}
