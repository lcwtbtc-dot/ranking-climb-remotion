import React from "react";
import { Composition } from "remotion";
import { RankingClimb } from "./components/RankingClimb";
import {
  defaultRankingClimbProps,
  rankingClimbSchema,
} from "./data/leaderboard";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RankingClimb"
      component={RankingClimb}
      durationInFrames={240}
      fps={30}
      width={1080}
      height={1920}
      schema={rankingClimbSchema}
      defaultProps={defaultRankingClimbProps}
    />
  );
};
