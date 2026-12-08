import Spell from "@/models/Spell.js";

function Illusion({name, data, item}) {
    Spell.call(this, {name: name, data: data, item: item})
}

Illusion.prototype = Object.create(Spell.prototype)
Illusion.prototype.constructor = Illusion

export default Illusion