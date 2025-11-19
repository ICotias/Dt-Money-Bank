import React from "react";
import Svg, { Path } from "react-native-svg";

type LockIconProps = React.ComponentProps<typeof Svg> & {
  color?: string;
  size?: number;
};

export function LockIcon({
  color = "white",
  size = 26,
  ...props
}: LockIconProps) {
  const height = (size * 27) / 24;
  return (
    <Svg width={size} height={height} viewBox="0 0 24 27" {...props}>
      <Path
        d="M22 9H18V6C18 4.4087 17.3679 2.88258 16.2426 1.75736C15.1174 0.632141 13.5913 0 12 0C10.4087 0 8.88258 0.632141 7.75736 1.75736C6.63214 2.88258 6 4.4087 6 6V9H2C1.46957 9 0.960859 9.21071 0.585786 9.58579C0.210714 9.96086 0 10.4696 0 11V25C0 25.5304 0.210714 26.0391 0.585786 26.4142C0.960859 26.7893 1.46957 27 2 27H22C22.5304 27 23.0391 26.7893 23.4142 26.4142C23.7893 26.0391 24 25.5304 24 25V11C24 10.4696 23.7893 9.96086 23.4142 9.58579C23.0391 9.21071 22.5304 9 22 9ZM8 6C8 4.93913 8.42143 3.92172 9.17157 3.17157C9.92172 2.42143 10.9391 2 12 2C13.0609 2 14.0783 2.42143 14.8284 3.17157C15.5786 3.92172 16 4.93913 16 6V9H8V6ZM22 25H2V11H22V25Z"
        fill={color}
      />
    </Svg>
  );
}
