import NavButton from "@/models/NavButton.js";

export default function DogNav(text, test) {
    NavButton.call(this, text)
    this.text = this.text + test
}

DogNav.prototype = NavButton.prototype
DogNav.prototype.constructor = DogNav