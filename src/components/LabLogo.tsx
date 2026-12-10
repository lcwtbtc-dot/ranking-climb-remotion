import React from "react";
import type { LabLogoId } from "../data/leaderboard";

interface LabLogoProps {
  logo: LabLogoId;
  size?: number;
}

export const LabLogo: React.FC<LabLogoProps> = ({ logo, size = 22 }) => {
  switch (logo) {
    case "anthropic":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
            fontWeight="800"
            fontSize="11"
            letterSpacing="-0.5"
            fill="#1f1f1d"
          >
            AI
          </text>
        </svg>
      );

    case "alibaba":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          {/* 4-point Qwen / Alibaba blue star-petal mark */}
          <path
            d="M12 3.2C12.7 7.6 13.8 9.2 15.2 10.6C16.6 11.4 18.4 11.7 20.8 12C18.4 12.3 16.6 12.6 15.2 13.4C13.8 14.8 12.7 16.4 12 20.8C11.3 16.4 10.2 14.8 8.8 13.4C7.4 12.6 5.6 12.3 3.2 12C5.6 11.7 7.4 11.4 8.8 10.6C10.2 9.2 11.3 7.6 12 3.2Z"
            fill="#2563eb"
          />
          <circle cx="12" cy="12" r="2.2" fill="#f0fdf4" />
        </svg>
      );

    case "meta":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M6.4 15.6C4.8 15.6 4 14.2 4 12.6C4 10.4 5.4 8.4 7.2 8.4C8.8 8.4 10.1 9.9 12 12.6C13.9 9.9 15.2 8.4 16.8 8.4C18.6 8.4 20 10.4 20 12.6C20 14.2 19.2 15.6 17.6 15.6C16.1 15.6 14.9 14.2 12.9 11.4L12 10.2L11.1 11.4C9.1 14.2 7.9 15.6 6.4 15.6Z"
            stroke="#2563eb"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "google":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M19.2 12.2C19.2 11.5 19.1 10.9 19 10.3H12.2V13.7H16.1C15.9 14.7 15.3 15.6 14.4 16.2V18.4H17.1C18.5 17 19.2 14.8 19.2 12.2Z"
            fill="#3b82f6"
          />
          <path
            d="M12.2 19.4C14.2 19.4 15.9 18.7 17.1 17.6L14.4 15.6C13.7 16.1 13 16.3 12.2 16.3C10.3 16.3 8.7 15 8.1 13.3H5.3V15.5C6.6 17.9 9.2 19.4 12.2 19.4Z"
            fill="#2563eb"
          />
          <path
            d="M8.1 13.3C7.9 12.8 7.8 12.4 7.8 11.9C7.8 11.4 7.9 11 8.1 10.5V8.3H5.3C4.7 9.4 4.4 10.6 4.4 11.9C4.4 13.2 4.7 14.4 5.3 15.5L8.1 13.3Z"
            fill="#60a5fa"
          />
          <path
            d="M12.2 7.5C13.3 7.5 14.2 7.9 15 8.6L17.2 6.4C15.9 5.2 14.2 4.4 12.2 4.4C9.2 4.4 6.6 6 5.3 8.3L8.1 10.5C8.7 8.8 10.3 7.5 12.2 7.5Z"
            fill="#1d4ed8"
          />
        </svg>
      );

    case "moonshot":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <text
            x="12"
            y="17.5"
            textAnchor="middle"
            fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
            fontWeight="900"
            fontSize="16"
            fill="#18181b"
          >
            K
          </text>
        </svg>
      );

    case "openai":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="6.2"
            stroke="#3f3f46"
            strokeWidth="1.9"
            strokeDasharray="4.5 1.8"
          />
          <circle
            cx="12"
            cy="12"
            r="3.2"
            stroke="#52525b"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "spacexai":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M6.5 14.5C9.2 13.6 12.5 13.2 17.5 15.5"
            stroke="#27272a"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M8.5 10.5L15.5 16.5"
            stroke="#27272a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "zai":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <text
            x="12"
            y="17.5"
            textAnchor="middle"
            fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
            fontWeight="900"
            fontSize="16"
            fill="#18181b"
          >
            Z
          </text>
        </svg>
      );

    case "baidu":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect
            x="12"
            y="5.5"
            width="9.2"
            height="9.2"
            rx="2"
            transform="rotate(45 12 5.5)"
            stroke="#60a5fa"
            strokeWidth="2"
          />
        </svg>
      );

    case "xiaomi":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
            fontWeight="800"
            fontSize="11.5"
            fill="#27272a"
          >
            mi
          </text>
        </svg>
      );

    case "deepseek":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="7.2"
            stroke="#3b82f6"
            strokeWidth="1.7"
            fill="#eff6ff"
          />
          <path
            d="M5.4 13.2C7.8 11.4 11.2 11.8 13.6 12.6C15.8 13.3 17.4 12.6 18.8 11.5C18.5 15.6 15.5 18.8 12 18.8C8.5 18.8 5.8 16.4 5.4 13.2Z"
            fill="#3b82f6"
          />
        </svg>
      );
  }
};
