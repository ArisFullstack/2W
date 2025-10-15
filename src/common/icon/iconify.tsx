const StarFill = ({ className }: { className?: string }) => {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' className={className} viewBox='0 0 24 24'>
      <path
        fill='currentColor'
        stroke='currentColor'
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        d='m8.587 8.236l2.598-5.232a.911.911 0 0 1 1.63 0l2.598 5.232l5.808.844a.902.902 0 0 1 .503 1.542l-4.202 4.07l.992 5.75c.127.738-.653 1.3-1.32.952L12 18.678l-5.195 2.716c-.666.349-1.446-.214-1.319-.953l.992-5.75l-4.202-4.07a.902.902 0 0 1 .503-1.54z'
      ></path>
    </svg>
  );
};

const Star = ({ className }: { className?: string }) => {
  return (
    <svg className={className} xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>
      <path
        fill='none'
        stroke='currentColor'
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        d='m8.587 8.236l2.598-5.232a.911.911 0 0 1 1.63 0l2.598 5.232l5.808.844a.902.902 0 0 1 .503 1.542l-4.202 4.07l.992 5.75c.127.738-.653 1.3-1.32.952L12 18.678l-5.195 2.716c-.666.349-1.446-.214-1.319-.953l.992-5.75l-4.202-4.07a.902.902 0 0 1 .503-1.54z'
      ></path>
    </svg>
  );
};

const Cart = ({ className }: { className?: string }) => {
  return (
    <svg className={className} xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'>
      <circle cx={176} cy={416} r={32} fill='currentColor'></circle>
      <circle cx={400} cy={416} r={32} fill='currentColor'></circle>
      <path
        fill='currentColor'
        d='M456.8 120.78a23.92 23.92 0 0 0-18.56-8.78H133.89l-6.13-34.78A16 16 0 0 0 112 64H48a16 16 0 0 0 0 32h50.58l45.66 258.78A16 16 0 0 0 160 368h256a16 16 0 0 0 0-32H173.42l-5.64-32h241.66A24.07 24.07 0 0 0 433 284.71l28.8-144a24 24 0 0 0-5-19.93'
      ></path>
    </svg>
  );
};

const Video = ({ className }: { className?: string }) => {
  return (
    <svg
      className={className}
      stroke='currentColor'
      fill='currentColor'
      strokeWidth='0'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path fill='none' d='M0 0h24v24H0V0z'></path>
      <path d='M13.05 9.79 10 7.5v9l3.05-2.29L16 12l-2.95-2.21zm0 0L10 7.5v9l3.05-2.29L16 12l-2.95-2.21zm0 0L10 7.5v9l3.05-2.29L16 12l-2.95-2.21zM11 4.07V2.05c-2.01.2-3.84 1-5.32 2.21L7.1 5.69A7.941 7.941 0 0 1 11 4.07zM5.69 7.1 4.26 5.68A9.949 9.949 0 0 0 2.05 11h2.02c.18-1.46.76-2.79 1.62-3.9zM4.07 13H2.05c.2 2.01 1 3.84 2.21 5.32l1.43-1.43A7.868 7.868 0 0 1 4.07 13zm1.61 6.74A9.981 9.981 0 0 0 11 21.95v-2.02a7.941 7.941 0 0 1-3.9-1.62l-1.42 1.43zM22 12c0 5.16-3.92 9.42-8.95 9.95v-2.02C16.97 19.41 20 16.05 20 12s-3.03-7.41-6.95-7.93V2.05C18.08 2.58 22 6.84 22 12z'></path>
    </svg>
  );
};

const VideoPlay = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      height={25}
      width={25}
      className={className}
      viewBox='0 0 24 24'
    >
      <circle cx='4' cy='12' r='3' fill='#ef0c0c'>
        <animate
          id='svgSpinners3DotsScale0'
          attributeName='r'
          begin='0;svgSpinners3DotsScale1.end-0.25s'
          dur='0.75s'
          values='3;.2;3'
        ></animate>
      </circle>
      <circle cx='12' cy='12' r='3' fill='#ef0c0c'>
        <animate
          attributeName='r'
          begin='svgSpinners3DotsScale0.end-0.6s'
          dur='0.75s'
          values='3;.2;3'
        ></animate>
      </circle>
      <circle cx='20' cy='12' r='3' fill='#ef0c0c'>
        <animate
          id='svgSpinners3DotsScale1'
          attributeName='r'
          begin='svgSpinners3DotsScale0.end-0.45s'
          dur='0.75s'
          values='3;.2;3'
        ></animate>
      </circle>
    </svg>
  );
};

export { StarFill, Star, Cart, Video, VideoPlay };
