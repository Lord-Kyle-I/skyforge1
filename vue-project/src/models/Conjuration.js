import Spell from "@/models/Spell.js";

function Conjuration({name, data, item}) {
    Spell.call(this, {name: name, data: data, item: item})
}

Conjuration.prototype = Object.create(Spell.prototype)
Conjuration.prototype.constructor = Conjuration

export default Conjuration