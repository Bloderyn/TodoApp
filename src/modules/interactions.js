export function bindTaskFormEvents({ form, cancelButton, onSubmitTask }) {
  if (!form || !cancelButton || typeof onSubmitTask !== "function") {
    return;
  }

  cancelButton.addEventListener("click", () => {
    form.reset();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const taskTitle = formData.get("taskTitle")?.trim();

    if (!taskTitle) {
      return;
    }

    onSubmitTask(taskTitle);
    form.reset();
  });
}

export function bindSelectProjectEvents({
  projectButton,
  spaceButton,
  projectId,
  onSelectProject,
}) {
  if (typeof onSelectProject !== "function") {
    return;
  }

  projectButton?.addEventListener("click", () => {
    onSelectProject(projectId);
  });

  spaceButton?.addEventListener("click", () => {
    onSelectProject(projectId);
  });
}
