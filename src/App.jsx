import { useState } from "react";
import SideNav from "./components/SideNav";
import AddProject from "./components/AddProject";
import IntroPage from "./components/IntroPage";
import AddTask from "./components/AddTask";

function App() {
  const [projects, setProjects] = useState([]);
  const [activeTab, setActiveTab] = useState("");
  const [activeProjectTab, setActiveProjectTab] = useState(0);
  const [tasks, setTasks] = useState([]);

  function handleActiveTab(identifire, activeProjectId) {
    identifire && setActiveTab(identifire);
    activeProjectId && setActiveProjectTab(activeProjectId);
  }

  let currentTab;

  switch (activeTab) {
    case "addProject":
      currentTab = (
        <AddProject
          setActiveTab={setActiveTab}
          projects={projects}
          setProjects={setProjects}
        />
      );
      break;
    case "addTask":
      currentTab = (
        <AddTask
          setActiveTab={setActiveTab}
          projects={projects}
          activeProjectTab={activeProjectTab}
          setProjects={setProjects}
          tasks={tasks}
          setTasks={setTasks}
        />
      );
      break;

    default:
      currentTab = <IntroPage setActiveTab={setActiveTab} />;
      break;
  }

  return (
    <div className="flex min-h-svh select-none pt-10">
      <SideNav onAciveTab={handleActiveTab} projects={projects} />
      <section className="w-full p-10 pb-0">{currentTab}</section>
    </div>
  );
}

export default App;
