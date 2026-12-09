import Spell from "@/models/Spell.js";

function Alteration({name, data}) {
    Spell.call(this, {name: name, data: data})
}

Alteration.prototype = Object.create(Spell.prototype)
Alteration.prototype.constructor = Alteration

export default Alteration