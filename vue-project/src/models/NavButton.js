let id = 0
/**
 * This prototype is used to easily define navigation buttons and implement programmatic navigation
 * @param title
 * @param icon
 * @param name
 * @param params
 * @constructor
 */
export default function NavButton(title, icon, name, params) {
    this.id = id++
    this.title = title
    this.icon = icon
    this.name = name
    this.params = params
}