import { Autobind } from "../decorator/Autobind";
import { Draggable } from "../model/DragDropModel";
import { Project } from "../model/ProjectModel";
import { Component } from "./BaseComponent";

export class ProjectItem extends Component<HTMLUListElement, HTMLLIElement> implements Draggable {
  private project: Project;
  constructor(hostElId: string, project: Project) {
    super("single-project", hostElId, false, project.id);
    this.project = project;

    this.configure();
    this.renderContent();
  }

  @Autobind
  dragStartHandler(event: DragEvent): void {
    event.dataTransfer!.setData("text/plain", this.project.id);
    event.dataTransfer!.effectAllowed = "move";
  }

  @Autobind
  dragEndHandler(_: DragEvent): void {
    console.log("drag end");
  }

  get persons() {
    if (this.project.people === 1) {
      return "1 person";
    }
    return `${this.project.people} people`;
  }

  configure(): void {
    this.contentEl.addEventListener("dragstart", this.dragStartHandler);
    this.contentEl.addEventListener("dragend", this.dragEndHandler);
  }

  renderContent(): void {
    this.contentEl.querySelector("h2")!.textContent = this.project.title;
    this.contentEl.querySelector("h3")!.textContent = this.persons + " assigned";
    this.contentEl.querySelector("p")!.textContent = this.project.description;
  }
}
