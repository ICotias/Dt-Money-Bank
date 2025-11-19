import React from "react";
import { View } from "react-native";

type SpacerProps = {
  space?: number;
};

export default function Spacer({ space = 8 }: SpacerProps) {
  return <View style={{ height: space }} />;
}
