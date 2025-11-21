import React from "react";
import Svg, { Path } from "react-native-svg";

type ArrowCircleUpIconProps = {
  size?: number;
  color?: string;
};

export const ArrowCircleUpIcon: React.FC<ArrowCircleUpIconProps> = ({
  size = 32,
  color = "#000000",
}) => (
  <Svg width={size} height={size} viewBox="0 0 256 256" fill="none">
    <Path
      d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm37.66-101.66a8,8,0,0,1-11.32,11.32L136,107.31V168a8,8,0,0,1-16,0V107.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0Z"
      fill={color}
    />
  </Svg>
);
