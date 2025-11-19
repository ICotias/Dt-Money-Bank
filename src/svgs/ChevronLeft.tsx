import React from "react";
import Svg, { Path } from "react-native-svg";

export function ChevronLeftIcon(props: React.ComponentProps<typeof Svg>) {
  return (
    <Svg width="13" height="23" viewBox="0 0 13 23" fill="none" {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.5607 0.43934C13.1464 1.02513 13.1464 1.97487 12.5607 2.56066L3.62132 11.5L12.5607 20.4393C13.1464 21.0251 13.1464 21.9749 12.5607 22.5607C11.9749 23.1464 11.0251 23.1464 10.4393 22.5607L0.43934 12.5607C-0.146447 11.9749 -0.146447 11.0251 0.43934 10.4393L10.4393 0.43934C11.0251 -0.146447 11.9749 -0.146447 12.5607 0.43934Z"
        fill="white"
      />
    </Svg>
  );
}
