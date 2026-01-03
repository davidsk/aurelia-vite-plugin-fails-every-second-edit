import { incrementValue } from "./increment";

export class MyApp {
  message = "Hello world!";
  count = 0;
  countButton!: HTMLButtonElement;

  incrementClick() {
    this.count = this.count + incrementValue;
    console.log("Count is now %s", this.count);
  }

  // all lifecycle hooks
  define(/*controller, parentContainer, definition*/) { console.log("define") }
  hydrating(/*controller*/) { console.log("hydrating") }
  hydrated(/*controller*/) { console.log("hydrated") }
  created(/*controller*/) { console.log("created") }
  binding(/*initiator, parent*/) { console.log("binding") }
  bound(/*initiator, parent*/) {
    console.log("bound");
    //this.countButton.addEventListener('click', () => this.count = this.count + incrementValue);
  }
  attaching(/*initiator, parent*/) { console.log("attaching") }
  attached(/*initiator*/) { console.log("attached") }
  detaching(/*initiator, parent*/) { console.log("detaching") }
  unbinding(/*initiator, parent*/) { console.log("detached") }
  dispose() { console.log("dispose") }
  accept() { console.log("accept") }
}