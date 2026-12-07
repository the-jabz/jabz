
import React from "react";
import { IconType } from "react-icons";

interface IconProps {
  icon: IconType;
}

export function Icon({ icon: Component }: IconProps) {
  return <Component />;
}
