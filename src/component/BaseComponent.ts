// Base class
export abstract class Component<T extends HTMLElement, U extends HTMLElement> {
  templateEl: HTMLTemplateElement;
  hostEl: T;
  contentEl: U;

  constructor(templateElId: string, hostElId: string, insertAtStart: boolean, contentElId?: string) {
    this.templateEl = document.getElementById(templateElId)! as HTMLTemplateElement;
    this.hostEl = document.getElementById(hostElId)! as T;

    const importedNode = document.importNode(this.templateEl.content, true);
    this.contentEl = importedNode.firstElementChild as U;
    if (contentElId) {
      this.contentEl.id = contentElId; // 套用 id CSS
    }

    this.attach(insertAtStart);
  }

  private attach(insertAtBeginning: boolean) {
    this.hostEl.insertAdjacentElement(insertAtBeginning ? "afterbegin" : "beforeend", this.contentEl);
  }

  abstract configure(): void;
  abstract renderContent(): void;
}
