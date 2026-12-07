import Spell from "@/models/Spell.js";

function Destruction (name, data) {
    Spell.call(this, name, data)
}

Destruction.prototype = Object.create(Spell.prototype)
Destruction.prototype.constructor = Destruction

export default Destruction