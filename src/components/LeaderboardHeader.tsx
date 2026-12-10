import React from "react";

interface LeaderboardHeaderProps {
  title: string;
  dateLabel: string;
  votesLabel: string;
  labsLabel: string;
  navBlurPx: number;
  heroBlurPx: number;
  filterBlurPx: number;
  tableHeaderBlurPx: number;
}

const SANS =
  '-apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif';
const SERIF = 'Georgia, "Times New Roman", Times, serif';

export const LeaderboardHeader: React.FC<LeaderboardHeaderProps> = ({
  title,
  dateLabel,
  votesLabel,
  labsLabel,
  navBlurPx,
  heroBlurPx,
  filterBlurPx,
  tableHeaderBlurPx,
}) => {
  return (
    <>
      {/* Top Navigation Bar */}
      <div
        style={{
          height: 58,
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #ecebe6",
          fontFamily: SANS,
          filter: navBlurPx > 0.05 ? `blur(${navBlurPx.toFixed(2)}px)` : undefined,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 14,
            fontWeight: 500,
            color: "#333330",
          }}
        >
          <span style={{ fontSize: 16, opacity: 0.85 }}>⌘</span>
          <span>Overview</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 14,
            color: "#3d3d39",
          }}
        >
          <span style={{ padding: "6px 12px" }}>Agent</span>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 7,
              backgroundColor: "#eae9e3",
              color: "#1f1f1d",
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            Chat
            <span style={{ fontSize: 10, opacity: 0.65 }}>⌄</span>
          </span>
          <span
            style={{
              padding: "6px 12px",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            Code <span style={{ fontSize: 10, opacity: 0.6 }}>⌄</span>
          </span>
          <span
            style={{
              padding: "6px 12px",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            Image <span style={{ fontSize: 10, opacity: 0.6 }}>⌄</span>
          </span>
          <span
            style={{
              padding: "6px 12px",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            Video <span style={{ fontSize: 10, opacity: 0.6 }}>⌄</span>
          </span>
        </div>

        <div
          style={{
            backgroundColor: "#1d1d1b",
            color: "#ffffff",
            fontSize: 13.5,
            fontWeight: 500,
            padding: "9px 16px",
            borderRadius: 7,
            letterSpacing: "0.01em",
          }}
        >
          Start Voting
        </div>
      </div>

      {/* Hero Title + Subtitle + Stats */}
      <div
        style={{
          padding: "30px 26px 24px",
          fontFamily: SANS,
          filter:
            heroBlurPx > 0.05 ? `blur(${heroBlurPx.toFixed(2)}px)` : undefined,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              fontFamily: SERIF,
              fontSize: 34,
              fontWeight: 400,
              color: "#1f1f1d",
              letterSpacing: "-0.01em",
              lineHeight: 1.1,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              backgroundColor: "#eae9e3",
              borderRadius: 8,
              padding: "6px 12px",
              fontSize: 13.5,
              fontWeight: 500,
              color: "#3f3f3a",
            }}
          >
            <span style={{ fontSize: 14 }}>🏆</span>
            <span>Overall</span>
          </div>
        </div>

        <div
          style={{
            fontSize: 13.5,
            color: "#555550",
            lineHeight: 1.5,
            marginBottom: 16,
          }}
        >
          View overall rankings across various AI models in text-to-text tasks
          across math, coding, creative writing, and other open-ended domains.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 12.5,
            color: "#6b6a64",
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ opacity: 0.7 }}>◔</span>
            {dateLabel}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ opacity: 0.7 }}>☑</span>
            {votesLabel}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ opacity: 0.7 }}>△</span>
            {labsLabel}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ opacity: 0.7 }}>⚡</span>1 AutoEval
          </span>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div
        style={{
          height: 54,
          padding: "0 26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #f0efe9",
          fontFamily: SANS,
          filter:
            filterBlurPx > 0.05
              ? `blur(${filterBlurPx.toFixed(2)}px)`
              : undefined,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13.5,
            fontWeight: 500,
            color: "#333330",
          }}
        >
          <span style={{ fontSize: 15, opacity: 0.8 }}>⌘</span>
          <span>Show Filters</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 13,
            color: "#4a4a45",
          }}
        >
          <span style={{ padding: "5px 10px" }}>Models</span>
          <span
            style={{
              padding: "5px 12px",
              borderRadius: 6,
              backgroundColor: "#eae9e3",
              color: "#1f1f1d",
              fontWeight: 500,
            }}
          >
            Labs
          </span>
          <span
            style={{
              width: 1,
              height: 16,
              backgroundColor: "#d9d8d2",
              margin: "0 4px",
            }}
          />
          <span style={{ opacity: 0.65, fontSize: 14 }}>↗</span>
          <span style={{ opacity: 0.85, fontSize: 14 }}>⊞</span>
        </div>
      </div>

      {/* Table Column Header */}
      <div
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          borderTop: "1px solid #ecebe6",
          borderBottom: "1px solid #ecebe6",
          fontFamily: SANS,
          fontSize: 14.5,
          fontWeight: 600,
          color: "#222220",
          filter:
            tableHeaderBlurPx > 0.05
              ? `blur(${tableHeaderBlurPx.toFixed(2)}px)`
              : undefined,
        }}
      >
        <div
          style={{
            width: 152,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <span>Lab Rank</span>
          <span style={{ fontSize: 12, opacity: 0.55 }}>↕</span>
        </div>

        <div
          style={{
            width: 372,
            paddingLeft: 16,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span>Lab</span>
          <span style={{ fontSize: 12, opacity: 0.55 }}>↕</span>
        </div>

        <div
          style={{
            width: 240,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span>Model Score</span>
          <span style={{ fontSize: 13, opacity: 0.6 }}>ⓘ</span>
          <span style={{ fontSize: 12, opacity: 0.7 }}>↓</span>
        </div>

        <div
          style={{
            width: 152,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <span>Model Rank</span>
          <span style={{ fontSize: 12, opacity: 0.55 }}>↕</span>
        </div>

        <div
          style={{
            width: 164,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <span>Rank Spread</span>
          <span style={{ fontSize: 13, opacity: 0.6 }}>ⓘ</span>
        </div>
      </div>
    </>
  );
};
