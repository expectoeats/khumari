"use client";

import { SITE } from "@/lib/constants";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi, I would like to make a reservation at Khumari Terrace Bar & Lounge."
  );
  const href = `https://wa.me/${SITE.whatsapp}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
      style={{ backgroundColor: "#25D366" }}
    >
      {/* WhatsApp SVG Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="white"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <path d="M16 2C8.268 2 2 8.268 2 16c0 2.478.651 4.8 1.788 6.81L2 30l7.38-1.764A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2Zm0 25.6a11.56 11.56 0 0 1-5.89-1.612l-.42-.25-4.38 1.047 1.064-4.26-.276-.437A11.567 11.567 0 0 1 4.4 16C4.4 9.59 9.59 4.4 16 4.4S27.6 9.59 27.6 16 22.41 27.6 16 27.6Zm6.35-8.68c-.346-.174-2.05-1.01-2.368-1.126-.317-.114-.547-.173-.777.173-.23.346-.895 1.126-1.097 1.356-.202.23-.403.26-.748.086-.346-.173-1.46-.538-2.782-1.718-1.028-.917-1.722-2.05-1.923-2.396-.202-.346-.022-.534.151-.706.155-.154.346-.404.519-.605.173-.202.23-.346.346-.577.115-.23.058-.432-.029-.605-.086-.173-.777-1.873-1.066-2.564-.28-.674-.565-.583-.777-.593l-.662-.012c-.23 0-.605.086-.921.432-.317.346-1.21 1.183-1.21 2.884 0 1.7 1.24 3.344 1.412 3.574.173.23 2.44 3.727 5.912 5.225.826.357 1.47.57 1.972.729.828.264 1.582.226 2.178.137.664-.1 2.05-.838 2.34-1.647.288-.81.288-1.504.202-1.647-.086-.144-.317-.23-.662-.403Z" />
      </svg>
    </a>
  );
}
