// ===============================
// EXERCISE DATA
// ===============================

const exercises = [
  // =========================
  // CHEST
  // =========================

  {
    id: 1,
    name: "Dumbbell Chest Press",
    category: "Chest",
    equipment: "Dumbbells + Bench",
    target: "Chest, Triceps, Front Delts",
    difficulty: "Beginner",
    video: "mTaiQemkEpU",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your feet firmly on the floor.",
      "Keep your wrists straight.",
      "Lower the dumbbells under control.",
      "Press the dumbbells upward without bouncing.",
    ],
    mistakes: [
      "Using too much weight.",
      "Flaring the elbows excessively.",
      "Dropping the dumbbells too quickly.",
    ],
  },

  {
    id: 2,
    name: "Incline Dumbbell Press",
    category: "Chest",
    equipment: "Dumbbells + Incline Bench",
    target: "Upper Chest, Triceps, Front Delts",
    difficulty: "Beginner",
    video: "8fXfwG4ftaQ",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Set the bench to a moderate incline.",
      "Keep your back against the bench.",
      "Lower the dumbbells with control.",
      "Press upward without locking out aggressively.",
    ],
    mistakes: [
      "Using an excessively steep bench.",
      "Using momentum.",
      "Dropping the elbows too far below the body.",
    ],
  },

  {
    id: 3,
    name: "Pec Deck / Chest Fly",
    category: "Chest",
    equipment: "Pec Deck Machine",
    target: "Chest",
    difficulty: "Beginner",
    video: "a9vQ_hwIksU",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep your back against the pad.",
      "Keep a slight bend in your elbows.",
      "Bring the handles together under control.",
      "Return slowly.",
    ],
    mistakes: [
      "Using momentum.",
      "Using excessive weight.",
      "Overstretching the shoulders.",
    ],
  },

  {
    id: 4,
    name: "Dumbbell Chest Fly",
    category: "Chest",
    equipment: "Dumbbells + Bench",
    target: "Chest",
    difficulty: "Intermediate",
    video: "rk8YayRoTRQ",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep a slight bend in your elbows.",
      "Lower the dumbbells slowly.",
      "Bring the dumbbells together using your chest.",
    ],
    mistakes: [
      "Using too much weight.",
      "Turning the exercise into a press.",
      "Overstretching the shoulders.",
    ],
  },

  {
    id: 5,
    name: "Cable Chest Fly",
    category: "Chest",
    equipment: "Cable Machine",
    target: "Chest",
    difficulty: "Beginner",
    video: "I-Ue34qLxc4",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep your chest up.",
      "Maintain a slight bend in the elbows.",
      "Bring your hands together under control.",
    ],
    mistakes: [
      "Using momentum.",
      "Using excessive weight.",
      "Shrugging the shoulders.",
    ],
  },

  {
    id: 6,
    name: "Dumbbell Pullover",
    category: "Chest",
    equipment: "Dumbbell + Bench",
    target: "Chest, Lats",
    difficulty: "Intermediate",
    video: "Datv2L6t3-4",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your body stable on the bench.",
      "Hold the dumbbell securely.",
      "Move slowly through the range of motion.",
    ],
    mistakes: [
      "Using excessive weight.",
      "Moving too quickly.",
      "Forcing the shoulder into an uncomfortable range.",
    ],
  },

  // =========================
  // BACK
  // =========================

  {
    id: 7,
    name: "Lat Pulldown",
    category: "Back",
    equipment: "Cable Machine",
    target: "Lats, Upper Back, Biceps",
    difficulty: "Beginner",
    video: "bNmvKpJSWKM",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your chest up.",
      "Pull the bar toward your upper chest.",
      "Keep the movement controlled.",
      "Avoid swinging your body.",
    ],
    mistakes: [
      "Pulling the bar behind the neck.",
      "Using momentum.",
      "Pulling with only the arms.",
    ],
  },

  {
    id: 8,
    name: "Chest-Supported Dumbbell Row",
    category: "Back",
    equipment: "Dumbbells + Incline Bench",
    target: "Upper Back, Lats, Rear Delts",
    difficulty: "Beginner",
    video: "2ByilQ4NaAs",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your chest supported.",
      "Pull the dumbbells toward your body.",
      "Squeeze your shoulder blades.",
      "Lower the dumbbells slowly.",
    ],
    mistakes: [
      "Lifting with momentum.",
      "Shrugging the shoulders.",
      "Using excessive weight.",
    ],
  },

  {
    id: 9,
    name: "Seated Cable Row",
    category: "Back",
    equipment: "Cable Machine",
    target: "Lats, Rhomboids, Upper Back",
    difficulty: "Beginner",
    video: "qD1WZ5pSuvk",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your back neutral.",
      "Pull the handle toward your torso.",
      "Keep your shoulders down.",
      "Return the handle slowly.",
    ],
    mistakes: [
      "Rounding the lower back.",
      "Using body momentum.",
      "Pulling only with the arms.",
    ],
  },

  {
    id: 10,
    name: "Single-Arm Dumbbell Row",
    category: "Back",
    equipment: "Dumbbell + Bench",
    target: "Lats, Upper Back, Biceps",
    difficulty: "Beginner",
    video: "yHqqGd0tXcw",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your back neutral.",
      "Pull the dumbbell toward your hip.",
      "Keep your shoulder controlled.",
      "Lower the weight slowly.",
    ],
    mistakes: [
      "Twisting the torso.",
      "Using momentum.",
      "Shrugging the shoulder.",
    ],
  },

  {
    id: 11,
    name: "Pull-Up / Assisted Pull-Up",
    category: "Back",
    equipment: "Pull-Up Bar",
    target: "Lats, Upper Back, Biceps",
    difficulty: "Intermediate",
    video: "eDP_OOhMTZ4",
    sets: 3,
    reps: "As many as controlled",
    rest: 120,
    formTips: [
      "Start from a controlled hanging position.",
      "Pull your chest toward the bar.",
      "Keep your body controlled.",
      "Lower yourself slowly.",
    ],
    mistakes: [
      "Swinging excessively.",
      "Using momentum.",
      "Dropping from the top.",
    ],
  },

  // =========================
  // SHOULDERS
  // =========================

  {
    id: 12,
    name: "Dumbbell Lateral Raise",
    category: "Shoulders",
    equipment: "Dumbbells",
    target: "Lateral Delts",
    difficulty: "Beginner",
    video: "Kl3LEzQ5Zqs",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep a slight bend in your elbows.",
      "Raise the dumbbells under control.",
      "Stop around shoulder height.",
    ],
    mistakes: [
      "Swinging the dumbbells.",
      "Using excessive weight.",
      "Shrugging the shoulders.",
    ],
  },

  {
    id: 13,
    name: "Dumbbell Shoulder Press",
    category: "Shoulders",
    equipment: "Dumbbells + Bench",
    target: "Shoulders, Triceps",
    difficulty: "Beginner",
    video: "k6tzKisR3NY",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your back supported.",
      "Keep wrists straight.",
      "Press the dumbbells overhead under control.",
    ],
    mistakes: [
      "Arching the lower back excessively.",
      "Using momentum.",
      "Using too much weight.",
    ],
  },

  {
    id: 14,
    name: "Dumbbell Shrugs",
    category: "Shoulders",
    equipment: "Dumbbells",
    target: "Trapezius",
    difficulty: "Beginner",
    video: "rFsSeClGnNA",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Stand tall.",
      "Keep your arms relaxed.",
      "Raise your shoulders upward.",
      "Lower slowly.",
    ],
    mistakes: [
      "Rolling the shoulders.",
      "Using momentum.",
      "Using excessive weight.",
    ],
  },

  {
    id: 15,
    name: "Rear Delt Fly",
    category: "Shoulders",
    equipment: "Dumbbells / Machine",
    target: "Rear Delts, Upper Back",
    difficulty: "Beginner",
    video: "LsT-bR_zxLo",
    variations: [
      {
        name: "Dumbbell Rear Delt Fly",
        video: "LsT-bR_zxLo",
      },
      {
        name: "Machine Rear Delt Fly",
        video: "7tgx6QHB0-A",
      },
    ],
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep the movement controlled.",
      "Focus on moving through the rear shoulder.",
      "Avoid using momentum.",
    ],
    mistakes: [
      "Using excessive weight.",
      "Shrugging the shoulders.",
      "Swinging the arms.",
    ],
  },

  {
    id: 16,
    name: "Face Pull",
    category: "Shoulders",
    equipment: "Cable Machine",
    target: "Rear Delts, Upper Back",
    difficulty: "Beginner",
    video: "IeOqdw9WI90",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Pull the rope toward your face.",
      "Keep your elbows high.",
      "Control the return.",
    ],
    mistakes: [
      "Using too much weight.",
      "Pulling too low.",
      "Using body momentum.",
    ],
  },

  {
    id: 17,
    name: "Cable Lateral Raise",
    category: "Shoulders",
    equipment: "Cable Machine",
    target: "Lateral Delts",
    difficulty: "Beginner",
    video: "9ilIKuy6B0g",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep the movement controlled.",
      "Raise the arm toward shoulder height.",
      "Keep the shoulder relaxed.",
    ],
    mistakes: ["Swinging the arm.", "Using excessive weight.", "Shrugging."],
  },

  {
    id: 18,
    name: "Front Dumbbell Raise",
    category: "Shoulders",
    equipment: "Dumbbells",
    target: "Front Delts",
    difficulty: "Beginner",
    video: "h9xfpTrAvkE",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep your torso stable.",
      "Raise the dumbbells under control.",
      "Stop around shoulder height.",
    ],
    mistakes: [
      "Swinging the weights.",
      "Using excessive weight.",
      "Leaning backward.",
    ],
  },

  // =========================
  // BICEPS
  // =========================

  {
    id: 19,
    name: "Dumbbell Biceps Curl",
    category: "Biceps",
    equipment: "Dumbbells",
    target: "Biceps",
    difficulty: "Beginner",
    video: "MKWBV29S6c0",
    sets: 3,
    reps: "8-12",
    rest: 60,
    formTips: [
      "Keep your elbows close to your body.",
      "Curl under control.",
      "Lower the dumbbells slowly.",
    ],
    mistakes: [
      "Swinging the body.",
      "Moving the elbows forward.",
      "Using excessive weight.",
    ],
  },

  {
    id: 20,
    name: "Hammer Curl",
    category: "Biceps",
    equipment: "Dumbbells",
    target: "Biceps, Brachialis, Forearms",
    difficulty: "Beginner",
    video: "lmIo_gVE8T4",
    sets: 3,
    reps: "8-12",
    rest: 60,
    formTips: [
      "Keep palms facing each other.",
      "Keep elbows close to the body.",
      "Control both directions.",
    ],
    mistakes: [
      "Swinging the dumbbells.",
      "Moving the elbows.",
      "Using excessive weight.",
    ],
  },

  {
    id: 21,
    name: "Cable Biceps Curl",
    category: "Biceps",
    equipment: "Cable Machine",
    target: "Biceps",
    difficulty: "Beginner",
    video: "CrbTqNOlFgE",
    sets: 3,
    reps: "8-12",
    rest: 60,
    formTips: [
      "Keep your elbows stable.",
      "Curl the handle under control.",
      "Fully control the return.",
    ],
    mistakes: [
      "Using momentum.",
      "Moving the elbows.",
      "Using excessive weight.",
    ],
  },

  {
    id: 22,
    name: "Preacher Curl",
    category: "Biceps",
    equipment: "Preacher Bench / Machine",
    target: "Biceps",
    difficulty: "Beginner",
    video: "7ixqAPO6JvU",
    sets: 3,
    reps: "8-12",
    rest: 60,
    formTips: [
      "Keep your upper arms against the pad.",
      "Curl smoothly.",
      "Lower the weight under control.",
    ],
    mistakes: [
      "Using excessive weight.",
      "Lifting the upper arm off the pad.",
      "Dropping the weight quickly.",
    ],
  },

  {
    id: 23,
    name: "Concentration Curl",
    category: "Biceps",
    equipment: "Dumbbell",
    target: "Biceps",
    difficulty: "Beginner",
    video: "EjUnEEfTSEY",
    sets: 3,
    reps: "8-12",
    rest: 60,
    formTips: [
      "Keep the upper arm stable.",
      "Curl slowly.",
      "Squeeze the biceps at the top.",
    ],
    mistakes: [
      "Using momentum.",
      "Moving the upper arm.",
      "Using excessive weight.",
    ],
  },

  // =========================
  // TRICEPS
  // =========================

  {
    id: 24,
    name: "Bar Triceps Pushdown",
    category: "Triceps",
    equipment: "Cable Machine + Bar",
    target: "Triceps",
    difficulty: "Beginner",
    video: "1FjkhpZsaxc",
    sets: 3,
    reps: "8-12",
    rest: 60,
    formTips: [
      "Keep your elbows close to your body.",
      "Push the bar downward.",
      "Control the return.",
    ],
    mistakes: [
      "Moving the elbows excessively.",
      "Using body momentum.",
      "Using excessive weight.",
    ],
  },

  {
    id: 25,
    name: "Overhead Triceps Extension",
    category: "Triceps",
    equipment: "Dumbbell / Cable",
    target: "Triceps",
    difficulty: "Beginner",
    video: "b_r_LW4HEcM",
    sets: 3,
    reps: "8-12",
    rest: 60,
    formTips: [
      "Keep your elbows controlled.",
      "Lower the weight behind your head.",
      "Extend the elbows smoothly.",
    ],
    mistakes: [
      "Flaring the elbows excessively.",
      "Using too much weight.",
      "Arching the back.",
    ],
  },

  {
    id: 26,
    name: "Triceps Dips",
    category: "Triceps",
    equipment: "Dip Bars",
    target: "Triceps, Chest",
    difficulty: "Intermediate",
    video: "4ua3MzaU0QU",
    sets: 3,
    reps: "6-12",
    rest: 90,
    formTips: [
      "Keep your body controlled.",
      "Bend your elbows to lower yourself.",
      "Press back up smoothly.",
    ],
    mistakes: [
      "Dropping too quickly.",
      "Using excessive range of motion.",
      "Swinging the body.",
    ],
  },

  {
    id: 27,
    name: "Single-Arm Cable Triceps Pushdown",
    category: "Triceps",
    equipment: "Cable Machine",
    target: "Triceps",
    difficulty: "Beginner",
    video: "9Ark9S11uXw",
    sets: 3,
    reps: "8-12",
    rest: 60,
    formTips: [
      "Keep your elbow stable.",
      "Extend the arm under control.",
      "Return slowly.",
    ],
    mistakes: ["Rotating the torso.", "Using momentum.", "Moving the elbow."],
  },

  {
    id: 28,
    name: "Skull Crusher",
    category: "Triceps",
    equipment: "Barbell / Dumbbells + Bench",
    target: "Triceps",
    difficulty: "Intermediate",
    video: "K3mFeNz4e3w",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your upper arms stable.",
      "Lower the weight toward your forehead or slightly behind it.",
      "Extend the elbows smoothly.",
    ],
    mistakes: [
      "Flaring the elbows.",
      "Using excessive weight.",
      "Moving the upper arms.",
    ],
  },

  // =========================
  // LEGS
  // =========================

  {
    id: 29,
    name: "Barbell Squat",
    category: "Legs",
    equipment: "Barbell + Rack",
    target: "Quads, Glutes, Hamstrings",
    difficulty: "Intermediate",
    video: "dW3zj79xfrc",
    sets: 3,
    reps: "6-10",
    rest: 120,
    formTips: [
      "Keep your feet stable.",
      "Brace your core.",
      "Keep your knees tracking over your feet.",
      "Control the descent.",
    ],
    mistakes: [
      "Rounding the lower back.",
      "Knees collapsing inward.",
      "Using excessive weight.",
    ],
  },

  {
    id: 30,
    name: "Bodyweight Squat",
    category: "Legs",
    equipment: "None",
    target: "Quads, Glutes",
    difficulty: "Beginner",
    video: "T6id8FuUcao",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep your chest controlled.",
      "Push through your feet.",
      "Keep your knees tracking with your toes.",
    ],
    mistakes: [
      "Knees collapsing inward.",
      "Lifting the heels.",
      "Rushing the movement.",
    ],
  },

  {
    id: 31,
    name: "Leg Press",
    category: "Legs",
    equipment: "Leg Press Machine",
    target: "Quads, Glutes, Hamstrings",
    difficulty: "Beginner",
    video: "EotSw18oR9w",
    variations: [
      {
        name: "Normal Stance",
      },
      {
        name: "Wide Stance",
      },
      {
        name: "Narrow Stance",
      },
      {
        name: "High Foot Placement",
      },
      {
        name: "Low Foot Placement",
      },
    ],
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your back against the pad.",
      "Keep your feet stable.",
      "Lower the platform under control.",
      "Do not lock your knees aggressively.",
    ],
    mistakes: [
      "Lifting the hips from the pad.",
      "Using excessive weight.",
      "Locking the knees forcefully.",
    ],
  },

  {
    id: 32,
    name: "Leg Extension",
    category: "Legs",
    equipment: "Leg Extension Machine",
    target: "Quadriceps",
    difficulty: "Beginner",
    video: "uM86QE59Tgc",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Align your knee with the machine pivot.",
      "Place the roller against the lower shin.",
      "Extend the knees under control.",
      "Lower slowly.",
    ],
    mistakes: [
      "Using excessive weight.",
      "Jerking the machine.",
      "Placing the pad directly against the knee.",
    ],
  },

  {
    id: 33,
    name: "Leg Curl",
    category: "Legs",
    equipment: "Leg Curl Machine",
    target: "Hamstrings",
    difficulty: "Beginner",
    video: "_lgE0gPvbik",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep your body firmly positioned.",
      "Curl the legs smoothly.",
      "Control the return.",
    ],
    mistakes: [
      "Using momentum.",
      "Using excessive weight.",
      "Lifting the hips from the pad.",
    ],
  },

  {
    id: 34,
    name: "Lunges",
    category: "Legs",
    equipment: "Bodyweight / Dumbbells",
    target: "Quads, Glutes, Hamstrings",
    difficulty: "Beginner",
    video: "mJilHWIBWO8",
    sets: 3,
    reps: "8-12 each leg",
    rest: 90,
    formTips: [
      "Take a controlled step forward.",
      "Keep your torso stable.",
      "Push through the front foot.",
    ],
    mistakes: [
      "Taking an unstable step.",
      "Letting the knee collapse inward.",
      "Using momentum.",
    ],
  },

  {
    id: 35,
    name: "Calf Raise",
    category: "Legs",
    equipment: "Machine / Bodyweight",
    target: "Calves",
    difficulty: "Beginner",
    video: "wdOkFomQNp8",
    sets: 3,
    reps: "12-20",
    rest: 60,
    formTips: [
      "Use a full comfortable range of motion.",
      "Pause briefly at the top.",
      "Lower your heels slowly.",
    ],
    mistakes: [
      "Bouncing.",
      "Using momentum.",
      "Using a very short range of motion.",
    ],
  },

  {
    id: 36,
    name: "Leg Press Calf Raise",
    category: "Legs",
    equipment: "Leg Press Machine",
    target: "Calves",
    difficulty: "Intermediate",
    video: "-pktcXXJo7A",
    sets: 3,
    reps: "12-20",
    rest: 60,
    formTips: [
      "Keep the balls of your feet on the platform.",
      "Move through your ankles.",
      "Control the downward movement.",
    ],
    mistakes: [
      "Bouncing the weight.",
      "Using excessive weight.",
      "Moving the knees instead of the ankles.",
    ],
  },

  {
    id: 37,
    name: "Dumbbell Seated Calf Raise",
    category: "Legs",
    equipment: "Dumbbell + Bench",
    target: "Soleus, Calves",
    difficulty: "Beginner",
    video: "ar8nav0jGoE",
    sets: 3,
    reps: "12-20",
    rest: 60,
    formTips: [
      "Keep the dumbbell securely positioned.",
      "Move through the ankle.",
      "Pause at the top.",
    ],
    mistakes: ["Bouncing.", "Using momentum.", "Using excessive weight."],
  },

  {
    id: 38,
    name: "Dumbbell Romanian Deadlift",
    category: "Legs",
    equipment: "Dumbbells",
    target: "Hamstrings, Glutes",
    difficulty: "Intermediate",
    video: "hu3jRvTc_po",
    sets: 3,
    reps: "8-12",
    rest: 120,
    formTips: [
      "Keep your back neutral.",
      "Push your hips backward.",
      "Keep the dumbbells close to your legs.",
      "Drive your hips forward to stand.",
    ],
    mistakes: [
      "Rounding the back.",
      "Squatting instead of hinging.",
      "Using excessive weight.",
    ],
  },

  {
    id: 39,
    name: "Glute Kickback",
    category: "Legs",
    equipment: "Cable Machine",
    target: "Glutes",
    difficulty: "Beginner",
    video: "n-cgsNePyFo",
    sets: 3,
    reps: "10-15 each leg",
    rest: 60,
    formTips: [
      "Keep your core stable.",
      "Drive the leg backward using the glute.",
      "Control the return.",
    ],
    mistakes: [
      "Arching the lower back.",
      "Using momentum.",
      "Rotating the hips.",
    ],
  },

  {
    id: 40,
    name: "Hip Thrust",
    category: "Legs",
    equipment: "Bench + Weight",
    target: "Glutes, Hamstrings",
    difficulty: "Intermediate",
    video: "_i6qpcI1Nw4",
    sets: 3,
    reps: "8-12",
    rest: 90,
    formTips: [
      "Keep your upper back supported.",
      "Drive through your feet.",
      "Squeeze the glutes at the top.",
    ],
    mistakes: [
      "Overarching the lower back.",
      "Using momentum.",
      "Incorrect bench position.",
    ],
  },

  {
    id: 41,
    name: "Bulgarian Split Squat",
    category: "Legs",
    equipment: "Bench + Dumbbells",
    target: "Quads, Glutes",
    difficulty: "Intermediate",
    video: "or1frhkjBDc",
    sets: 3,
    reps: "8-12 each leg",
    rest: 90,
    formTips: [
      "Keep your front foot stable.",
      "Lower under control.",
      "Drive through the front foot.",
    ],
    mistakes: [
      "Using an unstable stance.",
      "Dropping too quickly.",
      "Allowing the knee to collapse inward.",
    ],
  },

  {
    id: 42,
    name: "Dumbbell Step-Up",
    category: "Legs",
    equipment: "Dumbbells + Step/Bench",
    target: "Quads, Glutes",
    difficulty: "Beginner",
    video: "8q9LVgN2RD4",
    sets: 3,
    reps: "8-12 each leg",
    rest: 90,
    formTips: [
      "Place the whole foot on the step.",
      "Push through the working leg.",
      "Control the descent.",
    ],
    mistakes: [
      "Pushing excessively from the trailing leg.",
      "Using an unstable step.",
      "Jumping down.",
    ],
  },

  {
    id: 43,
    name: "Cable Pull-Through",
    category: "Legs",
    equipment: "Cable Machine",
    target: "Glutes, Hamstrings",
    difficulty: "Intermediate",
    video: "v_L0e-SntSU",
    sets: 3,
    reps: "10-15",
    rest: 90,
    formTips: [
      "Hinge at the hips.",
      "Keep your back neutral.",
      "Drive the hips forward.",
    ],
    mistakes: [
      "Squatting instead of hinging.",
      "Rounding the back.",
      "Using momentum.",
    ],
  },

  {
    id: 44,
    name: "Conventional Barbell Deadlift",
    category: "Legs",
    equipment: "Barbell",
    target: "Glutes, Hamstrings, Back",
    difficulty: "Advanced",
    video: "xNwpvDuZJ3k",
    sets: 3,
    reps: "5-8",
    rest: 120,
    formTips: [
      "Keep the bar close to your body.",
      "Brace your core.",
      "Keep your back neutral.",
      "Drive through the floor.",
    ],
    mistakes: [
      "Rounding the back.",
      "Starting with poor positioning.",
      "Using excessive weight.",
    ],
  },

  {
    id: 45,
    name: "Dumbbell Lateral Lunge",
    category: "Legs",
    equipment: "Dumbbell",
    target: "Glutes, Quads, Adductors",
    difficulty: "Intermediate",
    video: "guAKp7vHzqQ",
    sets: 3,
    reps: "8-12 each side",
    rest: 90,
    formTips: [
      "Step out to the side under control.",
      "Keep the working foot stable.",
      "Push back to the starting position.",
    ],
    mistakes: [
      "Letting the knee collapse inward.",
      "Using excessive weight.",
      "Moving too quickly.",
    ],
  },

  // =========================
  // CORE
  // =========================

  {
    id: 46,
    name: "Leg Raise",
    category: "Core",
    equipment: "Bodyweight",
    target: "Abdominals, Hip Flexors",
    difficulty: "Beginner",
    video: "6cKTtcWxvQo",
    sets: 3,
    reps: "10-15",
    rest: 60,
    formTips: [
      "Keep your core tight.",
      "Raise the legs under control.",
      "Lower slowly.",
    ],
    mistakes: [
      "Swinging the legs.",
      "Using momentum.",
      "Arching the lower back excessively.",
    ],
  },

  {
    id: 47,
    name: "Bicycle Crunch",
    category: "Core",
    equipment: "Bodyweight",
    target: "Abdominals, Obliques",
    difficulty: "Beginner",
    video: "cFDS2S6Vqis",
    sets: 3,
    reps: "10-20 each side",
    rest: 60,
    formTips: [
      "Move slowly.",
      "Rotate through the torso.",
      "Keep the lower back controlled.",
    ],
    mistakes: [
      "Pulling on the neck.",
      "Moving too quickly.",
      "Using momentum.",
    ],
  },

  {
    id: 48,
    name: "Crunches",
    category: "Core",
    equipment: "Bodyweight",
    target: "Abdominals",
    difficulty: "Beginner",
    video: "ZKw4t23ERuw",
    sets: 3,
    reps: "10-20",
    rest: 60,
    formTips: [
      "Keep your core engaged.",
      "Lift your shoulders using your abs.",
      "Lower slowly.",
    ],
    mistakes: ["Pulling the neck.", "Using momentum.", "Going too fast."],
  },

  {
    id: 49,
    name: "Plank",
    category: "Core",
    equipment: "Bodyweight",
    target: "Core, Abdominals",
    difficulty: "Beginner",
    video: "xe2MXatLTUw",
    sets: 3,
    reps: "20-60 sec",
    rest: 60,
    formTips: [
      "Keep your body in a straight line.",
      "Brace your core.",
      "Keep your hips level.",
    ],
    mistakes: [
      "Dropping the hips.",
      "Raising the hips too high.",
      "Holding your breath.",
    ],
  },

  {
    id: 50,
    name: "Russian Twist",
    category: "Core",
    equipment: "Bodyweight / Weight",
    target: "Obliques, Abdominals",
    difficulty: "Intermediate",
    video: "iFQV6q4xRXM",
    sets: 3,
    reps: "10-20 each side",
    rest: 60,
    formTips: [
      "Keep your torso controlled.",
      "Rotate through your core.",
      "Move slowly.",
    ],
    mistakes: [
      "Using excessive momentum.",
      "Rounding excessively.",
      "Using too much weight.",
    ],
  },

  {
    id: 51,
    name: "Dumbbell Side Bend",
    category: "Core",
    equipment: "Dumbbell",
    target: "Obliques",
    difficulty: "Beginner",
    video: "kqr_IjiUuyY",
    sets: 3,
    reps: "10-15 each side",
    rest: 60,
    formTips: [
      "Keep your torso controlled.",
      "Bend sideways under control.",
      "Return to a neutral position.",
    ],
    mistakes: [
      "Using momentum.",
      "Using excessive weight.",
      "Rotating the torso.",
    ],
  },

  // =========================
  // CARDIO
  // =========================

  {
    id: 52,
    name: "Treadmill Walking / Jogging",
    category: "Cardio",
    equipment: "Treadmill",
    target: "Cardiovascular Fitness",
    difficulty: "Beginner",
    video: "HwXYMPGjlUg",
    sets: 1,
    reps: "10-30 min",
    rest: 0,
    formTips: [
      "Maintain a comfortable pace.",
      "Keep your posture upright.",
      "Increase intensity gradually.",
    ],
    mistakes: [
      "Starting too fast.",
      "Holding the rails unnecessarily.",
      "Ignoring fatigue.",
    ],
  },

  {
    id: 53,
    name: "Stationary Cycling",
    category: "Cardio",
    equipment: "Exercise Bike",
    target: "Cardiovascular Fitness, Legs",
    difficulty: "Beginner",
    video: "1K2GIpSd8ws",
    sets: 1,
    reps: "10-30 min",
    rest: 0,
    formTips: [
      "Adjust the seat properly.",
      "Maintain a steady cadence.",
      "Increase resistance gradually.",
    ],
    mistakes: [
      "Incorrect seat height.",
      "Starting with excessive resistance.",
      "Poor posture.",
    ],
  },

  {
    id: 54,
    name: "Stair Climbing",
    category: "Cardio",
    equipment: "Stairs",
    target: "Cardiovascular Fitness, Legs",
    difficulty: "Beginner",
    video: "SUVpT9AQKpw",
    sets: 1,
    reps: "5-20 min",
    rest: 0,
    formTips: [
      "Maintain a steady pace.",
      "Use the handrail only when needed.",
      "Keep your posture controlled.",
    ],
    mistakes: [
      "Starting too fast.",
      "Skipping steps without control.",
      "Leaning excessively.",
    ],
  },

  // =========================
  // WARM-UP / MOBILITY
  // =========================

  {
    id: 55,
    name: "Arm Circles",
    category: "Warmup",
    equipment: "None",
    target: "Shoulders",
    difficulty: "Beginner",
    video: "lzR7tzI1JUI",
    sets: 1,
    reps: "10-20 each direction",
    rest: 0,
    formTips: [
      "Keep the movement controlled.",
      "Gradually increase the circle size.",
    ],
    mistakes: ["Moving too aggressively.", "Using excessive speed."],
  },

  {
    id: 56,
    name: "Shoulder Rolls",
    category: "Warmup",
    equipment: "None",
    target: "Shoulders, Upper Back",
    difficulty: "Beginner",
    video: "WH-z4ZVpl5c",
    sets: 1,
    reps: "10-20",
    rest: 0,
    formTips: ["Move slowly.", "Use a comfortable range of motion."],
    mistakes: ["Moving too quickly.", "Forcing the shoulder movement."],
  },

  {
    id: 57,
    name: "Leg Swings",
    category: "Warmup",
    equipment: "None",
    target: "Hips, Legs",
    difficulty: "Beginner",
    video: "7YMIIpxHJEc",
    sets: 1,
    reps: "10-15 each leg",
    rest: 0,
    formTips: [
      "Hold onto support if necessary.",
      "Start with small controlled swings.",
      "Gradually increase the range.",
    ],
    mistakes: ["Swinging aggressively.", "Losing balance."],
  },

  {
    id: 58,
    name: "Bodyweight Glute Bridge",
    category: "Warmup",
    equipment: "None",
    target: "Glutes, Hamstrings",
    difficulty: "Beginner",
    video: "RrU4zx4ysnI",
    sets: 1,
    reps: "10-15",
    rest: 0,
    formTips: [
      "Keep your feet stable.",
      "Drive through your feet.",
      "Squeeze your glutes at the top.",
    ],
    mistakes: ["Overarching the lower back.", "Using momentum."],
  },
];
// ===============================
// WORKOUT PLANNER VARIABLES
// ===============================

const plannerModal = document.getElementById("plannerModal");

const closePlannerModal = document.getElementById("closePlannerModal");

const plannerDate = document.getElementById("plannerDate");

const workoutNameInput = document.getElementById("workoutName");

const plannerSearch = document.getElementById("plannerSearch");

const plannerSearchResults = document.getElementById("plannerSearchResults");

const selectedExercises = document.getElementById("selectedExercises");

const saveWorkoutBtn = document.getElementById("saveWorkoutBtn");

const planTodayBtn = document.getElementById("planTodayBtn");

const planTomorrowBtn = document.getElementById("planTomorrowBtn");

const startTodayBtn = document.getElementById("startTodayBtn");
startTodayBtn.addEventListener("click", function () {
  startWorkout("today");
});

const startTomorrowBtn = document.getElementById("startTomorrowBtn");
startTomorrowBtn.addEventListener(
    "click",
    function() {

        startWorkout("tomorrow");

    }
);

let planningFor = "";

let selectedExerciseIds = [];
// ===============================
// OPEN WORKOUT PLANNER
// ===============================

function openPlanner(date) {
  planningFor = date;

  plannerDate.textContent = date === "today" ? "Today" : "Tomorrow";

  const saved = localStorage.getItem(`workout_${date}`);

  if (saved) {
    const workout = JSON.parse(saved);

    workoutNameInput.value = workout.name;

    selectedExerciseIds = [...workout.exercises];
  } else {
    workoutNameInput.value = "";

    selectedExerciseIds = [];
  }

  plannerSearch.value = "";

  plannerSearchResults.innerHTML = "";

  renderSelectedExercises();

  plannerModal.classList.add("active");
}
planTodayBtn.addEventListener("click", function () {
  openPlanner("today");
});
closePlannerModal.addEventListener("click", function () {
  plannerModal.classList.remove("active");
});

plannerModal.addEventListener("click", function (event) {
  if (event.target === plannerModal) {
    plannerModal.classList.remove("active");
  }
});

planTomorrowBtn.addEventListener("click", function () {
  openPlanner("tomorrow");
});
// ===============================
// PLANNER EXERCISE SEARCH
// ===============================

plannerSearch.addEventListener("input", function () {
  const value = plannerSearch.value.trim().toLowerCase();

  plannerSearchResults.innerHTML = "";

  if (value === "") {
    return;
  }

  const results = exercises.filter(function (exercise) {
    return (
      exercise.name.toLowerCase().includes(value) ||
      exercise.category.toLowerCase().includes(value) ||
      exercise.equipment.toLowerCase().includes(value)
    );
  });

  results.forEach(function (exercise) {
    const result = document.createElement("div");

    result.className = "planner-search-result";

    result.innerHTML = `
                <strong>${exercise.name}</strong>

                <small>
                    ${exercise.category}
                    •
                    ${exercise.equipment}
                </small>
            `;

    result.addEventListener("click", function () {
      addExerciseToWorkout(exercise.id);

      plannerSearch.value = "";

      plannerSearchResults.innerHTML = "";
    });

    plannerSearchResults.appendChild(result);
  });
});
// ===============================
// ADD EXERCISE
// ===============================

function addExerciseToWorkout(id) {
  if (selectedExerciseIds.includes(id)) {
    return;
  }

  selectedExerciseIds.push(id);

  renderSelectedExercises();
}
// ===============================
// DISPLAY SELECTED EXERCISES
// ===============================

function renderSelectedExercises() {
  selectedExercises.innerHTML = "";

  if (selectedExerciseIds.length === 0) {
    selectedExercises.innerHTML = `
            <p class="empty-message">
                No exercises selected yet.
            </p>
        `;

    return;
  }

  selectedExerciseIds.forEach(function (id) {
    const exercise = exercises.find(function (item) {
      return item.id === id;
    });

    const item = document.createElement("div");

    item.className = "selected-exercise";

    item.innerHTML = `

            <span>
                ${exercise.name}
            </span>

            <button
                class="remove-exercise"
                onclick="removeExercise(${id})">

                ✕

            </button>

        `;

    selectedExercises.appendChild(item);
  });
}
// ===============================
// REMOVE EXERCISE
// ===============================

function removeExercise(id) {
  selectedExerciseIds = selectedExerciseIds.filter(function (exerciseId) {
    return exerciseId !== id;
  });

  renderSelectedExercises();
}
// ===============================
// SAVE WORKOUT
// ===============================

saveWorkoutBtn.addEventListener("click", function () {
  const workoutName = workoutNameInput.value.trim();

  if (workoutName === "") {
    alert("Please enter a workout name.");

    return;
  }

  if (selectedExerciseIds.length === 0) {
    alert("Please add at least one exercise.");

    return;
  }

  const workout = {
    name: workoutName,

    exercises: selectedExerciseIds,

    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(`workout_${planningFor}`, JSON.stringify(workout));

  plannerModal.classList.remove("active");

  loadPlannedWorkouts();
});
// ===============================
// LOAD PLANNED WORKOUTS
// ===============================

function loadPlannedWorkouts() {
  loadWorkoutCard(
    "today",
    "todayWorkoutName",
    "todayWorkoutCount",
    "planTodayBtn",
    "startTodayBtn",
  );

  loadWorkoutCard(
    "tomorrow",
    "tomorrowWorkoutName",
    "tomorrowWorkoutCount",
    "planTomorrowBtn",
    "startTomorrowBtn",
  );
}
function loadWorkoutCard(date, nameId, countId, planButtonId, startButtonId) {
  const saved = localStorage.getItem(`workout_${date}`);

  const name = document.getElementById(nameId);

  const count = document.getElementById(countId);

  const planButton = document.getElementById(planButtonId);

  const startButton = document.getElementById(startButtonId);

  if (!saved) {
    name.textContent = "No workout planned";

    count.textContent =
      date === "today"
        ? "Plan your workout for today"
        : "Plan your next workout";

    planButton.style.display = "block";

    startButton.style.display = "none";

    return;
  }

  const workout = JSON.parse(saved);

  name.textContent = workout.name;

  count.textContent = `${workout.exercises.length} exercises`;

  planButton.textContent = "✏️ Edit Workout";

  planButton.style.display = "block";

  startButton.style.display = "block";
}
loadPlannedWorkouts();

// ===============================
// ELEMENTS
// ===============================

const container = document.getElementById("exerciseContainer");

const title = document.getElementById("exerciseTitle");

const searchInput = document.getElementById("searchInput");

const backBtn = document.getElementById("backBtn");

// ===============================
// DISPLAY EXERCISES
// ===============================

function displayExercises(list) {
  container.innerHTML = "";

  list.forEach(function (exercise) {
    const card = document.createElement("div");

    card.className = "exercise-card";

    card.innerHTML = `
            <h3>${exercise.name}</h3>

            <p>
                ${exercise.equipment}
                • ${exercise.difficulty}
            </p>

            <button
    class="watch-btn"
    onclick="showExercise('${exercise.video}')">

    ▶ Watch Form

</button>
        `;

    container.appendChild(card);
  });
}

// ===============================
// CATEGORY CLICK
// ===============================

document.querySelectorAll(".category-card").forEach(function (button) {
  button.addEventListener("click", function () {
    const category = button.dataset.category;

    const filtered = exercises.filter(function (exercise) {
      return exercise.category === category;
    });

    title.textContent = category;

    displayExercises(filtered);

    backBtn.style.display = "block";

    document.querySelector(".exercise-section").scrollIntoView({
      behavior: "smooth",
    });
  });
});

// ===============================
// SEARCH
// ===============================

const searchResults = document.getElementById("searchResults");

searchInput.addEventListener("input", function () {
  const value = searchInput.value.trim().toLowerCase();

  searchResults.innerHTML = "";

  // Empty search
  if (value === "") {
    return;
  }

  const filtered = exercises.filter(function (exercise) {
    return (
      exercise.name.toLowerCase().includes(value) ||
      exercise.category.toLowerCase().includes(value) ||
      exercise.equipment.toLowerCase().includes(value)
    );
  });

  // No results
  if (filtered.length === 0) {
    searchResults.innerHTML = `
                <div class="search-result">
                    <strong>No exercise found</strong>
                    <small>Try another search</small>
                </div>
            `;

    return;
  }

  // Show results
  filtered.forEach(function (exercise) {
    const result = document.createElement("div");

    result.className = "search-result";

    result.innerHTML = `
                <strong>${exercise.name}</strong>

                <small>
                    ${exercise.category}
                    •
                    ${exercise.equipment}
                </small>
            `;

    result.addEventListener("click", function () {
      showExercise(exercise.video);

      searchInput.value = "";

      searchResults.innerHTML = "";
    });

    searchResults.appendChild(result);
  });
});

// ===============================
// OPEN YOUTUBE
// ===============================

// ===============================
// BACK BUTTON
// ===============================

backBtn.addEventListener("click", function () {
  container.innerHTML = "";

  title.textContent = "Exercises";

  backBtn.style.display = "none";
});

// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀️";
  } else {
    themeBtn.textContent = "🌙";
  }
});
// ===============================
// VIDEO MODAL
// ===============================

const modal = document.getElementById("exerciseModal");

const videoFrame = document.getElementById("exerciseVideo");

const modalName = document.getElementById("modalExerciseName");

const modalInfo = document.getElementById("modalExerciseInfo");

const closeModal = document.getElementById("closeModal");

function showExercise(videoId) {
  const exercise = exercises.find(function (item) {
    return item.video === videoId;
  });

  if (!exercise) {
    return;
  }

  // =========================
  // BASIC INFORMATION
  // =========================

  document.getElementById("modalExerciseName").textContent = exercise.name;

  document.getElementById("modalExerciseInfo").textContent =
    `${exercise.category} • ${exercise.equipment}`;

  document.getElementById("modalTarget").textContent = exercise.target;

  document.getElementById("modalEquipment").textContent = exercise.equipment;

  document.getElementById("modalDifficulty").textContent = exercise.difficulty;

  // =========================
  // TRAINING INFORMATION
  // =========================

  document.getElementById("modalSets").textContent = exercise.sets;

  document.getElementById("modalReps").textContent = exercise.reps;

  document.getElementById("modalRest").textContent =
    exercise.rest > 0 ? `${exercise.rest} sec` : "—";

  // =========================
  // FORM TIPS
  // =========================

  const formTips = document.getElementById("modalFormTips");

  formTips.innerHTML = "";

  exercise.formTips.forEach(function (tip) {
    const li = document.createElement("li");

    li.textContent = tip;

    formTips.appendChild(li);
  });

  // =========================
  // COMMON MISTAKES
  // =========================

  const mistakes = document.getElementById("modalMistakes");

  mistakes.innerHTML = "";

  exercise.mistakes.forEach(function (mistake) {
    const li = document.createElement("li");

    li.textContent = mistake;

    mistakes.appendChild(li);
  });

  // =========================
  // VIDEO
  // =========================

  const videoFrame = document.getElementById("exerciseVideo");

  videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;

  // =========================
  // SHOW MODAL
  // =========================

  document.getElementById("exerciseModal").classList.add("active");
}

// Close modal
closeModal.addEventListener("click", function () {
  modal.classList.remove("active");

  // Stop video
  videoFrame.src = "";
});

// Close when clicking outside
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("active");

    videoFrame.src = "";
  }
});

// ===============================
// WORKOUT SESSION VARIABLES
// ===============================

const workoutSession = document.getElementById("workoutSession");

const sessionWorkoutName = document.getElementById("sessionWorkoutName");

const sessionExerciseName = document.getElementById("sessionExerciseName");

const sessionExerciseTarget = document.getElementById("sessionExerciseTarget");

const sessionExerciseNumber = document.getElementById("sessionExerciseNumber");

const sessionVideo = document.getElementById("sessionVideo");

const setsContainer = document.getElementById("setsContainer");

const addSetBtn = document.getElementById("addSetBtn");

const completeExerciseBtn = document.getElementById("completeExerciseBtn");

const nextExerciseBtn = document.getElementById("nextExerciseBtn");

const exitWorkoutBtn = document.getElementById("exitWorkoutBtn");

const restTimer = document.getElementById("restTimer");

const timerDisplay = document.getElementById("timerDisplay");

const pauseTimerBtn = document.getElementById("pauseTimerBtn");

const skipTimerBtn = document.getElementById("skipTimerBtn");

let currentWorkout = null;

let currentExerciseIndex = 0;

let currentSets = [];

let timerInterval = null;

let timerSeconds = 0;

let timerPaused = false;

// ===============================
// START WORKOUT
// ===============================

function startWorkout(date) {

    const saved =
        localStorage.getItem(
            `workout_${date}`
        );


    if (!saved) {

        alert("No workout planned.");

        return;

    }


    currentWorkout =
        JSON.parse(saved);


    if (
        !currentWorkout.exercises ||
        currentWorkout.exercises.length === 0
    ) {

        alert("This workout has no exercises.");

        return;

    }


    currentExerciseIndex = 0;


    // Hide normal page

    document.querySelector("main").style.display =
        "none";

    document.querySelector(".header").style.display =
        "none";

    document.querySelector(".bottom-nav").style.display =
        "none";


    // Show workout session

    workoutSession.classList.add("active");


    loadWorkoutExercise();

}
// ===============================
// LOAD WORKOUT EXERCISE
// ===============================

function loadWorkoutExercise() {

    const exerciseId =
        currentWorkout.exercises[
            currentExerciseIndex
        ];


    const exercise =
        exercises.find(function(item) {

            return item.id === exerciseId;

        });


    if (!exercise) {
        return;
    }


    // Exercise information

    sessionWorkoutName.textContent =
        currentWorkout.name;


    sessionExerciseName.textContent =
        exercise.name;


    sessionExerciseTarget.textContent =
        exercise.target;


    sessionExerciseNumber.textContent =
        `Exercise ${
            currentExerciseIndex + 1
        } of ${
            currentWorkout.exercises.length
        }`;


    // Video

    sessionVideo.src =
        `https://www.youtube.com/embed/${exercise.video}`;


    // Reset sets

    currentSets = [];


    for (
        let i = 0;
        i < exercise.sets;
        i++
    ) {

        currentSets.push({

            weight: "",

            reps: "",

            completed: false

        });

    }


    renderSets();


    // Reset buttons

    completeExerciseBtn.style.display =
        "block";

    nextExerciseBtn.style.display =
        "none";


    // Hide timer

    stopRestTimer();

}
// ===============================
// DISPLAY SETS
// ===============================

function renderSets() {

    setsContainer.innerHTML = "";


    currentSets.forEach(
        function(set, index) {

            const row =
                document.createElement("div");


            row.className =
                "set-row";


            row.innerHTML = `

                <span class="set-number">
                    ${index + 1}
                </span>

                <input
                    type="number"
                    placeholder="kg"
                    value="${set.weight}"
                    class="weight-input"
                >

                <input
                    type="number"
                    placeholder="reps"
                    value="${set.reps}"
                    class="reps-input"
                >

                <button
                    class="complete-set ${
                        set.completed
                            ? "completed"
                            : ""
                    }">

                    ✓

                </button>

            `;


            const weightInput =
                row.querySelector(
                    ".weight-input"
                );


            const repsInput =
                row.querySelector(
                    ".reps-input"
                );


            const completeButton =
                row.querySelector(
                    ".complete-set"
                );


            // Weight

            weightInput.addEventListener(
                "input",
                function() {

                    currentSets[index].weight =
                        weightInput.value;

                }
            );


            // Reps

            repsInput.addEventListener(
                "input",
                function() {

                    currentSets[index].reps =
                        repsInput.value;

                }
            );


            // Complete set

            completeButton.addEventListener(
                "click",
                function() {

                    currentSets[index].completed =
                        !currentSets[index].completed;


                    completeButton.classList.toggle(
                        "completed"
                    );


                    if (
                        currentSets[index].completed
                    ) {

                        startRestTimer();

                    }

                }
            );


            setsContainer.appendChild(row);

        }
    );

}
// ===============================
// ADD SET
// ===============================

addSetBtn.addEventListener(
    "click",
    function() {

        currentSets.push({

            weight: "",

            reps: "",

            completed: false

        });


        renderSets();

    }
);
// ===============================
// COMPLETE EXERCISE
// ===============================

completeExerciseBtn.addEventListener(
    "click",
    function() {

        const allCompleted =
            currentSets.every(
                function(set) {

                    return set.completed;

                }
            );


        if (!allCompleted) {

            alert(
                "Complete all sets before moving to the next exercise."
            );

            return;

        }


        saveCurrentExercise();


        completeExerciseBtn.style.display =
            "none";


        if (
            currentExerciseIndex <
            currentWorkout.exercises.length - 1
        ) {

            nextExerciseBtn.style.display =
                "block";

        }
        else {

            finishWorkout();

        }

    }
);
// ===============================
// NEXT EXERCISE
// ===============================

nextExerciseBtn.addEventListener(
    "click",
    function() {

        currentExerciseIndex++;

        loadWorkoutExercise();

    }
);
// ===============================
// SAVE EXERCISE PROGRESS
// ===============================

function saveCurrentExercise() {

    const exerciseId =
        currentWorkout.exercises[
            currentExerciseIndex
        ];


    let progress =
        JSON.parse(
            localStorage.getItem(
                "workoutProgress"
            )
        ) || {};


    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    if (!progress[today]) {

        progress[today] = {};

    }


    progress[today][exerciseId] = {

        sets: currentSets,

        workout: currentWorkout.name

    };


    localStorage.setItem(
        "workoutProgress",
        JSON.stringify(progress)
    );

}
// ===============================
// FINISH WORKOUT
// ===============================

function finishWorkout() {

    stopRestTimer();


    sessionVideo.src = "";


    alert(
        "🎉 Workout completed!"
    );


    exitWorkout();

}
// ===============================
// EXIT WORKOUT
// ===============================

function exitWorkout() {

    stopRestTimer();


    sessionVideo.src = "";


    workoutSession.classList.remove(
        "active"
    );


    document.querySelector("main").style.display =
        "block";

    document.querySelector(".header").style.display =
        "flex";

    document.querySelector(".bottom-nav").style.display =
        "flex";

}


exitWorkoutBtn.addEventListener(
    "click",
    function() {

        exitWorkout();

    }
);
// ===============================
// REST TIMER
// ===============================

function startRestTimer() {

    const exerciseId =
        currentWorkout.exercises[
            currentExerciseIndex
        ];


    const exercise =
        exercises.find(function(item) {

            return item.id === exerciseId;

        });


    timerSeconds =
        exercise.rest || 60;


    timerPaused = false;


    restTimer.style.display =
        "block";


    updateTimerDisplay();


    clearInterval(timerInterval);


    timerInterval =
        setInterval(
            function() {

                if (!timerPaused) {

                    timerSeconds--;


                    updateTimerDisplay();


                    if (
                        timerSeconds <= 0
                    ) {

                        stopRestTimer();

                        alert(
                            "⏱️ Rest complete!"
                        );

                    }

                }

            },
            1000
        );

}
function updateTimerDisplay() {

    const minutes =
        Math.floor(
            timerSeconds / 60
        );


    const seconds =
        timerSeconds % 60;


    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}
pauseTimerBtn.addEventListener(
    "click",
    function() {

        timerPaused =
            !timerPaused;


        pauseTimerBtn.textContent =
            timerPaused
                ? "Resume"
                : "Pause";

    }
);
skipTimerBtn.addEventListener(
    "click",
    function() {

        stopRestTimer();

    }
);
function stopRestTimer() {

    clearInterval(timerInterval);


    timerInterval = null;


    restTimer.style.display =
        "none";


    timerPaused = false;


    pauseTimerBtn.textContent =
        "Pause";

}
