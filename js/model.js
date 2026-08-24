const TodoModel = {
  tasks: loadTasks(),

  save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  },

  add(text) {
    this.tasks.push(createTask(text));
    this.save();
  },

  delete(id) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.save();
  },

  toggle(id) {
    const task = this.tasks.find((task) => task.id === id);
    if (task) {
      task.completed = !task.completed;
      this.save();
    }
  },

  filter(type) {
    const filters = {
      completed: (task) => task.completed,
      pending: (task) => !task.completed,
      all: () => true,
    };

    return this.tasks.filter(filters[type] || filters.all);
  },
};

function createTask(text) {
  return {
    id: Date.now(),
    text,
    completed: false,
  };
}

function loadTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}
