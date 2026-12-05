const storyForm = document.getElementById("storyForm");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const errorMsg = document.getElementById("errorMsg");
const storiesList = document.getElementById("storiesList");

storyForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  if (title === "" || description === "") {
    errorMsg.textContent = "Please fill in both Story Title and Story Description.";
    return;
  }

  errorMsg.textContent = "";

  const storyCard = document.createElement("div");
  storyCard.className = "story";

  const storyTitle = document.createElement("h3");
  storyTitle.textContent = title;

  const storyDescription = document.createElement("p");
  storyDescription.textContent = description;

  storyCard.appendChild(storyTitle);
  storyCard.appendChild(storyDescription);

  storiesList.appendChild(storyCard);

  storyForm.reset();
});
