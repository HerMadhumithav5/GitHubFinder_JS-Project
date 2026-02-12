async function Search() {
  const username = document.getElementById("username").value.trim();
  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const profile = document.getElementById("profile");
  const reposDiv = document.getElementById("repos");

  loading.innerText = "Loading...";
  error.innerText = "";
  profile.innerHTML = "";
  reposDiv.innerHTML = "";

  try {
    const [userResponse, repoResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`),
      fetch(`https://api.github.com/users/${username}/repos`)
    ]);

    if (!userResponse.ok) {
      throw new Error("User not found");
    }

    const userData = await userResponse.json();
    let repoData = await repoResponse.json();

    loading.innerText = ""; 

    repoData.sort((a, b) => b.stargazers_count - a.stargazers_count);

    const topRepos = repoData.slice(0, 5);

    profile.innerHTML = `
      <img src="${userData.avatar_url}" width="120" style="border-radius:50%">
      <h2>${userData.name || userData.login}</h2>
      <p>${userData.bio || "No bio available"}</p>
      <p>Followers: ${userData.followers}</p>
      <p>Public Repos: ${userData.public_repos}</p>
    `;

    topRepos.forEach(repo => {
      reposDiv.innerHTML += `
        <div style="padding:10px;margin:8px;border:1px solid #ccc;border-radius:6px">
          <h3>
            <a href="${repo.html_url}" target="_blank">
              ${repo.name}
            </a>
          </h3>
          <p>⭐ Stars: ${repo.stargazers_count}</p>
          <p>🖥 Language: ${repo.language || "Not specified"}</p>
        </div>
      `;
    });

  } catch (err) {
    loading.innerText = "";
    error.innerText = err.message;
  }
}
