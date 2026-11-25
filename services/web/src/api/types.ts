import type { Lang } from "../lib/i18n";

export type Sex = "m" | "f";
export type Goal = "lose" | "maintain" | "gain";

export interface Macros {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface MealItem extends Macros {
  id: number;
  name: string;
  grams: number;
}

export type MealSource = "photo" | "text" | "manual" | "voice" | "barcode" | "recipe" | "ai";

export interface Meal {
  id: number;
  day: string;
  created_at: string;
  source: MealSource;
  title: string;
  scale: number;
  items: MealItem[];
  totals: Macros;
  photo_url: string | null;
  question: MealQuestion | null;
}

export interface MealQuestion {
  text: string;
  options: string[];
}

export interface ManualMealInput {
  title: string;
  grams: number;
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
  barcode?: string;
}

export interface Product extends Macros {
  name: string;
  serving_g: number | null;
}

export interface Barcode {
  code: string;
  product: Product | null;
}

export interface MealHistoryItem {
  meal_id: number;
  title: string;
  source: MealSource;
  times: number;
  last_eaten: string;
  totals: Macros;
}

export interface WorkoutSet {
  id: number;
  workout_id: number;
  exercise_id: number;
  exercise: string;
  day: string;
  weight_kg: number;
  reps: number | null;
  duration_s: number | null;
}

export interface Day {
  day: string;
  eaten: Macros;
  target: Macros | null;
  target_source: "formula" | "adaptive" | null;
  adaptive_paused: boolean;
  steps: number;
  water_ml: number;
  water_target_ml: number | null;
  activity_kcal: number;
  weight_kg: number | null;
  meals: Meal[];
  sets: WorkoutSet[];
}

export interface Me {
  id: number;
  username: string | null;
  first_name: string | null;
  profile_complete: boolean;
  sex: Sex | null;
  age: number | null;
  height_cm: number | null;
  goal: Goal | null;
  weight_kg: number | null;
  timezone: string;
  language: Lang | null;
  trial_ends_at: string;
  subscription_until: string | null;
  has_access: boolean;
  status: AccessStatus;
  access_until: string;
  is_admin: boolean;
  activity_adjust: boolean;
  adaptive_target: boolean;
  remind_meals: boolean;
  remind_weight: boolean;
  photo_eval_consent: boolean;
  photo_storage: boolean;
  adaptive: Adaptive | null;
  base_target: Macros | null;
  features: Record<FeatureKey, boolean>;
  tour_seen: string[];
  analyses_left: number | null;
  free_history_days: number;
}

export interface Adaptive {
  ready: boolean;
  logged_days: number;
  weigh_ins: number;
  span_days: number;
  need_logged_days: number;
  need_weigh_ins: number;
  need_span_days: number;
  window_days: number;
  tdee: number | null;
  formula_tdee: number;
}

export type Settings = Partial<
  Pick<
    Me,
    "activity_adjust" | "adaptive_target" | "remind_meals" | "remind_weight" | "photo_eval_consent"
  >
>;

export type AccessStatus = "trial" | "active" | "lifetime" | "expired";

export interface Referral {
  link: string | null;
  invited: number;
  paid: number;
  days: number;
  trial_days: number;
  reward_days: number;
}

export interface ProfileInput {
  sex: Sex;
  age: number;
  height_cm: number;
  weight_kg: number;
  goal: Goal;
  timezone?: string;
}

export interface StatsDay {
  day: string;
  eaten: Macros;
  steps: number;
  water_ml: number;
  sets: number;
}

export interface Stats {
  days: StatsDay[];
  target: Macros | null;
  water_target_ml: number | null;
  limited: boolean;
}

export interface WeightPoint {
  day: string;
  weight_kg: number;
}

export type MuscleGroup =
  | "delts"
  | "chest"
  | "arms"
  | "abs"
  | "back"
  | "legs"
  | "glutes"
  | "calves"
  | "cardio";

export interface CatalogItem {
  id: string;
  name: string;
  group: MuscleGroup;
  primary: string[];
  equipment: string;
  cardio: boolean;
  images: number;
}

export interface CatalogDetail extends CatalogItem {
  name_en: string;
  secondary: string[];
  instructions: string[];
  level: string;
  mechanic: string | null;
  force: string | null;
  exercise_id: number | null;
}

export interface Exercise {
  id: number;
  name: string;
  catalog_id: string | null;
  group: MuscleGroup | null;
  cardio: boolean;
  primary: string[];
  secondary: string[];
  sets: number;
  last_day: string | null;
}

export type ExerciseRef = { exercise_id: number } | { catalog_id: string };

export interface SetValues {
  weight_kg: number;
  reps: number | null;
  duration_s: number | null;
}

export interface WorkoutExercise {
  exercise: Exercise;
  planned_sets: number;
  sets: WorkoutSet[];
  previous: SetValues[];
  previous_day: string | null;
  records: ("e1rm" | "weight" | "reps")[];
}

export interface WorkoutCompare {
  id: number;
  day: string;
  started_at: string;
  finished_at: string | null;
  sets: number;
  volume_kg: number;
}

export interface Workout {
  id: number;
  day: string;
  started_at: string;
  finished_at: string | null;
  title: string | null;
  exercises: WorkoutExercise[];
  sets: number;
  volume_kg: number;
  muscles: Record<string, number>;
  compare: WorkoutCompare | null;
}

export interface WorkoutSummary {
  id: number;
  day: string;
  started_at: string;
  finished_at: string | null;
  title: string | null;
  exercises: number;
  sets: number;
  volume_kg: number;
  names: string[];
}

export interface Template {
  id: number;
  name: string;
  items: { exercise: Exercise; sets: number }[];
}

export interface TemplateInput {
  name: string;
  items?: (ExerciseRef & { sets: number })[];
  workout_id?: number;
}

export interface ProgressPoint {
  workout_id: number;
  day: string;
  top_weight_kg: number;
  top_reps: number | null;
  e1rm: number;
  sets: number;
  reps: number;
  volume_kg: number;
  duration_s: number;
  items: SetValues[];
}

export interface Progress {
  exercise: Exercise;
  points: ProgressPoint[];
  records: { e1rm: number; weight_kg: number; reps: number; volume_kg: number; duration_s: number };
}

export interface Analytics {
  weeks: { start: string; workouts: number; sets: number; volume_kg: number; cardio_min: number }[];
  streak_weeks: number;
  total_workouts: number;
  muscles_week: Record<string, number>;
  muscles_month: Record<string, number>;
  groups_month: Record<string, number>;
  top: { exercise: Exercise; sets: number; best_e1rm: number }[];
}

export interface Count {
  key: string;
  count: number;
}

export interface SourceCount extends Count {
  paid: number;
}

export interface DayPoint {
  day: string;
  new_users: number;
  active_users: number;
  analyses: number;
  errors: number;
  cost_usd: number;
}

export interface Dashboard {
  users_total: number;
  new_today: number;
  new_7d: number;
  new_30d: number;
  dau: number;
  wau: number;
  mau: number;
  statuses: Record<AccessStatus, number>;
  blocked: number;
  bot_blocked: number;
  funnel: Count[];
  cost_today: number;
  cost_month: number;
  cost_forecast: number;
  avg_cost: number | null;
  requests_24h: number;
  error_rate_24h: number | null;
  no_food_rate_24h: number | null;
  latency_p50_ms: number | null;
  latency_p95_ms: number | null;
  referred_users: number;
  referral_rewards: number;
  promo_redemptions_30d: number;
  sources: SourceCount[];
  series: DayPoint[];
}

export interface UserBrief {
  id: number;
  username: string | null;
  first_name: string | null;
}

export interface UserRow extends UserBrief {
  created_at: string;
  last_seen_at: string | null;
  status: AccessStatus;
  access_until: string;
  analyses: number;
  cost_usd: number;
  is_admin: boolean;
  is_blocked: boolean;
  bot_blocked: boolean;
}

export interface UserPage {
  items: UserRow[];
  total: number;
}

export type UserFilter = "all" | "trial" | "active" | "expired" | "blocked" | "inactive" | "admins";
export type UserSort = "created_at" | "last_seen_at" | "analyses" | "cost" | "access_until";

export interface ActivityDay {
  day: string;
  meals: number;
  sets: number;
  steps: number;
  analyses: number;
}

export interface LlmCall {
  created_at: string;
  kind: string;
  model: string;
  ok: boolean;
  no_food: boolean;
  cost_usd: number | null;
  latency_ms: number;
}

export interface AdminAction {
  id: number;
  created_at: string;
  action: string;
  admin: UserBrief | null;
  target: UserBrief | null;
  target_user_id: number | null;
  details: Record<string, unknown> | null;
}

export interface UserDetail extends UserRow {
  source: string | null;
  timezone: string;
  sex: Sex | null;
  age: number | null;
  height_cm: number | null;
  goal: Goal | null;
  weight_kg: number | null;
  trial_ends_at: string;
  subscription_until: string | null;
  lifetime_access: boolean;
  daily_limit: number | null;
  llm_errors: number;
  llm_requests: number;
  referred_by: UserBrief | null;
  invited: number;
  invited_paid: number;
  referral_days: number;
  activity: ActivityDay[];
  redemptions: { code: string; days: number; created_at: string }[];
  actions: AdminAction[];
}

export interface UserPatch {
  is_blocked?: boolean;
  is_admin?: boolean;
  lifetime_access?: boolean;
  daily_limit?: number | null;
}

export interface Promo {
  id: number;
  code: string;
  days: number;
  max_activations: number | null;
  activations: number;
  expires_at: string | null;
  new_users_only: boolean;
  active: boolean;
  note: string | null;
  created_at: string;
  retained: number;
  link: string | null;
}

export interface PromoInput {
  code?: string;
  days: number;
  max_activations?: number | null;
  expires_at?: string | null;
  new_users_only: boolean;
  note?: string;
}

export type Segment = "all" | "trial" | "active" | "expired" | "inactive";

export interface Broadcast {
  id: number;
  created_at: string;
  text: string;
  segment: Segment;
  status: "draft" | "sending" | "done" | "cancelled";
  total: number;
  sent: number;
  failed: number;
  blocked: number;
  started_at: string | null;
  finished_at: string | null;
}

export interface Referrer extends UserBrief {
  invited: number;
  paid: number;
  days: number;
}

export interface SupportMessage {
  id: number;
  created_at: string;
  from_admin: boolean;
  text: string;
}

export interface Plan {
  provider: "stars" | "tribute";
  code: string;
  days: number;
  link: string | null;
  web_link: string | null;
  amount: number | null;
  currency: string | null;
}

export type FeatureKey =
  | "photo"
  | "text"
  | "voice"
  | "barcode"
  | "reminders"
  | "payments"
  | "widgets"
  | "assistant";

export interface FeatureFlag {
  key: FeatureKey;
  enabled: boolean;
}

export type CheckStatus = "ok" | "warn" | "fail" | "off";

export interface HealthCheck {
  key: string;
  status: CheckStatus;
  detail: string | null;
  latency_ms: number | null;
}

export interface Health {
  checked_at: string;
  checks: HealthCheck[];
}

export interface AppError {
  fingerprint: string;
  source: "api" | "bot" | "web";
  message: string;
  detail: string | null;
  path: string | null;
  user_id: number | null;
  count: number;
  first_seen: string;
  last_seen: string;
}

export interface Prefs {
  new_users: boolean;
  payments: boolean;
  errors: boolean;
  daily: boolean;
  recipes: boolean;
}

export type RecipeStatus = "private" | "pending" | "public" | "rejected";
export type RecipeScope = "catalog" | "mine" | "favorites";
export type RecipeFilter = "protein" | "light" | "fits";

export interface RecipeItem {
  name: string;
  grams: number;
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface RecipeStep {
  text: string;
  photo: string | null;
  photo_url: string | null;
}

export interface RecipeCard {
  id: number;
  title: string;
  status: RecipeStatus;
  portions: number;
  per_portion: Macros;
  photo_url: string | null;
  author_name: string | null;
  is_mine: boolean;
  is_favorite: boolean;
  favorites: number;
  rating: number | null;
  ratings: number;
  cooked: number;
}

export interface Recipe extends RecipeCard {
  cooked_grams: number | null;
  raw_grams: number;
  totals: Macros;
  items: RecipeItem[];
  steps: RecipeStep[];
  photo: string | null;
  reject_reason: string | null;
  forked_from: { id: number; title: string } | null;
  my_rating: number | null;
  can_rate: boolean;
  created_at: string;
}

export interface AdminRecipe extends Recipe {
  owner_id: number;
  owner_name: string | null;
  warnings: string[];
}

export interface RecipeInput {
  title: string;
  portions: number;
  cooked_grams: number | null;
  items: RecipeItem[];
  steps: { text: string; photo: string | null }[];
  photo: string | null;
}

export interface RecipeDiaryInput {
  mode: "portions" | "grams";
  portions?: number;
  grams?: number;
  cooked_grams?: number;
  items: number[];
}

export type PhotoMode = "menu" | "fridge";

export interface Dish extends Macros {
  name: string;
  grams: number;
  tag: "fits" | "balanced" | "both";
  note: string;
}

export interface AiMessageData {
  photo?: PhotoMode;
  mode?: PhotoMode;
  dishes?: Dish[];
  logged?: number[];
}

export interface AiMessage {
  id: number;
  role: "user" | "assistant";
  text: string;
  data: AiMessageData | null;
  created_at: string;
}

export interface AiChat {
  id: number;
  kind: "chat" | "review";
  title: string;
  updated_at: string;
}

export interface AiChatDetail extends AiChat {
  messages: AiMessage[];
}

export interface AiChatList {
  chats: AiChat[];
  messages_left: number | null;
  daily_messages: number | null;
  has_access: boolean;
}

export interface AiReply {
  chat: AiChatDetail;
  messages_left: number | null;
}

export interface RecipeSuggestion extends RecipeCard {
  covers: Partial<Record<"protein" | "fat" | "carbs", number>>;
}

export interface Page<T> {
  items: T[];
  total: number;
}
