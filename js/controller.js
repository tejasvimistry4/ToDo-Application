const Controller = {
  filter: "all",

  init() {
    this.refresh();
    this.setupAddTask();
    this.setupFilters();
    addClick(getElement("refresh"), () => this.refresh());
  },

  setupAddTask() {
    addClick(getElement("addBtn"), () => {
      const input = getElement("taskInput");
      const value = input.value.trim();

      if (!value) return;
      TodoModel.add(value);
      input.value = "";

      this.refresh();
    });
  },

  setupFilters() {
    document.querySelectorAll(".filters button").forEach((button) => {
      addClick(button, () => {
        this.filter = button.dataset.filter;

        this.refresh();
      });
    });
  },

  refresh() {
    const tasks = TodoModel.filter(this.filter);
    TodoView.render(tasks);
    TodoView.count(tasks);
  },

  toggle(id) {
    TodoModel.toggle(id);
    this.refresh();
  },

  delete(id) {
    TodoModel.delete(id);
    this.refresh();
  },
};
