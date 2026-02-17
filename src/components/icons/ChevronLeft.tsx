import { IconProps } from "./types";

const ChevronLeft: React.FC<IconProps> = ({
  width = 12,
  height = 18,
  className,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 12 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="ChevronLeft"
    className={className}
    {...props}
  >
    <path
      d="M11.1152 2.115L4.24523 9L11.1152 15.885L9.00023 18L0.000234604 9L9.00023 0L11.1152 2.115Z"
      fill="currentColor"
    />
  </svg>
)

export default ChevronLeft;