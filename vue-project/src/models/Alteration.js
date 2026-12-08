import Spell from "@/models/Spell.js";

function Alteration({name, data, item}) {
    Spell.call(this, {name: name, data: data, item: item})
}

Alteration.prototype = Object.create(Spell.prototype)
Alteration.prototype.constructor = Alteration

export default Alteration