const profile = document.getElementById("profile");

async function searchUser() {

const username =
document.getElementById("username").value.trim();

if(username===""){
alert("Enter Username");
return;
}

profile.innerHTML="<h2>Loading...</h2>";

try{

// USER DATA
const userRes =
await fetch(
`https://api.github.com/users/${username}`
);

if(!userRes.ok){
throw new Error();
}

const user =
await userRes.json();

// REPOSITORIES
const repoRes =
await fetch(
`https://api.github.com/users/${username}/repos?sort=updated`
);

const repos =
await repoRes.json();

displayProfile(user,repos);

}
catch{

profile.innerHTML=`
<div class="error">
User Not Found
</div>
`;

}

}

// PROFILE
function displayProfile(user,repos){

profile.innerHTML=`

<img src="${user.avatar_url}">

<div class="name">
${user.name || user.login}
</div>

<div class="bio">
${user.bio || "No bio available"}
</div>

<div class="stats">

<div class="box">
<h2>${user.public_repos}</h2>
<p>Repos</p>
</div>

<div class="box">
<h2>${user.followers}</h2>
<p>Followers</p>
</div>

<div class="box">
<h2>${user.following}</h2>
<p>Following</p>
</div>

</div>

<br>

<input
type="text"
id="repoSearch"
placeholder="Search repositories"
onkeyup="filterRepos()"
>

<div id="repoContainer"></div>

`;

showRepos(repos);

}

// SHOW LATEST REPOS
function showRepos(repos){

const container =
document.getElementById("repoContainer");

const latest =
repos.slice(0,8);

container.innerHTML=`
<h2 style="margin-top:30px">
Latest Repositories
</h2>
`;

latest.forEach(repo=>{

container.innerHTML+=`

<div class="repo-card">

<h3>${repo.name}</h3>

<p>
⭐ ${repo.stargazers_count}
</p>

<p>
${repo.description || "No description"}
</p>

<a
href="${repo.html_url}"
target="_blank"
>

Open Repository

</a>

</div>

`;

});

}

// REPOSITORY SEARCH
async function filterRepos(){

const username =
document.getElementById("username").value;

const text =
document
.getElementById("repoSearch")
.value
.toLowerCase();

const res =
await fetch(
`https://api.github.com/users/${username}/repos`
);

const repos =
await res.json();

const filtered =
repos.filter(repo=>
repo.name
.toLowerCase()
.includes(text)
);

const container =
document.getElementById(
"repoContainer"
);

container.innerHTML=`
<h2>Search Results</h2>
`;

if(filtered.length===0){

container.innerHTML+=`
<p>
No Repository Found
</p>
`;

return;

}

filtered.forEach(repo=>{

container.innerHTML+=`

<div class="repo-card">

<h3>${repo.name}</h3>

<p>
⭐ ${repo.stargazers_count}
</p>

<p>
${repo.description || "No description"}
</p>

<a
href="${repo.html_url}"
target="_blank"
>

View Repo

</a>

</div>

`;

});

}

// ENTER SEARCH
document
.getElementById("username")
.addEventListener(
"keypress",
function(e){

if(e.key==="Enter"){
searchUser();
}

}
);