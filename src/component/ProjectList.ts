import { Autobind } from "../decorator/Autobind";
import { DragTarget } from "../model/DragDropModel";
import { Project, ProjectStatus } from "../model/ProjectModel";
import { prjState } from "../state/ProjectState";
import { Component } from "./BaseComponent";
import { ProjectItem } from "./ProjectItem";

export class ProjectList extends Component<HTMLDivElement, HTMLElement> implements DragTarget {
  assignedProjects: Project[] = [];

  constructor(private type: "active" | "finished") {
    super("project-list", "app", false, `${type}-projects`);

    this.configure();
    this.renderContent();
  }
  @Autobind
  dragOverHandler(event: DragEvent): void {
    if (event.dataTransfer && event.dataTransfer.types[0] === "text/plain") {
      event.preventDefault(); // 確保 drop 事件可以被觸發
      const listEl = this.contentEl.querySelector("ul")!;
      listEl.classList.add("droppable");
    }
  }

  @Autobind
  dropHandler(event: DragEvent): void {
    const movedPrjId = event.dataTransfer!.getData("text/plain");
    prjState.moveProject(movedPrjId, this.type === "active" ? ProjectStatus.Active : ProjectStatus.Finished);
  }

  @Autobind
  dragLeaveHandler(_: DragEvent): void {
    const listEl = this.contentEl.querySelector("ul")!;
    listEl.classList.remove("droppable");
  }

  configure(): void {
    this.contentEl.addEventListener("dragover", this.dragOverHandler);
    this.contentEl.addEventListener("dragleave", this.dragLeaveHandler);
    this.contentEl.addEventListener("drop", this.dropHandler);

    // 新增監聽器與渲染 project
    prjState.addListener((projs: Project[]) => {
      console.log(projs);
      const relevantProjects = projs.filter((proj) => {
        if (this.type === "active") {
          return proj.status === ProjectStatus.Active;
        }
        return proj.status === ProjectStatus.Finished;
      });

      this.assignedProjects = relevantProjects;
      this.renderProject();
    });
  }

  renderContent() {
    const listId = `${this.type}-projects-list`;
    this.contentEl.querySelector("ul")!.id = listId;
    this.contentEl.querySelector("h2")!.textContent = this.type.toUpperCase() + " PROJECTS";
  }

  private renderProject() {
    const listEl = document.getElementById(`${this.type}-projects-list`)! as HTMLUListElement;
    listEl.innerHTML = ""; // 避免重複渲染已存在的 project
    for (const prjItem of this.assignedProjects) {
      new ProjectItem(this.contentEl.querySelector("ul")!.id, prjItem);
    }
  }
}
