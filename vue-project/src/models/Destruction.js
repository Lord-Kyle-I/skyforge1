import Spell from "@/models/Spell.js";

function Destruction ({name, data, item}) {
    Spell.call(this, {name: name, data: data, item: item})
}

Destruction.prototype = Object.create(Spell.prototype)
Destruction.prototype.constructor = Destruction

export default Destruction