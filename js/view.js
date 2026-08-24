const TodoView = {
  render(tasks) {
    const list = getElement("taskList");

    const template = getElement("taskTemplate");

    list.innerHTML = "";

    tasks.forEach((task) => {
      const item = createTaskElement(template, task);
      list.appendChild(item);
    });
  },

  count(tasks) {
    setText("taskCount", `${tasks.length} TODOS`);
  },
};

function createTaskElement(template, task) {
  const clone = template.content.cloneNode(true);
  const text = clone.querySelector(".task-text");
  const deleteBtn = clone.querySelector(".delete");
  text.textContent = `${task.completed ? "✔" : "○"} ${task.text}`;

  if (task.completed) {
    text.classList.add("completed");
  }

  addClick(text, () => Controller.toggle(task.id));
  addClick(deleteBtn, () => Controller.delete(task.id));

  return clone;
}
