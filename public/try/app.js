(() => {
  "use strict";
  const language = document.getElementById("language");
  const question = document.getElementById("question");
  const result = document.getElementById("result");
  const status = document.getElementById("status");
  const answer = document.getElementById("answer");
  const sources = document.getElementById("sources");
  let examples = [];
  function render() {
    const row = examples.find(item => item.id === question.value);
    result.hidden = !row;
    if (!row) return;
    answer.textContent = row.answer;
    answer.lang = row.language;
    sources.replaceChildren();
    for (const passage of row.sources) {
      const card = document.createElement("div");
      card.className = "passage";
      card.dir = "auto";
      const title = document.createElement("strong");
      title.textContent = passage.title + " (" + passage.passage_id + ")";
      const content = document.createElement("p");
      content.textContent = passage.content;
      card.append(title, content);
      sources.append(card);
    }
    status.textContent = "Reference example " + row.id;
  }
  function populate() {
    question.replaceChildren();
    for (const row of examples.filter(item => item.language === language.value)) {
      const option = document.createElement("option");
      option.value = row.id;
      option.textContent = row.question;
      question.append(option);
    }
    render();
  }
  language.addEventListener("change", populate);
  question.addEventListener("change", render);
  fetch("examples.json").then(response => {
    if (!response.ok) throw new Error("Unable to load public examples");
    return response.json();
  }).then(data => {
    if (!Array.isArray(data) || data.length !== 6) throw new Error("Unexpected corpus snapshot");
    examples = data;
    populate();
  }).catch(() => {
    status.textContent = "Examples could not be loaded. Open the source corpus using the link below.";
    language.disabled = true;
    question.disabled = true;
  });
})();
