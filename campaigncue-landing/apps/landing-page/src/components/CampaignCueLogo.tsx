import type { SVGProps } from "react";

export const CampaignCueLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" {...props}>
    <title>CampaignCue Logo</title>
    <rect width="40" height="40" rx="12" fill="url(#campaigncue-mark)" />
    <path
      d="M11.5 24.2V15.8C11.5 13.7 13.2 12 15.3 12h9.4c2.1 0 3.8 1.7 3.8 3.8v8.4c0 2.1-1.7 3.8-3.8 3.8h-4.4l-5.3 3.3v-3.3h-.2c-1.9 0-3.3-1.7-3.3-3.8Z"
      stroke="white"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M16 18.2h8M16 22h5.8"
      stroke="white"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient
        id="campaigncue-mark"
        x1="4"
        x2="36"
        y1="5"
        y2="34"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#8B5CF6" />
        <stop offset=".48" stopColor="#FF4D8D" />
        <stop offset="1" stopColor="#FF7A1A" />
      </linearGradient>
    </defs>
  </svg>
);

export const CampaignCueLogoFull = (props: SVGProps<SVGSVGElement>) => (
  <svg width="178" height="40" viewBox="0 0 178 40" fill="none" {...props}>
    <title>CampaignCue Logo</title>
    <CampaignCueLogo x="0" y="0" width="40" height="40" />
    <path
      d="M57.1 27.3c-5.3 0-8.9-3.6-8.9-8.8s3.7-8.8 8.9-8.8c3.4 0 6.2 1.6 7.5 4.3l-3.5 1.7c-.8-1.5-2.1-2.3-4-2.3-2.9 0-4.8 2-4.8 5.1s1.9 5.1 4.8 5.1c1.9 0 3.4-.9 4.1-2.5l3.6 1.5c-1.3 3-4.1 4.7-7.7 4.7Zm18.8-.3-.3-1.5c-.8 1.1-2.3 1.8-4.1 1.8-2.7 0-4.4-1.5-4.4-3.7 0-2.5 2.1-3.9 5.8-3.9h2.5v-.5c0-1.4-.8-2.1-2.4-2.1-1.4 0-2.4.6-3.1 1.7l-2.5-1.8c1.1-1.9 3-2.9 5.8-2.9 3.8 0 6 1.8 6 5.1V27h-3.3Zm-3.2-2.5c1.5 0 2.7-.8 2.7-2.1v-.5h-2.1c-1.7 0-2.5.4-2.5 1.4 0 .8.7 1.2 1.9 1.2Zm16.7 2.8c-3.8 0-6.6-2.6-6.6-6.6s2.8-6.6 6.6-6.6c3.1 0 5.4 1.7 6.1 4.4l-3.4.9c-.4-1.4-1.3-2.2-2.7-2.2-1.8 0-2.9 1.3-2.9 3.5s1.1 3.5 2.9 3.5c1.5 0 2.4-.8 2.8-2.2l3.3 1c-.8 2.7-3.1 4.3-6.1 4.3Zm15.7 0c-3.9 0-6.7-2.6-6.7-6.6s2.8-6.6 6.7-6.6 6.7 2.6 6.7 6.6-2.8 6.6-6.7 6.6Zm0-3.1c1.8 0 3-1.3 3-3.5s-1.2-3.5-3-3.5-3 1.3-3 3.5 1.2 3.5 3 3.5Zm18.4-9.8h3.7V27h-3.6v-1.8c-.9 1.4-2.2 2.1-4 2.1-2.9 0-4.7-1.9-4.7-5.3v-7.6h3.7v7.1c0 1.7.8 2.6 2.3 2.6 1.6 0 2.6-1.1 2.6-2.9v-6.8Zm14.4 12.9c-3.9 0-6.7-2.6-6.7-6.6s2.8-6.6 6.7-6.6 6.4 2.5 6.4 6.3c0 .4 0 .8-.1 1.1h-9.4c.3 1.8 1.4 2.8 3.1 2.8 1.3 0 2.2-.5 2.8-1.5l2.8 1.6c-1.1 1.9-3.1 2.9-5.6 2.9Zm-.1-10.3c-1.5 0-2.5.8-2.9 2.4h5.8c-.2-1.5-1.2-2.4-2.9-2.4Zm16 10.3c-3.8 0-6.6-2.6-6.6-6.6s2.8-6.6 6.6-6.6c3.1 0 5.4 1.7 6.1 4.4l-3.4.9c-.4-1.4-1.3-2.2-2.7-2.2-1.8 0-2.9 1.3-2.9 3.5s1.1 3.5 2.9 3.5c1.5 0 2.4-.8 2.8-2.2l3.3 1c-.8 2.7-3.1 4.3-6.1 4.3Z"
      fill="currentColor"
    />
  </svg>
);
