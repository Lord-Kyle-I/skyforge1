import ItemCollection from "@/models/ItemCollection.js";

export default function Build(name, level, stamina, health, magicka, inventory, perks) {
    this.inventory = inventory ?? new ItemCollection(new Array(6))
    this.perks = perks ?? new ItemCollection()
    this.name = name ?? ''
    this.level = level ?? 1
    this.stamina = stamina ?? 100
    this.health = health ?? 100
    this.magicka = magicka ?? 100

    this.updateInventory = function (inventory) {
        this.inventory = inventory
    }
    this.updatePerks = function (perks) {
        this.perks = perks
    }
}