export interface NavLink {
    label: string;
    href: string;
    children?: { label: string; href: string }[];
}

export interface Stat {
    value: string;
    label: string;
    icon: string;
}