export type ColorScheme = {
    background: {
        primary: string;
        secondary: string;
        tertiary: string;
        modal: string;
    };
    text: {
        headline: string;
        label: string;
        heading: string;
        body: string;
        span: string;
        inputTitle: string;
    };
    accent: {
        brand: string;
        brandLight: string;
        brandDark: string;
        red: string;
        redDark: string;
        blue: string;
        blueDark: string;
    };
    border: string;
};

export const colors: ColorScheme = {
    background: {
        primary: "rgba(18, 18, 20, 1)",
        secondary: "rgba(32, 32, 36, 1)",
        modal: "rgba(32, 32, 36, 0.9)",
        tertiary: "rgba(41, 41, 46, 1)",
    },
    text: {
        headline: "rgba(50, 50, 56, 1)",
        label: "rgba(255, 255, 255, 1)",
        heading: "rgba(225, 225, 230, 1)",
        body: "rgba(196, 196, 204, 1)",
        span: "rgba(124, 124, 138, 1)",
        inputTitle: "rgba(102, 102, 102, 1)",
    },
    accent: {
        brand: "rgba(0, 135, 95, 1)",
        brandDark: "rgba(1, 95, 67, 1)",
        brandLight: "rgba(0, 179, 126, 1)",
        red: "rgba(247, 90, 104, 1)",
        redDark: "rgba(170, 40, 52, 1)",
        blue: "rgba(90, 134, 247, 1)",
        blueDark: "rgba(40, 77, 170, 1)",
    },
    border: "rgba(61, 61, 61, 1)",
};
