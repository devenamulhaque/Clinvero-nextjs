import { IconProps } from "./types";

const ChevronRight: React.FC<IconProps> = ({
  width = 12,
  height = 18,
  className,
  ...props
}) => (
  <svg
    width="12"
    height="18"
    viewBox="0 0 12 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M0 2.115L6.87 9L0 15.885L2.115 18L11.115 9L2.115 0L0 2.115Z"
      fill="currentColor"
    />
  </svg>
)

export default ChevronRight;