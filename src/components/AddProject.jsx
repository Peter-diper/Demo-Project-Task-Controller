import { useRef, useState } from "react";
import Input from "./Input";

export default function AddProject({ setProjects, setActiveTab, activeTab }) {
  const title = useRef();
  const description = useRef();
  const date = useRef();

  function handleSubmit(e) {
    e.preventDefault();
    let titleValue = title.current.value;
    let descriptionValue = description.current.value;
    let dateValue = date.current.value;

    if (!titleValue || !descriptionValue || !dateValue) return;

    setProjects((prevProject) => [
      ...prevProject,
      {
        id: Date.now(),
        title: titleValue,
        description: descriptionValue,
        date: dateValue,
      },
    ]);
    title.current.value = "";
    description.current.value = "";
    date.current.value = "";
    setActiveTab("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-11">
      <div className="flex w-full justify-end gap-2 font-semibold">
        <button
          onClick={() => {
            activeTab === "addProject";
            setActiveTab("");
          }}
          className="rounded-lg px-7 py-1.5"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          type="submit"
          className="rounded-lg bg-zinc-800 px-7 py-1.5 text-white"
        >
          Save
        </button>
      </div>

      <Input type={"text"} ref={title}>
        TITLE
      </Input>
      <p className="flex flex-col">
        <label className="font-bold text-zinc-400">DESCRIPTION</label>
        <textarea
          ref={description}
          className="btn"
          placeholder="About This Project"
        />
      </p>
      <Input type={"date"} placeholder={"dd.mm.yy"} ref={date}>
        DUE DATE
      </Input>
    </form>
  );
}
