import type { Project } from "../types";
import { spiSteps } from "./sensorProjects";

type Experiment = {
  level: number;
  slug: string;
  title: string;
  badge: string;
  modules: number[];
  parts?: string[];
  minutes: number;
  difficulty: number;
  goal: string;
  skills: string[];
  wire: string[];
  tryIt: string;
  warning?: string;
  code: string;
  hardware: string;
  algorithm: string;
  lesson: string;
  challenges: [string, string, string];
  fix: [string, string];
  esp: string;
};

const adc = "MCP3008 DIP-16";
const analogEsp = "On C3 or S3, replace gpiozero with machine.ADC on suitable ADC pins. Check voltage range and attenuation, then scale read_u16() by 65535 and recalibrate.";
const stick = "On the red joystick connect X to CH0 and Y to CH1. Leave the push switch disconnected.";
const pair = "On the black joystick connect VRx to CH2 and VRy to CH3. Leave SW disconnected.";
const lights = "Connect the photoresistor signal to CH0 and TEMT6000 signal to CH1. Face them the same way, a finger width apart.";
const dial = "Connect the rotation sensor signal to CH0.";
const digital = "Connect the module’s verified digital output to BCM17 (physical pin 11).";
const stop = "Use only modules confirmed for 3.3 V supply and 0–3.3 V signals here. If the pinout, output type or voltage is uncertain, stop and check the board documentation with an adult.";
const distanceWiring = [
  "Connect HC-SR04 VCC to physical pin 2 (5 V), GND to pin 6 and TRIG to BCM24 (pin 18).",
  "Wire ECHO through 330 Ω to a junction. Connect that junction through 470 Ω to ground. Only the junction goes to BCM25 (pin 22). Have an adult check both resistor values and the ground before power-up.",
];

// Each recipe becomes a complete, independently runnable lesson.
function lesson(e: Experiment): Project {
  const analog = e.code.includes("MCP3008");
  const ranging = e.modules.includes(33);
  const [tweak, logic, creative] = e.challenges;
  return {
    id: "p" + e.level + "-" + e.slug,
    level: e.level, title: e.title, badgeEarned: e.badge,
    levelName: analog ? "Analog experiments" : "Timing and detection",
    skillsLearned: e.skills,
    kit: { modules: e.modules, extras: [...(analog ? [adc] : []), ...(e.parts ?? [])], esp: e.esp },
    content: {
      overview: { description: e.goal, estimatedTime: e.minutes + " mins", difficulty: e.difficulty, concepts: e.skills },
      hardwareSetup: {
        warnings: [ranging ? "The HC-SR04 ECHO is 5 V. Never connect it directly to a Pi or ESP32 pin. Build the divider first." : stop,
          ...(e.warning ? [e.warning] : [])],
        steps: [
          "Shut down and unplug your Raspberry Pi. Start with a clear breadboard and jumpers. One builder traces the connections while the other checks labels.",
          ...(analog ? spiSteps : []),
          ...(ranging ? distanceWiring : [
            "Follow each module’s printed labels. Connect + or VCC to 3.3 V (Pi pin 1) and − or GND to ground (pin 6) using shared rails.",
          ]),
          ...(analog ? ["Use the modules’ analog outputs (S or AO). CH0 to CH3 are MCP3008 pins 1 to 4 in order. Keep every input within the ground and 3.3 V rails."] : []),
          ...e.wire,
          "Check the circuit and power up. " + (analog ? "Enable SPI in raspi-config and reboot if asked. " : "") +
            "Save the Python below as project.py and run python3 project.py in your Pi’s gpiozero environment. Ctrl+C stops it.",
          e.tryIt,
        ],
        explanation: e.hardware,
      },
      code: e.code,
      codeWalkthrough: [{ section: e.skills[0], explanation: e.algorithm }, { section: "Try it together", explanation: e.tryIt }],
      conceptDeepDive: {
        hardware: e.hardware,
        software: analog ? "The MCP3008 sends a ten-bit number over SPI. gpiozero maps the full input range to 0 through 1. Test both ends of your real sensor’s range." :
          "The Pi checks the input at intervals. It can miss events shorter than a sample interval. Linux timing also varies slightly between checks.",
        connection: e.lesson,
      },
      experimentMode: { tweak, logic, creative },
      troubleshooting: [
        { issue: e.fix[0], solution: e.fix[1] },
        analog ? { issue: "Readings stick to one end", solution: "Unplug the Pi. Verify chip orientation, both grounds, VREF and the channel number. Check SPI is enabled and CE0 is free." }
          : { issue: "There is no response", solution: "Stop and unplug. Match BCM numbers to physical pins using GPIO Pinout. Check the shared ground and the signal label before retrying." },
      ],
    },
  };
}

export const winterLab: Project[] = [
  lesson({
    level: 31, slug: "shadow-race", title: "Shadow Photo Finish", badge: "Shadow Sprinter",
    modules: [8, 9], minutes: 30, difficulty: 3, parts: ["Opaque card"],
    goal: "Sweep a card across two light sensors. Can the Pi tell which way it went?",
    skills: ["Baseline subtraction", "First crossing"], wire: [lights],
    tryIt: "Start uncovered in steady light. Move slowly from left to right until both are covered. Clear the card and repeat the other way.",
    code: `from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as left, MCP3008(1) as right:
    a, b = left.value, right.value
    print("Ready", a, b)
    armed = True
    while True:
        x, y = abs(left.value - a), abs(right.value - b)
        if armed and max(x, y) > 0.08:
            print("Tie" if min(x, y) > 0.08 else "Left" if x > y else "Right")
            armed = False
        if max(x, y) < 0.04:
            armed = True
        sleep(0.02)`,
    hardware: "The two boards respond differently to light. Give each its own uncovered starting value.",
    algorithm: "Absolute changes catch both rising and falling signals. The first crossing wins until both readings return close to home.",
    lesson: "A slow sensor can lose even when covered first. Swap the two positions to uncover bias.",
    challenges: ["Try a 0.05 trigger.", "Count ties separately.", "Design a cardboard tunnel for a toy sled."],
    fix: ["Only one side wins", "Print x and y. Give each sensor a threshold halfway to its covered change."], esp: analogEsp,
  }),
  lesson({
    level: 32, slug: "lantern", title: "Dusk Lantern", badge: "Twilight Keeper",
    modules: [9, 35], minutes: 30, difficulty: 2, parts: ["Paper shade"],
    goal: "Set sunset with a knob. As a shadow falls, watch a lantern made of stars glow in the terminal.",
    skills: ["Hysteresis", "Adjustable threshold"], wire: [dial, "Connect TEMT6000 S to CH1. Keep the sensor out of the monitor glow."],
    tryIt: "Turn the dial until the two numbers are close. Shade and uncover the sensor. Take turns making dusk last as long as possible.",
    code: `from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as dial, MCP3008(1) as sky:
    lit = False
    while True:
        cut, light = dial.value, sky.value
        if light < cut - 0.015:
            lit = True
        elif light > cut + 0.015:
            lit = False
        print(f"{cut:.3f} {light:.3f}", " ***** " if lit else "   .   ")
        sleep(0.2)`,
    hardware: "The TEMT6000 detects visible light. The knob provides a second voltage for comparison.",
    algorithm: "Separate on and off thresholds keep the lantern steady when the reading jitters near dusk.",
    lesson: "The margin trades sensitivity for stability. Very dark rooms may need a smaller margin.",
    challenges: ["Try 0.005.", "Require three dark samples.", "Make a five-stage night sky with stars."],
    fix: ["Always on", "Read both columns. Turn the dial down into the actual span of the light sensor."], esp: analogEsp,
  }),
  lesson({
    level: 33, slug: "mitten", title: "Great Mitten Bake-Off", badge: "Insulation Inspector",
    modules: [3], minutes: 35, difficulty: 2, parts: ["Two dry mittens", "Timer"],
    goal: "Which mitten keeps a little warmth longest? Use the mystery bead as a relative thermometer.",
    skills: ["Fair tests", "Temperature change"], wire: ["Connect the thermistor module signal to CH0. Leave the bead in room air to settle."],
    tryIt: "At the prompt, warm the insulated bead between fingers for 15 seconds. Place it inside one mitten, keeping the board outside. Repeat from room temperature with the other.",
    code: `from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as bead:
    room = sum(bead.value for _ in range(20)) / 20
    print("Warm the bead now")
    sleep(15)
    print("Place it inside the mitten")
    for seconds in range(0, 61, 5):
        print(seconds, round(abs(bead.value - room), 4))
        sleep(5)`,
    hardware: "The module already provides a changing signal. Its unknown bead constants make a degree scale unreliable.",
    algorithm: "Average twenty samples, then report the distance from that starting point every five seconds.",
    lesson: "Compare runs with similar starting warmth. A larger remaining change suggests slower cooling under these conditions.",
    challenges: ["Run for two minutes.", "Find the time to halve the first change.", "Try a paper pocket as a control."],
    fix: ["Every number is tiny", "Check that you used the module’s analog pin. Let it settle first and avoid touching the leads."], esp: analogEsp,
  }),
  lesson({
    level: 34, slug: "etch", title: "Joystick Snow Printer", badge: "Pixel Cartographer",
    modules: [39], minutes: 30, difficulty: 3,
    goal: "Draw a snowy trail with the red stick. Have your partner guess the picture before the grid fills.",
    skills: ["Coordinate mapping", "Dead zone"], wire: [stick],
    tryIt: "Release the stick at launch. Move toward each corner, then sketch an initial. Restart to erase.",
    code: `from gpiozero import MCP3008
from time import sleep

def step(delta):
    return 1 if delta > 0.2 else -1 if delta < -0.2 else 0

with MCP3008(0) as x, MCP3008(1) as y:
    cx, cy = x.value, y.value
    paper = [["."] * 17 for _ in range(9)]
    col, row = 8, 4
    while True:
        col = max(0, min(16, col + step(x.value - cx)))
        row = max(0, min(8, row + step(y.value - cy)))
        paper[row][col] = "*"
        print("\\n".join(" ".join(line) for line in paper))
        sleep(0.2)`,
    hardware: "Two sliding contacts move with the stick. Its push switch is a separate control.",
    algorithm: "Each axis becomes a step of −1, 0 or 1. Clamping keeps the pen inside the paper.",
    lesson: "A small quiet region around the measured center keeps the drawing still when you let go.",
    challenges: ["Change the pen character.", "Wrap around at each edge.", "Draw a one-line maze for your partner."],
    fix: ["Up draws down", "Reverse the subtraction for Y. If the axes are swapped, swap the channel numbers."], esp: analogEsp,
  }),
  lesson({
    level: 35, slug: "mirrors", title: "Mirror Mitts", badge: "Synchronized Skater",
    modules: [39, 40], minutes: 40, difficulty: 3,
    goal: "Play a two-stick cooperation game. Hold matching directions for a full second to earn a snowflake.",
    skills: ["Four-channel sampling", "Streaks"], wire: [stick, pair],
    tryIt: "Face both sticks the same way. Release at launch, then agree on a corner. Return both to center between scores.",
    code: `from gpiozero import MCP3008
from time import monotonic, sleep

with MCP3008(0) as a, MCP3008(1) as b, MCP3008(2) as c, MCP3008(3) as d:
    pins = [a, b, c, d]
    center = [p.value for p in pins]
    start, score, ready = None, 0, True
    while True:
        moves = [round(p.value - base, 2) for p, base in zip(pins, center)]
        x, y, u, v = moves
        if max(map(abs, moves)) < 0.12:
            ready = True
        if ready and max(abs(x), abs(y)) > 0.25 and max(abs(x-u), abs(y-v)) < 0.15:
            if start is None:
                start = monotonic()
            if monotonic() - start >= 1:
                score += 1
                ready = False
        else:
            start = None
        print(moves, "Snowflakes", score)
        sleep(0.1)`,
    hardware: "Each player needs two channels. Different boards can reverse an axis even with the same orientation.",
    algorithm: "Subtract four rest readings. A timer runs only while both axes match and the leader is away from center.",
    lesson: "Calibrating the middle makes different joysticks cooperate. A tolerance allows small hand movements.",
    challenges: ["Aim for a two-second hold.", "Make one axis a mirror.", "Try to score in all four corners in order."],
    fix: ["Matching directions disagree", "Push both right, then up. Negate u or v after unpacking if its sign is reversed."],
    esp: "Pick an S3 with four confirmed free ADC inputs, or keep the MCP3008 on SPI. Recheck all four center values.",
  }),
  lesson({
    level: 36, slug: "mime", title: "Invisible Orchestra", badge: "Hand Conductor",
    modules: [8, 35], minutes: 30, difficulty: 3,
    goal: "Conduct a paper orchestra. One person sets the tempo and the other cues different sections with a shadow.",
    skills: ["Buckets", "Variable tempo"], wire: [dial, "Connect photoresistor S to CH1."],
    tryIt: "Show the cell full room light and then shade it during the first five seconds. Assign each player an instrument and clap when it appears.",
    code: `from gpiozero import MCP3008
from time import monotonic, sleep

with MCP3008(0) as tempo, MCP3008(1) as light:
    print("Sweep your shadow now")
    low, high = 1, 0
    end = monotonic() + 5
    while monotonic() < end:
        value = light.value
        low, high = min(low, value), max(high, value)
        sleep(0.05)
    if high - low < 0.02:
        print("Try again with more contrast")
    else:
        while True:
            fraction = (light.value - low) / (high - low)
            index = max(0, min(2, int(fraction * 3)))
            print(["Drums", "Rest", "Bells"][index])
            sleep(1.1 - tempo.value * 0.8)`,
    hardware: "One sensor sets the gap between cues while the other selects a word. The players make the sounds.",
    algorithm: "Split the observed light span into thirds. Clamp the result so a brighter lamp cannot select a missing instrument.",
    lesson: "A live calibration lets the same game work under different lamps, even when shade raises the reading.",
    challenges: ["Rename the instruments.", "Print a bar number every four beats.", "Write an eight-beat duet with a rest."],
    fix: ["One section never appears", "Recalibrate slowly at the same distance from the lamp you will use to play."], esp: analogEsp,
  }),
  lesson({
    level: 37, slug: "echo-art", title: "Wrapping Paper Sound Lab", badge: "Rustle Recorder",
    modules: [19], minutes: 25, difficulty: 3, parts: ["Scraps of wrapping paper"],
    goal: "Which wrapping makes the biggest rustle? Compare short bursts as bars without saving any audio.",
    skills: ["Peak-to-peak range", "Sampling window"], wire: ["Use only a verified 3.3 V analog microphone output on CH0. Skip this build if the board supplies only a digital trigger."],
    tryIt: "Watch five quiet bars, then crinkle two papers at the same distance. Compare several tries at ordinary room volume.",
    code: `from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as mic:
    while True:
        batch = [mic.value for _ in range(150)]
        span = max(batch) - min(batch)
        print(f"{span:.3f}", "#" * min(50, round(span * 120)))
        sleep(0.05)`,
    hardware: "A microphone module may expose a changing analog voltage or only a threshold signal. This experiment needs the former.",
    algorithm: "The largest sample minus the smallest ignores a steady offset. A cap keeps the bars inside the terminal.",
    lesson: "Window length, gain and sampling speed all change the bar. Treat the result as a comparison, never a decibel meter.",
    challenges: ["Change the bar scale.", "Remember the highest span.", "Design the quietest way to wrap a book."],
    fix: ["The display shows only zero or full scale", "Confirm AO and the board specification. A digital comparator cannot reproduce the waveform."], esp: analogEsp,
  }),
  lesson({
    level: 38, slug: "whiteout", title: "Whiteout Code Wheel", badge: "Cipher Spinner",
    modules: [35, 39], minutes: 35, difficulty: 3, parts: ["Paper and pencil"],
    goal: "Dial a letter and push the stick to stamp it. Pass a secret winter word across the table.",
    skills: ["Alphabet indexing", "Rearming"], wire: [dial, "Wire the red stick’s X signal to CH1. Leave Y and B open."],
    tryIt: "Start with the stick centered. Turn the knob to choose a letter, then push sideways and release. Let your partner spell the next word.",
    code: `from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as dial, MCP3008(1) as stick:
    message, center, ready = "", stick.value, True
    while True:
        letter = "ABCDEFGHIJKLMNOPQRSTUVWXYZ "[int(dial.value * 26.99)]
        delta = abs(stick.value - center)
        if ready and delta > 0.25:
            message += letter
            ready = False
        if delta < 0.1:
            ready = True
        print(message + "[" + letter + "]")
        sleep(0.15)`,
    hardware: "The knob holds a position while the spring-loaded stick returns to the center.",
    algorithm: "Map 0 through 1 to 27 positions including a space. Require a return to center before stamping again.",
    lesson: "One input proposes an action and another confirms it. A slightly shaky hand can still type a word.",
    challenges: ["Replace letters with six icons.", "Use one direction for backspace.", "Trade a coded treasure clue."],
    fix: ["The first letter repeats", "Release the stick before starting and watch the resting value. Widen the center band if it drifts."], esp: analogEsp,
  }),
  lesson({
    level: 39, slug: "eclipse", title: "Paper Eclipse", badge: "Eclipse Analyst",
    modules: [8, 9], minutes: 30, difficulty: 3, parts: ["Translucent papers", "Desk light"],
    goal: "Which paper lets the most light through? Make a tiny observatory with two different light sensors.",
    skills: ["Two-point calibration", "Relative transmission"], wire: [lights],
    tryIt: "Start with both uncovered. At COVER, block both with opaque card. At TEST, swap in a sheet of paper. Compare two layers with one.",
    code: `from gpiozero import MCP3008
from time import sleep

def scale(value, dark, bright):
    if abs(bright - dark) < 0.02:
        return "weak signal"
    return str(round(100 * (value - dark) / (bright - dark))) + "%"

with MCP3008(0) as left, MCP3008(1) as right:
    bright = left.value, right.value
    print("COVER for five seconds")
    sleep(5)
    dark = left.value, right.value
    print("TEST")
    while True:
        print(scale(left.value, dark[0], bright[0]),
              scale(right.value, dark[1], bright[1]))
        sleep(0.5)`,
    hardware: "The light-dependent resistor and phototransistor can have different response curves.",
    algorithm: "Assign the covered reading zero and uncovered reading one hundred. Skip tiny spans to avoid dividing by almost zero.",
    lesson: "These percentages describe sensor response. A nonlinear sensor may disagree with the other even in identical light.",
    challenges: ["Compare colored tissue.", "Average five estimates.", "Create three layers that make roughly equal steps."],
    fix: ["Values pass 100%", "Keep the light fixed and avoid casting a shadow during the first reading."], esp: analogEsp,
  }),
  lesson({
    level: 40, slug: "drift", title: "Snowdrift Landing", badge: "Drift Pilot",
    modules: [40, 35], minutes: 35, difficulty: 3,
    goal: "One player moves the landing pad with a dial. The pilot has to brake a drifting sled using the black stick.",
    skills: ["Velocity", "Friction"], wire: [dial, "Connect black joystick VRx to CH1, leaving VRy and SW open."],
    tryIt: "Center the stick before starting. Aim for the plus sign. A star means the sled is lined up and slow enough. Hold for ten frames.",
    code: `from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as pad, MCP3008(1) as stick:
    middle, x, speed, streak = stick.value, 15, 0, 0
    while streak < 10:
        target = round(30 * pad.value)
        speed = 0.84 * speed + (stick.value - middle)
        x = max(0, min(30, x + speed))
        close = abs(round(x) - target) <= 1 and abs(speed) < 0.3
        streak = streak + 1 if close else 0
        track = ["."] * 31
        track[target] = "+"
        track[round(x)] = "*" if close else "o"
        print("".join(track), streak)
        sleep(0.12)
    print("Safe landing!")`,
    hardware: "The dial selects a fixed location. The stick controls acceleration, so releasing it still leaves some motion.",
    algorithm: "Keep 84 percent of the previous velocity at every step. Only ten consecutive steady frames count as a landing.",
    lesson: "Less friction means longer stopping distances. Give the pilot a chance by holding the pad still at first.",
    challenges: ["Try 0.92 for slick ice.", "Bounce at the ends.", "Draw a landing chart for three ice conditions."],
    fix: ["The sled steers backwards", "Reverse the subtraction inside the speed calculation."], esp: analogEsp,
  }),
  lesson({
    level: 41, slug: "tickets", title: "Snowline Ticket Punch", badge: "Ticket Tally",
    modules: [14], minutes: 20, difficulty: 2, parts: ["Thin opaque card"],
    goal: "Build a ticket counter for a cardboard railway. One slow pass through the slot should count exactly once.",
    skills: ["Edge detection", "Reference state"], wire: [digital],
    tryIt: "Start with a clear slot. Slide one thin ticket through and pause halfway. Check the total stays still until the next ticket.",
    code: `from gpiozero import DigitalInputDevice
from time import sleep

with DigitalInputDevice(17, pull_up=True) as gate:
    clear, total, inside = gate.value, 0, False
    print("Tickets", total)
    while True:
        blocked = gate.value != clear
        if blocked and not inside:
            total += 1
            print("Tickets", total)
        inside = blocked
        sleep(0.02)`,
    hardware: "A paper ticket interrupts the light path across the slot. Thin translucent paper may let infrared through.",
    algorithm: "Remember whether the last reading was blocked. Only the transition into the slot counts.",
    lesson: "Comparing with an empty slot works even if a different board reverses the output.",
    challenges: ["Print a welcome every third ticket.", "Add a 0.2-second cooldown.", "Make a comb ticket with teeth worth one point each."],
    fix: ["A ticket counts on removal", "Clear the slot and restart so the first reading means empty."],
    esp: "C3 or S3 can compare machine.Pin readings with the empty slot. Match the pull resistor to the output type.",
  }),
  lesson({
    level: 42, slug: "tape", title: "Striped Story Reader", badge: "Pattern Reader",
    modules: [17], minutes: 25, difficulty: 3, parts: ["White card", "Matte black tape"],
    goal: "Turn short and long stripes into a story. Send dot and dash clues on a strip of card.",
    skills: ["Pulse width", "Binary symbols"], wire: [digital, "Mount the line sensor just above white card. Put narrow and triple-width tape bands across the strip, leaving gaps."],
    tryIt: "Start over white. Pull steadily so narrow bands pass in about 0.2 seconds and wide ones take about 0.6. Try dot dash dot.",
    code: `from gpiozero import DigitalInputDevice
from time import monotonic, sleep

with DigitalInputDevice(17, pull_up=True) as eye:
    white, start, word = eye.value, None, ""
    print("Ready for stripes")
    while True:
        stripe = eye.value != white
        if stripe and start is None:
            start = monotonic()
        if not stripe and start is not None:
            width = monotonic() - start
            word += "." if width < 0.4 else "-"
            print(word, round(width, 2))
            start = None
        sleep(0.01)`,
    hardware: "The board compares reflected infrared with a threshold. Visible black ink can still reflect infrared.",
    algorithm: "Time each excursion from white. Classify it on return so the last stripe needs a white tail.",
    lesson: "The Pi measures time, so speed can change the message even on the same card.",
    challenges: ["Tune the 0.4 split.", "Separate letters after a long gap.", "Invent four symbols and send a secret snack order."],
    fix: ["No symbols appear", "Check for a digital output change between the two materials. Try a fixed smaller gap or different tape."],
    esp: "C3 or S3 can time a digital input using ticks_ms and ticks_diff.",
  }),
  lesson({
    level: 43, slug: "sled", title: "Sled Run Stopwatch", badge: "Slope Official",
    modules: [14, 36], minutes: 40, difficulty: 4, parts: ["Cardboard ramp", "Toy sled", "Paper flag"],
    goal: "Time a toy sled from a slotted start gate to a reflective finish line. Compare different runners.",
    skills: ["State machine", "Elapsed time"], wire: [
      "Connect the slot output to BCM17 (pin 11) and the obstacle board’s digital OUT to BCM27 (pin 13). Use only verified 3.3 V digital boards.",
      "Fit a thin upright flag to the sled that passes through the start slot without touching it. Point the finish sensor across the track at a pale side panel on the sled.",
    ],
    tryIt: "Start with both gates clear. Send the sled slowly past both, remove it, then try another run. Restart if a run stalls.",
    code: `from gpiozero import DigitalInputDevice
from time import monotonic, sleep

with DigitalInputDevice(17, pull_up=True) as a, DigitalInputDevice(27, pull_up=True) as b:
    clear_a, clear_b = a.value, b.value
    start, ready = None, True
    print("Track open")
    while True:
        first, last = a.value != clear_a, b.value != clear_b
        if not first and not last and start is None:
            ready = True
        if ready and first and not last:
            start, ready = monotonic(), False
        if start is not None and last:
            print(round(monotonic() - start, 3), "seconds")
            start = None
        sleep(0.005)`,
    hardware: "The first gate notices a blocked slot. The second sees light bounce back from the sled.",
    algorithm: "Store a timestamp at the first gate, then ignore it until the second gate finishes the run. Both must clear before rearming.",
    lesson: "A reflective sensor may trigger earlier on bright paper. Keep the same side panel when comparing runners.",
    challenges: ["Print hundredths instead.", "Add a five-second timeout.", "Compare folded paper and cardboard over five runs."],
    fix: ["No finish time", "Test each gate by hand. Widen the flag and use a pale panel at a repeatable distance."],
    esp: "Both ESP families can use two verified digital inputs and ticks_diff. Confirm the obstacle module’s voltage first.",
  }),
  lesson({
    level: 44, slug: "dock", title: "Moon Lander Dock", badge: "Lunar Navigator",
    modules: [33], minutes: 30, difficulty: 3, parts: ["330 Ω and 470 Ω resistors", "Cardboard box", "Ruler"],
    goal: "Guide a cardboard lander into a hidden docking zone. The pilot moves the box and the navigator reads the clues.",
    skills: ["Distance bands", "Consecutive samples"], wire: ["Face the two transducers toward a large flat side of the box. Mark 20 cm on the table for checking."],
    tryIt: "Start 40 cm away. Move slowly until the box stays between 18 and 22 cm for five samples.",
    code: `from gpiozero import DistanceSensor
from time import sleep

with DistanceSensor(echo=25, trigger=24, max_distance=3) as ranger:
    count = 0
    while count < 5:
        cm = ranger.distance * 100
        count = count + 1 if 18 <= cm <= 22 else 0
        hint = "Back up" if cm < 18 else "Closer" if cm > 22 else "Hold"
        print(hint, count)
        sleep(0.3)
    print("Docked!")`,
    hardware: "The echo pulse changes length with travel time. The resistor pair reduces the echo voltage for the Pi.",
    algorithm: "Convert metres to centimetres, then reset the streak after any reading outside the window.",
    lesson: "The driver smooths readings. A quick motion can leave the clues one step behind the pilot.",
    challenges: ["Narrow the window.", "Choose a random dock for each round.", "Build a cardboard moon base with three landing bays."],
    fix: ["Always says Closer", "Check the divider with power disconnected. Aim straight at a larger flat object."],
    esp: "C3 or S3 needs its own timed pulse code with a timeout. Keep the ECHO divider and shared ground.",
  }),
  lesson({
    level: 45, slug: "snow-depth", title: "Snowfall in a Box", badge: "Snow Surveyor",
    modules: [33], minutes: 35, difficulty: 3, parts: ["330 Ω and 470 Ω resistors", "Shoebox", "Flat cardboard", "Dry paper", "Ruler"],
    goal: "Measure a pretend snowstorm. Hide layers of paper under a flat lid and estimate the rise without looking.",
    skills: ["Median filtering", "Relative height"], wire: ["Secure the sensor above a wide open box. Keep it centered and parallel to a flat card on the bottom, about 35 cm away. Leave at least 10 cm of clearance as you add layers."],
    tryIt: "Start empty. After the first result, add dry paper under the card and move hands away. Wait for stable readings and compare with a ruler.",
    code: `from gpiozero import DistanceSensor
from statistics import median
from time import sleep

def gap(sensor):
    samples = []
    for _ in range(7):
        samples.append(sensor.distance * 100)
        sleep(0.15)
    return median(samples)

with DistanceSensor(echo=25, trigger=24, max_distance=3) as ranger:
    empty = gap(ranger)
    print("Starting gap", round(empty, 1))
    while True:
        print("Rise in cm", round(empty - gap(ranger), 1))`,
    hardware: "The flat card reflects sound more consistently than loose paper. The sensor measures the gap above it.",
    algorithm: "Sort seven measurements and use the middle one. Subtract the new gap from the initial gap.",
    lesson: "A median resists a few stray echoes. A tilted surface or shifting mount can bias every sample.",
    challenges: ["Change seven to three.", "Track the highest layer.", "Invent a tiny mountain forecast from the last three readings."],
    fix: ["The result goes negative", "Check that the mount stayed fixed and the card lies flat. Restart with an empty box."],
    esp: "Use timed echo pulses with a timeout and the same divider on C3 or S3. Sort seven valid gaps and take index 3.",
  }),
];
