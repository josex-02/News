const input = document.querySelector(".search");
const mainContainer = document.querySelector(".todo-container");
const container = document.querySelector(".news-results");
const button = document.querySelector(".btn-search");
const select = document.querySelector(".selector");
const selectCountry = document.querySelector(".select-country");
const mode = document.getElementById("mode");
const key = "pub_4216c9647ae04205b138a99a2edc3f1b";

button.addEventListener("click", InputSearch);

select.addEventListener("change", Options);




function Options() {
  const selectValue = select.value;
  const country = selectCountry.value;
  fetchNews(selectValue, country);
}

function CountryOptions() {
  const country = selectCountry.value;
  fetchNews(country);
}

function InputSearch() {
  if (input.value === "") {
    alert("Ingrese un tema");
  } else {
    const searchValue = input.value.trim();
    const country = selectCountry.value;
    fetchNews(searchValue, country);
  }
}
//

async function fetchNews(inputValue, countryValue) {
  try {
    let request = await fetch(
      `https://newsdata.io/api/1/latest?apikey=${key}&language=es&country=${countryValue}&q=${inputValue}`
    );
    let requestJson = await request.json();
    let apiData = requestJson.results;
    console.log(apiData);

    container.innerHTML = "";

    for (let i = 0; i < apiData.length; i++) {
      let data = apiData[i];
      let newsImage = data.image_url;
      let newsDescription = data.title;
      let newsURL = data.link;

      const div = document.createElement("div");
      div.classList.add("news-container");

      const image = document.createElement("img");
      image.classList.add("img");
      image.src = data.image_url ? data.image_url : "assets/meme.jpg";

      const description = document.createElement("p");
      description.classList.add("news-text");

      const link = document.createElement("a");
      link.classList.add("href");
      link.textContent = "Ver más";
      link.href = newsURL;
      description.appendChild(link);

      const textContainer = document.createElement("div");
      textContainer.classList.add("text-container");
      textContainer.appendChild(description);

      description.textContent = newsDescription;
      div.appendChild(textContainer);
      textContainer.appendChild(image);
      textContainer.appendChild(description);
      description.appendChild(link);

      container.appendChild(div);
    }
    console.log(apiData);
  } catch (error) {
    console.log("Ocurrio un error en la petición", error);
  }
}
