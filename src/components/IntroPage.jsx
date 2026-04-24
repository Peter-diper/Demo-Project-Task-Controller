export default function IntroPage({ setActiveTab }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <img className="max-w-32" src="logo.png" alt="" />
      <h2 className="text-2xl font-bold text-neutral-500">
        No Project Selected
      </h2>
      <p className="text-[1.1rem] font-medium text-gray-400">
        Select a project or get started with a new one
      </p>
      <button
        onClick={() => {
          setActiveTab("addProject");
        }}
        className="rounded-md bg-neutral-600 p-2 px-5 font-medium text-neutral-400"
      >
        Create a new project
      </button>
    </div>
  );
}
