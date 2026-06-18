import { Autobind } from "../decorator/Autobind";
import { prjState } from "../state/ProjectState";
import { type Validatable, validate } from "../util/validation";
import { Component } from "./BaseComponent";

export class ProjectInput extends Component<HTMLDivElement, HTMLFormElement> {
  // form input element
  titleInputEl: HTMLInputElement;
  descriptionInputEl: HTMLInputElement;
  peopleInputEl: HTMLInputElement;

  constructor() {
    super("project-input", "app", true, "user-input");

    this.titleInputEl = this.contentEl.querySelector("#title") as HTMLInputElement;
    this.descriptionInputEl = this.contentEl.querySelector("#description") as HTMLInputElement;
    this.peopleInputEl = this.contentEl.querySelector("#people") as HTMLInputElement;

    this.configure();
  }

  configure() {
    this.contentEl.addEventListener("submit", this.submitHandler);
  }

  renderContent(): void {}

  @Autobind
  private submitHandler(event: Event) {
    event.preventDefault();
    // console.log(this.titleInputEl.value);
    const userInput = this.gatherUserInput();
    if (Array.isArray(userInput)) {
      const [title, description, people] = userInput;
      // console.log(title, description, people);
      prjState.addProject(title, description, people); // 新增 project
      this.clearInputs();
    }
  }

  private clearInputs() {
    this.titleInputEl.value = this.descriptionInputEl.value = this.peopleInputEl.value = "";
  }

  private gatherUserInput(): [string, string, number] | void {
    const enteredTitle = this.titleInputEl.value;
    const enteredDescription = this.descriptionInputEl.value;
    const enteredPeople = this.peopleInputEl.value;

    const titleValidatable: Validatable = {
      value: enteredTitle,
      required: true,
    };

    const descriptionValidatable: Validatable = {
      value: enteredDescription,
      required: true,
      minLength: 5,
    };

    const peopleValidatable: Validatable = {
      value: +enteredPeople,
      required: true,
      min: 1,
      max: 10,
    };

    if (!validate(titleValidatable) || (!validate(descriptionValidatable) && !validate(peopleValidatable))) {
      alert("Invalid input, please try again!");
      return;
    } else {
      return [enteredTitle, enteredDescription, +enteredPeople];
    }
  }
}
