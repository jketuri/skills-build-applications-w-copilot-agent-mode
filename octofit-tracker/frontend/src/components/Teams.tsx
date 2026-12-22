import { CapabilityCard } from './CapabilityCard.js';

type Team = { name: string; mascot?: string; members?: unknown[] };

export default function Teams() {
  return <CapabilityCard<Team>
    title="Teams"
    description="Manage teams and members."
    endpoint="/api/teams"
    dataKey="teams"
    emptyText="No teams yet."
    renderItem={(team) => <><strong>{team.name}</strong>{team.mascot && ` · ${team.mascot}`} · {team.members?.length ?? 0} members</>}
  />;
}
