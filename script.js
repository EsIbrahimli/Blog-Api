
const addBtn = document.querySelector('.add-post-btn');
const postContainer = document.querySelector('.post-container');
const saveChangesBtn = document.querySelector('#save-changes-btn');


async function getPosts() {

    try {
        const url = `https://blog-api-t6u0.onrender.com/posts`;
        const options = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const response = await fetch(url, options);
        const data = await response.json();
        // console.log(data);
        return data;

    } catch (err) {
        console.log(`Error: ${err}`);
    }

}

// console.log(getPosts());


async function getPostByID(id) {

    try {
        const url = `https://blog-api-t6u0.onrender.com/posts/${id}`;
        const options = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const response = await fetch(url, options);
        const data = await response.json();
        // console.log(data);
        return data;

    } catch (err) {
        console.log(`Error: ${err}`);
    }

}

// getPostByID(5);


async function rmvPostByID(id) {
    try {
        const url = `https://blog-api-t6u0.onrender.com/posts/${id}`;
        const options = {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        }

        const response = await fetch(url, options);
        const data = await response.json()
        // console.log(data);
        return data;
    } catch (err) {
        console.log(`Error: ${err}`);
    }
}


// rmvPostByID(5);

async function addNewPost(newPost) {
    try {
        const url = `https://blog-api-t6u0.onrender.com/posts`;
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newPost)
        }
        const response = await fetch(url, options);
        const data = await response.json();
        // console.log(data);
        return data;

    } catch (err) {
        console.log(`Error: ${err}`);
    }
}


// const myPost = {
//     title: 'New Post added',
//     body: 'Lorem Ipsum...'
// }

// addNewPost(myPost);


async function updatePostByID(id, updatedPost) {
    try {
        const url = `https://blog-api-t6u0.onrender.com/posts/${id}`;
        const options = {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedPost)
        }

        const response = await fetch(url, options);
        const data = await response.json();
        // console.log(data);
        return data;

    } catch (err) {
        console.log(`Error: ${err}`);
    }
}

const localId = localStorage.getItem('postId');
console.log(JSON.parse(localId));

async function renderPosts() {
    const posts = await getPosts();

    postContainer.innerHTML = posts.reverse().map(post =>
        `<div class="post">
        <h2 class="post-title">${post.title}</h2>
        <p class="post-body">${post.body}</p>
        <button class="btn btn-danger post-btn-delete" onclick='choosePost(${post.id}, "remove")'> Delete Post </button>
        <button class="btn btn-warning post-btn-edit" onclick='choosePost(${post.id}, "edit")'> Edit Post </button>
        </div>`
    ).join('');

    console.log(posts);
}

renderPosts();



const blogModal = new bootstrap.Modal('#blogModal', {
    keyboard: false
})

const postTitleUpt = document.querySelector('#post-title-upt');
const postBodyUpt = document.querySelector('#post-body-upt');


async function choosePost(id, method) {
    const post = await getPostByID(id);
    if (method === 'remove') {
        await rmvPostByID(id);
        await renderPosts();
    } else if (method === 'edit') {
        postTitleUpt.value = post.title;
        postBodyUpt.value = post.body;
        localStorage.setItem('postId', JSON.stringify(id));
        blogModal.show();
    }
}


//EVENTS
addBtn.addEventListener('click', async () => {
    const postTitleInput = document.querySelector('#post-title');
    const postBodyTextarea = document.querySelector('#post-body');
    const newPost = {
        title: postTitleInput.value,
        body: postBodyTextarea.value
    }

    // console.log(newPost);

    // await addNewPost(newPost);
    await renderPosts();


    postTitleInput.value = '';
    postBodyTextarea.value = '';
})


saveChangesBtn.addEventListener('click', async () => {
    const localId = JSON.parse(localStorage.getItem('postId'));


    const updatedPost = {
        title: postTitleUpt.value,
        body: postBodyUpt.value
    }

    await updatePostByID(localId, updatedPost);
    await renderPosts();

    postTitleUpt.value = '';
    postBodyUpt.value = '';
    blogModal.hide();
})
