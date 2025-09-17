/*const boxBtn1 = document.querySelector("#btn1");

boxBtn1.addEventListener("click", () => {
  console.log("Hey");
  alert("Hey there");
});

const boxBtn2 = document.querySelector(#btn2)

boxBtn2.addEventListener()*/
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("surveyForm");
  const nameInput = form.querySelector('input[placeholder="Name"]');
  const emailInput = form.querySelector('input[placeholder="Email"]');
  const satisfaction = document.getElementById("satisfaction");
  const comments = document.getElementById("comments");
  const feedback = document.createElement("div");
  const results = document.createElement("div");

  form.appendChild(feedback);
  document.body.appendChild(results);

  // Stop form from refreshing page
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Check inputs
    feedback.innerHTML = "";
    if (nameInput.value.trim() === "") {
      feedback.innerHTML += "<p style='color:red;'>Name is required.</p>";
      return;
    }
    if (!/\S+@\S+\.\S+/.test(emailInput.value)) {
      feedback.innerHTML += "<p style='color:red;'>Enter a valid email.</p>";
      return;
    }

    // Get selected radio (Yes/No)
    const recommend = form.querySelector(
      'input[name="recommendation"]:checked'
    );

    // Show results
    results.innerHTML = `
      <h3>Submitted Data:</h3>
      <p><b>Name:</b> ${nameInput.value}</p>
      <p><b>Email:</b> ${emailInput.value}</p>
      <p><b>Satisfaction:</b> ${
        satisfaction.options[satisfaction.selectedIndex].text
      }</p>
      <p><b>Recommendation:</b> ${
        recommend ? recommend.value : "Not selected"
      }</p>
      <p><b>Comments:</b> ${comments.value}</p>
    `;

    form.reset(); // clear the form
  });
});
