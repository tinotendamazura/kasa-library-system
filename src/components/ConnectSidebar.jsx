import React from 'react';

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M22 12.07C22 6.49 17.52 2 11.95 2S1.9 6.49 1.9 12.07C1.9 17.06 5.9 21.09 10.71 21.98v-7.03H8.08v-2.95h2.63V9.41c0-2.6 1.54-4.02 3.9-4.02 1.13 0 2.32.2 2.32.2v2.55h-1.31c-1.29 0-1.69.8-1.69 1.62v1.94h2.88l-.46 2.95h-2.42V21.98C18.1 21.09 22.1 17.06 22.1 12.07z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.2A4.8 4.8 0 1 0 16.8 13 4.8 4.8 0 0 0 12 8.2zm6.4-.9a1.12 1.12 0 1 1-1.12-1.12A1.12 1.12 0 0 1 18.4 7.3zM12 10.5A1.5 1.5 0 1 1 10.5 12 1.5 1.5 0 0 1 12 10.5z" />
  </svg>
);

const ConnectSidebar = () => {
  return (
    // absolute: positioned outside the slider by using negative left offsets so it sits in the page gutter
    <div className="absolute -left-20 top-1/2 -translate-y-1/2 z-50 hidden md:flex items-center lg:-left-24">
      {/* icon stack */}
      <div className="flex flex-col items-center gap-5">
        <a
          href="https://www.facebook.com/share/17funy15zb/?mibextid=wwXIfr"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="w-11 h-11 flex items-center justify-center bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-100 transition shadow-sm"
        >
          <FacebookIcon className="w-6 h-6" />
        </a>

        <a
          href="https://www.instagram.com/kasa_pcm?igsh=MXQ2M3czOTM5Y2lzNw%3D%3D&utm_source=qr"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="w-11 h-11 flex items-center justify-center bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-100 transition shadow-sm"
        >
          <InstagramIcon className="w-6 h-6" />
        </a>
      </div>

      {/* separator and vertical CONNECT label */}
      <div className="ml-4 flex items-center">
        <div className="h-16 border-l border-neutral-300 mr-4" aria-hidden="true" />
        <div className="text-xs uppercase tracking-wider text-neutral-600 transform -rotate-90 origin-left">
          Connect
        </div>
      </div>
    </div>
  );
};

export default ConnectSidebar;
