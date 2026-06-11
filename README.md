# GitHub Profile Finder 🚀

A simple GitHub Profile Finder built using **HTML, Tailwind CSS, and JavaScript** that allows users to search for any GitHub profile and display their details dynamically.

---

## 📌 Features

* Search GitHub users by username
* Fetch profile data using GitHub REST API
* Display:

  * Profile Avatar
  * Name
  * Username
  * Bio
  * Public Repository Count
  * Followers
  * Following
  * Location
  * GitHub Profile Link
  * Twitter Username (if available)
* Dynamic UI updates without page refresh
* Error handling for invalid usernames

---

## 🛠 Tech Stack

### Frontend

* HTML5
* Tailwind CSS
* JavaScript (ES6)

### API

* GitHub REST API

---

## 📂 Project Structure

```bash
github-profile-finder/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── assets/
```

---

## ⚙️ How It Works

### 1. User enters GitHub username

Example:

```text
torvalds
```

### 2. Click Search button

JavaScript captures input:

```js
search.addEventListener("click")
```

---

### 3. Fetch Profile Data

Request sent:

```bash
https://api.github.com/users/{username}
```

Example:

```bash
https://api.github.com/users/octocat
```

---

### 4. Convert Response to JSON

```js
return raw.json();
```

---

### 5. Inject Data into UI

Profile details are inserted dynamically:

```js
card.innerHTML = data;
```

---

## 📦 Functions

### getProfileData(username)

Fetches GitHub profile information.

Returns:

* Avatar
* Name
* Bio
* Followers
* Following
* Repository Count

---

### getRepos(username)

Fetches repositories sorted by recently updated.

Endpoint:

```bash
/users/{username}/repos?sort=updated
```

(Currently fetched but not displayed.)

---

### decorateProfileData(details)

Updates HTML UI using fetched profile data.

---

## 🚀 Installation

Clone project:

```bash
git clone <repository-url>
```

Open folder:

```bash
cd github-profile-finder
```

Run:

```bash
Open index.html
```

---

## 🧪 Example Output

```text
Name: The Octocat
Username: octocat
Followers: 10000
Following: 9
Repos: 8
Location: San Francisco
```

---

## 🔥 Future Improvements

* Add repository cards
* Dark / Light Mode
* Loading animation
* Search on Enter key
* Better error UI
* Mobile responsiveness
* Pagination for repositories

---

## 🐛 Known Issues

* Twitter username may be null
* Some users don't have location or bio
* Repositories are not rendered yet

---

## 📜 License

Open Source — Free to modify and use.

---

Made with ❤️ using JavaScript
