'use client';

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Check, ChevronRight, ChevronLeft, Footprints, Flame, Clock, TrendingUp, X, Plus, Minus } from "lucide-react";

// ============================================================================
// EXERCISE DATA
// ============================================================================

const exercises = {
  // MORNING STRETCHES
  ankleMobility: {
    name: "Ankle Mobility Drill",
    category: "stretch",
    duration: "2 sets × 10 per side",
    cues: [
      "Kneel in front of a wall",
      "Place front foot ~10cm from wall",
      "Drive knee forward toward wall",
      "Keep heel flat on floor",
      "Return slowly. Repeat 10 times per side",
    ],
    why: "Limited ankle dorsiflexion pushes load up into shins and knees. Critical for running and squatting.",
  },
  worldsGreatest: {
    name: "World's Greatest Stretch",
    category: "stretch",
    duration: "5 per side",
    cues: [
      "Step into a deep lunge position",
      "Place opposite hand on floor inside front foot",
      "Rotate other arm up toward ceiling",
      "Follow hand with eyes, hold 2 seconds",
      "Return and switch sides",
    ],
    why: "Opens hips, thoracic spine, and hamstrings — three areas that stiffen up most with age and desk work.",
  },
  hipFlexorStretch: {
    name: "Couch Stretch / Hip Flexor",
    category: "stretch",
    duration: "60s per side",
    cues: [
      "Kneel with back foot elevated on couch or bench",
      "Front foot flat, 90° at knee",
      "Squeeze glute on back leg",
      "Tuck pelvis under (flatten lower back)",
      "You should feel it in front of the hip",
    ],
    why: "Tight hip flexors are near-universal from sitting. They pull the pelvis forward and overload the lower back.",
  },
  catCow: {
    name: "Cat-Cow",
    category: "stretch",
    duration: "10 reps",
    cues: [
      "Start on hands and knees",
      "Inhale: drop belly, lift chest and tailbone (cow)",
      "Exhale: round spine, tuck chin (cat)",
      "Move slowly with breath",
      "Focus on segmental spine movement",
    ],
    why: "Wakes up the spine and gets the nervous system ready to move.",
  },
  glutebridge: {
    name: "Glute Bridge Activation",
    category: "stretch",
    duration: "15 reps",
    cues: [
      "Lie on back, knees bent, feet flat",
      "Drive through heels",
      "Lift hips until body is straight",
      "Squeeze glutes hard at the top",
      "Lower slowly",
    ],
    why: "Switches on glutes that have been sleeping all night. Preps them for the day.",
  },

  // LEG DAY 1 - STRENGTH
  trapBarDeadlift: {
    name: "Trap Bar Deadlift",
    category: "legs",
    duration: "3 × 6-8",
    cues: [
      "Stand inside trap bar, feet hip-width",
      "Hinge at hips, grab handles",
      "Chest up, back flat, shoulders over bar",
      "Drive through whole foot, stand up tall",
      "Control the descent, don't drop it",
    ],
    why: "More joint-friendly than conventional deadlift. Loads the legs and back hard with less lumbar shear.",
  },
  gobletSquat: {
    name: "Goblet Squat (alternative)",
    category: "legs",
    duration: "3 × 6-8",
    cues: [
      "Hold dumbbell vertically against chest",
      "Feet shoulder-width, toes slightly out",
      "Sit down between your heels",
      "Knees track over toes",
      "Drive up through mid-foot",
    ],
    why: "Safer learning pattern than barbell squat. The front-loaded weight forces good posture.",
  },
  bulgarianSplitSquat: {
    name: "Bulgarian Split Squat",
    category: "legs",
    duration: "3 × 8 per leg",
    cues: [
      "Back foot on bench, front foot a stride forward",
      "Hold dumbbells at sides",
      "Drop straight down — don't lean forward",
      "Front knee tracks over foot",
      "Drive through front heel to stand",
    ],
    why: "Exposes left-right imbalances. One of the highest value lower-body movements for runners.",
  },
  rdl: {
    name: "Romanian Deadlift",
    category: "legs",
    duration: "3 × 8-10",
    cues: [
      "Hold dumbbells in front of thighs",
      "Slight bend in knees, lock them",
      "Hinge at hips, push bum back",
      "Weights travel close to legs",
      "Stop when you feel hamstring stretch",
      "Drive hips forward to stand",
    ],
    why: "Builds hamstrings and glutes — the posterior chain that protects knees during running.",
  },
  standingCalfRaise: {
    name: "Standing Calf Raise",
    category: "legs",
    duration: "4 × 10-12",
    cues: [
      "Stand on edge of step, heels hanging",
      "Hold dumbbell in one hand for balance",
      "Rise up onto toes as high as possible",
      "3-second lower — this is the key",
      "Full stretch at bottom",
    ],
    why: "Hits gastrocnemius. Calves absorb 6-8x bodyweight during running. Weak calves = shin splints.",
  },
  seatedCalfRaise: {
    name: "Seated Calf Raise",
    category: "legs",
    duration: "3 × 12-15",
    cues: [
      "Seated, dumbbells on thighs",
      "Ball of foot on small plate or step",
      "Lower heels fully",
      "Drive up onto toes",
      "Squeeze and hold at top",
    ],
    why: "Targets the SOLEUS specifically — the muscle that matters most for preventing shin splints.",
  },

  // LEG DAY 2 - STABILITY
  stepUp: {
    name: "Dumbbell Step-Up",
    category: "legs",
    duration: "3 × 8 per leg",
    cues: [
      "Box or bench at knee height",
      "Hold dumbbells at sides",
      "Plant whole foot on box",
      "Drive through heel to stand",
      "DON'T push off back foot — all work from front leg",
      "Lower with control",
    ],
    why: "Single-leg strength that transfers directly to running and climbing.",
  },
  singleLegBridge: {
    name: "Single-Leg Glute Bridge",
    category: "legs",
    duration: "3 × 10 per leg",
    cues: [
      "Lie on back, one knee bent, other leg straight out",
      "Drive through heel of bent leg",
      "Lift hips until body is straight line",
      "Keep pelvis level — don't let it drop",
      "Squeeze glute hard",
    ],
    why: "Isolates each glute. Exposes side-to-side weakness that causes knee and back issues.",
  },
  lateralBandWalk: {
    name: "Banded Lateral Walk",
    category: "legs",
    duration: "3 × 12 steps each way",
    cues: [
      "Loop resistance band around knees (or ankles for harder)",
      "Half-squat position, chest up",
      "Step sideways, don't let knees cave in",
      "Keep tension on band the whole time",
      "Small controlled steps",
    ],
    why: "Glute medius activation. Weak glute med is behind most runner's knee and ITB issues.",
  },
  pallofPress: {
    name: "Pallof Press",
    category: "core",
    duration: "3 × 10 per side",
    cues: [
      "Cable or band at chest height",
      "Stand side-on, handle at sternum",
      "Press straight out, arms lock",
      "RESIST the pull trying to rotate you",
      "Hold 2 seconds, return slowly",
    ],
    why: "Anti-rotation core work. Trains the core to do its actual job: stabilising the spine.",
  },
  deadBug: {
    name: "Dead Bug",
    category: "core",
    duration: "3 × 8 per side",
    cues: [
      "Lie on back, arms straight up, knees at 90°",
      "Press lower back FLAT into floor",
      "Lower opposite arm and leg slowly",
      "Stop before your back arches",
      "Return and switch sides",
    ],
    why: "Teaches core to stabilise while limbs move — exactly what running demands.",
  },
  farmersCarry: {
    name: "Farmers Carry",
    category: "core",
    duration: "3 × 30-40m",
    cues: [
      "Pick up heavy dumbbells",
      "Stand tall: shoulders back, ribs down",
      "Walk with purposeful steps",
      "Don't let posture collapse",
      "Breathe through the brace",
    ],
    why: "Total-body gold. Grip, traps, core, postural endurance — all in one movement.",
  },
  birdDog: {
    name: "Bird Dog",
    category: "core",
    duration: "3 × 8 per side",
    cues: [
      "Hands and knees, flat back",
      "Extend opposite arm and leg straight out",
      "Reach long, don't just lift",
      "Hold 2 seconds at extension",
      "Return with control",
    ],
    why: "Core stability while limbs move. Bulletproofs the lower back.",
  },

  // UPPER DAY
  benchPress: {
    name: "Bench Press (DB or BB)",
    category: "upper",
    duration: "4 × 6-8",
    cues: [
      "Shoulder blades pinched and down",
      "Slight arch, feet planted",
      "Lower to chest with control",
      "Elbows ~45° from body, not flared",
      "Drive up and slightly back",
    ],
    why: "Your bread and butter. You know this movement.",
  },
  row: {
    name: "Bent-Over Row",
    category: "upper",
    duration: "4 × 8",
    cues: [
      "Hinge at hips, flat back",
      "Bar or DBs hang straight down",
      "Pull to lower chest / upper belly",
      "Squeeze shoulder blades together",
      "Lower with control",
    ],
    why: "Balances pressing volume. Critical for shoulder health.",
  },
  overheadPress: {
    name: "Overhead Press",
    category: "upper",
    duration: "3 × 6-8",
    cues: [
      "Bar or DBs at shoulder height",
      "Brace core, squeeze glutes",
      "Press straight up — head moves through at top",
      "Lock out overhead",
      "Lower with control",
    ],
    why: "Shoulder strength and stability.",
  },
  pullup: {
    name: "Pull-Up or Lat Pulldown",
    category: "upper",
    duration: "3 × max / 8-10",
    cues: [
      "Full hang at bottom",
      "Drive elbows down and back",
      "Chest to bar / bar to upper chest",
      "Control the negative",
    ],
    why: "Back width, biceps, grip. No substitute for it.",
  },
  dbCurl: {
    name: "DB Curl",
    category: "upper",
    duration: "3 × 10",
    cues: [
      "Elbows pinned to sides",
      "Supinate (rotate palm up) as you curl",
      "Squeeze at top",
      "Slow negative — 3 seconds down",
    ],
    why: "You know why.",
  },
  tricepExtension: {
    name: "Tricep Rope Pushdown",
    category: "upper",
    duration: "3 × 12",
    cues: [
      "Cable at top, rope attachment",
      "Elbows at your sides — don't let them drift",
      "Press down and split the rope at bottom",
      "Full lockout",
    ],
    why: "Tricep isolation after the pressing work.",
  },

  // RUNNING
  walkRun: {
    name: "Walk-Run Intervals",
    category: "run",
    duration: "20-30 min",
    cues: [
      "Week 1-2: Run 1 min / Walk 2 min × 8",
      "Week 3-4: Run 2 min / Walk 2 min × 7",
      "Week 5-6: Run 3 min / Walk 1 min × 6",
      "Run on grass or track, NOT concrete",
      "Easy pace — nose breathing if possible",
      "Stop if shins flare up",
    ],
    why: "Slow tibial bone remodelling is the ONLY way past shin splints. Patience is the program.",
  },
};

// ============================================================================
// WEEKLY SCHEDULE
// ============================================================================

const weekSchedule = [
  {
    day: "Monday",
    type: "Rest or Easy Walk",
    icon: "rest",
    exercises: [],
    color: "rest",
  },
  {
    day: "Tuesday",
    type: "Leg Day 1 — Strength",
    icon: "dumbbell",
    exercises: ["trapBarDeadlift", "bulgarianSplitSquat", "rdl", "standingCalfRaise", "seatedCalfRaise"],
    color: "leg1",
  },
  {
    day: "Wednesday",
    type: "Rest or Easy Walk",
    icon: "rest",
    exercises: [],
    color: "rest",
  },
  {
    day: "Thursday",
    type: "Upper Body",
    icon: "dumbbell",
    exercises: ["benchPress", "row", "overheadPress", "pullup", "dbCurl", "tricepExtension"],
    color: "upper",
  },
  {
    day: "Friday",
    type: "Rest",
    icon: "rest",
    exercises: [],
    color: "rest",
  },
  {
    day: "Saturday",
    type: "Easy Run",
    icon: "run",
    exercises: ["walkRun"],
    color: "run",
  },
  {
    day: "Sunday",
    type: "Leg Day 2 — Stability & Core",
    icon: "dumbbell",
    exercises: ["stepUp", "singleLegBridge", "lateralBandWalk", "pallofPress", "deadBug", "farmersCarry", "birdDog"],
    color: "leg2",
  },
];

const morningStretches = ["catCow", "glutebridge", "worldsGreatest", "hipFlexorStretch", "ankleMobility"];

// ============================================================================
// SILHOUETTE FIGURES — Filled body shapes with real proportions.
// Each exercise renders a profile/front view of a human body, not wireframes.
// ============================================================================

function AnimatedFigure({ exerciseKey }) {
  const animations = {
    ankleMobility: <AnkleMobilityAnim />,
    worldsGreatest: <WorldsGreatestAnim />,
    hipFlexorStretch: <HipFlexorAnim />,
    catCow: <CatCowAnim />,
    glutebridge: <GluteBridgeAnim />,
    trapBarDeadlift: <DeadliftAnim />,
    gobletSquat: <SquatAnim />,
    bulgarianSplitSquat: <BulgarianAnim />,
    rdl: <RDLAnim />,
    standingCalfRaise: <CalfRaiseAnim />,
    seatedCalfRaise: <SeatedCalfAnim />,
    stepUp: <StepUpAnim />,
    singleLegBridge: <SingleLegBridgeAnim />,
    lateralBandWalk: <LateralWalkAnim />,
    pallofPress: <PallofAnim />,
    deadBug: <DeadBugAnim />,
    farmersCarry: <FarmersCarryAnim />,
    birdDog: <BirdDogAnim />,
    benchPress: <BenchAnim />,
    row: <RowAnim />,
    overheadPress: <OHPAnim />,
    pullup: <PullupAnim />,
    dbCurl: <CurlAnim />,
    tricepExtension: <TricepAnim />,
    walkRun: <RunAnim />,
  };

  const labels = {
    ankleMobility: ["START", "KNEE DRIVE"],
    worldsGreatest: ["LUNGE", "ROTATE UP"],
    hipFlexorStretch: ["HOLD", "TUCK PELVIS"],
    catCow: ["COW", "CAT"],
    glutebridge: ["DOWN", "SQUEEZE UP"],
    trapBarDeadlift: ["SETUP", "STAND TALL"],
    gobletSquat: ["DOWN", "UP"],
    bulgarianSplitSquat: ["DOWN", "UP"],
    rdl: ["HINGE", "STAND"],
    standingCalfRaise: ["HEEL DOWN", "TOES UP"],
    seatedCalfRaise: ["DOWN", "UP"],
    stepUp: ["PLANT FOOT", "DRIVE UP"],
    singleLegBridge: ["DOWN", "HIPS UP"],
    lateralBandWalk: ["STEP LEFT", "STEP RIGHT"],
    pallofPress: ["CHEST", "PRESS OUT"],
    deadBug: ["READY", "EXTEND"],
    farmersCarry: ["WALK", "WALK"],
    birdDog: ["READY", "EXTEND"],
    benchPress: ["DOWN", "PRESS"],
    row: ["HANG", "PULL"],
    overheadPress: ["SHOULDER", "LOCKOUT"],
    pullup: ["HANG", "CHIN OVER"],
    dbCurl: ["DOWN", "CURL UP"],
    tricepExtension: ["BENT", "LOCKOUT"],
    walkRun: ["STRIDE", "STRIDE"],
  };

  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const int = setInterval(() => setPhase((p) => 1 - p), 1800);
    return () => clearInterval(int);
  }, [exerciseKey]);

  const lbl = labels[exerciseKey] || ["START", "END"];

  return (
    <div className="anim-wrap">
      <div className="phase-indicator">
        <span className={phase === 0 ? "active" : ""}>{lbl[0]}</span>
        <span className="divider">→</span>
        <span className={phase === 1 ? "active" : ""}>{lbl[1]}</span>
      </div>
      <svg viewBox="0 0 240 240" className="anim-svg">
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#241e1b" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="240" height="240" fill="url(#grid)" />
        <line x1="0" y1="214" x2="240" y2="214" stroke="#c7502a" strokeWidth="1" opacity="0.4" />
        {animations[exerciseKey] || <DefaultAnim />}
      </svg>
    </div>
  );
}

// ============================================================================
// Body constants — flat, minimal palette
// ============================================================================
const BODY_FILL = "#e8e3d8";
const BODY_STROKE = "#0d0a09";
const ACCENT_FILL = "#c7502a";
const ACCENT_STROKE = "#0d0a09";
const EQUIP = "#6d5f54";
const EQUIP_DARK = "#3a312b";
const STROKE_W = 2;

// ============================================================================
// Easing + animated value hook
// ============================================================================
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

// Returns a continuously oscillating value between 0 and 1
function useOscillator(duration = 1800) {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const start = performance.now();
    const loop = (now) => {
      const elapsed = (now - start) % (duration * 2);
      const raw = elapsed < duration
        ? elapsed / duration
        : 1 - (elapsed - duration) / duration;
      setT(easeInOut(raw));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [duration]);
  return t;
}

// Linear interp between two numbers
const lerp = (a, b, t) => a + (b - a) * t;

// Interpolate between two objects of {key: [x,y]} coords
function lerpPose(a, b, t) {
  const out = {};
  for (const k in a) {
    if (b[k]) out[k] = [lerp(a[k][0], b[k][0], t), lerp(a[k][1], b[k][1], t)];
    else out[k] = a[k];
  }
  return out;
}

// ============================================================================
// Flat body part primitives — rounded, uniform thickness, flat fills
// ============================================================================

// A limb: thick line with rounded caps = pill shape. Simple and clear.
function Limb({ from, to, thickness = 16, color = BODY_FILL, stroke = BODY_STROKE }) {
  return (
    <line
      x1={from[0]} y1={from[1]}
      x2={to[0]} y2={to[1]}
      stroke={stroke} strokeWidth={thickness + STROKE_W * 2}
      strokeLinecap="round"
    />
  );
}

// Inner fill for the limb (drawn on top of the stroke version)
function LimbFill({ from, to, thickness = 16, color = BODY_FILL }) {
  return (
    <line
      x1={from[0]} y1={from[1]}
      x2={to[0]} y2={to[1]}
      stroke={color} strokeWidth={thickness}
      strokeLinecap="round"
    />
  );
}

// Head — simple circle
function Head({ at, r = 15, color = BODY_FILL, stroke = BODY_STROKE }) {
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={r + STROKE_W} fill={stroke} />
      <circle cx={at[0]} cy={at[1]} r={r} fill={color} />
    </g>
  );
}

// Torso — rounded rectangle from shoulders to hips
function Torso({ shoulders, hips, width = 36, color = BODY_FILL, stroke = BODY_STROKE }) {
  const sx = shoulders[0], sy = shoulders[1];
  const hx = hips[0], hy = hips[1];
  const dx = hx - sx, dy = hy - sy;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const w = width / 2;
  const r = width / 3;

  // Path with rounded corners
  const p1 = [sx + nx * w, sy + ny * w];
  const p2 = [hx + nx * w, hy + ny * w];
  const p3 = [hx - nx * w, hy - ny * w];
  const p4 = [sx - nx * w, sy - ny * w];

  const path = `M ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} L ${p3[0]} ${p3[1]} L ${p4[0]} ${p4[1]} Z`;

  return (
    <g>
      <path d={path} fill={stroke} stroke={stroke} strokeWidth={STROKE_W * 2} strokeLinejoin="round" />
      <path d={path} fill={color} />
    </g>
  );
}

// Full figure — builds the body from parts in correct z-order
// Draws: back limbs (muted), torso, front limbs, head
function Figure({ pose, mode = "profile", accent = null, facing = "right", scale = 1 }) {
  const thighT = 18 * scale;
  const calfT = 14 * scale;
  const armT = 13 * scale;
  const forearmT = 11 * scale;
  const headR = 14 * scale;
  const torsoW = 32 * scale;

  const isAccent = (part) => accent === part;
  const fillFor = (part) => isAccent(part) ? ACCENT_FILL : BODY_FILL;

  // Render a single limb (2 segments with joint)
  const renderLimb = (hip, knee, foot, partKey, thickness1, thickness2, isBack = false) => {
    if (!hip || !knee || !foot) return null;
    const opacity = isBack ? 0.55 : 1;
    const fill = fillFor(partKey);
    return (
      <g opacity={opacity}>
        {/* Stroke layer (background/outline) */}
        <Limb from={hip} to={knee} thickness={thickness1} />
        <Limb from={knee} to={foot} thickness={thickness2} />
        {/* Fill layer */}
        <LimbFill from={hip} to={knee} thickness={thickness1} color={fill} />
        <LimbFill from={knee} to={foot} thickness={thickness2} color={fill} />
      </g>
    );
  };

  if (mode === "front") {
    return (
      <g>
        {/* Legs drawn first (behind torso) */}
        {renderLimb(pose.rHip, pose.rKnee, pose.rFoot, "rLeg", thighT, calfT)}
        {renderLimb(pose.lHip, pose.lKnee, pose.lFoot, "lLeg", thighT, calfT)}

        {/* Arms */}
        {renderLimb(pose.rShoulder, pose.rElbow, pose.rHand, "rArm", armT, forearmT)}
        {renderLimb(pose.lShoulder, pose.lElbow, pose.lHand, "lArm", armT, forearmT)}

        {/* Torso on top */}
        <Torso shoulders={pose.shoulders} hips={pose.hips} width={torsoW} />

        {/* Head */}
        {pose.head && <Head at={pose.head} r={headR} />}
      </g>
    );
  }

  // PROFILE mode
  return (
    <g>
      {/* Back leg first (behind) */}
      {renderLimb(pose.backHip, pose.backKnee, pose.backFoot, "backLeg", thighT, calfT, true)}
      {/* Back arm */}
      {renderLimb(pose.backShoulder, pose.backElbow, pose.backHand, "backArm", armT, forearmT, true)}

      {/* Torso */}
      <Torso shoulders={pose.shoulders} hips={pose.hips} width={torsoW * 0.75} />

      {/* Front leg */}
      {renderLimb(pose.hip, pose.knee, pose.foot, "leg", thighT, calfT)}

      {/* Front arm on top */}
      {renderLimb(pose.shoulder, pose.elbow, pose.hand, "arm", armT, forearmT)}

      {/* Head last */}
      {pose.head && <Head at={pose.head} r={headR} />}
    </g>
  );
}

// Dumbbell — simple flat shape with visible plates
function Dumbbell({ at, width = 20, facing = "horizontal" }) {
  const [x, y] = at;
  if (facing === "horizontal") {
    return (
      <g>
        <rect x={x - width / 2} y={y - 3} width={width} height={6} fill={BODY_STROKE} />
        <rect x={x - width / 2 - 6} y={y - 10} width="6" height="20" fill={BODY_STROKE} />
        <rect x={x - width / 2 - 5} y={y - 9} width="4" height="18" fill={ACCENT_FILL} />
        <rect x={x + width / 2} y={y - 10} width="6" height="20" fill={BODY_STROKE} />
        <rect x={x + width / 2 + 1} y={y - 9} width="4" height="18" fill={ACCENT_FILL} />
      </g>
    );
  }
  return (
    <g>
      <rect x={x - 3} y={y - width / 2} width="6" height={width} fill={BODY_STROKE} />
      <rect x={x - 10} y={y - width / 2 - 6} width="20" height="6" fill={BODY_STROKE} />
      <rect x={x - 9} y={y - width / 2 - 5} width="18" height="4" fill={ACCENT_FILL} />
      <rect x={x - 10} y={y + width / 2} width="20" height="6" fill={BODY_STROKE} />
      <rect x={x - 9} y={y + width / 2 + 1} width="18" height="4" fill={ACCENT_FILL} />
    </g>
  );
}


// ============ DEFAULT ============

function DefaultAnim() {
  const pose = {
    head: [120, 55],
    shoulders: [120, 80], hips: [120, 140],
    shoulder: [120, 80], elbow: [100, 115], hand: [95, 145],
    backShoulder: [120, 80], backElbow: [140, 115], backHand: [145, 145],
    hip: [120, 140], knee: [108, 180], foot: [108, 212],
    backHip: [120, 140], backKnee: [132, 180], backFoot: [132, 212],
  };
  return <Figure pose={pose} mode="profile" />;
}

// ============ STRETCHES ============

function AnkleMobilityAnim() {
  const t = useOscillator(1800);
  const wall = (
    <g>
      <rect x="20" y="20" width="18" height="200" fill={EQUIP_DARK} />
      <line x1="38" y1="20" x2="38" y2="220" stroke={EQUIP} strokeWidth="2" />
      <text x="46" y="45" fill="#8a7d72" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="1">WALL</text>
    </g>
  );
  // Kneeling with front foot near wall, knee drives forward toward wall
  const poseA = {
    head: [130, 95],
    shoulders: [135, 125], hips: [155, 170],
    shoulder: [135, 125], elbow: [110, 155], hand: [90, 185],
    backShoulder: [135, 125], backElbow: [140, 160], backHand: [125, 190],
    hip: [155, 170], knee: [100, 205], foot: [60, 212],    // front leg, knee pulled back
    backHip: [155, 170], backKnee: [185, 210], backFoot: [210, 212], // back knee down
  };
  const poseB = {
    ...poseA,
    knee: [75, 200], // knee drives forward toward wall
  };
  const pose = lerpPose(poseA, poseB, t);
  return <g>{wall}<Figure pose={pose} accent="leg" facing="left" /></g>;
}

function WorldsGreatestAnim() {
  const t = useOscillator(2000);
  // Deep lunge, one hand to floor, other hand rotates up
  const poseA = {
    head: [110, 105],
    shoulders: [115, 130], hips: [130, 170],
    shoulder: [115, 130], elbow: [130, 165], hand: [135, 200], // hand on ground
    backShoulder: [115, 130], backElbow: [95, 155], backHand: [80, 195], // other hand down
    hip: [130, 170], knee: [90, 205], foot: [65, 212],
    backHip: [130, 170], backKnee: [180, 185], backFoot: [215, 212],
  };
  const poseB = {
    ...poseA,
    head: [115, 95],
    backElbow: [100, 110], backHand: [85, 70], // arm rotates up toward ceiling
  };
  const pose = lerpPose(poseA, poseB, t);
  return <Figure pose={pose} accent="arm" facing="left" />;
}

function HipFlexorAnim() {
  const t = useOscillator(1800);
  const bench = (
    <g>
      <rect x="155" y="178" width="80" height="12" fill={EQUIP} rx="2" />
      <rect x="160" y="190" width="8" height="22" fill={EQUIP_DARK} />
      <rect x="220" y="190" width="8" height="22" fill={EQUIP_DARK} />
    </g>
  );
  // Kneeling couch stretch
  const poseA = {
    head: [95, 85],
    shoulders: [100, 115], hips: [110, 170],
    shoulder: [100, 115], elbow: [85, 150], hand: [80, 185],
    backShoulder: [100, 115], backElbow: [115, 150], backHand: [115, 185],
    hip: [110, 170], knee: [105, 205], foot: [70, 212],
    backHip: [110, 170], backKnee: [175, 175], backFoot: [215, 178],
  };
  const poseB = {
    ...poseA,
    head: [95, 75],
    shoulders: [100, 105],
    hips: [110, 162], // tuck pelvis - hips come up/forward slightly
  };
  const pose = lerpPose(poseA, poseB, t);
  return <g>{bench}<Figure pose={pose} accent="backArm" facing="left" /></g>;
}

function CatCowAnim() {
  const t = useOscillator(2200);
  // Profile view on all fours, spine arches/rounds
  // Cat: spine rounded up. Cow: spine dropped, head up
  const poseA = {
    // COW position (back dropped, head up)
    head: [70, 108],
    shoulders: [95, 130], hips: [175, 130],
    shoulder: [95, 130], elbow: [98, 160], hand: [98, 200],
    backShoulder: [95, 130], backElbow: [98, 160], backHand: [98, 200],
    hip: [175, 130], knee: [175, 160], foot: [175, 200],
    backHip: [175, 130], backKnee: [175, 160], backFoot: [175, 200],
  };
  const poseB = {
    ...poseA,
    // CAT position (back arched up, head down)
    head: [70, 135],
    shoulders: [95, 115],
    hips: [175, 115],
  };
  const pose = lerpPose(poseA, poseB, t);
  // Draw curved spine overlay
  const spineY = lerp(135, 105, t);
  return (
    <g>
      <Figure pose={pose} facing="left" />
      <path
        d={`M ${pose.shoulders[0]} ${pose.shoulders[1]} Q ${(pose.shoulders[0] + pose.hips[0]) / 2} ${spineY} ${pose.hips[0]} ${pose.hips[1]}`}
        stroke={ACCENT_FILL} strokeWidth="3" fill="none" opacity="0.7" strokeDasharray="2 3"
      />
    </g>
  );
}

function GluteBridgeAnim() {
  const t = useOscillator(1600);
  // Lying on back, feet planted, hips lift
  const poseA = {
    head: [45, 175],
    shoulders: [75, 180], hips: [150, 188],
    shoulder: [75, 180], elbow: [80, 198], hand: [95, 208],
    backShoulder: [75, 180], backElbow: [80, 198], backHand: [95, 208],
    hip: [150, 188], knee: [180, 160], foot: [195, 210],
    backHip: [150, 188], backKnee: [180, 160], backFoot: [195, 210],
  };
  const poseB = {
    ...poseA,
    shoulders: [75, 180], // shoulders stay down
    hips: [150, 150], // hips drive up
    hip: [150, 150],
    backHip: [150, 150],
    knee: [180, 150], // knee stays at roughly same height
    backKnee: [180, 150],
  };
  const pose = lerpPose(poseA, poseB, t);
  return <Figure pose={pose} accent="leg" facing="right" />;
}

// ============ LEG DAY 1 ============

function DeadliftAnim() {
  const t = useOscillator(1900);
  // Trap bar deadlift, front-view for clarity (can see both hands on handles)
  const poseA = {
    // Setup: bent over, grip handles
    head: [120, 95], shoulders: [120, 118], hips: [120, 148],
    lShoulder: [100, 120], rShoulder: [140, 120],
    lElbow: [93, 145], lHand: [90, 178],
    rElbow: [147, 145], rHand: [150, 178],
    lHip: [108, 148], rHip: [132, 148],
    lKnee: [102, 185], lFoot: [98, 212],
    rKnee: [138, 185], rFoot: [142, 212],
  };
  const poseB = {
    // Standing tall
    head: [120, 55], shoulders: [120, 80], hips: [120, 132],
    lShoulder: [100, 82], rShoulder: [140, 82],
    lElbow: [95, 112], lHand: [92, 150],
    rElbow: [145, 112], rHand: [148, 150],
    lHip: [108, 132], rHip: [132, 132],
    lKnee: [104, 175], lFoot: [98, 212],
    rKnee: [136, 175], rFoot: [142, 212],
  };
  const pose = lerpPose(poseA, poseB, t);
  const barY = pose.lHand[1];
  return (
    <g>
      <Figure pose={pose} mode="front" />
      {/* Trap bar frame — hexagonal handles */}
      <g stroke={ACCENT_FILL} strokeWidth="3" fill="none">
        <rect x={pose.lHand[0] - 12} y={barY - 8} width="24" height="4" fill={ACCENT_FILL} rx="1" />
        <rect x={pose.rHand[0] - 12} y={barY - 8} width="24" height="4" fill={ACCENT_FILL} rx="1" />
        <line x1={pose.lHand[0] + 12} y1={barY - 6} x2={pose.rHand[0] - 12} y2={barY - 6} strokeWidth="3" />
      </g>
      {/* Plates */}
      <circle cx={pose.lHand[0] - 24} cy={barY - 4} r="20" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1.5" />
      <circle cx={pose.lHand[0] - 24} cy={barY - 4} r="5" fill="#2a1a10" />
      <circle cx={pose.rHand[0] + 24} cy={barY - 4} r="20" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1.5" />
      <circle cx={pose.rHand[0] + 24} cy={barY - 4} r="5" fill="#2a1a10" />
    </g>
  );
}

function SquatAnim() {
  const t = useOscillator(1700);
  // Front view: goblet squat with dumbbell at chest
  const poseA = {
    // Standing
    head: [120, 50], shoulders: [120, 75], hips: [120, 128],
    lShoulder: [100, 78], rShoulder: [140, 78],
    lElbow: [105, 105], lHand: [115, 118],
    rElbow: [135, 105], rHand: [125, 118],
    lHip: [108, 128], rHip: [132, 128],
    lKnee: [104, 170], lFoot: [98, 212],
    rKnee: [136, 170], rFoot: [142, 212],
  };
  const poseB = {
    // Bottom of squat
    head: [120, 90], shoulders: [120, 112], hips: [120, 168],
    lShoulder: [100, 115], rShoulder: [140, 115],
    lElbow: [105, 140], lHand: [115, 155],
    rElbow: [135, 140], rHand: [125, 155],
    lHip: [108, 168], rHip: [132, 168],
    lKnee: [88, 193], lFoot: [90, 212],
    rKnee: [152, 193], rFoot: [150, 212],
  };
  const pose = lerpPose(poseA, poseB, t);
  const dbX = (pose.lHand[0] + pose.rHand[0]) / 2;
  const dbY = pose.lHand[1];
  return (
    <g>
      <Figure pose={pose} mode="front" />
      <Dumbbell at={[dbX, dbY]} width={22} facing="vertical" />
    </g>
  );
}

function BulgarianAnim() {
  const t = useOscillator(1800);
  const bench = (
    <g>
      <rect x="170" y="175" width="65" height="10" fill={EQUIP} rx="2" />
      <rect x="175" y="185" width="8" height="27" fill={EQUIP_DARK} />
      <rect x="222" y="185" width="8" height="27" fill={EQUIP_DARK} />
    </g>
  );
  // Profile view - front leg works hard, back foot elevated
  const poseA = {
    // Top position
    head: [100, 60],
    shoulders: [100, 85], hips: [100, 140],
    shoulder: [100, 85], elbow: [80, 115], hand: [75, 150],
    backShoulder: [100, 85], backElbow: [120, 115], backHand: [125, 150],
    hip: [100, 140], knee: [98, 180], foot: [98, 212], // front leg almost straight
    backHip: [100, 140], backKnee: [155, 170], backFoot: [195, 180], // back foot on bench
  };
  const poseB = {
    // Bottom position
    head: [100, 95],
    shoulders: [100, 120], hips: [100, 165],
    shoulder: [100, 120], elbow: [80, 150], hand: [75, 185],
    backShoulder: [100, 120], backElbow: [120, 150], backHand: [125, 185],
    hip: [100, 165], knee: [80, 195], foot: [98, 212], // front knee bent forward
    backHip: [100, 165], backKnee: [165, 195], backFoot: [195, 180], // back knee drops
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      {bench}
      <Figure pose={pose} accent="leg" facing="left" />
      <Dumbbell at={pose.hand} width={16} facing="vertical" />
      <Dumbbell at={pose.backHand} width={16} facing="vertical" />
    </g>
  );
}

function RDLAnim() {
  const t = useOscillator(1800);
  // Profile view: hinge at hips, DBs travel down legs
  const poseA = {
    // Standing tall
    head: [120, 55],
    shoulders: [120, 80], hips: [120, 135],
    shoulder: [120, 80], elbow: [115, 108], hand: [112, 142],
    backShoulder: [120, 80], backElbow: [125, 108], backHand: [128, 142],
    hip: [120, 135], knee: [116, 175], foot: [115, 212],
    backHip: [120, 135], backKnee: [124, 175], backFoot: [125, 212],
  };
  const poseB = {
    // Hinged position - hips back, torso angled forward
    head: [75, 115],
    shoulders: [90, 125], hips: [135, 148],
    shoulder: [90, 125], elbow: [105, 150], hand: [108, 185],
    backShoulder: [90, 125], backElbow: [115, 150], backHand: [118, 185],
    hip: [135, 148], knee: [128, 180], foot: [115, 212],
    backHip: [135, 148], backKnee: [138, 180], backFoot: [125, 212],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      <Figure pose={pose} facing="left" />
      <Dumbbell at={pose.hand} width={18} facing="vertical" />
    </g>
  );
}

function CalfRaiseAnim() {
  const t = useOscillator(1300);
  const step = (
    <g>
      <rect x="75" y="208" width="90" height="8" fill={EQUIP} />
      <line x1="75" y1="216" x2="165" y2="216" stroke={EQUIP_DARK} strokeWidth="3" />
    </g>
  );
  // Front view, rising onto toes
  const poseA = {
    head: [120, 55], shoulders: [120, 80], hips: [120, 135],
    lShoulder: [100, 82], rShoulder: [140, 82],
    lElbow: [95, 115], lHand: [92, 150],
    rElbow: [145, 115], rHand: [148, 150],
    lHip: [108, 135], rHip: [132, 135],
    lKnee: [108, 175], lFoot: [108, 210],
    rKnee: [132, 175], rFoot: [132, 210],
  };
  const poseB = {
    ...poseA,
    head: [120, 38], shoulders: [120, 63], hips: [120, 118],
    lShoulder: [100, 65], rShoulder: [140, 65],
    lElbow: [95, 98], lHand: [92, 133],
    rElbow: [145, 98], rHand: [148, 133],
    lHip: [108, 118], rHip: [132, 118],
    lKnee: [108, 158], lFoot: [108, 204],
    rKnee: [132, 158], rFoot: [132, 204],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      {step}
      <Figure pose={pose} mode="front" accent="lLeg" />
      <Dumbbell at={pose.rHand} width={14} facing="vertical" />
    </g>
  );
}

function SeatedCalfAnim() {
  const t = useOscillator(1300);
  const bench = <rect x="60" y="158" width="80" height="12" fill={EQUIP} rx="2" />;
  const block = <rect x="155" y="200" width="35" height="10" fill={EQUIP} />;
  // Seated profile view
  const poseA = {
    head: [95, 90],
    shoulders: [100, 118], hips: [130, 155],
    shoulder: [100, 118], elbow: [115, 135], hand: [135, 155],
    backShoulder: [100, 118], backElbow: [115, 135], backHand: [135, 155],
    hip: [130, 155], knee: [165, 165], foot: [175, 210],
    backHip: [130, 155], backKnee: [165, 165], backFoot: [175, 210],
  };
  const poseB = {
    ...poseA,
    foot: [175, 200],
    backFoot: [175, 200],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      {bench}{block}
      <Figure pose={pose} accent="leg" facing="right" />
      {/* Weight on thighs */}
      <rect x="115" y="138" width="40" height="14" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1" rx="2" />
    </g>
  );
}

// ============ LEG DAY 2 ============

function StepUpAnim() {
  const t = useOscillator(2000);
  const box = (
    <g>
      <rect x="145" y="145" width="75" height="70" fill={EQUIP} />
      <rect x="145" y="145" width="75" height="8" fill={EQUIP_DARK} />
    </g>
  );
  const poseA = {
    // Before step-up: on ground, front foot on box
    head: [95, 70], shoulders: [95, 98], hips: [95, 150],
    lShoulder: [75, 100], rShoulder: [115, 100],
    lElbow: [70, 130], lHand: [68, 165],
    rElbow: [120, 130], rHand: [122, 165],
    lHip: [85, 150], rHip: [105, 150],
    lKnee: [100, 180], lFoot: [155, 150], // front foot on box
    rKnee: [100, 185], rFoot: [100, 212],
  };
  const poseB = {
    // Standing on box
    head: [175, 50], shoulders: [175, 78], hips: [175, 130],
    lShoulder: [155, 80], rShoulder: [195, 80],
    lElbow: [150, 110], lHand: [148, 145],
    rElbow: [200, 110], rHand: [202, 145],
    lHip: [165, 130], rHip: [185, 130],
    lKnee: [168, 170], lFoot: [165, 148],
    rKnee: [185, 175], rFoot: [190, 212],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      {box}
      <Figure pose={pose} mode="front" accent="lLeg" />
      <Dumbbell at={pose.lHand} width={14} facing="vertical" />
      <Dumbbell at={pose.rHand} width={14} facing="vertical" />
    </g>
  );
}

function SingleLegBridgeAnim() {
  const t = useOscillator(1600);
  // Lying, one leg extended up, other leg drives hips up
  const poseA = {
    head: [45, 175],
    shoulders: [75, 180], hips: [140, 190],
    shoulder: [75, 180], elbow: [80, 200], hand: [95, 208],
    backShoulder: [75, 180], backElbow: [80, 200], backHand: [95, 208],
    hip: [140, 190], knee: [170, 165], foot: [185, 210], // planted leg
    backHip: [140, 190], backKnee: [195, 140], backFoot: [220, 115], // raised leg
  };
  const poseB = {
    ...poseA,
    hips: [140, 155],
    hip: [140, 155], backHip: [140, 155],
    knee: [170, 150],
    backKnee: [195, 115], backFoot: [220, 80],
  };
  const pose = lerpPose(poseA, poseB, t);
  return <Figure pose={pose} accent="leg" facing="right" />;
}

function LateralWalkAnim() {
  const t = useOscillator(1600);
  // Half-squat position, stepping sideways. The body stays in squat the whole time
  // Footprints on the floor show where feet have been
  const poseA = {
    // Left stance: body on left side
    head: [95, 85], shoulders: [95, 115], hips: [95, 155],
    lShoulder: [75, 118], rShoulder: [115, 118],
    lElbow: [68, 150], lHand: [62, 175],
    rElbow: [122, 150], rHand: [128, 175],
    lHip: [82, 155], rHip: [108, 155],
    lKnee: [72, 188], lFoot: [62, 212],   // outer foot wide
    rKnee: [118, 188], rFoot: [128, 212], // inner foot
  };
  const poseB = {
    // Right stance: body on right side
    head: [145, 85], shoulders: [145, 115], hips: [145, 155],
    lShoulder: [125, 118], rShoulder: [165, 118],
    lElbow: [118, 150], lHand: [112, 175],
    rElbow: [172, 150], rHand: [178, 175],
    lHip: [132, 155], rHip: [158, 155],
    lKnee: [122, 188], lFoot: [112, 212],
    rKnee: [168, 188], rFoot: [178, 212],
  };
  const pose = lerpPose(poseA, poseB, t);
  // Direction arrow
  const arrowX = t > 0.5 ? 195 : 45;
  const arrowDir = t > 0.5 ? 1 : -1;
  return (
    <g>
      {/* Footprint trail on ground - showing lateral movement */}
      <g opacity="0.4">
        <ellipse cx="45" cy="218" rx="8" ry="3" fill={ACCENT_FILL} />
        <ellipse cx="75" cy="218" rx="8" ry="3" fill={ACCENT_FILL} opacity="0.6" />
        <ellipse cx="165" cy="218" rx="8" ry="3" fill={ACCENT_FILL} opacity="0.6" />
        <ellipse cx="195" cy="218" rx="8" ry="3" fill={ACCENT_FILL} />
      </g>
      {/* Direction arrow */}
      <g transform={`translate(${arrowX}, 60) scale(${arrowDir}, 1)`}>
        <path d="M 0 0 L 15 8 L 0 16 Z" fill={ACCENT_FILL} opacity="0.8" />
        <line x1="-20" y1="8" x2="0" y2="8" stroke={ACCENT_FILL} strokeWidth="3" opacity="0.8" />
      </g>
      <Figure pose={pose} mode="front" />
      {/* Band between knees - curves as body moves */}
      <path
        d={`M ${pose.lKnee[0]} ${pose.lKnee[1] + 4} Q ${(pose.lKnee[0] + pose.rKnee[0]) / 2} ${pose.lKnee[1] + 14} ${pose.rKnee[0]} ${pose.rKnee[1] + 4}`}
        stroke={ACCENT_FILL} strokeWidth="3" fill="none" strokeDasharray="5 3" opacity="0.9"
      />
    </g>
  );
}

function PallofAnim() {
  const t = useOscillator(1700);
  const cable = (
    <g>
      <rect x="15" y="20" width="12" height="200" fill={EQUIP_DARK} />
      <circle cx="27" cy="120" r="5" fill={EQUIP} stroke={ACCENT_STROKE} strokeWidth="1.5" />
      <text x="35" y="45" fill="#8a7d72" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="1">CABLE</text>
    </g>
  );
  // Front view: pressing straight out, both hands together
  const poseA = {
    // Hands at chest
    head: [130, 70], shoulders: [130, 100], hips: [130, 152],
    lShoulder: [112, 102], rShoulder: [148, 102],
    lElbow: [125, 120], lHand: [145, 118],
    rElbow: [145, 120], rHand: [152, 118],
    lHip: [118, 152], rHip: [142, 152],
    lKnee: [112, 188], lFoot: [108, 212],
    rKnee: [148, 188], rFoot: [152, 212],
  };
  const poseB = {
    ...poseA,
    lElbow: [140, 118], lHand: [185, 118],
    rElbow: [150, 118], rHand: [190, 118],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      {cable}
      <Figure pose={pose} mode="front" accent="rArm" />
      <line x1="27" y1="120" x2={pose.rHand[0]} y2={pose.rHand[1]}
        stroke={ACCENT_FILL} strokeWidth="2" strokeDasharray="4 3" />
      <rect x={pose.rHand[0] + 2} y={pose.rHand[1] - 8} width="12" height="16" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1" rx="2" />
    </g>
  );
}

function DeadBugAnim() {
  const t = useOscillator(1900);
  // TOP-DOWN bird's eye view of person lying on back on the floor
  // Head at top, feet at bottom, arms reaching up (which is out of screen toward viewer)
  // Opposite arm + leg extend outward, other stays bent

  // Draw custom because this is a unique perspective
  // Core body: head circle at top, torso rectangle, hips at bottom
  const headY = 55;
  const shoulderY = 85;
  const hipY = 155;

  // Animate: left arm extends out while right leg extends out
  const lArmExtend = t;      // 0 = bent at 90, 1 = extended straight
  const rLegExtend = t;

  // Bent position (knees up toward viewer / above person)
  // Extended: arm reaches past head, leg reaches past feet
  const lElbowX = lerp(90, 75, lArmExtend);
  const lElbowY = lerp(100, 85, lArmExtend);
  const lHandX = lerp(75, 60, lArmExtend);
  const lHandY = lerp(75, 40, lArmExtend);  // hand extends up/past head

  const rKneeX = lerp(135, 155, rLegExtend);
  const rKneeY = lerp(140, 175, rLegExtend);
  const rFootX = lerp(145, 190, rLegExtend);
  const rFootY = lerp(115, 210, rLegExtend);  // foot extends out past feet

  return (
    <g>
      {/* Floor/mat indicator - person is lying on this */}
      <rect x="60" y="30" width="120" height="185" fill="#1a1614" stroke={EQUIP_DARK} strokeWidth="1" rx="8" opacity="0.5" />
      <text x="120" y="25" fill={EQUIP} fontSize="8" fontFamily="JetBrains Mono" letterSpacing="1" textAnchor="middle">TOP VIEW</text>

      {/* Right arm - stays bent (forearm pointing up) */}
      <line x1="150" y1={shoulderY} x2="165" y2="100" stroke={BODY_STROKE} strokeWidth="17" strokeLinecap="round" />
      <line x1="150" y1={shoulderY} x2="165" y2="100" stroke={BODY_FILL} strokeWidth="13" strokeLinecap="round" />
      <line x1="165" y1="100" x2="165" y2="75" stroke={BODY_STROKE} strokeWidth="15" strokeLinecap="round" />
      <line x1="165" y1="100" x2="165" y2="75" stroke={BODY_FILL} strokeWidth="11" strokeLinecap="round" />

      {/* Left arm - ANIMATES: extends straight up past head */}
      <line x1="90" y1={shoulderY} x2={lElbowX} y2={lElbowY} stroke={BODY_STROKE} strokeWidth="17" strokeLinecap="round" />
      <line x1="90" y1={shoulderY} x2={lElbowX} y2={lElbowY} stroke={ACCENT_FILL} strokeWidth="13" strokeLinecap="round" />
      <line x1={lElbowX} y1={lElbowY} x2={lHandX} y2={lHandY} stroke={BODY_STROKE} strokeWidth="15" strokeLinecap="round" />
      <line x1={lElbowX} y1={lElbowY} x2={lHandX} y2={lHandY} stroke={ACCENT_FILL} strokeWidth="11" strokeLinecap="round" />

      {/* Left leg - stays bent (knee pointing up) */}
      <line x1="105" y1={hipY} x2="100" y2="130" stroke={BODY_STROKE} strokeWidth="22" strokeLinecap="round" />
      <line x1="105" y1={hipY} x2="100" y2="130" stroke={BODY_FILL} strokeWidth="18" strokeLinecap="round" />
      <line x1="100" y1="130" x2="100" y2="105" stroke={BODY_STROKE} strokeWidth="18" strokeLinecap="round" />
      <line x1="100" y1="130" x2="100" y2="105" stroke={BODY_FILL} strokeWidth="14" strokeLinecap="round" />

      {/* Right leg - ANIMATES: extends straight down past feet */}
      <line x1="135" y1={hipY} x2={rKneeX} y2={rKneeY} stroke={BODY_STROKE} strokeWidth="22" strokeLinecap="round" />
      <line x1="135" y1={hipY} x2={rKneeX} y2={rKneeY} stroke={ACCENT_FILL} strokeWidth="18" strokeLinecap="round" />
      <line x1={rKneeX} y1={rKneeY} x2={rFootX} y2={rFootY} stroke={BODY_STROKE} strokeWidth="18" strokeLinecap="round" />
      <line x1={rKneeX} y1={rKneeY} x2={rFootX} y2={rFootY} stroke={ACCENT_FILL} strokeWidth="14" strokeLinecap="round" />

      {/* Torso - rectangle */}
      <rect x="92" y={shoulderY} width="56" height={hipY - shoulderY} fill={BODY_STROKE} rx="4" />
      <rect x="95" y={shoulderY + 3} width="50" height={hipY - shoulderY - 6} fill={BODY_FILL} rx="3" />

      {/* Head at top - circle */}
      <circle cx="120" cy={headY} r="18" fill={BODY_STROKE} />
      <circle cx="120" cy={headY} r="15" fill={BODY_FILL} />
    </g>
  );
}

function FarmersCarryAnim() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const start = performance.now();
    const loop = (now) => {
      setTick((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Walking cycle: alternating foot lift, subtle bob, weight swing
  const stride = Math.sin(tick * 4); // -1 to 1, left/right stride
  const bob = Math.abs(Math.sin(tick * 4)) * 3; // up bob on each step
  const scroll = (tick * 40) % 40; // ground scroll

  // Lift whichever foot is forward
  const lFootLift = stride > 0 ? Math.abs(stride) * 8 : 0;
  const rFootLift = stride < 0 ? Math.abs(stride) * 8 : 0;

  const pose = {
    head: [120, 52 - bob],
    shoulders: [120, 78 - bob],
    hips: [120, 132 - bob],
    lShoulder: [100, 80 - bob],
    rShoulder: [140, 80 - bob],
    lElbow: [95, 112 - bob],
    lHand: [92, 148 - bob],
    rElbow: [145, 112 - bob],
    rHand: [148, 148 - bob],
    lHip: [108, 132 - bob],
    rHip: [132, 132 - bob],
    lKnee: [104, 172 - bob],
    lFoot: [98, 212 - lFootLift],
    rKnee: [136, 172 - bob],
    rFoot: [142, 212 - rFootLift],
  };

  return (
    <g>
      {/* Scrolling ground lines — communicate forward motion */}
      <g opacity="0.5">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = -40 + i * 40 + scroll;
          return (
            <line
              key={i}
              x1={x} y1="218" x2={x + 20} y2="218"
              stroke={ACCENT_FILL} strokeWidth="2"
            />
          );
        })}
      </g>

      {/* Speed lines behind the figure */}
      <g opacity="0.3">
        <line x1="45" y1="120" x2="75" y2="120" stroke={ACCENT_FILL} strokeWidth="2" />
        <line x1="50" y1="140" x2="80" y2="140" stroke={ACCENT_FILL} strokeWidth="2" />
        <line x1="40" y1="160" x2="75" y2="160" stroke={ACCENT_FILL} strokeWidth="2" />
      </g>

      <Figure pose={pose} mode="front" />

      {/* Heavy dumbbells hang from hands */}
      <Dumbbell at={pose.lHand} width={22} facing="vertical" />
      <Dumbbell at={pose.rHand} width={22} facing="vertical" />

      {/* Direction arrow above */}
      <g opacity="0.6">
        <line x1="180" y1="50" x2="215" y2="50" stroke={ACCENT_FILL} strokeWidth="3" />
        <path d="M 215 50 L 205 44 L 205 56 Z" fill={ACCENT_FILL} />
      </g>
    </g>
  );
}

function BirdDogAnim() {
  const t = useOscillator(1900);
  // Profile view on all fours
  const poseA = {
    head: [60, 115],
    shoulders: [90, 130], hips: [170, 130],
    shoulder: [90, 130], elbow: [92, 165], hand: [92, 200],
    backShoulder: [90, 130], backElbow: [92, 165], backHand: [92, 200],
    hip: [170, 130], knee: [170, 165], foot: [170, 200],
    backHip: [170, 130], backKnee: [170, 165], backFoot: [170, 200],
  };
  const poseB = {
    ...poseA,
    shoulder: [90, 130], elbow: [70, 120], hand: [35, 110], // arm extends forward
    backKnee: [190, 120], backFoot: [220, 105], // opposite leg extends back
  };
  const pose = lerpPose(poseA, poseB, t);
  return <Figure pose={pose} accent="arm" facing="left" />;
}

// ============ UPPER ============

function BenchAnim() {
  const t = useOscillator(1500);
  const bench = (
    <g>
      <rect x="40" y="155" width="160" height="14" fill={EQUIP} rx="2" />
      <rect x="45" y="155" width="150" height="5" fill={EQUIP_DARK} />
      <rect x="50" y="169" width="8" height="48" fill={EQUIP_DARK} />
      <rect x="182" y="169" width="8" height="48" fill={EQUIP_DARK} />
    </g>
  );
  // Side view lying on bench pressing up
  const poseA = {
    // Bar at chest
    head: [55, 148],
    shoulders: [85, 155], hips: [160, 158],
    shoulder: [85, 155], elbow: [95, 135], hand: [115, 120],
    backShoulder: [85, 155], backElbow: [95, 135], backHand: [115, 120],
    hip: [160, 158], knee: [190, 175], foot: [195, 212],
    backHip: [160, 158], backKnee: [190, 175], backFoot: [195, 212],
  };
  const poseB = {
    ...poseA,
    shoulder: [85, 155], elbow: [100, 120], hand: [115, 80],
    backShoulder: [85, 155], backElbow: [100, 120], backHand: [115, 80],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      {bench}
      <Figure pose={pose} accent="arm" facing="right" />
      {/* Barbell */}
      <line x1={pose.hand[0] - 35} y1={pose.hand[1]} x2={pose.hand[0] + 35} y2={pose.hand[1]}
        stroke={ACCENT_FILL} strokeWidth="4" />
      <circle cx={pose.hand[0] - 42} cy={pose.hand[1]} r="14" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1.5" />
      <circle cx={pose.hand[0] - 42} cy={pose.hand[1]} r="4" fill="#2a1a10" />
      <circle cx={pose.hand[0] + 42} cy={pose.hand[1]} r="14" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1.5" />
      <circle cx={pose.hand[0] + 42} cy={pose.hand[1]} r="4" fill="#2a1a10" />
    </g>
  );
}

function RowAnim() {
  const t = useOscillator(1400);
  // Profile view, bent over row
  const poseA = {
    // DB hanging
    head: [65, 105],
    shoulders: [90, 120], hips: [160, 140],
    shoulder: [90, 120], elbow: [95, 155], hand: [95, 190],
    backShoulder: [90, 120], backElbow: [95, 155], backHand: [95, 190],
    hip: [160, 140], knee: [165, 175], foot: [165, 212],
    backHip: [160, 140], backKnee: [165, 175], backFoot: [165, 212],
  };
  const poseB = {
    ...poseA,
    shoulder: [90, 120], elbow: [110, 110], hand: [100, 145],
    backShoulder: [90, 120], backElbow: [110, 110], backHand: [100, 145],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      <Figure pose={pose} accent="arm" facing="left" />
      <Dumbbell at={pose.hand} width={18} facing="horizontal" />
    </g>
  );
}

function OHPAnim() {
  const t = useOscillator(1500);
  // Front view - both arms press overhead
  const poseA = {
    head: [120, 55], shoulders: [120, 80], hips: [120, 135],
    lShoulder: [100, 82], rShoulder: [140, 82],
    lElbow: [85, 100], lHand: [90, 75],
    rElbow: [155, 100], rHand: [150, 75],
    lHip: [108, 135], rHip: [132, 135],
    lKnee: [104, 175], lFoot: [98, 212],
    rKnee: [136, 175], rFoot: [142, 212],
  };
  const poseB = {
    ...poseA,
    lElbow: [108, 60], lHand: [110, 30],
    rElbow: [132, 60], rHand: [130, 30],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      <Figure pose={pose} mode="front" />
      <line x1={pose.lHand[0] - 30} y1={pose.lHand[1]} x2={pose.rHand[0] + 30} y2={pose.rHand[1]}
        stroke={ACCENT_FILL} strokeWidth="4" />
      <circle cx={pose.lHand[0] - 38} cy={pose.lHand[1]} r="13" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1.5" />
      <circle cx={pose.lHand[0] - 38} cy={pose.lHand[1]} r="3.5" fill="#2a1a10" />
      <circle cx={pose.rHand[0] + 38} cy={pose.rHand[1]} r="13" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1.5" />
      <circle cx={pose.rHand[0] + 38} cy={pose.rHand[1]} r="3.5" fill="#2a1a10" />
    </g>
  );
}

function PullupAnim() {
  const t = useOscillator(1700);
  const bar = (
    <g>
      <rect x="30" y="30" width="180" height="8" fill={ACCENT_FILL} stroke={ACCENT_STROKE} strokeWidth="1.5" rx="2" />
      <rect x="20" y="20" width="14" height="30" fill={EQUIP_DARK} />
      <rect x="206" y="20" width="14" height="30" fill={EQUIP_DARK} />
    </g>
  );
  const poseA = {
    // Hanging
    head: [120, 78], shoulders: [120, 103], hips: [120, 155],
    lShoulder: [100, 105], rShoulder: [140, 105],
    lElbow: [95, 70], lHand: [95, 40],
    rElbow: [145, 70], rHand: [145, 40],
    lHip: [108, 155], rHip: [132, 155],
    lKnee: [105, 200], lFoot: [105, 225],
    rKnee: [135, 200], rFoot: [135, 225],
  };
  const poseB = {
    // Chin over bar
    head: [120, 45], shoulders: [120, 73], hips: [120, 125],
    lShoulder: [100, 75], rShoulder: [140, 75],
    lElbow: [95, 55], lHand: [95, 40],
    rElbow: [145, 55], rHand: [145, 40],
    lHip: [108, 125], rHip: [132, 125],
    lKnee: [105, 175], lFoot: [105, 200],
    rKnee: [135, 175], rFoot: [135, 200],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      {bar}
      <Figure pose={pose} mode="front" />
    </g>
  );
}

function CurlAnim() {
  const t = useOscillator(1400);
  // Front view, biceps curl
  const poseA = {
    head: [120, 55], shoulders: [120, 80], hips: [120, 135],
    lShoulder: [100, 82], rShoulder: [140, 82],
    lElbow: [98, 115], lHand: [92, 148],
    rElbow: [142, 115], rHand: [148, 148],
    lHip: [108, 135], rHip: [132, 135],
    lKnee: [104, 175], lFoot: [98, 212],
    rKnee: [136, 175], rFoot: [142, 212],
  };
  const poseB = {
    ...poseA,
    lElbow: [100, 115], lHand: [112, 80],
    rElbow: [140, 115], rHand: [128, 80],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      <Figure pose={pose} mode="front" accent="lArm" />
      <Dumbbell at={pose.lHand} width={16} facing="horizontal" />
      <Dumbbell at={pose.rHand} width={16} facing="horizontal" />
    </g>
  );
}

function TricepAnim() {
  const t = useOscillator(1400);
  const cable = (
    <g>
      <rect x="40" y="15" width="160" height="8" fill={EQUIP_DARK} />
      <line x1="120" y1="23" x2="120" y2="65" stroke={EQUIP} strokeWidth="3" />
      <circle cx="120" cy="65" r="4" fill={EQUIP} />
    </g>
  );
  // Front view, tricep pushdown
  const poseA = {
    // Elbows bent, hands up
    head: [120, 95], shoulders: [120, 120], hips: [120, 168],
    lShoulder: [100, 122], rShoulder: [140, 122],
    lElbow: [98, 150], lHand: [108, 80],
    rElbow: [142, 150], rHand: [132, 80],
    lHip: [108, 168], rHip: [132, 168],
    lKnee: [104, 195], lFoot: [98, 212],
    rKnee: [136, 195], rFoot: [142, 212],
  };
  const poseB = {
    ...poseA,
    lElbow: [100, 150], lHand: [90, 180],
    rElbow: [140, 150], rHand: [150, 180],
  };
  const pose = lerpPose(poseA, poseB, t);
  return (
    <g>
      {cable}
      <Figure pose={pose} mode="front" accent="lArm" />
      {/* Rope */}
      <line x1="120" y1="65" x2={pose.lHand[0]} y2={pose.lHand[1]}
        stroke={ACCENT_FILL} strokeWidth="2.5" />
      <line x1="120" y1="65" x2={pose.rHand[0]} y2={pose.rHand[1]}
        stroke={ACCENT_FILL} strokeWidth="2.5" />
    </g>
  );
}

// ============ RUN ============

function RunAnim() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const start = performance.now();
    const loop = (now) => {
      setPhase(((now - start) / 400) % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const bob = Math.sin(phase * Math.PI * 2) * 4;
  const swing = Math.sin(phase * Math.PI * 2) * 25;
  // Profile view running
  const pose = {
    head: [120, 55 + bob],
    shoulders: [120, 82 + bob], hips: [120, 135 + bob],
    shoulder: [120, 82 + bob], elbow: [105 - swing / 2, 110 + bob], hand: [115 - swing, 135 + bob - Math.abs(swing) / 4],
    backShoulder: [120, 82 + bob], backElbow: [135 + swing / 2, 110 + bob], backHand: [125 + swing, 135 + bob - Math.abs(swing) / 4],
    hip: [120, 135 + bob], knee: [110 - swing / 2, 175 + bob], foot: [95 - swing, 205 + bob + Math.abs(swing) / 3],
    backHip: [120, 135 + bob], backKnee: [130 + swing / 2, 175 + bob], backFoot: [145 + swing, 205 + bob + Math.abs(swing) / 3],
  };
  return <Figure pose={pose} facing="right" />;
}


// ============================================================================
// TIMER COMPONENT
// ============================================================================

function Timer({ initialSeconds = 60, onClose }) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(false);
  const [presetTime, setPresetTime] = useState(initialSeconds);

  useEffect(() => {
    if (!running) return;
    if (seconds <= 0) {
      setRunning(false);
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [running, seconds]);

  const presets = [30, 60, 90, 120, 180];
  const pct = (seconds / presetTime) * 100;

  return (
    <div className="timer-panel">
      <div className="timer-header">
        <span className="timer-label">Timer</span>
        <button className="x-btn" onClick={onClose}><X size={16} /></button>
      </div>
      <div className="timer-ring-wrap">
        <svg viewBox="0 0 120 120" className="timer-ring">
          <circle cx="60" cy="60" r="52" stroke="#2a2420" strokeWidth="8" fill="none" />
          <circle
            cx="60" cy="60" r="52"
            stroke="#c7502a"
            strokeWidth="8"
            fill="none"
            strokeDasharray={2 * Math.PI * 52}
            strokeDashoffset={2 * Math.PI * 52 * (1 - pct / 100)}
            transform="rotate(-90 60 60)"
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div className="timer-display">
          {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
        </div>
      </div>
      <div className="timer-controls">
        <button className="btn-circle" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button className="btn-circle" onClick={() => { setRunning(false); setSeconds(presetTime); }}>
          <RotateCcw size={18} />
        </button>
      </div>
      <div className="preset-row">
        {presets.map((p) => (
          <button
            key={p}
            className={`preset-btn ${presetTime === p ? "active" : ""}`}
            onClick={() => { setPresetTime(p); setSeconds(p); setRunning(false); }}
          >
            {p < 60 ? `${p}s` : `${p / 60}m`}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// EXERCISE DETAIL MODAL
// ============================================================================

function ExerciseDetail({ exerciseKey, onClose, onLogSet, loggedSets, dayKey }) {
  const ex = exercises[exerciseKey];
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [showTimer, setShowTimer] = useState(false);
  const thisLog = loggedSets[dayKey]?.[exerciseKey] || [];

  if (!ex) return null;

  const handleLog = () => {
    if (!reps) return;
    onLogSet(dayKey, exerciseKey, { weight: weight || "-", reps, at: Date.now() });
    setReps("");
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-category">{ex.category.toUpperCase()}</div>
            <h2 className="modal-title">{ex.name}</h2>
            <div className="modal-duration">{ex.duration}</div>
          </div>
          <button className="x-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="modal-body">
          <AnimatedFigure exerciseKey={exerciseKey} />

          <div className="section">
            <h3 className="section-h">Step by step</h3>
            <ol className="cue-list">
              {ex.cues.map((c, i) => (
                <li key={i}><span className="cue-num">{i + 1}</span>{c}</li>
              ))}
            </ol>
          </div>

          <div className="why-box">
            <div className="why-label">WHY THIS MATTERS</div>
            <p>{ex.why}</p>
          </div>

          {ex.category !== "stretch" && ex.category !== "run" && (
            <div className="section">
              <h3 className="section-h">Log a set</h3>
              <div className="log-row">
                <div className="input-group">
                  <label>Weight (kg)</label>
                  <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="—" />
                </div>
                <div className="input-group">
                  <label>Reps</label>
                  <input type="number" value={reps} onChange={(e) => setReps(e.target.value)} placeholder="—" />
                </div>
                <button className="btn-primary" onClick={handleLog} disabled={!reps}>
                  <Plus size={16} /> Log
                </button>
              </div>

              {thisLog.length > 0 && (
                <div className="sets-log">
                  {thisLog.map((s, i) => (
                    <div key={i} className="set-chip">
                      Set {i + 1}: {s.weight}{s.weight !== "-" ? "kg" : ""} × {s.reps}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <button className="btn-secondary full" onClick={() => setShowTimer((s) => !s)}>
            <Clock size={16} /> {showTimer ? "Hide" : "Show"} Rest Timer
          </button>

          {showTimer && <Timer initialSeconds={90} onClose={() => setShowTimer(false)} />}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APP
// ============================================================================

export default function TrainingApp() {
  const today = new Date().getDay();
  const todayIdx = today === 0 ? 6 : today - 1;
  const [selectedDay, setSelectedDay] = useState(todayIdx);
  const [activeExercise, setActiveExercise] = useState(null);
  const [loggedSets, setLoggedSets] = useState({});
  const [completedStretches, setCompletedStretches] = useState({});
  const [view, setView] = useState("today"); // "today" | "week" | "morning" | "progress"
  const [loading, setLoading] = useState(true);

  // Load from localStorage
  useEffect(() => {
    try {
      const logs = localStorage.getItem("training:logs");
      if (logs) setLoggedSets(JSON.parse(logs));
    } catch (e) { /* no data yet */ }
    try {
      const stretches = localStorage.getItem("training:stretches");
      if (stretches) setCompletedStretches(JSON.parse(stretches));
    } catch (e) { /* no data yet */ }
    setLoading(false);
  }, []);

  const saveLoggedSet = async (dayKey, exKey, set) => {
    setLoggedSets((prev) => {
      const updated = {
        ...prev,
        [dayKey]: {
          ...(prev[dayKey] || {}),
          [exKey]: [...(prev[dayKey]?.[exKey] || []), set],
        },
      };
      try { localStorage.setItem("training:logs", JSON.stringify(updated)); } catch (e) {}
      return updated;
    });
  };

  const toggleStretch = (dayKey, exKey) => {
    setCompletedStretches((prev) => {
      const dayMap = prev[dayKey] || {};
      const updated = {
        ...prev,
        [dayKey]: { ...dayMap, [exKey]: !dayMap[exKey] },
      };
      try { localStorage.setItem("training:stretches", JSON.stringify(updated)); } catch (e) {}
      return updated;
    });
  };

  const todayKey = new Date().toISOString().split("T")[0];
  const todaysSession = weekSchedule[selectedDay];
  const todayStretches = completedStretches[todayKey] || {};
  const stretchesDone = morningStretches.filter((s) => todayStretches[s]).length;

  const totalSessionsThisWeek = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - d.getDay() + 1 + i);
      dates.push(d.toISOString().split("T")[0]);
    }
    return dates.filter((d) => loggedSets[d] && Object.keys(loggedSets[d]).length > 0).length;
  };

  if (loading) {
    return (
      <div className="app loading">
        <div className="loader">
          <div className="loader-bar" />
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <style>{styles}</style>

      <header className="top-bar">
        <div className="logo">
          <div className="logo-mark">
            <div className="logo-inner" />
          </div>
          <div className="logo-text">
            <div className="logo-main">COMEBACK</div>
            <div className="logo-sub">Training Protocol</div>
          </div>
        </div>
        <div className="streak">
          <Flame size={14} />
          <span>{totalSessionsThisWeek()}/3 this week</span>
        </div>
      </header>

      <nav className="nav-tabs">
        <button className={view === "today" ? "active" : ""} onClick={() => setView("today")}>Today</button>
        <button className={view === "morning" ? "active" : ""} onClick={() => setView("morning")}>Morning</button>
        <button className={view === "week" ? "active" : ""} onClick={() => setView("week")}>Week</button>
        <button className={view === "progress" ? "active" : ""} onClick={() => setView("progress")}>Progress</button>
      </nav>

      <main className="main">
        {view === "today" && (
          <section className="today-view">
            <div className="day-header">
              <button className="nav-arrow" onClick={() => setSelectedDay((d) => (d - 1 + 7) % 7)}>
                <ChevronLeft size={18} />
              </button>
              <div className="day-meta">
                <div className="day-name">{todaysSession.day}</div>
                <div className="day-type">{todaysSession.type}</div>
              </div>
              <button className="nav-arrow" onClick={() => setSelectedDay((d) => (d + 1) % 7)}>
                <ChevronRight size={18} />
              </button>
            </div>

            {selectedDay === todayIdx && (
              <div className="reminder-card">
                <div className="reminder-icon">
                  <Footprints size={18} />
                </div>
                <div>
                  <div className="reminder-title">Ankle Mobility First</div>
                  <div className="reminder-sub">
                    {todaysSession.exercises.some((e) => exercises[e]?.category === "legs")
                      ? "Before leg day — 2 sets × 10 per side"
                      : "2 sets × 10 per side gets everything moving"}
                  </div>
                </div>
                <button className="reminder-action" onClick={() => setActiveExercise("ankleMobility")}>
                  Do it
                </button>
              </div>
            )}

            {todaysSession.exercises.length === 0 ? (
              <div className="rest-card">
                <div className="rest-icon">◇</div>
                <h3>Rest Day</h3>
                <p>Recovery is where adaptation happens. Stay hydrated, sleep well, optional easy walk.</p>
              </div>
            ) : (
              <div className="exercise-grid">
                {todaysSession.exercises.map((exKey, idx) => {
                  const ex = exercises[exKey];
                  const done = loggedSets[todayKey]?.[exKey]?.length || 0;
                  return (
                    <button
                      key={exKey}
                      className="exercise-card"
                      onClick={() => setActiveExercise(exKey)}
                    >
                      <div className="ex-number">{String(idx + 1).padStart(2, "0")}</div>
                      <div className="ex-content">
                        <div className="ex-name">{ex.name}</div>
                        <div className="ex-meta">
                          <span>{ex.duration}</span>
                          {done > 0 && selectedDay === todayIdx && <span className="done-pill">{done} logged</span>}
                        </div>
                      </div>
                      <ChevronRight size={18} className="ex-chev" />
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {view === "morning" && (
          <section className="morning-view">
            <div className="page-head">
              <h2>Morning Stretches</h2>
              <p>5-8 minutes. Every day. The most important habit in this program.</p>
            </div>

            <div className="progress-row">
              <div className="progress-meta">
                <span>{stretchesDone}/{morningStretches.length}</span> done today
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(stretchesDone / morningStretches.length) * 100}%` }} />
              </div>
            </div>

            <div className="exercise-grid">
              {morningStretches.map((exKey, idx) => {
                const ex = exercises[exKey];
                const done = todayStretches[exKey];
                return (
                  <div key={exKey} className={`exercise-card stretch ${done ? "done" : ""}`}>
                    <button className="ex-check" onClick={(e) => { e.stopPropagation(); toggleStretch(todayKey, exKey); }}>
                      {done ? <Check size={16} /> : String(idx + 1).padStart(2, "0")}
                    </button>
                    <button className="ex-content-btn" onClick={() => setActiveExercise(exKey)}>
                      <div className="ex-name">{ex.name}</div>
                      <div className="ex-meta"><span>{ex.duration}</span></div>
                    </button>
                    <ChevronRight size={18} className="ex-chev" />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {view === "week" && (
          <section className="week-view">
            <div className="page-head">
              <h2>Weekly Plan</h2>
              <p>Three training days, two easy runs, two recovery days.</p>
            </div>
            <div className="week-list">
              {weekSchedule.map((day, idx) => (
                <button
                  key={day.day}
                  className={`week-card ${idx === todayIdx ? "today" : ""} color-${day.color}`}
                  onClick={() => { setSelectedDay(idx); setView("today"); }}
                >
                  <div className="week-day-name">{day.day}</div>
                  <div className="week-day-type">{day.type}</div>
                  <div className="week-day-count">
                    {day.exercises.length > 0 ? `${day.exercises.length} exercises` : "Recovery"}
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {view === "progress" && (
          <section className="progress-view">
            <div className="page-head">
              <h2>Progress</h2>
              <p>Your history. Beats feelings every time.</p>
            </div>

            <div className="stat-row">
              <div className="stat-card">
                <div className="stat-num">{Object.keys(loggedSets).length}</div>
                <div className="stat-label">Sessions logged</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">
                  {Object.values(loggedSets).reduce((sum, d) =>
                    sum + Object.values(d).reduce((s, sets) => s + sets.length, 0), 0)}
                </div>
                <div className="stat-label">Total sets</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">
                  {Object.keys(completedStretches).filter((d) =>
                    Object.values(completedStretches[d] || {}).filter(Boolean).length >= 3
                  ).length}
                </div>
                <div className="stat-label">Stretch days</div>
              </div>
            </div>

            <div className="section">
              <h3 className="section-h">Recent sessions</h3>
              {Object.keys(loggedSets).length === 0 ? (
                <div className="empty-state">
                  <TrendingUp size={28} />
                  <p>No sessions logged yet. Start with today.</p>
                </div>
              ) : (
                <div className="history-list">
                  {Object.entries(loggedSets)
                    .sort((a, b) => b[0].localeCompare(a[0]))
                    .slice(0, 10)
                    .map(([date, exs]) => (
                      <div key={date} className="history-card">
                        <div className="history-date">{new Date(date).toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" })}</div>
                        <div className="history-items">
                          {Object.entries(exs).map(([exKey, sets]) => (
                            <div key={exKey} className="history-item">
                              <span className="history-ex">{exercises[exKey]?.name}</span>
                              <span className="history-sets">{sets.length} sets</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {activeExercise && (
        <ExerciseDetail
          exerciseKey={activeExercise}
          onClose={() => setActiveExercise(null)}
          onLogSet={saveLoggedSet}
          loggedSets={loggedSets}
          dayKey={todayKey}
        />
      )}
    </div>
  );
}

// ============================================================================
// STYLES
// ============================================================================

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; }

  .app {
    font-family: 'Inter', sans-serif;
    background: #151110;
    color: #e8e3d8;
    min-height: 100vh;
    max-width: 540px;
    margin: 0 auto;
    padding-bottom: 40px;
    position: relative;
    overflow-x: hidden;
  }
  .app::before {
    content: '';
    position: fixed;
    inset: 0;
    background:
      radial-gradient(ellipse at top, rgba(199, 80, 42, 0.12), transparent 60%),
      radial-gradient(ellipse at bottom right, rgba(199, 80, 42, 0.06), transparent 50%);
    pointer-events: none;
    z-index: 0;
  }
  .app > * { position: relative; z-index: 1; }

  .loading { display: flex; align-items: center; justify-content: center; }
  .loader { width: 120px; height: 2px; background: #2a2420; overflow: hidden; }
  .loader-bar { height: 100%; width: 40%; background: #c7502a; animation: slide 1.2s infinite; }
  @keyframes slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }

  .top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 20px 20px;
    border-bottom: 1px solid #2a2420;
  }

  .logo { display: flex; align-items: center; gap: 12px; }
  .logo-mark {
    width: 36px; height: 36px;
    background: #c7502a;
    display: grid;
    place-items: center;
    transform: rotate(45deg);
  }
  .logo-inner {
    width: 14px; height: 14px;
    background: #151110;
    transform: rotate(-45deg);
  }
  .logo-main {
    font-family: 'Archivo Black', sans-serif;
    font-size: 15px;
    letter-spacing: 0.08em;
    line-height: 1;
  }
  .logo-sub {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.12em;
    color: #8a7d72;
    margin-top: 3px;
    text-transform: uppercase;
  }

  .streak {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.08em;
    color: #c7502a;
    padding: 6px 10px;
    border: 1px solid #3a2a20;
    background: rgba(199, 80, 42, 0.08);
  }

  .nav-tabs {
    display: flex;
    padding: 0 20px;
    gap: 2px;
    background: #151110;
    border-bottom: 1px solid #2a2420;
    position: sticky;
    top: 0;
    z-index: 10;
    backdrop-filter: blur(12px);
  }
  .nav-tabs button {
    flex: 1;
    background: none;
    border: none;
    color: #8a7d72;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 16px 4px;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.2s;
  }
  .nav-tabs button.active { color: #e8e3d8; border-bottom-color: #c7502a; }
  .nav-tabs button:hover { color: #c7502a; }

  .main { padding: 24px 20px; }

  .day-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }
  .nav-arrow {
    width: 40px; height: 40px;
    background: transparent;
    border: 1px solid #2a2420;
    color: #8a7d72;
    cursor: pointer;
    display: grid;
    place-items: center;
    transition: all 0.2s;
  }
  .nav-arrow:hover { border-color: #c7502a; color: #c7502a; }
  .day-meta { text-align: center; flex: 1; }
  .day-name {
    font-family: 'Archivo Black', sans-serif;
    font-size: 28px;
    letter-spacing: 0.02em;
  }
  .day-type {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #8a7d72;
    letter-spacing: 0.1em;
    margin-top: 4px;
    text-transform: uppercase;
  }

  .reminder-card {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 14px;
    align-items: center;
    background: linear-gradient(135deg, rgba(199, 80, 42, 0.15), rgba(199, 80, 42, 0.05));
    border: 1px solid #3a2a20;
    padding: 14px;
    margin-bottom: 20px;
  }
  .reminder-icon {
    width: 40px; height: 40px;
    background: #c7502a;
    color: #151110;
    display: grid;
    place-items: center;
  }
  .reminder-title { font-weight: 600; font-size: 14px; }
  .reminder-sub { font-size: 12px; color: #a89b8e; margin-top: 2px; }
  .reminder-action {
    background: #c7502a;
    color: #151110;
    border: none;
    padding: 8px 14px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    font-weight: 600;
  }
  .reminder-action:hover { background: #e0663b; }

  .rest-card {
    text-align: center;
    padding: 60px 20px;
    border: 1px dashed #3a2a20;
  }
  .rest-icon { font-size: 32px; color: #c7502a; margin-bottom: 12px; }
  .rest-card h3 {
    font-family: 'Archivo Black', sans-serif;
    letter-spacing: 0.08em;
    margin: 0 0 8px;
  }
  .rest-card p { color: #a89b8e; margin: 0; font-size: 14px; line-height: 1.6; }

  .exercise-grid { display: flex; flex-direction: column; gap: 8px; }
  .exercise-card {
    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 14px;
    align-items: center;
    background: #1d1816;
    border: 1px solid #2a2420;
    border-left: 3px solid #c7502a;
    padding: 16px 18px;
    cursor: pointer;
    text-align: left;
    color: inherit;
    font-family: inherit;
    transition: all 0.15s;
  }
  .exercise-card:hover { background: #221c19; border-left-color: #e0663b; transform: translateX(2px); }
  .exercise-card.stretch { border-left-color: #8b6d3f; }
  .exercise-card.stretch.done { border-left-color: #4a7c3f; opacity: 0.6; }
  .exercise-card.stretch.done .ex-name { text-decoration: line-through; }

  .ex-number {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    color: #c7502a;
    font-weight: 500;
    min-width: 24px;
  }
  .ex-check {
    min-width: 28px; height: 28px;
    border-radius: 50%;
    background: transparent;
    border: 1.5px solid #c7502a;
    color: #c7502a;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    cursor: pointer;
    display: grid;
    place-items: center;
    transition: all 0.2s;
  }
  .exercise-card.stretch.done .ex-check { background: #4a7c3f; border-color: #4a7c3f; color: #151110; }
  .ex-content-btn {
    background: none;
    border: none;
    color: inherit;
    text-align: left;
    padding: 0;
    cursor: pointer;
    font-family: inherit;
    flex: 1;
  }
  .ex-content { min-width: 0; }
  .ex-name { font-weight: 600; font-size: 15px; line-height: 1.3; }
  .ex-meta {
    display: flex;
    gap: 8px;
    align-items: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #8a7d72;
    margin-top: 3px;
    letter-spacing: 0.05em;
  }
  .done-pill {
    background: rgba(74, 124, 63, 0.2);
    color: #7ab06d;
    padding: 2px 8px;
    border-radius: 99px;
    font-size: 10px;
  }
  .ex-chev { color: #555; }

  .page-head { margin-bottom: 24px; }
  .page-head h2 {
    font-family: 'Archivo Black', sans-serif;
    font-size: 28px;
    letter-spacing: 0.02em;
    margin: 0 0 6px;
  }
  .page-head p { color: #a89b8e; font-size: 13px; margin: 0; line-height: 1.5; }

  .progress-row { margin-bottom: 20px; }
  .progress-meta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #8a7d72;
    margin-bottom: 8px;
    letter-spacing: 0.08em;
  }
  .progress-meta span { color: #c7502a; font-weight: 600; }
  .progress-bar { height: 4px; background: #2a2420; overflow: hidden; }
  .progress-fill { height: 100%; background: #c7502a; transition: width 0.4s; }

  .week-list { display: flex; flex-direction: column; gap: 8px; }
  .week-card {
    display: grid;
    grid-template-columns: 100px 1fr auto;
    align-items: center;
    gap: 16px;
    background: #1d1816;
    border: 1px solid #2a2420;
    padding: 16px 18px;
    cursor: pointer;
    color: inherit;
    text-align: left;
    font-family: inherit;
    transition: all 0.15s;
  }
  .week-card:hover { background: #221c19; }
  .week-card.today {
    border-color: #c7502a;
    background: rgba(199, 80, 42, 0.08);
  }
  .week-day-name {
    font-family: 'Archivo Black', sans-serif;
    font-size: 14px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .week-day-type { font-size: 14px; font-weight: 500; }
  .week-day-count {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: #8a7d72;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .color-leg1 .week-day-name { color: #c7502a; }
  .color-leg2 .week-day-name { color: #d4843a; }
  .color-upper .week-day-name { color: #b86f52; }
  .color-run .week-day-name { color: #8b6d3f; }
  .color-rest .week-day-name { color: #555; }

  .stat-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 28px; }
  .stat-card {
    background: #1d1816;
    border: 1px solid #2a2420;
    padding: 18px 12px;
    text-align: center;
  }
  .stat-num {
    font-family: 'Archivo Black', sans-serif;
    font-size: 30px;
    color: #c7502a;
    line-height: 1;
  }
  .stat-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: #8a7d72;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-top: 8px;
  }

  .section-h {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #8a7d72;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    margin: 0 0 12px;
    font-weight: 500;
  }

  .empty-state {
    text-align: center;
    padding: 40px 20px;
    border: 1px dashed #2a2420;
    color: #8a7d72;
  }
  .empty-state p { margin: 12px 0 0; font-size: 13px; }

  .history-list { display: flex; flex-direction: column; gap: 8px; }
  .history-card { background: #1d1816; border: 1px solid #2a2420; padding: 14px; }
  .history-date {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #c7502a;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
    text-transform: uppercase;
  }
  .history-items { display: flex; flex-direction: column; gap: 4px; }
  .history-item {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    padding: 4px 0;
  }
  .history-sets {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #8a7d72;
  }

  /* MODAL */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    z-index: 100;
    animation: fadein 0.2s;
  }
  @keyframes fadein { from { opacity: 0; } to { opacity: 1; } }

  .modal {
    background: #151110;
    width: 100%;
    max-width: 540px;
    max-height: 92vh;
    overflow-y: auto;
    border-top: 2px solid #c7502a;
    animation: slideup 0.3s cubic-bezier(0.33, 1, 0.68, 1);
  }
  @keyframes slideup { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 20px;
    border-bottom: 1px solid #2a2420;
    position: sticky;
    top: 0;
    background: #151110;
    z-index: 5;
  }
  .modal-category {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: #c7502a;
    letter-spacing: 0.14em;
    margin-bottom: 4px;
  }
  .modal-title {
    font-family: 'Archivo Black', sans-serif;
    font-size: 22px;
    margin: 0;
    letter-spacing: 0.01em;
    line-height: 1.15;
  }
  .modal-duration {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: #8a7d72;
    margin-top: 6px;
    letter-spacing: 0.05em;
  }
  .x-btn {
    background: transparent;
    border: 1px solid #2a2420;
    color: #8a7d72;
    width: 36px; height: 36px;
    cursor: pointer;
    display: grid;
    place-items: center;
    transition: all 0.2s;
  }
  .x-btn:hover { color: #c7502a; border-color: #c7502a; }

  .modal-body { padding: 20px; }

  .anim-wrap {
    background: #0d0a09;
    border: 1px solid #2a2420;
    max-width: 340px;
    margin: 0 auto 24px;
    position: relative;
    overflow: hidden;
  }
  .anim-svg {
    width: 100%;
    aspect-ratio: 1;
    display: block;
  }
  .phase-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 10px 16px;
    background: #151110;
    border-bottom: 1px solid #2a2420;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  .phase-indicator span {
    color: #5a4f46;
    transition: color 0.3s;
  }
  .phase-indicator span.active {
    color: #c7502a;
    font-weight: 600;
  }
  .phase-indicator .divider {
    color: #3a2a20;
  }

  .section { margin-bottom: 24px; }

  .cue-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .cue-list li {
    display: grid;
    grid-template-columns: 28px 1fr;
    gap: 12px;
    align-items: start;
    font-size: 14px;
    line-height: 1.5;
    padding: 10px 12px;
    background: #1d1816;
    border-left: 2px solid #c7502a;
  }
  .cue-num {
    font-family: 'JetBrains Mono', monospace;
    color: #c7502a;
    font-size: 12px;
    font-weight: 600;
    padding-top: 1px;
  }

  .why-box {
    background: rgba(139, 109, 63, 0.1);
    border: 1px solid #3a2e1f;
    padding: 14px;
    margin-bottom: 24px;
  }
  .why-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: #c7a060;
    letter-spacing: 0.14em;
    margin-bottom: 6px;
  }
  .why-box p {
    margin: 0;
    font-size: 13px;
    line-height: 1.6;
    color: #d4c9ba;
  }

  .log-row {
    display: grid;
    grid-template-columns: 1fr 1fr auto;
    gap: 10px;
    align-items: end;
  }
  .input-group label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: #8a7d72;
    letter-spacing: 0.08em;
    display: block;
    margin-bottom: 6px;
    text-transform: uppercase;
  }
  .input-group input {
    width: 100%;
    background: #1d1816;
    border: 1px solid #2a2420;
    color: #e8e3d8;
    padding: 10px 12px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 15px;
  }
  .input-group input:focus {
    outline: none;
    border-color: #c7502a;
  }
  .btn-primary {
    background: #c7502a;
    border: none;
    color: #151110;
    padding: 11px 14px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
  }
  .btn-primary:hover { background: #e0663b; }
  .btn-primary:disabled { background: #3a2a20; color: #555; cursor: not-allowed; }

  .btn-secondary {
    background: transparent;
    border: 1px solid #3a2a20;
    color: #c7502a;
    padding: 12px 14px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 16px;
  }
  .btn-secondary:hover { border-color: #c7502a; background: rgba(199, 80, 42, 0.08); }
  .btn-secondary.full { width: 100%; }

  .sets-log {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 12px;
  }
  .set-chip {
    background: #1d1816;
    border: 1px solid #2a2420;
    padding: 6px 10px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
  }

  /* TIMER */
  .timer-panel {
    background: #1d1816;
    border: 1px solid #2a2420;
    padding: 20px;
    margin-top: 16px;
  }
  .timer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }
  .timer-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.14em;
    color: #8a7d72;
    text-transform: uppercase;
  }
  .timer-ring-wrap {
    position: relative;
    width: 180px;
    height: 180px;
    margin: 0 auto 16px;
  }
  .timer-ring { width: 100%; height: 100%; }
  .timer-display {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-family: 'Archivo Black', sans-serif;
    font-size: 36px;
    letter-spacing: 0.02em;
  }
  .timer-controls {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 16px;
  }
  .btn-circle {
    width: 48px; height: 48px;
    border-radius: 50%;
    background: #c7502a;
    border: none;
    color: #151110;
    cursor: pointer;
    display: grid;
    place-items: center;
  }
  .btn-circle:hover { background: #e0663b; }
  .preset-row {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 6px;
  }
  .preset-btn {
    background: transparent;
    border: 1px solid #2a2420;
    color: #8a7d72;
    padding: 8px 4px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    cursor: pointer;
  }
  .preset-btn.active { border-color: #c7502a; color: #c7502a; }
  .preset-btn:hover { border-color: #c7502a; }
`;
