import React from "react";
import Svg, { Path } from "react-native-svg";

type CloseIconProps = {
  size?: number;
  color?: string;
} & React.ComponentProps<typeof Svg>;

export function CloseIcon({
  size = 32,
  color = "white",
  ...props
}: CloseIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none" {...props}>
      <Path
        d="M8 8L24 24"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Path
        d="M24 8L8 24"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </Svg>
  );
}
