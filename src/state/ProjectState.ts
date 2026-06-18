import { Project, ProjectStatus } from "../model/ProjectModel";

type Listener<T> = (items: T[]) => void;

class State<T> {
  protected listeners: Listener<T>[] = [];

  addListener(listenerFn: Listener<T>) {
    this.listeners.push(listenerFn);
  }
}

export class ProjectState extends State<Project> {
  private projects: Project[] = [];
  private static instance: ProjectState;

  static getInstance() {
    if (this.instance) {
      return this.instance;
    }
    this.instance = new ProjectState();
    return this.instance;
  }

  addProject(title: string, description: string, numOfPeople: number) {
    const newProject = new Project(Math.random().toString(), title, description, numOfPeople, ProjectStatus.Active);
    this.projects.push(newProject);

    this.updateProjects();
  }

  addListener(listenerFn: Listener<Project>) {
    this.listeners.push(listenerFn);
  }

  moveProject(projId: string, newState: ProjectStatus) {
    const movedProject = this.projects.find((prj) => prj.id === projId);
    // 狀態不相同才重新渲染 UI
    if (movedProject && movedProject.status !== newState) {
      movedProject.status = newState;
      this.updateProjects();
    }
  }

  private updateProjects() {
    // 執行所有 listener callback
    for (const listenerFn of this.listeners) {
      listenerFn(this.projects.slice());
    }
  }
}
export const prjState = ProjectState.getInstance();
