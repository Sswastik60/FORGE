/**
 * Forge Exercise Library
 * 
 * Comprehensive exercise database with metadata for form guidance,
 * muscle targeting, and progressive overload tracking.
 * 
 * Categories: push, pull, legs, core, cardio, olympic
 * Equipment: barbell, dumbbell, machine, cable, bodyweight, kettlebell
 * Difficulty: beginner, intermediate, advanced
 */

export const EXERCISE_CATEGORIES = [
  { id: 'push', name: 'Push', icon: 'ArrowUp', color: '#FF6B35' },
  { id: 'pull', name: 'Pull', icon: 'ArrowDown', color: '#34D399' },
  { id: 'legs', name: 'Legs', icon: 'Footprints', color: '#A78BFA' },
  { id: 'core', name: 'Core', icon: 'Target', color: '#FBBF24' },
  { id: 'cardio', name: 'Cardio', icon: 'Heart', color: '#EF4444' },
  { id: 'olympic', name: 'Olympic', icon: 'Trophy', color: '#60A5FA' },
];

export const EQUIPMENT_TYPES = [
  { id: 'barbell', name: 'Barbell' },
  { id: 'dumbbell', name: 'Dumbbell' },
  { id: 'machine', name: 'Machine' },
  { id: 'cable', name: 'Cable' },
  { id: 'bodyweight', name: 'Bodyweight' },
  { id: 'kettlebell', name: 'Kettlebell' },
];

export const MUSCLE_GROUPS = [
  'chest', 'back', 'shoulders', 'biceps', 'triceps',
  'quadriceps', 'hamstrings', 'glutes', 'calves', 'abs',
  'forearms', 'traps', 'lats', 'lower_back',
];

export const EXERCISES = [
  // === PUSH ===
  {
    id: 'bench_press',
    name: 'Bench Press',
    category: 'push',
    equipment: 'barbell',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['triceps', 'shoulders'],
    difficulty: 'beginner',
    instructions: [
      'Lie flat on a bench with feet planted firmly on the floor.',
      'Grip the bar slightly wider than shoulder-width apart.',
      'Lower the bar to your mid-chest with control.',
      'Press the bar back up to full arm extension.',
    ],
    tips: [
      'Keep your shoulder blades retracted throughout the movement.',
      'Drive through your feet for leg drive and stability.',
      'Do not bounce the bar off your chest.',
    ],
    commonMistakes: [
      'Flaring elbows too wide — keep at 45-75 degrees.',
      'Lifting hips off the bench.',
      'Not controlling the descent.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'incline_dumbbell_press',
    name: 'Incline Dumbbell Press',
    category: 'push',
    equipment: 'dumbbell',
    primaryMuscles: ['chest', 'shoulders'],
    secondaryMuscles: ['triceps'],
    difficulty: 'intermediate',
    instructions: [
      'Set bench to 30-45 degree incline.',
      'Hold dumbbells at shoulder height with palms facing forward.',
      'Press dumbbells up and slightly inward.',
      'Lower with control to starting position.',
    ],
    tips: [
      'Keep a slight bend in elbows at the top for tension.',
      'Do not let dumbbells drift too far apart.',
    ],
    commonMistakes: [
      'Pressing too high — targets shoulders instead of upper chest.',
      'Using momentum to lift.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'overhead_press',
    name: 'Overhead Press',
    category: 'push',
    equipment: 'barbell',
    primaryMuscles: ['shoulders'],
    secondaryMuscles: ['triceps', 'traps'],
    difficulty: 'intermediate',
    instructions: [
      'Stand with feet shoulder-width apart, bar at upper chest.',
      'Brace your core and press the bar straight overhead.',
      'Lock out elbows at the top.',
      'Lower with control to starting position.',
    ],
    tips: [
      'Keep the bar path close to your face.',
      'Squeeze glutes and brace abs for stability.',
    ],
    commonMistakes: [
      'Excessive lower back arch — keep ribs down.',
      'Pressing in front of the body instead of overhead.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'dips',
    name: 'Dips',
    category: 'push',
    equipment: 'bodyweight',
    primaryMuscles: ['chest', 'triceps'],
    secondaryMuscles: ['shoulders'],
    difficulty: 'intermediate',
    instructions: [
      'Grip parallel bars and lift yourself up.',
      'Lean slightly forward for chest emphasis.',
      'Lower until upper arms are parallel to the floor.',
      'Press back up to full extension.',
    ],
    tips: [
      'Keep elbows tucked, not flared.',
      'Add weight with a dip belt when bodyweight becomes easy.',
    ],
    commonMistakes: [
      'Going too deep and risking shoulder impingement.',
      'Shrugging shoulders toward ears.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'tricep_pushdown',
    name: 'Tricep Pushdown',
    category: 'push',
    equipment: 'cable',
    primaryMuscles: ['triceps'],
    secondaryMuscles: [],
    difficulty: 'beginner',
    instructions: [
      'Stand facing cable machine with straight bar attachment.',
      'Keep elbows pinned to your sides.',
      'Push the bar down until arms are fully extended.',
      'Return with control to starting position.',
    ],
    tips: [
      'Do not let elbows drift forward.',
      'Squeeze triceps at the bottom of each rep.',
    ],
    commonMistakes: [
      'Using momentum and swinging.',
      'Not fully extending arms at the bottom.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: false,
  },

  // === PULL ===
  {
    id: 'deadlift',
    name: 'Deadlift',
    category: 'pull',
    equipment: 'barbell',
    primaryMuscles: ['back', 'hamstrings', 'glutes'],
    secondaryMuscles: ['traps', 'forearms', 'quadriceps'],
    difficulty: 'intermediate',
    instructions: [
      'Stand with feet hip-width apart, bar over mid-foot.',
      'Grip the bar just outside your legs.',
      'Brace your core, keep a neutral spine.',
      'Drive through heels and extend hips forward.',
      'Stand tall with shoulders back, then lower with control.',
    ],
    tips: [
      'Think "push the floor away" rather than pulling the bar up.',
      'Keep the bar close to your shins and thighs.',
      'Do not hyperextend at the top.',
    ],
    commonMistakes: [
      'Rounding the lower back — this is dangerous.',
      'Starting with hips too low or too high.',
      'Bending arms before legs during the descent.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'pull_up',
    name: 'Pull-Up',
    category: 'pull',
    equipment: 'bodyweight',
    primaryMuscles: ['lats', 'biceps'],
    secondaryMuscles: ['forearms', 'traps'],
    difficulty: 'intermediate',
    instructions: [
      'Hang from a pull-up bar with palms facing away.',
      'Initiate the pull by driving elbows down and back.',
      'Pull until chin clears the bar.',
      'Lower with control to full arm extension.',
    ],
    tips: [
      'Imagine pulling your elbows into your back pockets.',
      'Do not swing or use momentum (kipping).',
    ],
    commonMistakes: [
      'Not going through full range of motion.',
      'Shrugging shoulders at the top.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'barbell_row',
    name: 'Barbell Row',
    category: 'pull',
    equipment: 'barbell',
    primaryMuscles: ['lats', 'traps'],
    secondaryMuscles: ['biceps', 'forearms', 'lower_back'],
    difficulty: 'intermediate',
    instructions: [
      'Bend at hips until torso is nearly parallel to floor.',
      'Grip bar with palms facing down, slightly wider than shoulders.',
      'Pull bar to lower chest/upper abdomen.',
      'Lower with control, maintaining hip hinge.',
    ],
    tips: [
      'Keep your spine neutral throughout.',
      'Pull with your back, not your arms.',
    ],
    commonMistakes: [
      'Standing too upright — reduces back engagement.',
      'Using momentum to jerk the weight up.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'lat_pulldown',
    name: 'Lat Pulldown',
    category: 'pull',
    equipment: 'machine',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['biceps', 'forearms'],
    difficulty: 'beginner',
    instructions: [
      'Sit at lat pulldown machine with thighs secured.',
      'Grip bar wider than shoulder-width, palms facing away.',
      'Pull bar down to upper chest, squeezing lats.',
      'Return with control, feeling the stretch at the top.',
    ],
    tips: [
      'Lean back slightly (10-15 degrees) for better lat engagement.',
      'Do not use momentum — control the weight.',
    ],
    commonMistakes: [
      'Pulling behind the neck — unnecessary shoulder stress.',
      'Using body momentum to pull the weight down.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'face_pull',
    name: 'Face Pull',
    category: 'pull',
    equipment: 'cable',
    primaryMuscles: ['shoulders', 'traps'],
    secondaryMuscles: ['triceps'],
    difficulty: 'beginner',
    instructions: [
      'Set cable at face height with rope attachment.',
      'Pull rope toward your face, separating the ends.',
      'Squeeze rear delts at the peak contraction.',
      'Return with control.',
    ],
    tips: [
      'This is a light weight, high rep exercise for shoulder health.',
      'Focus on external rotation at the end of the movement.',
    ],
    commonMistakes: [
      'Using too much weight and losing form.',
      'Not separating the rope ends at the face.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: false,
  },

  // === LEGS ===
  {
    id: 'squat',
    name: 'Barbell Squat',
    category: 'legs',
    equipment: 'barbell',
    primaryMuscles: ['quadriceps', 'glutes'],
    secondaryMuscles: ['hamstrings', 'calves', 'lower_back'],
    difficulty: 'intermediate',
    instructions: [
      'Place bar on upper back/traps, feet shoulder-width apart.',
      'Brace core, break at hips and knees simultaneously.',
      'Descend until thighs are at least parallel to floor.',
      'Drive through heels to stand back up.',
    ],
    tips: [
      'Keep chest up and core braced throughout.',
      'Knees should track over toes, not cave inward.',
      'Breathe in on the way down, hold at bottom, exhale on way up.',
    ],
    commonMistakes: [
      'Knees caving inward — push them out.',
      'Rising onto toes — stay on full foot.',
      'Not reaching adequate depth.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'romanian_deadlift',
    name: 'Romanian Deadlift',
    category: 'legs',
    equipment: 'barbell',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'traps'],
    difficulty: 'intermediate',
    instructions: [
      'Stand with feet hip-width, bar at hip level.',
      'Push hips back while keeping legs relatively straight.',
      'Lower bar along thighs until you feel a hamstring stretch.',
      'Drive hips forward to return to standing.',
    ],
    tips: [
      'Keep the bar close to your body throughout.',
      'Do not round your lower back.',
      'Feel the stretch in hamstrings, not lower back.',
    ],
    commonMistakes: [
      'Bending knees too much — this becomes a squat.',
      'Rounding the lower back.',
      'Not hinging at the hips enough.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'leg_press',
    name: 'Leg Press',
    category: 'legs',
    equipment: 'machine',
    primaryMuscles: ['quadriceps', 'glutes'],
    secondaryMuscles: ['hamstrings', 'calves'],
    difficulty: 'beginner',
    instructions: [
      'Sit in leg press machine with back flat against pad.',
      'Place feet shoulder-width on platform.',
      'Lower platform by bending knees toward chest.',
      'Press back up without locking knees.',
    ],
    tips: [
      'Do not let lower back round off the pad.',
      'Foot placement changes muscle emphasis — higher = more glutes/hams.',
    ],
    commonMistakes: [
      'Lowering too far and rounding lower back.',
      'Locking knees at the top.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'bulgarian_split_squat',
    name: 'Bulgarian Split Squat',
    category: 'legs',
    equipment: 'dumbbell',
    primaryMuscles: ['quadriceps', 'glutes'],
    secondaryMuscles: ['hamstrings', 'calves'],
    difficulty: 'intermediate',
    instructions: [
      'Stand 2-3 feet in front of a bench.',
      'Place one foot behind you on the bench.',
      'Lower into a lunge until front thigh is parallel.',
      'Drive through front heel to stand.',
    ],
    tips: [
      'Keep torso upright — do not lean forward excessively.',
      'Front knee should track over toes.',
    ],
    commonMistakes: [
      'Standing too close or too far from the bench.',
      'Letting front knee cave inward.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'calf_raise',
    name: 'Standing Calf Raise',
    category: 'legs',
    equipment: 'machine',
    primaryMuscles: ['calves'],
    secondaryMuscles: [],
    difficulty: 'beginner',
    instructions: [
      'Stand on calf raise machine with balls of feet on platform.',
      'Lower heels below platform level to stretch calves.',
      'Rise up onto toes as high as possible.',
      'Hold the contraction briefly, then lower.',
    ],
    tips: [
      'Use a full range of motion — stretch at bottom, squeeze at top.',
      'Do not bounce — control the movement.',
    ],
    commonMistakes: [
      'Partial range of motion.',
      'Bouncing at the bottom for momentum.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: false,
  },

  // === CORE ===
  {
    id: 'plank',
    name: 'Plank',
    category: 'core',
    equipment: 'bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['lower_back', 'shoulders'],
    difficulty: 'beginner',
    instructions: [
      'Start in push-up position on forearms.',
      'Keep body in a straight line from head to heels.',
      'Brace core and hold position.',
      'Breathe normally throughout.',
    ],
    tips: [
      'Do not let hips sag or pike up.',
      'Squeeze glutes for additional stability.',
    ],
    commonMistakes: [
      'Holding breath.',
      'Letting hips sag toward the floor.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'hanging_leg_raise',
    name: 'Hanging Leg Raise',
    category: 'core',
    equipment: 'bodyweight',
    primaryMuscles: ['abs'],
    secondaryMuscles: ['forearms', 'hip_flexors'],
    difficulty: 'advanced',
    instructions: [
      'Hang from pull-up bar with straight arms.',
      'Keep legs together, raise them to at least 90 degrees.',
      'Lower with control — do not swing.',
    ],
    tips: [
      'Initiate the movement by tilting pelvis posteriorly.',
      'Bend knees slightly if straight legs are too difficult.',
    ],
    commonMistakes: [
      'Swinging for momentum.',
      'Not raising legs high enough.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'russian_twist',
    name: 'Russian Twist',
    category: 'core',
    equipment: 'dumbbell',
    primaryMuscles: ['abs', 'obliques'],
    secondaryMuscles: ['lower_back'],
    difficulty: 'intermediate',
    instructions: [
      'Sit on floor, lean back slightly, feet off ground.',
      'Hold weight with both hands at chest.',
      'Rotate torso side to side, touching weight to floor.',
    ],
    tips: [
      'Rotate through the torso, not just moving arms.',
      'Keep core engaged throughout.',
    ],
    commonMistakes: [
      'Rounding the lower back.',
      'Moving only arms without torso rotation.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: false,
  },

  // === CARDIO ===
  {
    id: 'treadmill_run',
    name: 'Treadmill Run',
    category: 'cardio',
    equipment: 'machine',
    primaryMuscles: ['quadriceps', 'calves'],
    secondaryMuscles: ['hamstrings', 'glutes'],
    difficulty: 'beginner',
    instructions: [
      'Set treadmill to desired speed and incline.',
      'Start with a warm-up walk, then increase to running pace.',
      'Maintain upright posture with slight forward lean.',
      'Land midfoot, not on your heels.',
    ],
    tips: [
      'Start slow and build up speed gradually.',
      'Use arm swing for momentum and balance.',
    ],
    commonMistakes: [
      'Holding onto the handrails.',
      'Overstriding — keep steps under your center of mass.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
  {
    id: 'rowing_machine',
    name: 'Rowing Machine',
    category: 'cardio',
    equipment: 'machine',
    primaryMuscles: ['back', 'quadriceps'],
    secondaryMuscles: ['biceps', 'calves', 'glutes'],
    difficulty: 'beginner',
    instructions: [
      'Sit on rower, strap feet in, grip handle.',
      'Drive with legs first, then lean back, then pull with arms.',
      'Reverse the sequence to return to start.',
    ],
    tips: [
      '60% legs, 30% back, 10% arms — legs do most work.',
      'Keep back straight, do not round.',
    ],
    commonMistakes: [
      'Pulling with arms first — legs should initiate.',
      'Rounding the back during the drive.',
    ],
    videoUrl: null,
    imageUrl: null,
    isCompound: true,
  },
];

/**
 * Get exercises by category
 */
export const getExercisesByCategory = (categoryId) => {
  return EXERCISES.filter((ex) => ex.category === categoryId);
};

/**
 * Get exercise by ID
 */
export const getExerciseById = (exerciseId) => {
  return EXERCISES.find((ex) => ex.id === exerciseId);
};

/**
 * Search exercises by name
 */
export const searchExercises = (query) => {
  const lowerQuery = query.toLowerCase();
  return EXERCISES.filter(
    (ex) =>
      ex.name.toLowerCase().includes(lowerQuery) ||
      ex.primaryMuscles.some((m) => m.toLowerCase().includes(lowerQuery)) ||
      ex.equipment.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Get exercises by muscle group
 */
export const getExercisesByMuscle = (muscle) => {
  return EXERCISES.filter(
    (ex) =>
      ex.primaryMuscles.includes(muscle) || ex.secondaryMuscles.includes(muscle)
  );
};
