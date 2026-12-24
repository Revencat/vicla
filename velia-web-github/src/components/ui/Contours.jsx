import { useInViewport } from '../../hooks/useInViewport.js'

/**
 * Líneas de contorno orgánicas (topografía / trazada de circuito).
 * Decoración vectorial original, sin imágenes externas. Se tiñe con `currentColor`.
 * Con `animated`, la deriva se pausa automáticamente cuando el SVG sale del viewport.
 */
export default function Contours({ className = '', animated = false, strokeWidth = 1.2 }) {
  const [ref, inView] = useInViewport({ enabled: animated })

  return (
    <svg
      ref={ref}
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={`contours pointer-events-none ${animated ? 'contours--drift' : ''} ${
        animated && !inView ? 'contours--paused' : ''
      } ${className}`}
    >
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        {/* Curvas principales */}
        <path d="M-60 240 C 140 100 330 110 440 220 C 550 330 520 470 680 500 C 840 530 930 380 1040 330 C 1160 276 1320 340 1500 240" />
        <path d="M-60 300 C 140 160 310 170 410 270 C 520 380 500 510 680 560 C 860 610 960 450 1080 400 C 1200 350 1360 410 1520 320" />
        <path d="M-60 360 C 130 230 290 230 380 320 C 490 430 480 550 680 620 C 880 690 990 520 1120 470 C 1240 424 1380 480 1520 400" />
        <path d="M-60 760 C 120 700 280 720 420 780 C 560 840 720 830 860 750 C 1000 670 1180 640 1300 700 C 1400 750 1460 820 1520 800" />
        <path d="M-60 840 C 130 780 300 800 450 860 C 560 906 720 900 840 850 C 940 808 1040 812 1140 862 C 1240 912 1380 890 1500 840" />
        <path d="M520 -40 C 600 80 720 120 800 60 C 880 0 980 20 1040 -40" />
        <path d="M480 940 C 600 810 760 770 880 825 C 980 870 1080 840 1160 760 C 1220 700 1340 680 1500 720" />

        {/* Islas topográficas: esquina superior derecha */}
        <path d="M1040 -40 C 1180 -90 1350 -10 1390 120 C 1430 250 1330 380 1180 390 C 1030 400 930 290 950 160 C 962 78 980 10 1040 -40 Z" />
        <path d="M1070 20 C 1170 -10 1300 40 1330 140 C 1360 240 1280 330 1170 340 C 1060 350 990 270 1005 170 C 1014 100 1020 50 1070 20 Z" />
        <path d="M1100 80 C 1165 65 1245 95 1265 160 C 1285 225 1230 280 1160 285 C 1090 290 1045 240 1055 175 C 1061 130 1060 100 1100 80 Z" />

        {/* Islas topográficas: esquina inferior izquierda */}
        <path d="M-80 620 C 40 540 190 580 250 690 C 310 800 250 930 120 970 C -10 1010 -130 920 -120 800 C -114 730 -120 660 -80 620 Z" />
        <path d="M-40 670 C 50 612 160 640 206 724 C 252 808 206 902 110 932 C 14 962 -76 892 -70 802 C -66 750 -68 702 -40 670 Z" />
        <path d="M0 720 C 56 688 120 706 146 756 C 172 806 144 862 88 880 C 32 898 -22 856 -18 804 C -15 772 -18 740 0 720 Z" />
      </g>
    </svg>
  )
}
