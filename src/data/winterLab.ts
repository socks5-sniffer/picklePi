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
      codeWalkthrough: [
        {
          section: analog ? "MCP3008 Analog Setup" : ranging ? "Ultrasonic Sensor Setup" : "Digital Sensor Setup",
          explanation: analog
            ? "`MCP3008(channel)` reads each analog sensor as a number from `0.0` to `1.0` over SPI. The `with` block closes the SPI channels automatically on exit."
            : ranging
              ? "`DistanceSensor(echo=25, trigger=24, max_distance=3)` measures echo travel time and reports distance in metres (multiply by `100` for centimetres)."
              : "`DigitalInputDevice(..., pull_up=True)` reads the sensor's resting state at startup so the code detects changes regardless of board polarity.",
        },
        { section: e.skills[0], explanation: e.algorithm },
        { section: "Try it together", explanation: e.tryIt },
        { section: "Clean Exit", explanation: "Wrapping the loop in `try` / `except KeyboardInterrupt` lets you press Ctrl+C to stop cleanly." },
      ],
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
    code: `"""
Level 31: Shadow Photo Finish — Detect which light sensor a moving shadow crosses first.
"""

from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as left_sensor, MCP3008(1) as right_sensor:
    # Save each sensor's uncovered room-light baseline
    left_base = left_sensor.value
    right_base = right_sensor.value
    print("Ready", round(left_base, 3), round(right_base, 3))
    armed = True

    try:
        while True:
            left_change = abs(left_sensor.value - left_base)
            right_change = abs(right_sensor.value - right_base)

            # Call the winner on the first crossing above 0.08
            if armed and max(left_change, right_change) > 0.08:
                if min(left_change, right_change) > 0.08:
                    print("Tie")
                elif left_change > right_change:
                    print("Left")
                else:
                    print("Right")
                armed = False

            # Rearm once both sensors return close to room light
            if max(left_change, right_change) < 0.04:
                armed = True

            sleep(0.02)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 32: Dusk Lantern — Use a dial to set the brightness threshold with hysteresis.
"""

from gpiozero import MCP3008
from time import sleep

# Small buffer around the cutoff prevents flickering right at dusk
HYSTERESIS = 0.015

with MCP3008(0) as dial, MCP3008(1) as sky_sensor:
    lantern_lit = False

    try:
        while True:
            cutoff = dial.value
            light_level = sky_sensor.value

            if light_level < cutoff - HYSTERESIS:
                lantern_lit = True
            elif light_level > cutoff + HYSTERESIS:
                lantern_lit = False

            lantern = " ***** " if lantern_lit else "   .   "
            print(f"{cutoff:.3f} {light_level:.3f}", lantern)
            sleep(0.2)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 33: Great Mitten Bake-Off — Track how fast a warmed thermistor cools over 60 seconds.
"""

from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as bead:
    try:
        # Average 20 quick samples to establish room baseline
        room_baseline = sum(bead.value for _ in range(20)) / 20

        print("Warm the bead now")
        sleep(15)

        print("Place it inside the mitten")
        for seconds in range(0, 61, 5):
            remaining_change = round(abs(bead.value - room_baseline), 4)
            print(seconds, remaining_change)
            sleep(5)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 34: Joystick Snow Printer — Draw a trail across a terminal grid with a joystick.
"""

from gpiozero import MCP3008
from time import sleep

def direction_step(delta):
    """Turn a joystick offset into -1, 0, or +1 with a center dead zone."""
    if delta > 0.2:
        return 1
    if delta < -0.2:
        return -1
    return 0

with MCP3008(0) as stick_x, MCP3008(1) as stick_y:
    center_x = stick_x.value
    center_y = stick_y.value

    # Create a 17x9 drawing grid and start the cursor in the middle
    paper = [["."] * 17 for _ in range(9)]
    col, row = 8, 4

    try:
        while True:
            col = max(0, min(16, col + direction_step(stick_x.value - center_x)))
            row = max(0, min(8, row + direction_step(stick_y.value - center_y)))
            paper[row][col] = "*"
            print("\\n".join(" ".join(line) for line in paper))
            sleep(0.2)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 35: Mirror Mitts — Hold two joysticks in matching directions for 1 second to score.
"""

from gpiozero import MCP3008
from time import monotonic, sleep

with MCP3008(0) as p1_x, MCP3008(1) as p1_y, MCP3008(2) as p2_x, MCP3008(3) as p2_y:
    channels = [p1_x, p1_y, p2_x, p2_y]
    centers = [ch.value for ch in channels]

    hold_start = None
    score = 0
    ready = True

    try:
        while True:
            moves = [round(ch.value - base, 2) for ch, base in zip(channels, centers)]
            x1, y1, x2, y2 = moves

            # Rearm once both sticks return near center
            if max(abs(value) for value in moves) < 0.12:
                ready = True

            # Both players must push away from center in a matching direction
            away_from_center = max(abs(x1), abs(y1)) > 0.25
            sticks_match = max(abs(x1 - x2), abs(y1 - y2)) < 0.15

            if ready and away_from_center and sticks_match:
                if hold_start is None:
                    hold_start = monotonic()
                if monotonic() - hold_start >= 1:
                    score += 1
                    ready = False
            else:
                hold_start = None

            print(moves, "Snowflakes", score)
            sleep(0.1)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 36: Invisible Orchestra — Set tempo with a dial and cue sections with a shadow.
"""

from gpiozero import MCP3008
from time import monotonic, sleep

sections = ["Drums", "Rest", "Bells"]

with MCP3008(0) as tempo_dial, MCP3008(1) as light_sensor:
    try:
        # Step 1: calibrate minimum and maximum light for 5 seconds
        print("Sweep your shadow now")
        low_light, high_light = 1.0, 0.0
        calibration_end = monotonic() + 5
        while monotonic() < calibration_end:
            reading = light_sensor.value
            low_light = min(low_light, reading)
            high_light = max(high_light, reading)
            sleep(0.05)

        if high_light - low_light < 0.02:
            print("Try again with more contrast")
        else:
            # Step 2: map current light to one of three orchestra sections
            while True:
                fraction = (light_sensor.value - low_light) / (high_light - low_light)
                bucket = max(0, min(2, int(fraction * 3)))
                print(sections[bucket])
                beat_delay = 1.1 - tempo_dial.value * 0.8
                sleep(beat_delay)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 37: Wrapping Paper Sound Lab — Compare short sound bursts as terminal bars.
"""

from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as mic:
    try:
        while True:
            # Collect 150 rapid samples and measure peak-to-peak swing
            samples = [mic.value for _ in range(150)]
            span = max(samples) - min(samples)
            bar_length = min(50, round(span * 120))
            print(f"{span:.3f}", "#" * bar_length)
            sleep(0.05)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 38: Whiteout Code Wheel — Pick letters with a dial and stamp them with a joystick.
"""

from gpiozero import MCP3008
from time import sleep

alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ "

with MCP3008(0) as dial, MCP3008(1) as stick:
    message = ""
    center = stick.value
    ready = True

    try:
        while True:
            # Map the dial (0.0–1.0) onto the 27 characters (A–Z plus space)
            letter = alphabet[int(dial.value * 26.99)]
            delta = abs(stick.value - center)

            # Stamp the selected letter when the stick is pushed sideways
            if ready and delta > 0.25:
                message += letter
                ready = False
            if delta < 0.1:
                ready = True

            print(message + "[" + letter + "]")
            sleep(0.15)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 39: Paper Eclipse — Compare light transmission percentages across two sensors.
"""

from gpiozero import MCP3008
from time import sleep

def to_percent(value, dark_ref, bright_ref):
    """Scale a reading between 0% (dark) and 100% (bright)."""
    if abs(bright_ref - dark_ref) < 0.02:
        return "weak signal"
    percent = round(100 * (value - dark_ref) / (bright_ref - dark_ref))
    return f"{percent}%"

with MCP3008(0) as left_sensor, MCP3008(1) as right_sensor:
    try:
        # Two-point calibration: uncovered (bright) then covered (dark)
        bright_left, bright_right = left_sensor.value, right_sensor.value
        print("COVER for five seconds")
        sleep(5)
        dark_left, dark_right = left_sensor.value, right_sensor.value

        print("TEST")
        while True:
            left_pct = to_percent(left_sensor.value, dark_left, bright_left)
            right_pct = to_percent(right_sensor.value, dark_right, bright_right)
            print(left_pct, right_pct)
            sleep(0.5)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 40: Snowdrift Landing — Brake a drifting sled onto a moving landing pad.
"""

from gpiozero import MCP3008
from time import sleep

with MCP3008(0) as pad_dial, MCP3008(1) as stick:
    stick_center = stick.value
    position = 15.0
    speed = 0.0
    steady_frames = 0

    try:
        while steady_frames < 10:
            target = round(30 * pad_dial.value)

            # Keep 84% of prior speed (low friction) and add stick thrust
            speed = 0.84 * speed + (stick.value - stick_center)
            position = max(0, min(30, position + speed))

            # Count consecutive frames lined up and nearly stopped
            on_target = abs(round(position) - target) <= 1 and abs(speed) < 0.3
            steady_frames = steady_frames + 1 if on_target else 0

            track = ["."] * 31
            track[target] = "+"
            track[round(position)] = "*" if on_target else "o"
            print("".join(track), steady_frames)
            sleep(0.12)

        print("Safe landing!")
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 41: Snowline Ticket Punch — Count each card passing through an optical slot once.
"""

from gpiozero import DigitalInputDevice
from time import sleep

with DigitalInputDevice(17, pull_up=True) as gate:
    clear_state = gate.value
    total = 0
    was_blocked = False
    print("Tickets", total)

    try:
        while True:
            is_blocked = gate.value != clear_state
            if is_blocked and not was_blocked:
                total += 1
                print("Tickets", total)
            was_blocked = is_blocked
            sleep(0.02)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 42: Striped Story Reader — Decode narrow (.) and wide (-) tape bands by duration.
"""

from gpiozero import DigitalInputDevice
from time import monotonic, sleep

with DigitalInputDevice(17, pull_up=True) as line_sensor:
    white_state = line_sensor.value
    stripe_start = None
    message = ""
    print("Ready for stripes")

    try:
        while True:
            on_stripe = line_sensor.value != white_state

            # Start timing when a dark stripe enters the sensor
            if on_stripe and stripe_start is None:
                stripe_start = monotonic()

            # Classify dot vs dash when the stripe finishes
            if not on_stripe and stripe_start is not None:
                duration = monotonic() - stripe_start
                symbol = "." if duration < 0.4 else "-"
                message += symbol
                print(message, round(duration, 2))
                stripe_start = None

            sleep(0.01)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 43: Sled Run Stopwatch — Time a sled from a start gate to a reflective finish sensor.
"""

from gpiozero import DigitalInputDevice
from time import monotonic, sleep

with DigitalInputDevice(17, pull_up=True) as start_gate, \\
     DigitalInputDevice(27, pull_up=True) as finish_gate:
    start_clear = start_gate.value
    finish_clear = finish_gate.value
    run_start = None
    ready = True
    print("Track open")

    try:
        while True:
            at_start = start_gate.value != start_clear
            at_finish = finish_gate.value != finish_clear

            # Rearm once both gates are clear between runs
            if not at_start and not at_finish and run_start is None:
                ready = True

            # Start the stopwatch when the sled passes the first gate
            if ready and at_start and not at_finish:
                run_start = monotonic()
                ready = False

            # Stop and print elapsed time when the sled hits the finish sensor
            if run_start is not None and at_finish:
                elapsed = round(monotonic() - run_start, 3)
                print(elapsed, "seconds")
                run_start = None

            sleep(0.005)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 44: Moon Lander Dock — Guide a box into the 18–22 cm ultrasonic docking zone.
"""

from gpiozero import DistanceSensor
from time import sleep

with DistanceSensor(echo=25, trigger=24, max_distance=3) as ranger:
    steady_samples = 0

    try:
        while steady_samples < 5:
            distance_cm = ranger.distance * 100

            if distance_cm < 18:
                hint = "Back up"
                steady_samples = 0
            elif distance_cm > 22:
                hint = "Closer"
                steady_samples = 0
            else:
                hint = "Hold"
                steady_samples += 1

            print(hint, steady_samples)
            sleep(0.3)

        print("Docked!")
    except KeyboardInterrupt:
        print("\\nStopped.")`,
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
    code: `"""
Level 45: Snowfall in a Box — Measure layer depth with a 7-sample ultrasonic median.
"""

from gpiozero import DistanceSensor
from statistics import median
from time import sleep

def measure_gap_cm(sensor):
    """Take 7 readings and return the middle value to filter out stray echoes."""
    samples = []
    for _ in range(7):
        samples.append(sensor.distance * 100)
        sleep(0.15)
    return median(samples)

with DistanceSensor(echo=25, trigger=24, max_distance=3) as ranger:
    try:
        empty_gap = measure_gap_cm(ranger)
        print("Starting gap", round(empty_gap, 1))

        while True:
            current_gap = measure_gap_cm(ranger)
            rise_cm = round(empty_gap - current_gap, 1)
            print("Rise in cm", rise_cm)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
    hardware: "The flat card reflects sound more consistently than loose paper. The sensor measures the gap above it.",
    algorithm: "Sort seven measurements and use the middle one. Subtract the new gap from the initial gap.",
    lesson: "A median resists a few stray echoes. A tilted surface or shifting mount can bias every sample.",
    challenges: ["Change seven to three.", "Track the highest layer.", "Invent a tiny mountain forecast from the last three readings."],
    fix: ["The result goes negative", "Check that the mount stayed fixed and the card lies flat. Restart with an empty box."],
    esp: "Use timed echo pulses with a timeout and the same divider on C3 or S3. Sort seven valid gaps and take index 3.",
  }),
];
