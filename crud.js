const BASE_URL = "https://jsonplaceholder.typicode.com";

/*      Читання
HTTP-метод GET використовується для отримання існуючих даних
 - отримати всі пости за допомого HTTP-метода GET*/

const fetchPosts = () => {
    return fetch(`${BASE_URL}/posts`)
    .then(response => response.json())
}

fetchPosts()
.then(result => console.log(result))
.catch(error => console.log(error))



//    пост за ідентифікатором
/* - отримати один пост по ідентифікатору за допомогою HTTP-метода GET */
const postId = 1;

const fetchPostById = (id) => {
    return fetch(`${BASE_URL}/posts/${id}`)
        .then((resp) => resp.json());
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

const createPost = () => {
    return fetch(`${BASE_URL}/posts` , options)
    .then(response => response.json());
}

createPost()
.then((post) => console.log(post))
.catch((err) => console.log(err))

/*       Оновлення
Методи PUT і PATCH
оновити існуючий пост по ідентифікатору за допомогою HTTP-метода PUT/PATCH
*/

/*         Видалення
Метод DELETE
видалити новостворений пост по ідентифікатору за допомогою HTTP-метода DELETE */
const postIdToDelete = 101;

const deletePostById = (id) => {
    return fetch(`${BASE_URL}/posts/${id}`, {method: "DELETE"})
    .then(response => response.json());
}

deletePostById(postIdToDelete)
.then((result) => console.log(result))
.catch((err) => console.log(err))