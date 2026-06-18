import React from 'react';
import "./StatCard.css";

const parseTimeToTs = (timeStr) => {
  if (!timeStr || typeof timeStr !== "string") return null;

  const parts = timeStr.split(" ");
  if (parts.length !== 2) return null;

  const [time, modifier] = parts;
  let [hours, minutes] = time.split(":").map(Number);

  if (isNaN(hours) || isNaN(minutes)) return null;

  if (modifier === "PM" && hours !== 12) hours += 12;
  if (modifier === "AM" && hours === 12) hours = 0;

  const now = new Date();
  const date = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hours,
    minutes
  );

  return Math.floor(date.getTime() / 1000);
};

const SunriseImage = ({ size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      borderRadius: "6px",
      boxShadow: "0 0 0 1px rgba(255,255,255,0.2)"
    }}
  >
    <rect width="36" height="36" fill="url(#sunriseGrad)" />
    <circle cx="18" cy="24" r="6" fill="#fde047" />
    <path d="M0 24H36V36H0V24Z" fill="url(#groundGrad)" />

    <defs>
      <linearGradient
        id="sunriseGrad"
        x1="18"
        y1="0"
        x2="18"
        y2="36"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#60a5fa" />
        <stop offset="1" stopColor="#fca5a5" />
      </linearGradient>

      <linearGradient
        id="groundGrad"
        x1="18"
        y1="24"
        x2="18"
        y2="36"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#8b5cf6" stopOpacity="0.6" />
        <stop offset="1" stopColor="#1e1b4b" stopOpacity="0.9" />
      </linearGradient>
    </defs>
  </svg>
);

const SunsetImage = ({ size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      borderRadius: "6px",
      boxShadow: "0 0 0 1px rgba(255,255,255,0.2)"
    }}
  >
    <rect width="36" height="36" fill="url(#sunsetGrad)" />
    <circle cx="18" cy="24" r="6" fill="#facc15" />

    <path d="M0 24H36V36H0V24Z" fill="url(#cityGrad)" />

    <rect x="6" y="16" width="4" height="8" fill="#4c1d95" />
    <rect x="12" y="12" width="5" height="12" fill="#312e81" />
    <rect x="20" y="18" width="4" height="6" fill="#4c1d95" />
    <rect x="26" y="14" width="5" height="10" fill="#312e81" />

    <defs>
      <linearGradient
        id="sunsetGrad"
        x1="18"
        y1="0"
        x2="18"
        y2="36"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#ea580c" />
        <stop offset="1" stopColor="#9f1239" />
      </linearGradient>

      <linearGradient
        id="cityGrad"
        x1="18"
        y1="24"
        x2="18"
        y2="36"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#4c1d95" stopOpacity="0.8" />
        <stop offset="1" stopColor="#0f172a" stopOpacity="1" />
      </linearGradient>
    </defs>
  </svg>
);



export default function StatCard({
  sunrise,
  sunset,
  sunriseTs,
  sunsetTs,
  sunriseOffset = "-",
  sunsetOffset = "-"
}) {

const sunriseTsSafe =
  typeof sunriseTs === "number" ? sunriseTs : parseTimeToTs(sunrise);

const sunsetTsSafe =
  typeof sunsetTs === "number" ? sunsetTs : parseTimeToTs(sunset);
 
 const calculateSunPosition = (sunriseTs, sunsetTs) => {
    const now = Math.floor(Date.now() / 1000);

    // ❗ safe guard (prevents NaN crash)
    if (
      typeof sunriseTs !== "number" || typeof sunsetTs !== "number" ||  isNaN(sunriseTs) ||
      isNaN(sunsetTs) ||
      sunsetTs <= sunriseTs
    ) {
      return { x: 20, y: 80 };
    }

    if (now <= sunriseTs) {
      return { x: 20, y: 80 };
    }

    if (now >= sunsetTs) {
      return { x: 260, y: 80 };
    }

    const progress = (now - sunriseTs) / (sunsetTs - sunriseTs);

    const x = 20 + progress * 240;

    // smoother arc (UI unchanged, only math improved stability)
    const y = 80 - Math.sin(progress * Math.PI) * 60;

    return { x, y };
  };

  const { x: sunX, y: sunY } = calculateSunPosition(
    sunriseTsSafe,
    sunsetTsSafe
  );

  console.log("INPUT CHECK:", {
  sunrise,
  sunset,
  sunriseTs,
  sunsetTs,
  sunriseTsSafe,
  sunsetTsSafe
});

  return (
    <div
      className="card"
      style={{
        width: "333px",
        height: "265px",
        boxSizing: "border-box",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
      }}
    >

      <div
        className="card-title"
        style={{
          fontSize: "15px",
          color: "#aaa",
          fontWeight: "500",
          marginTop: "4px",
          paddingTop: "10px"
        }}
      >
        Sunrise and sunset
      </div>

      {/* Arc Section */}
      <div
        style={{
          position: "relative",
          flex: 1,
          minHeight: "55px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end"
        }}
      >
        <svg
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%"
          }}
          viewBox="0 10 280 90"
          preserveAspectRatio="none"
        >
          <path
            d="M 20 80 Q 140 -20 260 80"
            fill="none"
            stroke="#4a4a4c"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          <circle
            cx={sunX}
            cy={sunY}
            r="6"
            fill="#facc15"
            filter="url(#glow)"
          />

          <path
            d={`M ${sunX} ${sunY} L ${sunX - 15} 100 L ${sunX + 15} 100 Z`}
            fill="url(#beamGrad)"
            opacity="0.4"
          />

          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="4"
                floodColor="#facc15"
                floodOpacity="0.8"
              />
            </filter>

            <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "auto",
            padding: "0 10px",
            zIndex: 1
          }}
        >
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "12px",
            color: "#98989d",
            fontWeight: "500"
          }}>
            <SunriseImage size={14} />
            {sunrise || "-"}
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "12px",
            color: "#98989d",
            fontWeight: "500"
          }}>
            <SunsetImage size={14} />
            {sunset || "-"}
          </div>
        </div>
      </div>

      <div style={{
        height: "1px",
        backgroundColor: "#333336",
        margin: "10px 0"
      }} />

      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "8px"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <SunriseImage size={32} />
          <span style={{ fontSize: "15px", fontWeight: "500" }}>
            Sunrise
          </span>
        </div>

        <div style={{ textAlign: "right", lineHeight: "1.2" }}>
          <div className="card-value" style={{ fontSize: "18px" }}>
            {sunrise || "-"}
          </div>

          <div style={{ fontSize: "11px", color: "#98989d" }}>
            {sunriseOffset}
          </div>
        </div>
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <SunsetImage size={32} />
          <span style={{ fontSize: "15px", fontWeight: "500" }}>
            Sunset
          </span>
        </div>

        <div style={{ textAlign: "right", lineHeight: "1.2" }}>
          <div className="card-value" style={{ fontSize: "18px" }}>
            {sunset || "-"}
          </div>

          <div style={{ fontSize: "11px", color: "#98989d" }}>
            {sunsetOffset}
          </div>
        </div>
      </div>
    </div>
  );


}

// import { Sunrise, Sunset } from "lucide-react";

// export default function StatCard({ sunrise, sunset }) {

//   const formatTime = (timestamp) => {
//     if (!timestamp) return "--";

//     const date = new Date(Number(timestamp) * 1000);

//     if (isNaN(date.getTime())) return "--";

//     return date.toLocaleTimeString("en-IN", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });
//   };
// console.log("STATCARD:", sunrise, sunset);
//   return (
//     <div
//       style={{
//         background: "#1a1a1a",
//         borderRadius: "20px",
//         padding: "20px",
//         color: "white",
//       }}
//     >

//       <h3>Sunrise & Sunset</h3>

//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//         }}
//       >
//         <div>
//           <Sunrise size={32} />
//           <p>Sunrise</p>
//           <h2>{formatTime(sunrise)}</h2>
//         </div>

//         <div>
//           <Sunset size={32} />
//           <p>Sunset</p>
//           <h2>{formatTime(sunset)}</h2>
//         </div>
//       </div>
//     </div>
//   );
// }