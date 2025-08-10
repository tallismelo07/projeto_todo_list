const form = document.querySelector(".task-form");
const lista = document.querySelector(".task-list");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const taskTextInput = document.getElementById("taskText");
  const taskDateInput = document.getElementById("taskDate");

  const tarefa = taskTextInput.value.trim();
  const dataHora = taskDateInput.value; // formato: 2025-08-10T14:35

  if (!tarefa || !dataHora) {
    alert("Por favor, preencha a tarefa e a data/hora.");
    return;
  }

  
  // Criar o li com checkbox e texto
  const li = document.createElement("li");
  li.classList.add("task-item");
  
  // Label para checkbox + texto
  const label = document.createElement("label");
  
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "done";
  
  const spanTexto = document.createElement("span");
  spanTexto.classList.add("task-text");
  spanTexto.textContent = tarefa;
  
  label.appendChild(checkbox);
  label.appendChild(spanTexto);
  
  // Formatar data e hora para exibir
  const dataObj = new Date(dataHora);
  const dataFormatada = dataObj.toLocaleDateString("pt-BR"); // dd/mm/yyyy
  const horaFormatada = dataObj.toLocaleTimeString("pt-BR", {hour: '2-digit', minute:'2-digit'});
  
  // Meta (hora, ponto, data)
  const metaDiv = document.createElement("div");
  metaDiv.classList.add("meta");

  const spanHora = document.createElement("span");
  spanHora.classList.add("time");
  spanHora.textContent = horaFormatada;

  const spanDot = document.createElement("span");
  spanDot.classList.add("dot");
  spanDot.textContent = "•";

  const spanData = document.createElement("span");
  spanData.classList.add("date");
  spanData.textContent = dataFormatada;

  metaDiv.appendChild(spanHora);
  metaDiv.appendChild(spanDot);
  metaDiv.appendChild(spanData);

  // Montar li
  li.appendChild(label);
  li.appendChild(metaDiv);

  // Adicionar à lista
  lista.appendChild(li);

  // Limpar campos
  taskTextInput.value = "";
  taskDateInput.value = "";

  // Evento para checkbox riscar o texto e alertar
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      spanTexto.style.textDecoration = "line-through";
      spanHora.style.textDecoration = "line-through";
      spanData.style.textDecoration = "line-through";

      alert("Tarefa concluída!");
    } else {
      spanTexto.style.textDecoration = "none";
      spanHora.style.textDecoration = "none";
      spanData.style.textDecoration = "none";
    }
  });
});
