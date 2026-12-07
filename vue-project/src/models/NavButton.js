let id = 0
/**
 * This prototype is used to easily define navigation buttons
 * @param title
 * @param icon
 * @param name
 * @constructor
 */
export default function NavButton(title, icon, name) {
    this.id = id++
    this.title = title
    this.icon = icon
    this.name = name
}