import React from "react";
import Svg, { Path } from "react-native-svg";

export function ChevronRightIcon(props: React.ComponentProps<typeof Svg>) {
  return (
    <Svg width="13" height="23" viewBox="0 0 13 23" fill="none" {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0.43934 0.43934C1.02513 -0.146447 1.97487 -0.146447 2.56066 0.43934L12.5607 10.4393C13.1464 11.0251 13.1464 11.9749 12.5607 12.5607L2.56066 22.5607C1.97487 23.1464 1.02513 23.1464 0.43934 22.5607C-0.146447 21.9749 -0.146447 21.0251 0.43934 20.4393L9.37868 11.5L0.43934 2.56066C-0.146447 1.97487 -0.146447 1.02513 0.43934 0.43934Z"
        fill="white"
      />
    </Svg>
  );
}
