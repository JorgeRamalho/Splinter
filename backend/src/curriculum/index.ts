import type { GoalId, Track } from "../types.js";
import { enem } from "./enem.js";
import { graduacao } from "./graduacao.js";
import { ingles } from "./ingles.js";
import { matematica } from "./matematica.js";
import { programacao } from "./programacao.js";

export const tracks: Record<GoalId, Track> = {
  programacao,
  enem,
  graduacao,
  ingles,
  matematica,
};

export const goalIds = Object.keys(tracks) as GoalId[];

export function getTrack(goal: GoalId): Track {
  return tracks[goal];
}

export function listTracks() {
  return goalIds.map((id) => {
    const track = tracks[id];
    return {
      id: track.id,
      title: track.title,
      description: track.description,
      audience: track.audience,
      competencies: track.competencies,
    };
  });
}
