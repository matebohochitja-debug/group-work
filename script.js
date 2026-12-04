
const movies = [
  {
    id: 1,
    title: "The Lion King",
    genre: "Animation",
    year: 2019,
    img: "lion.jpg",
    desc: "A young lion prince reclaims his throne.",
  },
  {
    id: 2,
    title: "Avatar",
    genre: "Action",
    year: 2009,
    img: "avatar.jpg",
    desc: "A Marine explores Pandora.",
  },
  {
    id: 3,
    title: "Teen Titans",
    genre: "Animation",
    year: 2018,
    img: "teen.jpg",
    desc: "Young heroes fight crime.",
  },
  {
    id: 4,
    title: "Thor",
    genre: "Action",
    year: 2011,
    img: "thor.jpg",
    desc: "The god of thunder is banished to Earth.",
  },
  {
    id: 5,
    title: "Avengers",
    genre: "Action",
    year: 2012,
    img: "avengers.jpg",
    desc: "Heroes unite against Loki.",
  },
  {
    id: 6,
    title: "Apocalypto",
    genre: "Action",
    year: 2006,
    img: "apo.jpg",
    desc: "A young man escapes capture.",
  },
  {
    id: 7,
    title: "Black Adam",
    genre: "Action",
    year: 2022,
    img: "adam.jpg",
    desc: "An ancient anti-hero awakens.",
  },
  {
    id: 8,
    title: "Anaconda",
    genre: "Horror",
    year: 1997,
    img: "anaconda.jpg",
    desc: "A crew faces a giant snake.",
  },
  {
    id: 9,
    title: "Black Panther",
    genre: "Action",
    year: 2018,
    img: "black.jpg",
    desc: "T'Challa defends Wakanda.",
  },
  {
    id: 10,
    title: "Jumanji",
    genre: "Action",
    year: 2017,
    img: "jumanji.jpg",
    desc: "Teens trapped in a video game.",
  },
  {
    id: 11,
    title: "Orphan",
    genre: "Horror",
    year: 2009,
    img: "orphan.jpg",
    desc: "An adopted girl hides a secret.",
  },
  {
    id: 12,
    title: "A Quiet Place",
    genre: "Horror",
    year: 2018,
    img: "quiet place.jpg",
    desc: "A family must live in silence.",
  },
];

const apiStatus = document.getElementById("apiStatus");

if (apiStatus) {
  apiStatus.textContent = "Loading...";
  fetch("https://typicode.com")

    .then(res => res.json())

    .then(() => {
      apiStatus.textContent = "Catalogue loaded online.";
    })
    .catch(() => {
      apiStatus.textContent = "Offline catalogue loaded.";
    });
}

const movieList = document.getElementById("movieList");

function showMovies(list) {
  if (!movieList) return;

  movieList.innerHTML = "";

  if (list.length === 0) {
    movieList.innerHTML = "<p>No movies found.</p>";
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const m = list[i];

    movieList.innerHTML += 
    `
      <div class="movie-card">

        <img src="${m.img}" alt="${m.title}">
        <h3>${m.title} (${m.year})</h3>
        <p>${m.genre} - ${m.desc}</p>
        <a href="details.html?id=${m.id}">Details</a>
        <button onclick="addToMyList(${m.id})">+ My list</button>

      </div>
    `;
  }
}

if (movieList) {
  showMovies(movies);

  function filterMovies() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const genre = document.getElementById("genreFilter").value;

    const filtered = movies.filter(m =>
      (m.title.toLowerCase().includes(searchText) || m.desc.toLowerCase().includes(searchText)) &&
      (genre === "all" || m.genre === genre)
    );

    showMovies(filtered);
  }

  document.getElementById("searchInput").addEventListener("input", filterMovies);
  document.getElementById("genreFilter").addEventListener("change", filterMovies);
}

const movieDetails = document.getElementById("movieDetails");

if (movieDetails) {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const m = movies.find(item => item.id === id) || movies[0];
}

function addToMyList(id) {
  let list = JSON.parse(localStorage.getItem("leribeList")) || [];
  if (!list.includes(id)) {
    list.push(id);
    localStorage.setItem("leribeList", JSON.stringify(list));
    alert("Added to My list!");
  } else {
    alert("Already in My list!");
  }
}

function removeFromMyList(id) {
  let list = JSON.parse(localStorage.getItem("leribeList")) || [];
  list = list.filter(item => item !== id);
  localStorage.setItem("leribeList", JSON.stringify(list));
  location.reload();
}

const myMovies = document.getElementById("myMovies");
if (myMovies) {
  const savedIds = JSON.parse(localStorage.getItem("leribeList")) || [];
  const saved = movies.filter(m => savedIds.includes(m.id));

  if (saved.length === 0) {
    document.getElementById("listMsg").textContent = "Your list is empty.";
  } else {
    saved.forEach(m => {
      myMovies.innerHTML += `
        <div class="movie-card">
          <img src="${m.img}" alt="{m.title}">
          <h3>${m.title}</h3>
          <button onclick="removeFromMyList(${m.id})">Remove</button>
        </div>
      `;
    });
  }
}

const signInForm = document.getElementById("signInForm");

if (signInForm) {
  signInForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const code = document.getElementById("code").value;
    const msg = document.getElementById("formMsg");

    if (!email.includes("@") || code.length < 4) {
      msg.textContent = "Please enter a valid email and at least 4 characters.";
    } else {
      msg.textContent = "Demo Sign In Successful!";
    }
  });
}
