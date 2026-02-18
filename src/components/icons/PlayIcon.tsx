interface PlayIconProps {
  className?: string;
}

const PlayIcon = ({ className }: PlayIconProps) => (
  <svg className={className} width="61" height="65" viewBox="0 0 61 65" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g filter="url(#filter0_play)">
      <path d="M35.5 10.1611C49.56 18.2787 56.59 22.3374 56.59 28.3477C56.59 34.3579 49.56 38.4166 35.5 46.5342C21.44 54.6517 14.41 58.7105 9.205 55.7054C4 52.7003 4 44.5827 4 28.3477C4 12.1126 4 3.99502 9.205 0.989912C14.41 -2.0152 21.44 2.04358 35.5 10.1611Z" fill="white" />
    </g>
    <defs>
      <filter id="filter0_play" x="0" y="0" width="60.59" height="64.6953" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
        <feOffset dy="4" />
        <feGaussianBlur stdDeviation="2" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
      </filter>
    </defs>
  </svg>
);

export default PlayIcon;
