export type NavItem<T extends string = string> = {
  title: string
  href: T
  /** Opens in a new tab (e.g. Contact → LinkedIn). */
  external?: boolean
}
