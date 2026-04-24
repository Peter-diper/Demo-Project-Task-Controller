import { useRef, useState } from "react";

export default function AddTask({
  projects,
  activeProjectTab,
  setProjects,
  setActiveTab,
  setTasks,
  tasks,
}) {
  const task = useRef();
  const project = projects.find((project) => {
    return project.id === activeProjectTab;
  });

  const currentTsak = tasks.filter((task) => task.id === project.id);

  function handleDelete(id) {
    setProjects((prevProject) => {
      return [
        ...prevProject.filter((prev) => {
          return prev.id !== id;
        }),
      ];
    });

    setActiveTab("");
  }

  function handleDeleteTask(value) {
    setTasks((prevTasks) =>
      [...prevTasks].filter((task) => task.taskValue !== value),
    );
  }

  function handleAddTasks(identifre) {
    const taskValue = task.current.value;
    if (!taskValue) return;
    setTasks((prevTask) => [{ id: identifre, taskValue }, ...prevTask]);
    task.current.value = "";
  }

  return (
    <div className="flex max-w-[64rem] flex-col gap-10">
      <div className="flex items-center justify-between">
        <h2 className="text-[2.5rem] font-bold text-neutral-600">
          {project.title}
        </h2>
        <button
          onClick={() => {
            handleDelete(project.id);
          }}
          className="font-medium text-neutral-500"
        >
          Delete
        </button>
      </div>
      <span className="text-[1.3rem] font-medium text-neutral-300">
        {new Date(project.date).toLocaleDateString("usa", {
          year: "numeric",
          month: "long",
          day: "2-digit",
        })}
      </span>
      <p className="text-[1.5rem] font-medium text-neutral-500">
        {project.description}
      </p>
      <div className="h-[4px] bg-neutral-300"></div>
      <h2 className="text-[2.5rem] font-bold text-neutral-600">Tasks</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAddTasks(project.id);
        }}
        className="flex gap-4"
      >
        <input type="text" ref={task} className="btn w-[20rem]" />
        <button className="font-medium text-neutral-500">Add Task</button>
      </form>
      {tasks.length <= 0 ? (
        <p className="text-[1.2em] font-medium text-neutral-500">
          this project does not have any tasks yet.
        </p>
      ) : (
        <div className="flex max-h-[25.9vh] flex-col gap-5 overflow-y-auto rounded-md bg-neutral-200 px-4 py-8">
          {currentTsak.map((task, taskInex) => (
            <p key={taskInex} className="flex items-center justify-between">
              <span className="text-[1.2rem] font-medium text-gray-500">
                {taskInex + 1} ) {task.taskValue}
              </span>
              <button
                onClick={() => {
                  handleDeleteTask(task.taskValue);
                }}
                className="text-[1.1rem] font-semibold text-gray-500 hover:text-red-600"
              >
                Clear
              </button>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
