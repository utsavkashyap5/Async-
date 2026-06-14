let search = document.querySelector(".search");
let usernameinp = document.querySelector(".usernameinp");
let card = document.querySelector(".card");

function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`).then((raw)=>{
        if(!raw.ok) throw new Error("User not Found.");
        return raw.json();
    })
}

function getRepos(username){
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw) =>{
        if(!raw.ok) throw new Error("Failed to fetch repos...");
        return raw.json();
    })
}

function decorateProfileData(details){
    console.log(details);
    let data =  `   <!-- Avatar -->
      <img src="${details.avatar_url}" alt="GitHub Profile" class="w-16 h-16 rounded-full border-2 border-gray-500">
      <div>
        <h2 class="text-xl font-bold">${details.name}</h2>
        <p class="text-gray-400 text-sm">${details.login}</p>
        <p class="mt-1 text-gray-300 text-sm">${details.bio}</p>
      </div>
    </div>
        <!-- Stats -->
    <div class="flex justify-between mt-6 text-center">
      <div>
        <p class="text-lg font-bold">${details.public_repos}</p>
        <p class="text-gray-400 text-sm">Repos</p>
      </div>
      <div>
        <p class="text-lg font-bold">${details.followers}</p>
        <p class="text-gray-400 text-sm">Followers</p>
      </div>
      <div>
        <p class="text-lg font-bold">${details.following}</p>
        <p class="text-gray-400 text-sm">Following</p>
      </div>
    </div> 

    
     <div class="mt-6 space-y-2">
      <p class="text-gray-300 text-sm">📍 ${details.location}</p>
      <p class="text-gray-300 text-sm">🔗 <a href="${details.url}" target="_blank" class="text-blue-400 hover:underline">github.com/octocat</a></p>
      <p class="text-gray-300 text-sm">🐦 <a href="${details.twitter_username}" target="_blank" class="text-blue-400 hover:underline">@octocat</a></p>
    </div>
  </div>`
    

    card.innerHTML = data;
}


search.addEventListener('click',function(){
  let username = usernameinp.value.trim();
  if(username.length>0){
    getProfileData(username).then((data) =>{
        decorateProfileData(data);
    })
  }else alert();
})