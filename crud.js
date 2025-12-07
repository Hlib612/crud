const BASE_URL = "https://jsonplaceholder.typicode.com";

/*      Читання
HTTP-метод GET використовується для отримання існуючих даних
 - отримати всі пости за допомого HTTP-метода GET*/

const fetchPosts = async () => {
    const response = await fetch(`${BASE_URL}/posts`)
    const posts = await response.json()
    return posts ;
}

fetchPosts()
.then(result => console.log(result))
.catch(error => console.log(error))



//    пост за ідентифікатором
/* - отримати один пост по ідентифікатору за допомогою HTTP-метода GET */
const postId = 1;

const fetchPostById = async (id) => {
    const responce = await fetch(`${BASE_URL}/posts/${id}`)
        const post = await responce.json()
        return post;
};
fetchPostById(3)
  .then((post) => console.log(post))
  .catch((err) => console.log(err));

/**     Створення
Метод POST
створити новий пост за допомогою за допомогою HTTP-метода POST */

const newPost = {
    userId: 1,
    title: "new post",
    body: "my new post",
}

const options = {
    method: "POST",
    body: JSON.stringify(newPost),
    headers:{
        "Content-Type" : "aplication/json"
    },
}


const createPost = async () => {
     const responce = await fetch(`${BASE_URL}/posts` , options)
    const result = await responce.json()
    return result;
}

createPost()
.then((post) => console.log(post))
.catch((err) => console.log(err))

/*       Оновлення
Методи PUT і PATCH
оновити існуючий пост по ідентифікатору за допомогою HTTP-метода PUT/PATCH
*/


// PUT
const postToUpdate = {
     userId: 1,
    title: "new post",
    body: "my new post",
}


const options2 = {
    method: "PUT",
    body: JSON.stringify(postToUpdate),
    headers:{
        "Content-Type" : "aplication/json"
    },
}

const ubdatePosts = async (id) => {
    const responce = await fetch(`${BASE_URL}/posts/${id}` , options2)
    const post = await responce.json()
    return post
}

ubdatePosts(4)
.then(res =>{
    console.log(res)
})
.catch(err => console.log(err))


// PATCH

const postToUpdate1 = {
     userId: 1,
    title: "new post",
    body: "my new post",
}


const options3 = {
    method: "PUT",
    body: JSON.stringify(postToUpdate1),
    headers:{
        "Content-Type" : "aplication/json"
    },
}

const putchPosts = async (id) => {
    const responce = await fetch(`${BASE_URL}/posts/${id}` , options3)
    const post = await responce.json()
    return post
}

ubdatePosts(5)
.then(res =>{
    console.log(res)
})
.catch(err => console.log(err))





/*         Видалення
Метод DELETE
видалити новостворений пост по ідентифікатору за допомогою HTTP-метода DELETE */
const postIdToDelete = 101;

const deletePostById = async (id) => {
    const responce = await fetch(`${BASE_URL}/posts/${id}`, {method: "DELETE"})
    const post = await responce.json()
    return post;
}

deletePostById(postIdToDelete)
.then((result) => console.log(result))
.catch((err) => console.log(err))


// training

// const fetchPostsById = async (id) => {
// const responce1 = await fetch(`${BASE_URL}/posts/1`)
// const responce2 = await fetch(`${BASE_URL}/posts/2`)
// const responce3 = await fetch(`${BASE_URL}/posts/3`)
// const responce4 = await fetch(`${BASE_URL}/posts/4`)
// }
 
// fetchPostsById() not right
