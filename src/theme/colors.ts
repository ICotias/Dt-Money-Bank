export type ColorScheme = {
    background: {
        primary: string;
        secondary: string;
        tertiary: string;
    };
    text: {
        headline: string;
        label: string;
        heading: string;
        body: string;
        span: string;
        inputTitle: string
    };
    accent: {
        brand: string;
        brandLight: string
        brandDark: string
        red: string
        redDark: string
        blue: string
        blueDark: string
    }
    border: string
};

export const colors: ColorScheme = {
    background: {
        primary: "#121214",
        secondary: "#202024",
        tertiary: "#29292E",
    },
    text: {
        headline: "#323238",
        label: "#FFFFFF",
        heading: "#E1E1E6",
        body: "#C4C4CC",
        span: "#7C7C8A",
        inputTitle: "#666666",
    },
    accent: {
        brand: "#00875F",
        brandDark: "#015F43",
        brandLight: "#00B37E",
        red: "#F75A68",
        redDark: "#AA2834",
        blue: "#5A86F7",
        blueDark: "#284DAA",
    }, border: "#3D3D3D",
}

