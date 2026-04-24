export default function ProjectList({ projects, onAciveTab }) {
  return (
    <>
      <button
        onClick={() => {
          onAciveTab("addProject");
        }}
        className="my-6 rounded-lg bg-neutral-700 px-6 py-[.6rem] text-[1.2rem] font-semibold text-neutral-500 transition-colors active:bg-zinc-400 active:text-black"
      >
        + Add Project
      </button>

      <ol className="flex flex-col gap-5 text-[1.2rem] text-neutral-400">
        {projects.map((project) => (
          <li
            className="cursor-pointer rounded-md p-1.5 px-4 transition-colors hover:bg-neutral-700"
            key={project.id}
          >
            <button
              className="w-full text-left"
              onClick={() => {
                onAciveTab("addTask", project.id);
              }}
            >
              {project.title}
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}
