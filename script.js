async function getUsers() {
  try {
    const [usersResponse, postsResponse] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/posts")
    ])

    if (!usersResponse.ok) {
      throw new Error("Users xatosi: " + usersResponse.status);
    }

    if (!postsResponse.ok) {
      throw new Error("Posts xatosi: " + postsResponse.status);
    }

    const [users, posts] = await Promise.all([
      usersResponse.json(),
      postsResponse.json()
    ])
    console.log(users, posts)
  } catch (error) {
    console.log(error.message)
  } finally {
    console.log("So'rov tugadi")
  }
}
getUsers();



async function showUsers() {
  const status = document.getElementById("status");
  const usersDiv = document.getElementById("users");

  status.textContent = "Loading...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users")

    if (!response.ok) {
      throw new Error("Users xatosi: " + response.status)
    };

    const users = await response.json();
    status.textContent = "";

    users.forEach(function(user) {
    const card = document.createElement("div");

    card.innerHTML = `
    <h3>${user.name}</h3>
    <p>${user.email}</p>
    <p>${user.address.city}</p>
    `;

     
    card.addEventListener("click", function () {
     showPosts(user.id);
    });
         usersDiv.appendChild(card);
  });  
} catch (error) {
  status.textContent = error.message;
 }
}
     async function showPosts(userId) {
     const postsDiv = document.getElementById("posts");

    postsDiv.textContent = "";

     try {
     const response = await fetch (`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)  
     
     if (!response.ok) {
        throw new Error ("Post xatosi" + response.status);
       };

       const posts = await response.json();
       
       posts.forEach(function(post) {
        const item = document.createElement("div")
          item.textContent = post.title;
        postsDiv.appendChild(item);

      });
       } catch (error) {
      postsDiv.textContent = error.message;
      }
  }
showUsers();