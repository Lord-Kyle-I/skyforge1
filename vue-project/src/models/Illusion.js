import Spell from "@/models/Spell.js";

function Illusion({name, data}) {
    Spell.call(this, {name: name, data: data})
}

Illusion.prototype = Object.create(Spell.prototype)
Illusion.prototype.constructor = Illusion

export default Illusion