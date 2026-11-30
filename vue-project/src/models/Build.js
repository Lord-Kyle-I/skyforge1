// made up of inventoryslots
// made up of perks
// keeps track of magicka, stamina, levels, and health (the items too but this has the base)
// Swing speed is based on the left hand weapon only so keep that in mind

//dps (items only)
//mps (magicka per second measured by most costly spell either destruction per second or one cast which is in the wikitable)


export default class Build {
    constructor() {
    }

    static createBuild() {
        return new Build()
    }
}