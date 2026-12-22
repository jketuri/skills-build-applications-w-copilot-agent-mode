import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type WorkoutSuggestion = { title: string; focus?: string; reason?: string };

async function loadWorkoutSuggestions() {
  const response = await getJson<{ suggestions: WorkoutSuggestion[] }>('/api/workouts/suggestions/mona%40example.com');
  return response.suggestions;
}

export default function Workouts() {
  return <CapabilityCard<WorkoutSuggestion>
    title="Workout suggestions"
    description="Recommend workouts from activity patterns."
    loadItems={loadWorkoutSuggestions}
    emptyText="No workout suggestions available."
    renderItem={(workout) => <><strong>{workout.title}</strong>{workout.focus && ` · ${workout.focus}`}{workout.reason && <p>{workout.reason}</p>}</>}
  />;
}
