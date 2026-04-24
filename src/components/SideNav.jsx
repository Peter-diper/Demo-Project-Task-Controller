import React from "react";

import ProjectList from "./ProjectList";

export default function SideNav({ projects, onAciveTab }) {
  return (
    <div className="w-96 rounded-tr-2xl bg-zinc-900 p-5 py-20  text-white">
      <h2 className="text-2xl font-semibold uppercase">Your rojects</h2>
      <ProjectList onAciveTab={onAciveTab} projects={projects} />
    </div>
  );
}
