import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
const experiences = [
  {
    index: "01",
    period: "2024 — NOW",
    status: "CURRENT",
    logo: "TK",
    defaultImage: "/tenki-sketch.png",
    company: "Tenki",
    role: "Senior Product Manager",
    copy: "Building developer infrastructure and AI products that make compute easier to access, run, and scale.",
    tags: ["Dev Tools", "Infrastructure", "Compute & AI"],
  },
  {
    index: "02",
    period: "2021 — 2024",
    status: "COMPLETED",
    logo: "LX",
    defaultImage: "/luxor-sketch.png",
    company: "Luxor Technology",
    role: "Senior Product Manager",
    copy: "Joined as the first PM, leading core products and launching new ones from 0 to 1, including ASIC firmware.",
    tags: ["Bitcoin", "0 to 1 Product", "B2B/B2C Platform"],
  },
  {
    index: "03",
    period: "2019 — 2021",
    status: "COMPLETED",
    logo: "SG",
    defaultImage: "/societe-generale-sketch.png",
    company: "Société Générale CIB",
    role: "Product Manager",
    copy: "Built developer-facing products and experiences while contributing to product exploration inside the innovation center.",
    tags: ["Fintech APIs", "Dev Platforms", "Innovation Center"],
  },
  {
    index: "04",
    period: "2018 — 2019",
    status: "COMPLETED",
    logo: "BNP",
    defaultImage: "/bnp-paribas-sketch.png",
    company: "BNP Paribas Cardif",
    role: "Technical Project Manager",
    copy: "Built internal products and data systems to improve sales workflows and operational efficiency.",
    tags: ["Data Pipelines", "Internal Tools", "B2B Enterprise"],
  },
];

const focusTracks = [
  {
    eyebrow: "01 · END TO END",
    title: "Product Leadership",
    copy: "Taking products from an early ideas or problems to something people use and want to stick with.",
    nodes: [
      ["DISCOVERY", ""],
      ["DESIGN", ""],
      ["SHIPPPING", ""],
    ],
  },
  {
    eyebrow: "02 · SYSTEMS",
    title: "Technical Products",
    copy: "Making complex systems easier to understand, challenge, and build upon.",
    nodes: [
      ["CLIENT", ""],
      ["API", ""],
      ["DATA", ""],
    ],
  },
  {
    eyebrow: "03 · READY FOR PRODUCTION",
    title: "Constant Delivery",
    copy: "Turning pain points into features, from shaping and building, launching, to iterating with users.",
    nodes: [
      ["IDEA", ""],
      ["PRIORITIES", ""],
      ["FEEDBACK", ""],
    ],
  },
];

function Arrow() {
  return (
    <span className="arrow-icon" aria-hidden="true">
      <svg className="arrow-glyph" viewBox="0 0 16 16">
        <path d="M4 12 12 4M6 4h6v6" />
      </svg>
    </span>
  );
}

function ContactIcon({ type }) {
  if (type === "email")
    return (
      <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  if (type === "linkedin")
    return (
      <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <path d="M8 10v7M8 7.5v.1M12 17v-4a3 3 0 0 1 6 0v4M12 10v7" />
      </svg>
    );
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 21v-3.5c0-1 .1-1.4-.5-2 3 0 6-1.5 6-6A4.6 4.6 0 0 0 19.3 6c.1-.8.1-1.8-.3-3 0 0-1 0-3.5 1.5a12 12 0 0 0-7 0C6 3 5 3 5 3c-.4 1.2-.4 2.2-.3 3a4.6 4.6 0 0 0-1.2 3.5c0 4.5 3 6 6 6-.6.6-.6 1.2-.5 2V21M9 19c-3 .9-3-1.5-4.5-2" />
    </svg>
  );
}

function SectionRule({ label }) {
  return (
    <div className="section-rule" aria-hidden="true">
      <span>{label}</span>
      <i />
    </div>
  );
}

function HveLogo() {
  return (
    <svg
      viewBox="0 0 378 146"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      role="img"
      aria-label="HVE logo"
      className="hve-logo-svg"
    >
      <path
        d="M21 2H357C367.493 2 376 10.5066 376 21V125C376 135.493 367.493 144 357 144H21C10.5066 144 2 135.493 2 125V21C2 10.5066 10.5066 2 21 2Z"
        fill="#FFFFFF"
        strokeWidth="4"
        stroke="#1E1E1E"
      />
      <path
        d="M46.2 98H35.35C34.4633 98 33.81 97.8133 33.39 97.44C33.0167 97.02 32.83 96.3667 32.83 95.48V50.12C32.83 49.2333 33.0167 48.6033 33.39 48.23C33.81 47.81 34.4633 47.6 35.35 47.6H46.2C47.0867 47.6 47.7167 47.81 48.09 48.23C48.51 48.6033 48.72 49.2333 48.72 50.12V65.31H60.41V50.12C60.41 49.2333 60.5967 48.6033 60.97 48.23C61.39 47.81 62.0433 47.6 62.93 47.6H73.78C74.6667 47.6 75.2967 47.81 75.67 48.23C76.09 48.6033 76.3 49.2333 76.3 50.12V95.48C76.3 96.3667 76.09 97.02 75.67 97.44C75.2967 97.8133 74.6667 98 73.78 98H62.93C62.0433 98 61.39 97.8133 60.97 97.44C60.5967 97.02 60.41 96.3667 60.41 95.48V79.94H48.72V95.48C48.72 96.3667 48.51 97.02 48.09 97.44C47.7167 97.8133 47.0867 98 46.2 98ZM114.365 98H96.1652C95.2786 98 94.5319 97.8367 93.9252 97.51C93.3652 97.1833 92.9219 96.5767 92.5952 95.69L85.7352 78.54C85.3152 77.5133 84.9652 76.6267 84.6852 75.88C84.4052 75.0867 84.1719 74.34 83.9852 73.64C83.7986 72.94 83.6586 72.2167 83.5652 71.47C83.5186 70.6767 83.4952 69.72 83.4952 68.6V50.12C83.4952 49.2333 83.6819 48.6033 84.0552 48.23C84.4752 47.81 85.1286 47.6 86.0152 47.6H97.1452C98.0319 47.6 98.7086 47.81 99.1752 48.23C99.6419 48.6033 99.8752 49.2333 99.8752 50.12V69.44C99.8752 69.9067 99.9219 70.3733 100.015 70.84C100.109 71.3067 100.249 71.7967 100.435 72.31L103.725 82.11C103.865 82.5767 104.029 82.9033 104.215 83.09C104.402 83.23 104.682 83.3 105.055 83.3H105.825C106.199 83.3 106.479 83.23 106.665 83.09C106.852 82.9033 107.015 82.5767 107.155 82.11L110.445 72.24C110.632 71.7267 110.772 71.2367 110.865 70.77C110.959 70.3033 111.005 69.8367 111.005 69.37V50.12C111.005 49.2333 111.192 48.6033 111.565 48.23C111.985 47.81 112.639 47.6 113.525 47.6H124.515C125.402 47.6 126.032 47.81 126.405 48.23C126.825 48.6033 127.035 49.2333 127.035 50.12V68.6C127.035 69.72 126.989 70.6767 126.895 71.47C126.849 72.2167 126.732 72.94 126.545 73.64C126.359 74.34 126.125 75.0867 125.845 75.88C125.565 76.6267 125.215 77.5133 124.795 78.54L117.935 95.69C117.609 96.5767 117.142 97.1833 116.535 97.51C115.975 97.8367 115.252 98 114.365 98ZM169.278 98H136.798C135.911 98 135.258 97.8133 134.838 97.44C134.465 97.02 134.278 96.3667 134.278 95.48V50.12C134.278 49.2333 134.465 48.6033 134.838 48.23C135.258 47.81 135.911 47.6 136.798 47.6H169.278C170.165 47.6 170.795 47.81 171.168 48.23C171.588 48.6033 171.798 49.2333 171.798 50.12V58.31C171.798 59.1967 171.588 59.85 171.168 60.27C170.795 60.6433 170.165 60.83 169.278 60.83H149.958V66.22H163.608C164.495 66.22 165.125 66.43 165.498 66.85C165.918 67.2233 166.128 67.8533 166.128 68.74V76.23C166.128 77.1167 165.918 77.77 165.498 78.19C165.125 78.5633 164.495 78.75 163.608 78.75H149.958V84.77H169.278C170.165 84.77 170.795 84.98 171.168 85.4C171.588 85.7733 171.798 86.4033 171.798 87.29V95.48C171.798 96.3667 171.588 97.02 171.168 97.44C170.795 97.8133 170.165 98 169.278 98Z"
        fill="#1E1E1E"
      />
      <rect x="278" y="14" width="63" height="118" fill="url(#pattern0_2027_498)" />
      <defs>
        <pattern
          id="pattern0_2027_498"
          patternContentUnits="objectBoundingBox"
          width="1"
          height="1"
        >
          <use
            xlinkHref="#image0_2027_498"
            href="#image0_2027_498"
            transform="matrix(0.00401074 0 0 0.00214133 -0.00134258 0)"
          />
        </pattern>
        <image
          id="image0_2027_498"
          width="250"
          height="467"
          preserveAspectRatio="none"
          xlinkHref="data:image/png;base64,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"
          href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPoAAAHTCAYAAAAOOAV3AAAEDmlDQ1BrQ0dDb2xvclNwYWNlR2VuZXJpY1JHQgAAOI2NVV1oHFUUPpu5syskzoPUpqaSDv41lLRsUtGE2uj+ZbNt3CyTbLRBkMns3Z1pJjPj/KRpKT4UQRDBqOCT4P9bwSchaqvtiy2itFCiBIMo+ND6R6HSFwnruTOzu5O4a73L3PnmnO9+595z7t4LkLgsW5beJQIsGq4t5dPis8fmxMQ6dMF90A190C0rjpUqlSYBG+PCv9rt7yDG3tf2t/f/Z+uuUEcBiN2F2Kw4yiLiZQD+FcWyXYAEQfvICddi+AnEO2ycIOISw7UAVxieD/Cyz5mRMohfRSwoqoz+xNuIB+cj9loEB3Pw2448NaitKSLLRck2q5pOI9O9g/t/tkXda8Tbg0+PszB9FN8DuPaXKnKW4YcQn1Xk3HSIry5ps8UQ/2W5aQnxIwBdu7yFcgrxPsRjVXu8HOh0qao30cArp9SZZxDfg3h1wTzKxu5E/LUxX5wKdX5SnAzmDx4A4OIqLbB69yMesE1pKojLjVdoNsfyiPi45hZmAn3uLWdpOtfQOaVmikEs7ovj8hFWpz7EV6mel0L9Xy23FMYlPYZenAx0yDB1/PX6dledmQjikjkXCxqMJS9WtfFCyH9XtSekEF+2dH+P4tzITduTygGfv58a5VCTH5PtXD7EFZiNyUDBhHnsFTBgE0SQIA9pfFtgo6cKGuhooeilaKH41eDs38Ip+f4At1Rq/sjr6NEwQqb/I/DQqsLvaFUjvAx+eWirddAJZnAj1DFJL0mSg/gcIpPkMBkhoyCSJ8lTZIxk0TpKDjXHliJzZPO50dR5ASNSnzeLvIvod0HG/mdkmOC0z8VKnzcQ2M/Yz2vKldduXjp9bleLu0ZWn7vWc+l0JGcaai10yNrUnXLP/8Jf59ewX+c3Wgz+B34Df+vbVrc16zTMVgp9um9bxEfzPU5kPqUtVWxhs6OiWTVW+gIfywB9uXi7CGcGW/zk98k/kmvJ95IfJn/j3uQ+4c5zn3Kfcd+AyF3gLnJfcl9xH3OfR2rUee80a+6vo7EK5mmXUdyfQlrYLTwoZIU9wsPCZEtP6BWGhAlhL3p2N6sTjRdduwbHsG9kq32sgBepc+xurLPW4T9URpYGJ3ym4+8zA05u44QjST8ZIoVtu3qE7fWmdn5LPdqvgcZz8Ww8BWJ8X3w0PhQ/wnCDGd+LvlHs8dRy6bLLDuKMaZ20tZrqisPJ5ONiCq8yKhYM5cCgKOu66Lsc0aYOtZdo5QCwezI4wm9J/v0X23mlZXOfBjj8Jzv3WrY5D+CsA9D7aMs2gGfjve8ArD6mePZSeCfEYt8CONWDw8FXTxrPqx/r9Vt4biXeANh8vV7/+/16ffMD1N8AuKD/A/8leAvFY9bLAAAAOGVYSWZNTQAqAAAACAABh2kABAAAAAEAAAAaAAAAAAACoAIABAAAAAEAAAD6oAMABAAAAAEAAAHTAAAAAIkxUdkAABQfSURBVHgB7d1PqHbXVQfg+9VgEpuCpoZ20DQtiU1K6CChkyiKCIIISkYVWsGhUOjMuXXegSBUOvcPODEU7KhTjUpJBhmUtAn98zloSRtpGxujkM/PQQc397zNes+7ztlr7fNkEu65++y99rPuLyeDzTlXV/4hQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQIzCdyaaTPv3MvTf/rZO++81vHnF770xan71LEn3Wp+T7eC1UuAwPkCgn6+mTsItBMQ9HYtUzCB8wUE/XwzdxBoJyDo7VqmYALnCwj6+WbuINBOQNDbtUzBBM4XEPTzzdxBoJ2AoLdrmYIJnC9wz/m3bHdH9km2T33uB9sVmzDzpx95MzTLs1exE35O0IU4DznIE/2QbbfpowkI+tE6br+HFBD0Q7bdpo8mIOhH67j9HlJA0A/Zdps+moCgH63j9ntIAUE/ZNtt+mgCgn60jtvvIQUE/ZBtt+mjCezyLrLoibenn31oCv/HHv566j7CJ+j+7OHQuk7QhZimGuSJPlU7bYbAsoCgL7u4SmAqAUGfqp02Q2BZQNCXXVwlMJWAoE/VTpshsCwg6MsurhKYSkDQp2qnzRBYFhD0ZRdXCUwlIOhTtdNmCCwL7HIybnnpm1edoLtpcs4VJ+jO0TrWWE/0Y/Xbbg8qIOgHbbxtH0tA0I/Vb7s9qICgH7Txtn0sAUE/Vr/t9qACgn7Qxtv2sQQE/Vj9ttuDCgj6QRtv28cSEPRj9dtuDypQ6muq8XeZxb4u+uAn3kht60ce/WjqfK/c/nhovux30IUWNWgqAU/0qdppMwSWBQR92cVVAlMJCPpU7bQZAssCgr7s4iqBqQQEfap22gyBZQFBX3ZxlcBUAoI+VTtthsCygKAvu7hKYCoBQZ+qnTZDYFmg1DvjlktcfzX6DrroCtkn7aLrZo97/aUHQlPGTyqGprvK7kds1XlGXdIPT/R5/g7shMBJAUE/SeMXBOYREPR5emknBE4KCPpJGr8gMI+AoM/TSzshcFJA0E/S+AWBeQQEfZ5e2gmBkwKCfpLGLwjMIyDo8/TSTgicFCj1zriTVa78xSUniZaWdLJrSeUqfOLtuS/cXp5g5dW/+879K+/c57boOwFfeO61zQvyRN+c2AIExgsI+vgeqIDA5gKCvjmxBQiMFxD08T1QAYHNBQR9c2ILEBgvIOjje6ACApsLCPrmxBYgMF5A0Mf3QAUENhcQ9M2JLUBgvMDU74wbz1uzguwTftETb9kn2aInz0Z1IXriLfsE59J+PdGXVFwjMJmAoE/WUNshsCQg6EsqrhGYTEDQJ2uo7RBYEhD0JRXXCEwmIOiTNdR2CCwJCPqSimsEJhMQ9MkaajsElgQEfUnFNQKTCUz9zrjJerX7dqJfj42eeBt1ku3br34r1W7U12gv2YQn+iV67iXQREDQmzRKmQQuERD0S/TcS6CJgKA3aZQyCVwiIOiX6LmXQBMBQW/SKGUSuERA0C/Rcy+BJgKC3qRRyiRwiYCgX6LnXgJNBBZPxmW/U6yJRVqZe7wDLK3YnzNR9ATYV3/OHNd/lXtC7frcp3+K7uP0DNd/07G/nujXe+gnAlMKCPqUbbUpAtcFBP26h58ITCkg6FO21aYIXBcQ9OsefiIwpYCgT9lWmyJwXUDQr3v4icCUAoI+ZVttisB1AUG/7uEnAlMKLJ6Mi+70U5/7QXRoaNynH3kzNK76oGevPnsnUmPHE1ZL+8o+eba0xiXXZnG+xMAT/RI99xJoIiDoTRqlTAKXCAj6JXruJdBEQNCbNEqZBC4REPRL9NxLoImAoDdplDIJXCIg6JfouZdAEwFBb9IoZRK4REDQL9FzL4EmAhedjMveY/SrnNnrZs/33Bduh6ac5QTdqJNn0XcbRseFmrbBoD38PNE3aJwpCVQTEPRqHVEPgQ0EBH0DVFMSqCYg6NU6oh4CGwgI+gaopiRQTUDQq3VEPQQ2EBD0DVBNSaCagKBX64h6CGwgIOgboJqSQDWBxZNx8ZM6sXejPf3sQ9X2vaqexx7+eui+6Am/+Dv3Ys7xvoW2kT4o+4Ra9ARi+kaCE0b/Dq6C7xgMLnu19HfgiR7VM45AYwFBb9w8pROICgh6VMo4Ao0FBL1x85ROICog6FEp4wg0FhD0xs1TOoGogKBHpYwj0FhA0Bs3T+kEogKCHpUyjkBjgVt71B49ETXLCbqoafSkXXS+f/irXw0NffATb4TGZX8lNXoSMPpV3fjJs9B2yw+K9tfJuPKtVCCBbQT8r/s2rmYlUEpA0Eu1QzEEthEQ9G1czUqglICgl2qHYghsIyDo27ialUApAUEv1Q7FENhGQNC3cTUrgVICgl6qHYohsI3A4jvjspdaOqmzvEbs3WiznKB75fbHlxnecTX7BN07pr/4x+iJt+hC2Sfeos7R+rLHvfDca6Ep4zm6OZ0n+k0TVwhMJyDo07XUhgjcFBD0myauEJhOQNDna6kNEbgpIOg3TVwhMJ2AoE/XUhsicFNA0G+auEJgOgFBn66lNkTgpoCg3zRxhcB0ArucjMtW+/ar3wpN+ZFHPxoaZ9A+AtVPqGUr7HHiLVqzJ3pUyjgCjQUEvXHzlE4gKiDoUSnjCDQWEPTGzVM6gaiAoEeljCPQWEDQGzdP6QSiAoIelTKOQGMBQW/cPKUTiAoIelTKOAKNBXb5mmq2T/TrrNGvhkbrq37SLnoSK9ulul/0JGV0H9GvzF7yjrdoLdFxnuhRKeMINBYQ9MbNUzqBqICgR6WMI9BYQNAbN0/pBKICgh6VMo5AYwFBb9w8pROICog6FEp4wg0Fmh5Mi7qHT1BF50v+0RZ9KRd9smu6H5nGRc9yRbdb6UTb9GaPdGjUsYRaCwg6I2bp3QCUQFBj0oZR6CxgKA3bp7SCUQFBD0qZRyBxgKC3rh5SicQFRD0qJRxBBoLCHrj5imdQFRA0KNSxhFoLDD1ybjsvlQ/aZe93+wTZdn1RefreJIturfoOE/0qJRxBBoLCHrj5imdQFRA0KNSxhFoLCDojZundAJRAUGPShlHoLGAoDduntIJRAUEPSplHIHGAoLeuHlKJxAVEPSolHEEGgs4GTewedkn7aJbib77LnoyzsmzqPy4cZ7o4+ytTGA3AUHfjdpCBMYJCPo4eysT2E1A0HejthCBcQKCPs7eygR2ExD03agtRGCcgKCPs7cygd0EBH03agsRGCcg6OPsrUxgN4F7dlvJQjcEsk+UjTppd2NjLpQT8EQv1xIFEcgXEPR8UzMSKCcg6OVaoiAC+QKCnm9qRgLlBAS9XEsURCBfQNDzTc1IoJyAoJdriYII5AsIer6pGQmUExD0ci1REIF8AUHPNzUjgXICgl6uJQoikC8g6PmmZiRQTkDQy7VEQQTyBQQ939SMBMoJCHq5liiIQL6AoOebmpFAOQFBL9cSBRHIFxD0fFMzEignIOjlWqIgAvkCvqaab1p+xui75Xx1tXwrwwV6ooepDCTQV0DQ+/ZO5QTCAoIepjKQQF8BQe/bO5UTCAsIepjKQAJ9BQS9b+9UTiAsIOhhKgMJ9BUQ9L69UzmBsICgh6mMpBAXwFB79s7lRMICwh6mMpAAn0FBL1v71ROICwg6GEqAwn0FRD0vr1TOYGwgKCHqQwk0FdA0Pv2TuUEwgKCHqYykEBfAUHv2zuVEwgLCHqYykACfQUEvW/vVE4gLCDoYSoDCfQVEPS+vVM5gbCAoIepDCTQV0DQ+/ZO5QTCAoIepjKQQF8Be7pW7rKtxZ4/aUHtl7C/DsJeKLvBG0ZAiMFBH2kvrUJ7CQg6DtBW4bASAFBH6lvbQI7CQj6TtCWITBSQNBH6lubwE4Cgr4TtGUIjBQQ9JH61iawk4Cg7wRtGQIjBZyMG6j/5c9c3Rmx/OdHLHp3zVH7jW73D//26lZ0bLdxnujdOqZeAisEBH0FmlsIdBMQ9G4dUy+BFQKCvgLNLQS6CQh6t46pl8AKAUFfgeYWAt0EBL1bx9RLYIWAoK9AcwuBbgKC3q1j6iWwQmDak0ArLN71luyTXX/zzUfedc0tBvzz/Y+mTvuBJ54IzffYi/8UGjdq0B//2ndSl6500s4TPbW1JiNQU0DQa/ZFVQRSBQQ9ldNkBGoKCHrNvqiKQKqAoKdymoxATQFBr9kXVRFIFRD0VE6TEagpIOg1+6IqAqkCgp7KaTICNQWcjLvbl+iJt+yTbPff+wuhv4pfvCf2ar8P/0rs66c/euPHoXX//q0Ph8ZFB/3JA98PDb3/3ntD4777n2+Exv3Pe2LzvfmTmEto0buDoift9jhB54ke7ZpxBBoLCHrj5imdQFRA0KNSxhFoLCDojZundAJRAUGPShlHoLGAoDduntIJRAUEPSplHIHGAoLeuHlKJxAVEPSolHEEGgvEjlw13mDl0h976JdD5b351luhcd/9Ye7JrtCiZwx67Y3YPq5++r+hWe+7ejs07vEP/FJo3L8nn4wLLbrTIE/0naAtQ2CkgKCP1Lc2gZ0EBH0naMsQGCkg6CP1rU1gJwFB3wnaMgRGCgj6SH1rE9hJQNB3grYMgZECgj5S39oEdhIQ9J2gLUNgpICTcWfoP/l27tc2X/qPMxYfMPQ3rl5NXfVHqbNdXUXn+/4r3wut/MXfye3vv9wOLbvLIE/0XZgtQmCsgKCP9bc6gV0EBH0XZosQGCsg6GP9rU5gFwFB34XZIgTGCgj6WH+rE9hFQNB3YbYIgbECgj7W3+oEdhEQ9F2YLUJgrICTcWf4P/X4GYMjQ1/OPYkVWfL/x/z2E/77vmT1/qd+f+ny+mu3v7L+3uQ7dTwZ1HQEKgoIesWuqIlAsoCgJ4OajkBFAUGv2BU1EUgWEPRkUNMRqCgg6BW7oiYCyQKCngxqOgIVBQS9YlfURCBZQNCTQU1HoKLArYpFVa3py5+5upNZ268/nDlb/lz3ve/B1Enf+8GPpc539UBufbnFXV3d+qOvlMmXJ3p2d81HoKCAoBdsipIIZAsIerao+QgUFBD0gk1REoFsAUHPFjUfgYICgl6wKUoikC0g6Nmi5iNQUEDQCzZFSQSyBQQ9W9R8BAoKeGfcGU158eUzBgeGVj8Z99Mfvx7YxTlDvnHO4Hcdm33S7off/Nd3XbPrAE/0rp1TN4EzBAT9DCxDCXQVEPSunVM3gTMEBP0MLEMJdBUQ9K6dUzeBMwQE/QwsQwl0FRD0rp1TN4EzBAT9DCxDCXQVEPSunVM3gTMEyrzT6oyahw3Nfmdc9km7KIyvqS5L/dYf/N7yL1Ze9c64lXBuI0BgnYD/dV/n5i4CrQQEvVW7FEtgnYCgr3NzF4FWAoLeql2KJbBOQNDXubmLQCsBQW/VLsUSWCcg6Ovc3EWglYCgt2qXYgmsE/DOuHVuKXeNOqH25IfeTqn/Z5P46urPJOr+2xO9bm9URiBNQNDTKE1EoK6AoNftjcoIpAkIehqliQjUFRD0ur1RGYE0AUFPozQRgboCgl63NyojkCYg6GmUJiJQV0DQ6/ZGZQTSBAQ9jdJEBOoKCHrd3qiMQJqAoKdRmohAXQFBr9sblRFIExD0NEoTEagrIOh1e6MyAmkCgp5GaSICdQUEvW5vVEYgTUDQ0yhNRKCugKDX7Y3KCKQJCHoapYkI1BUQ9Lq9URmBNAFBT6M0EYG6AoJetzcqI5AmIOhplCYiUFdA0Ov2RmUE0gQEPY3SRATqCgh63d6ojECagKCnUZqIQF0BQa/bG5URSBPwNdW7lE998pk7MdHnY8OMInBXIPp39eLXnr+1NZgn+tbC5idQQEDQCzRBCQS2FhD0rYXNT6CAgKAXaIISCGwtIOhbC5ufQAEBQS/QBCUQ2FpA0LcWNj+BAgKCXqAJSiCwtYCgby1sfgIFBAS9QBOUQGBrAUHfWtj8BAoICHqBJiiBwNYCgr61sPkJFBAQ9AJNUAKBrQUEfWth8xMoICDoBZqgBAJbCwj61sLmJ1BAQNALNEEJBLYWEPSthc1PoICAd8ad0YQ/f/mZ0Oi/eNy75UJQJwb91/e+ceI36y6/94MfW3fjibue/uvNX/F2YuX1lz3R19u5k0AbAUFv0yqFElgvIOjr7dxJoI2AoLdplUIJrBcQ9PV27iTQRkDQ27RKoQTWCwj6ejt3EmgjIOhtWqVQAusFBH29nTsJtBFwMm6DVkVP0P3lE/+2wer7T/nfP3k9ddH73vdg6nzRk3a/+Y+Pp65baTJP9ErdUAuBjQQEfSNY0xKoJCDolbqhFgIbCQj6RrCmJVBJQNArdUMtBDYSEPSNYE1LoJKAoFfqhloIbCQg6BvBmpZAJQFBr9QNtRDYSKDfy682gohM+9Qnn7kTGTdqzKiTdk9+6O0hW/7dr8be4TekuLuLvvi158vkyxN91F+BdQnsKCDoO2JbisAoAUEfJW9dAjsKCPqO2JYiMEpA0EfJW5fAjgKCviO2pQiMEhD0UfLWJbCjgKDviG0pAqMEBH2UvHUJ7ChQ5uTOjnvefKnqJ+g2B2i6QKWTbNmEnujZouYjUFBA0As2RUkEsgUEPVvUfAQKCgh6waYoiUC2gKBni5qPQEEBQS/YFCURyBYQ9GxR8xEoKCDoBZuiJALZAoKeLWo+AgUFnIwr2JS1JR3tRN7MJ9nW/g2cus8T/ZSM6wQmEhD0iZppKwROCQj6KRnXCUwkIOgTNdNWCJwSEPRTMq4TmEhA0Cdqpq0QOCUg6KdkXCcwkYCgT9RMWyFwSkDQT8m4ToAAAQIECBAgQIAAAQIECBAgQIAAAQIECBAgQIAAAQJHFPg/LyVszQoUSl0AAAAASUVORK5CYII="
        />
      </defs>
    </svg>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="HVE — home">
          <img src="/hve-blocks-sketch.png" alt="" />
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : undefined)}
          >
            Profile
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-contact active" : "nav-contact"
            }
            to="/contact"
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer minimal-footer">
      <div className="footer-stage">
        <svg className="footer-cta-outline" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
          <path d="M22 20C45 14 112 18 174 16L825 16C888 17 942 13 975 21 981 24 978 47 980 76L978 151C977 175 981 195 970 198 920 204 859 198 800 201L190 199C125 198 68 204 27 197 18 195 22 174 20 145L22 76C23 48 18 29 22 20Z" />
          <path d="M26 23C93 19 131 21 188 20L816 20C885 21 925 18 971 24M24 191C89 196 132 194 193 195L805 197C873 195 928 199 973 193" />
        </svg>
        <div className="footer-cta-wrap">
          <h3>Have a product challenge?</h3>
          <a className="button button-amber footer-cta-btn" href="mailto:heyhayssem@gmail.com">
            Get in touch
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>2026 Hayssem Vazquez-Elsayed - Hi from Toronto 🇨🇦</span>
        <div className="footer-socials">
          <a href="https://github.com/cuitlazotlac" target="_blank" rel="noreferrer" aria-label="GitHub">
            <img src="/github-sketch.png" alt="GitHub" />
          </a>
          <a href="https://www.linkedin.com/in/hayssem-elsayed/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <img src="/linkedin-sketch.png" alt="LinkedIn" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }) {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const elements = document.querySelectorAll("main section");
    elements.forEach((element) => element.classList.add("scroll-reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8%" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [location.pathname]);
  return (
    <div className="site-shell">
      <Header />
      <main key={location.pathname} className="page-transition">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function HeroArchitecture() {
  const [activeVector, setActiveVector] = useState(0);

  const vectors = [
    {
      id: "01",
      tag: "COMPUTE & CLOUD",
      title: "Developer Infrastructure & Compute",
      role: "Senior PM @Tenki (Current Focus)",
      status: "PRODUCTION",
      summary:
        "Architecting developer platforms that transform bare-metal compute into secure, scalable sandboxes for AI agents and next-generation AI workloads.",
      specs: [
        { label: "LATENCY TARGET", value: "<15ms P99" },
        { label: "ORCHESTRATION", value: "Distributed Clusters" },
        { label: "SURFACE", value: "CLI & SDKs" },
        { label: "VELOCITY", value: "Continuous Delivery" },
      ],
      nodes: ["ORCHESTRATION", "API GATEWAY", "COMPUTE NODES", "TELEMETRY"],
    },
    {
      id: "02",
      tag: "0 TO 1 HARDENED",
      title: "From 0 to 1 to Hardened Systems",
      role: "Senior PM @Luxor Technology",
      status: "VERIFIED",
      summary:
        "First PM driving core products, including bitcoin mining pool, custom ASIC firmware and enterprise hashrate management.",
      specs: [
        { label: "SYSTEM TYPE", value: "Embedded + Cloud" },
        { label: "SCALE", value: "Global Hashrate" },
        { label: "DEVELOPMENT", value: "0 to 1 Green-field" },
        { label: "SECURITY", value: "Hardened Cryptographic" },
      ],
      nodes: [
        "FIRMWARE",
        "INGESTION BUS",
        "TELEMETRY ENGINE",
        "ENTERPRISE B2B",
      ],
    },
    {
      id: "03",
      tag: "FINTECH & APIS",
      title: "Resilient Platforms & Financial Data",
      role: "Product Manager @ SocGen & BNP",
      status: "VERIFIED",
      summary:
        "Building developer-facing fintech products, internal data workflows, and strictly-typed API ecosystems where high-throughput reliability is mandatory.",
      specs: [
        { label: "INTEGRITY", value: "Audited Financials" },
        { label: "DATA PIPELINE", value: "Event-Driven Streams" },
        { label: "ARCHITECTURE", value: "GraphQL / Rest" },
        { label: "AVAILABILITY", value: "99.999% Uptime" },
      ],
      nodes: [
        "EVENT STREAM",
        "CONTRACT VALIDATOR",
        "CORE LEDGER",
        "AUDIT PIPELINE",
      ],
    },
  ];

  const current = vectors[activeVector];

  return (
    <div className="hero-arch-board">
      <div className="hero-arch-top">
        <div className="arch-top-left">
          <span className="arch-dots">● ● ●</span>
          <span className="arch-system-title">PRODUCT OPERATING MODEL</span>
        </div>
        <div className="arch-top-right">
          <span className="arch-badge">
            <i className="status-dot" /> LIVE PLATFORM TELEMETRY
          </span>
        </div>
      </div>

      <div className="hero-arch-body">
        <div
          className="arch-selector"
          role="tablist"
          aria-label="Architecture Vectors"
        >
          {vectors.map((vec, idx) => (
            <button
              key={vec.id}
              role="tab"
              aria-selected={activeVector === idx}
              className={`arch-tab ${activeVector === idx ? "active" : ""}`}
              onClick={() => setActiveVector(idx)}
              type="button"
            >
              <div className="arch-tab-header">
                <span className="arch-tab-num">{vec.tag}</span>
                <span className="arch-tab-status">{vec.status}</span>
              </div>
              <strong className="arch-tab-title">{vec.title}</strong>
              <small className="arch-tab-role">{vec.role}</small>
            </button>
          ))}
        </div>

        <div className="arch-viewport">
          <div className="viewport-banner">
            <div className="viewport-meta">
              <span className="viewport-vector-id">VECTOR_{current.id}</span>
              <h4>{current.title}</h4>
              <span className="viewport-role-tag">{current.role}</span>
            </div>
            <span className="viewport-status-pill">
              <i className="status-dot" /> {current.status}
            </span>
          </div>

          <p className="viewport-summary">{current.summary}</p>

          <div className="viewport-circuit" aria-hidden="true">
            <svg
              viewBox="0 0 540 80"
              className="circuit-svg"
              preserveAspectRatio="none"
            >
              <path
                d="M40 40 L180 40 L340 40 L480 40"
                className="circuit-wire"
              />
              <line
                x1="40"
                y1="40"
                x2="480"
                y2="40"
                className="circuit-pulse-line"
              />
              <circle cx="40" cy="40" r="4" className="circuit-node" />
              <circle cx="180" cy="40" r="4" className="circuit-node" />
              <circle cx="340" cy="40" r="4" className="circuit-node" />
              <circle cx="480" cy="40" r="4" className="circuit-node" />
              <circle className="path-pulse" r="4">
                <animateMotion
                  dur="3.2s"
                  repeatCount="indefinite"
                  path="M40 40 L180 40 L340 40 L480 40"
                />
              </circle>
            </svg>
            <div className="circuit-labels">
              {current.nodes.map((nodeName, nIdx) => (
                <div className={`circuit-pill pill-${nIdx}`} key={nodeName}>
                  <small>NODE 0{nIdx + 1}</small>
                  <b>{nodeName}</b>
                </div>
              ))}
            </div>
          </div>

          <div className="viewport-specs">
            {current.specs.map((spec) => (
              <div className="spec-card" key={spec.label}>
                <small>{spec.label}</small>
                <strong>{spec.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero page-pad">
      <div className="hero-status-strip">
        <span className="status-item">
          <i className="status-dot" /> ACTIVE ROLE: SENIOR PRODUCT MANAGER
          @TENKI
        </span>
        <span className="status-item">TORONTO, CA [UTC-4]</span>
      </div>

      <div className="hero-grid">
        <div className="hero-heading">
          <h1>
            I build products and the systems behind them.
          </h1>
          <div className="button-row">
            <Link className="button button-ghost" to="/about">
              Check my profile
              <svg className="focus-doodle contact-button-doodle" viewBox="0 0 72 32" aria-hidden="true"><path d="M2 19c18-14 40-15 62-4M50 4l15 11-18 5" /></svg>
            </Link>
          </div>
        </div>
        <div className="hero-copy">
          <img className="hero-sketch" src="/hve-crane-sketch.png" alt="Grue dessinée à la main" />
        </div>
      </div>

    </section>
  );
}

function AnimatedMetric({
  value,
  suffix = "",
  label,
  index,
  tag,
  status,
  detail,
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        const start = performance.now();
        const duration = 1200;
        const delay = index * 120;

        const timer = setTimeout(() => {
          const tick = (now) => {
            const elapsed = now - (start + delay);
            const progress = Math.min(Math.max(elapsed / duration, 0), 1);
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setDisplay(Math.round(value * ease));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }, delay);

        observer.disconnect();
        return () => clearTimeout(timer);
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value, index]);

  return (
    <article
      className={`metric metric-${index}${isVisible ? " is-visible" : ""}`}
      ref={ref}
      style={{ "--card-index": index }}
    >
      <div className="metric-corner" aria-hidden="true" />
      <div className="metric-head">
        <span className="metric-tag">{tag}</span>
        <span className="metric-status">
          <i className="status-dot" />
          {status}
        </span>
      </div>

      <div className="metric-value">
        <strong>{display.toLocaleString()}</strong>
        {suffix && <span className="metric-suffix">{suffix}</span>}
      </div>

      <div className="metric-telemetry" aria-hidden="true">
        {index === 0 && (
          <div className="telemetry-timeline">
            <div className="timeline-blocks">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className={`timeline-segment${isVisible ? " is-filled" : ""}${i === 7 ? " is-current" : ""}`}
                  style={{ "--seg-delay": `${0.12 + i * 0.07}s` }}
                >
                  {i === 7 && <b className="segment-pulse" />}
                </span>
              ))}
            </div>
            <div className="timeline-axis">
              <small>2018</small>
              <span className="axis-line" />
              <small className="axis-now">NOW</small>
            </div>
          </div>
        )}

        {index === 1 && (
          <div className="telemetry-spectrum">
            <div className="spectrum-bars">
              {[42, 68, 55, 90, 72, 85, 60, 95, 78, 100].map((height, i) => (
                <span
                  key={i}
                  className={`spectrum-bar${isVisible ? " is-active" : ""}`}
                  style={{
                    "--bar-height": `${height}%`,
                    "--bar-delay": `${0.1 + i * 0.05}s`,
                  }}
                />
              ))}
            </div>
            <div className="spectrum-baseline" />
          </div>
        )}

        {index === 2 && (
          <div className="telemetry-triad">
            <div className="triad-pills">
              {["PRODUCT", "DATA", "CODE"].map((discipline, i) => (
                <div
                  key={discipline}
                  className={`triad-pill${isVisible ? " is-active" : ""}`}
                  style={{ "--pill-delay": `${0.15 + i * 0.1}s` }}
                >
                  <i className="triad-dot" />
                  <span>{discipline}</span>
                  <small className="triad-signal">ACTIVE</small>
                </div>
              ))}
            </div>
          </div>
        )}

        {index === 3 && (
          <div className="telemetry-coffee">
            <div className="coffee-beaker">
              <div className="coffee-steam-wrap">
                <span className="steam-line s1" />
                <span className="steam-line s2" />
                <span className="steam-line s3" />
              </div>
              <div className="beaker-glass">
                <div
                  className={`beaker-fluid${isVisible ? " is-filled" : ""}`}
                />
                <div className="beaker-ticks">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="beaker-handle" />
            </div>
          </div>
        )}
      </div>

      <div className="metric-bottom">
        <p className="metric-label">{label}</p>
        {detail && <small className="metric-detail">{detail}</small>}
      </div>
    </article>
  );
}

function MetricsSection() {
  const metrics = [
    {
      value: 8,
      suffix: "+",
      tag: "01",
      status: "IN PROGRESS",
      label: "Years building products",
      detail: "2018-2026",
    },
    {
      value: 10,
      suffix: "+",
      tag: "02",
      status: "PRODUCTION",
      label: "Public product builds",
      detail: "LIVE",
    },
    {
      value: 3,
      tag: "03",
      status: "INTERSECTION",
      label: "Core disciplines",
      detail: "PRODUCT-DATA-CODE",
    },
    {
      value: 6918,
      tag: "04",
      status: "FUEL",
      label: "Liters of coffee brewed",
      detail: "ROASTED & BREWED",
    },
  ];
  return (
    <section className="metrics-section">
      <SectionRule label="By the numbers" />
      <div className="section-intro centered narrow">
        <h2>
          Product work,
          <br />
          <em>counted clearly.</em>
        </h2>
        <p>
          A practice grounded in strategy, delivery, technical systems, and
          hands-on experimentation.
        </p>
        <Link className="text-link" to="/about">
          Read the full profile →
        </Link>
      </div>
      <div className="metric-grid">
        {metrics.map((metric, index) => (
          <AnimatedMetric {...metric} index={index} key={metric.label} />
        ))}
      </div>
    </section>
  );
}

function CompanyLogo({ experience }) {
  const defaultImage = experience.defaultImage || "/company-dummy.png";

  return (
    <div className="company-logo" aria-label={`${experience.company} logo`}>
      {defaultImage ? (
        <img className="company-logo-image company-logo-sketch" src={defaultImage} alt="" />
      ) : (
        <span>{experience.logo}</span>
      )}
    </div>
  );
}

function ToolsSection() {
  const tools = [
    {
      name: "React",
      category: "Framework",
      defaultImage: "/REACT-DARK.png",
      hoverImage: "/REACT-HOVER.png",
    },
    {
      name: "SQL",
      category: "Query",
      defaultImage: "/SQL-DARK.png",
      hoverImage: "/SQL-HOVER.png",
    },
    {
      name: "APIs",
      category: "Protocols",
      defaultImage: "/APIS-DARK.png",
      hoverImage: "/APIS-HOVER.png",
    },
    {
      name: "Amplitude",
      category: "Insights",
      defaultImage: "/AMPLITUDE-DARK.png",
      hoverImage: "/AMPLITUDE-HOVER.png",
    },
    {
      name: "PostHog",
      category: "Analytics",
      defaultImage: "/POSTHOG-DARK.png",
      hoverImage: "/POSTHOG-HOVER.png",
    },
    {
      name: "Figma",
      category: "Design",
      defaultImage: "/FIGMA-DARK.png",
      hoverImage: "/FIGMA-HOVER.png",
    },
    {
      name: "Claude",
      category: "AI / LLM",
      defaultImage: "/CLAUDE-DARK.png",
      hoverImage: "/CLAUDE-HOVER.png",
    },
    {
      name: "NotebookLM",
      category: "Research",
      defaultImage: "/NOTEBOOKLM-DARK.png",
      hoverImage: "/NOTEBOOKLM-HOVER.png",
    },
  ];
  return (
    <section className="tools-section">
      <SectionRule label="Working kit" />
      <div className="section-intro">
        <h2>
          Thinking, testing, and shipping <em>through tools.</em>
        </h2>
        <p>
          From rough ideas to prototypes, decisions, and features in production.
        </p>
      </div>
      <div className="tool-grid" aria-label="Tools I work with">
        {tools.map((tool) => (
          <article className="tool-card" key={tool.name}>
            <div className="tool-card-corner" aria-hidden="true" />
            <div className="tool-card-head">
              <span className="tool-category">{tool.category}</span>
              <i className="tool-status-dot" />
            </div>
            <div className="tool-mark">
              <img
                className="tool-image default"
                src={tool.defaultImage}
                alt=""
              />
              <img className="tool-image hover" src={tool.hoverImage} alt="" />
            </div>
            <div className="tool-card-foot">
              <span className="tool-name">{tool.name}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="experience-section minimal-experience">
      <h2 className="experience-section-title">
        Experience
        <svg className="experience-doodle" viewBox="0 0 56 42" aria-hidden="true">
          <path d="M3 25c5-1 6-12 12-13s7 12 13 10 8-13 14-12 6 14 12 12" />
          <path d="M4 28c6-2 7-10 12-10s7 11 12 8 8-12 14-11 7 12 12 10" />
        </svg>
      </h2>
      <div className="experience-rows">
        {experiences.map((experience) => (
          <article className="experience-row" key={experience.company}>
            <div className="experience-row-logo"><CompanyLogo experience={experience} /></div>
            <div className="experience-row-main">
              <div className="experience-row-heading">
                <h2>{experience.company}</h2>
                <span>{experience.role}</span>
                <time>{experience.period}</time>
              </div>
              <p>{experience.copy}</p>
              <div className="experience-row-tags">
                {experience.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const expertiseItems = [
  {
    title: "Product Management",
    description: "6+ years of experience working on high-impact products for users and developers, including web applications, APIs, and SDKs.",
  },
  {
    title: "Interface Design",
    description: "I work with users to gather feedback and shape ideas through sketches, prototypes, and wireframes.",
  },
  {
    title: "Data Analysis",
    description: "I use qualitative and quantitative data to understand problems and guide product decisions.",
  },
];

function ExpertiseSection() {
  return (
    <section className="profile-expertise">
      <h2 className="experience-section-title">
        Expertise
        <svg className="experience-doodle" viewBox="0 0 56 42" aria-hidden="true">
          <path d="M3 25c5-1 6-12 12-13s7 12 13 10 8-13 14-12 6 14 12 12" />
          <path d="M4 28c6-2 7-10 12-10s7 11 12 8 8-12 14-11 7 12 12 10" />
        </svg>
      </h2>
      <div className="profile-expertise-list">
        {expertiseItems.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const profileTools = [
  ["React", "Framework"],
  ["SQL", "Query"],
  ["APIs", "Protocols"],
  ["Amplitude", "Insights"],
  ["PostHog", "Analytics"],
  ["Figma", "Design"],
  ["Claude", "AI / LLM"],
  ["NotebookLM", "Research"],
];

function ProfileToolsSection() {
  return (
    <section className="profile-tools">
      <h2 className="experience-section-title">
        Tools I use
        <svg className="experience-doodle" viewBox="0 0 56 42" aria-hidden="true">
          <path d="M3 25c5-1 6-12 12-13s7 12 13 10 8-13 14-12 6 14 12 12" />
          <path d="M4 28c6-2 7-10 12-10s7 11 12 8 8-12 14-11 7 12 12 10" />
        </svg>
      </h2>
      <div className="profile-tools-list">
        {profileTools.map(([name, category]) => (
          <div key={name}>
            <strong>{name}</strong>
            <span>{category}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceSection />
    </>
  );
}

export function ProfilePage() {
  return (
    <>
      <section className="simple-profile page-pad">
        <img className="profile-portrait" src="/hve-drawing.png" alt="Dessin à la main de Hayssem" />
        <div>
          <h1>A little about me<span className="hand-period">.</span></h1>
          <p>I’m Hayssem, a product manager working across developer infrastructure, fintech, data, and Bitcoin.</p>
          <p>I bring product strategy and a hands-on technical approach to help teams turn complex systems into useful products.</p>
          <Link className="text-link" to="/contact">
            Say hello
            <svg className="focus-doodle contact-button-doodle" viewBox="0 0 72 32" aria-hidden="true"><path d="M2 19c18-14 40-15 62-4M50 4l15 11-18 5" /></svg>
          </Link>
        </div>
      </section>
      <ExpertiseSection />
      <ProfileToolsSection />
      <ExperienceSection />
    </>
  );
}

export function ContactPage() {
  return (
    <section className="simple-contact page-pad">
      <svg className="contact-doodle" viewBox="0 0 100 48" aria-hidden="true">
        <path d="M3 32C23 10 52 7 82 15" />
        <path d="M68 7c5 4 10 6 16 8-4 3-7 7-9 11" />
      </svg>
      <h1>Let’s talk<span className="hand-period">.</span></h1>
      <p>Have a product or technical challenge in mind?</p>
      <div className="simple-contact-links">
        <a href="mailto:heyhayssem@gmail.com">Email <Arrow /></a>
        <a href="https://www.linkedin.com/in/hayssem-elsayed/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
      </div>
    </section>
  );
}
