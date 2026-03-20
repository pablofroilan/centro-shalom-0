// Representa un sub-item dentro de un dropdown
export type NavChild = {
  label: string;     // Texto visible
  href: string;      // Ruta destino
};

// Representa un item del navbar
export type NavItemType = {
  label: string;           // Texto visible
  href?: string;           // Puede no existir si tiene children
  children?: NavChild[];   // Dropdown opcional
};