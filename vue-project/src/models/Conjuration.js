import Spell from "@/models/Spell.js";

function Conjuration({name, data}) {
    Spell.call(this, {name: name, data: data})
}

Conjuration.prototype = Object.create(Spell.prototype)
Conjuration.prototype.constructor = Conjuration

export default Conjuration