import * as React from "react";
import { IconProps } from "./types";

const ImpactExcellenceIcon: React.FC<IconProps> = ({
  width = 40,
  height = 40,
  className,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden
    {...props}
  >
    <path
      d="M29.1641 29.167L36.6641 36.667"
      stroke="#1B9C85"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M33.3359 18.333C33.3359 10.0487 26.6203 3.33301 18.3359 3.33301C10.0517 3.33301 3.33594 10.0487 3.33594 18.333C3.33594 26.6173 10.0517 33.333 18.3359 33.333C26.6203 33.333 33.3359 26.6173 33.3359 18.333Z"
      stroke="#1B9C85"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M24.1641 15.833L25.6972 17.1545C26.3417 17.71 26.6641 17.9878 26.6641 18.333C26.6641 18.6782 26.3417 18.956 25.6972 19.5115L24.1641 20.833"
      stroke="#1B9C85"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.5 15.833L10.9668 17.1545C10.3223 17.71 10 17.9878 10 18.333C10 18.6782 10.3223 18.956 10.9668 19.5115L12.5 20.833"
      stroke="#1B9C85"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.9974 14.167L16.6641 22.5003"
      stroke="#1B9C85"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ImpactExcellenceIcon;
