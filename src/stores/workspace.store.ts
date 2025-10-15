import { create } from "zustand";

type Team = {
  name: string;
  domain: string;
};

type TeamStore = {
  activeTeam: Team | null;
  setActiveTeam: (team: Team) => void;
};

export const useTeamStore = create<TeamStore>((set) => ({
  activeTeam: null,
  setActiveTeam: (team) => set({ activeTeam: team }),
}));
