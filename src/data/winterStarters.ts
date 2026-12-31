import type { Project, PageContent } from "../types";

const rails = "Shut down the Pi and unplug it. Run physical pin 1 (3.3 V) and pin 6 (GND) to separate breadboard rails. Match every VCC and GND label to its rail. GPIO numbers below are BCM, with physical pins in parentheses.";
const run = "Check the wiring together. Power up with the controls at rest. Save the code as project.py and run python3 project.py in a Pi terminal with gpiozero installed. Keep the controls still until the first message. Ctrl+C stops the script.";
const yellow = "Connect the yellow Button Switch S to GPIO17 (11), VCC to 3.3 V and GND to ground.";
const black = "On the black button, connect − to ground and S to GPIO27 (13). Leave the center pin disconnected. Verify with a continuity meter while unplugged if the labels are unclear. Pressing should join S and −.";
const signals = "On the two-color LED, wire GND to ground, R through 680 Ω to GPIO23 (16) and G through a separate 680 Ω to GPIO24 (18).";
const white = "On the white LED board, connect VCC to 3.3 V, GND to ground and S through 680 Ω to GPIO23 (16).";
const round = "Connect the round RGB board’s − to ground. Connect R, G and B through separate 680 Ω resistors to GPIO23 (16), GPIO24 (18) and GPIO25 (22), respectively.";
const tiltSafety = "Use only intact, sealed switches. Leave any glass, damaged or unidentified liquid switches out of family builds. Keep the electronics dry.";

interface Starter {
  level: number;
  slug: string;
  title: string;
  badge: string;
  difficulty: number;
  minutes: number;
  kit: NonNullable<Project["kit"]>;
  description: string;
  skills: string[];
  warnings?: string[];
  steps: string[];
  tryIt: string;
  circuit: string;
  code: string;
  walkthrough: [string, string][];
  science: PageContent["conceptDeepDive"];
  experiment: PageContent["experimentMode"];
  fixes: [string, string][];
}

function starter(s: Starter): Project {
  return {
    id: `p${s.level}-${s.slug}`, level: s.level, levelName: s.skills[0],
    title: s.title, badgeEarned: s.badge, skillsLearned: s.skills, kit: s.kit,
    content: {
      overview: {
        description: s.description, concepts: s.skills.slice(1),
        difficulty: s.difficulty, estimatedTime: `${s.minutes} mins`,
      },
      hardwareSetup: {
        warnings: [
          "Unplug before changing wires. Use 3.3 V only. Never apply 5 V to a Pi GPIO. Check the board labels and 3.3 V compatibility before connecting.",
          ...(s.warnings ?? []),
        ],
        steps: [rails, ...s.steps, run, s.tryIt], explanation: s.circuit,
      },
      code: s.code,
      codeWalkthrough: s.walkthrough.map(([section, explanation]) => ({section, explanation})),
      conceptDeepDive: s.science, experimentMode: s.experiment,
      troubleshooting: s.fixes.map(([issue, solution]) => ({issue, solution})),
    },
  };
}

export const winterStarters: Project[] = [
  starter({
    level: 16, slug: "five-seconds", title: "The Five-Second Freeze", badge: "Time Keeper",
    difficulty: 1, minutes: 10,
    kit: {modules: [38], extras: [], esp: "C3 or S3. Use one machine.Pin input and measure the hold with time.ticks_ms() and time.ticks_diff(). Read the score over USB."},
    description: "Can you feel five seconds go by? Take turns holding the yellow button with your eyes closed. The closest release wins.",
    skills: ["Timing a button press", "Resting state", "Absolute error"],
    steps: [yellow],
    tryIt: "Press and hold, then let go. A 4.80 second hold should miss by 0.20 seconds. Compare three turns each.",
    circuit: "The switch changes the signal voltage. Reading it once at rest lets the program recognize a press in either direction.",
    code: `from gpiozero import Button
from time import monotonic, sleep

target = 5
with Button(17) as key:
    rest = key.value
    print("Hold for", target, "seconds. No peeking!")
    while True:
        while key.value == rest:
            sleep(0.01)
        start = monotonic()
        sleep(0.05)
        while key.value != rest:
            sleep(0.01)
        held = monotonic() - start
        print(f"Held {held:.2f} s. Missed by {abs(held - target):.2f} s.")
        sleep(0.15)`,
    walkthrough: [
      ["Start and stop", "The first loop waits for a change. The second waits for a return. A short pause lets the contacts settle."],
      ["Score a turn", "Subtracting two clock readings gives the hold time. abs makes early and late releases cost the same."],
    ],
    science: {
      hardware: "Metal contacts can bounce for a few milliseconds after they meet.",
      software: "A monotonic clock keeps measuring elapsed time even if the wall clock gets corrected.",
      connection: "The Pi samples about every hundredth of a second. Tiny differences between players may just be sampling delays.",
    },
    experiment: {tweak: "Change target to 8. Does counting aloud help?", logic: "Keep the smallest miss in a variable and print the record.", creative: "Try to reach exactly twelve seconds as a team by adding two holds."},
    fixes: [
      ["It scores when I press", "Release the button and restart so the first reading is the resting one."],
      ["It never scores", "Check that S goes to physical pin 11. Release the button to finish a turn."],
    ],
  }),
  starter({
    level: 17, slug: "parcel-counter", title: "North Pole Parcel Counter", badge: "Packing Chief",
    difficulty: 1, minutes: 20,
    kit: {modules: [22, 28], extras: ["2 × 680 Ω resistors", "Cardboard and paper parcels"], esp: "C3 or S3. Read the lever on a digital input and drive the red and green channels on two outputs. Keep the count in RAM."},
    description: "Make a packing station from a cardboard box. Each paper parcel clicks a lever. A green light tells your partner when a box of four is ready.",
    skills: ["Counting edges", "Debouncing", "Remainders"],
    steps: [
      "Tape the crash sensor board to a cardboard flap. Leave its metal lever free to click and spring back. Connect S to GPIO17 (11), VCC to 3.3 V and GND to ground.",
      signals,
    ],
    tryIt: "Slide one folded card past the lever at a time. Red means keep packing. Green marks every fourth card. Hold the lever down to check it counts only once.",
    circuit: "The lever changes the input. Two independent outputs share the LED’s ground. Each color has its own resistor to limit current.",
    code: `from gpiozero import Button, LED
from time import sleep

batch = 4
with Button(17) as lever, LED(23) as red, LED(24) as green:
    rest = lever.value
    count = 0
    red.on()
    print("Slide in a parcel!")
    while True:
        if lever.value != rest:
            count += 1
            full = count % batch == 0
            green.value = full
            red.value = not full
            print(count, "Pack the box!" if full else "Keep going")
            sleep(0.05)
            while lever.value != rest:
                sleep(0.01)
            sleep(0.05)
        sleep(0.01)`,
    walkthrough: [
      ["Count one edge", "Wait for the lever to spring back before checking for another parcel."],
      ["Fill a box", "The % operator finds the remainder after dividing. At 4, 8 and 12 parcels that remainder is zero."],
    ],
    science: {
      hardware: "The lever turns a small movement into a switch click.",
      software: "One count represents a complete press, even if a parcel stays on the lever for a while.",
      connection: "Two cards that go through together can look like a single long parcel. Try spacing them out.",
    },
    experiment: {tweak: "Make each box hold three.", logic: "Print count // batch to show finished boxes.", creative: "Design a paper chute that sends ten cards through without double counts."},
    fixes: [
      ["One card adds two", "Check for a second lever strike as the tail passes. Try a longer pause after release."],
      ["The colors are reversed", "Verify R on physical pin 16 and G on 18. G is green, while GND is the shared return."],
    ],
  }),
  starter({
    level: 18, slug: "story-globe", title: "Snow Globe Story Machine", badge: "Snow Storyteller",
    difficulty: 1, minutes: 15,
    kit: {modules: [1], extras: ["Cardboard and tape"], esp: "C3 or S3. Use one input, select a word by random index and print each clue in the USB terminal."},
    description: "Tip a cardboard snow globe three times to draw a hero, a place and a problem. Trade sentences until you have a winter story.",
    skills: ["Tilt as an input", "Random choice", "List indexing"],
    warnings: [tiltSafety],
    steps: ["Draw a snow globe on stiff card. Tape the tilt board to the back, with slack in the leads. Connect S to GPIO17 (11), VCC to 3.3 V and GND to ground. Stand the card upright."],
    tryIt: "Tip the card until the first word appears. Stand it up between clues. On the fourth tilt a fresh story begins.",
    circuit: "Inside the tilt switch, gravity changes a contact. The Pi reads two possible states, so one full tip and return makes a useful control.",
    code: `from gpiozero import Button
from random import choice
from time import sleep

cards = [
    ["A shy yeti", "A lost mitten", "A talking pickle"],
    ["at the ice rink", "inside a snow fort", "on the moon"],
    ["forgot how to stop sliding", "found a tiny door", "borrowed the sun"]
]
with Button(17) as tilt:
    upright = tilt.value
    index = 0
    print("Tip the globe for a story.")
    while True:
        if tilt.value != upright:
            print(choice(cards[index]))
            index = (index + 1) % len(cards)
            sleep(0.3)
            while tilt.value != upright:
                sleep(0.02)
            sleep(0.2)
        sleep(0.02)`,
    walkthrough: [
      ["Deal one clue", "cards[index] selects the right pile. choice picks one entry from that pile."],
      ["Wrap around", "After the third clue the remainder becomes zero, ready to draw another hero."],
    ],
    science: {
      hardware: "A tilt switch tells which side of a tipping point it occupies. It cannot measure an exact angle.",
      software: "The index remembers which kind of word should come next.",
      connection: "A pause and return check keep a dramatic long tilt from dealing an entire story.",
    },
    experiment: {tweak: "Add one character each.", logic: "Add a fourth list of surprise endings. Does the counter still wrap?", creative: "Draw the story on a folded paper book and let your partner title it."},
    fixes: [
      ["No clue appears", "Slowly rotate the card end over end. If necessary, unplug and change how the board sits on the card."],
      ["It deals several clues", "Start with the board well away from its tipping point. Give the switch time to settle."],
    ],
  }),
  starter({
    level: 19, slug: "aurora-window", title: "Touch the Northern Lights", badge: "Aurora Painter",
    difficulty: 2, minutes: 20,
    kit: {modules: [16, 31], extras: ["3 × 680 Ω resistors", "Tracing paper"], esp: "C3 or S3. The module handles touch itself. Read its digital output and switch three ordinary output pins for RGB."},
    description: "Draw a winter skyline and light the sky behind it. Touch the copper spiral to cycle through colors. Have a partner predict which two lights make violet.",
    skills: ["Capacitive touch", "Additive color", "RGB tuples"],
    steps: [
      "Connect the Touch module S to GPIO17 (11), VCC to 3.3 V and GND to ground. Leave the pad clear at power-up.",
      round,
      "Place the tracing paper a few centimeters in front of the lens. Keep the spiral exposed.",
    ],
    tryIt: "Tap and lift to change the sky. Hold a finger down and check that the color stays put.",
    circuit: "The touch board turns a change in capacitance into a digital signal. Each element inside the round RGB lens lights when its own pin goes high.",
    code: `from gpiozero import Button, RGBLED
from time import sleep

sky = [(0, 1, 1), (1, 0, 1), (0, 1, 0), (0, 0, 0)]
with Button(17, pull_up=False) as pad, RGBLED(23, 24, 25, pwm=False) as lamp:
    sleep(1)
    rest = pad.value
    index = 0
    print("Touch the spiral.")
    while True:
        if pad.value != rest:
            lamp.color = sky[index]
            print("Red, green, blue", sky[index])
            index = (index + 1) % len(sky)
            while pad.value != rest:
                sleep(0.02)
            sleep(0.12)
        sleep(0.02)`,
    walkthrough: [
      ["Read the pad", "Wait a second before learning its resting signal. A touch changes that signal."],
      ["Mix light", "Each tuple has red, green and blue switches. (0, 1, 1) lights green and blue together."],
    ],
    science: {
      hardware: "A finger near the spiral changes how much electrical charge the pad can store.",
      software: "pwm=False makes every color channel fully on or fully off.",
      connection: "The paper spreads the three spots of light into a single patch of color.",
    },
    experiment: {tweak: "Add (1, 1, 0). Predict the result before tapping.", logic: "Try pwm=True and add (0.2, 0.5, 1).", creative: "Make a shadow puppet show where each character has a sky color."},
    fixes: [
      ["The wrong colors light", "Check the round board marked −. Its header is labeled B, G, R, −, while the Python arguments are R, G, B."],
      ["The touch pad seems stuck", "Restart with the pad clear. Check S on pin 11 and verify the board supports momentary operation at 3.3 V."],
    ],
  }),
  starter({
    level: 20, slug: "hidden-star", title: "Find the Hidden Star", badge: "Magnetic Mapper",
    difficulty: 2, minutes: 20,
    kit: {modules: [7, 27], extras: ["Large enclosed fridge magnet", "Paper map and tape", "680 Ω resistor"], esp: "C3 or S3. Use a digital input for the reed board and one output for the lamp. Measure the dwell interval with ticks_diff."},
    description: "Hide a reed switch under a hand-drawn map. Your partner sweeps a fridge magnet over the paper. Hold it on the right spot for one second to light the star.",
    skills: ["Magnetic switching", "Dwell time", "Reset conditions"],
    warnings: ["An adult should supply a single large, intact, low-power fridge magnet. Avoid loose, small or high-powered magnets. Protect the reed’s glass capsule from pressure."],
    steps: [
      "Wire the reed board S to GPIO17 (11), VCC to 3.3 V and GND to ground. Secure only the board edges under the paper. Support the paper so it cannot press on the glass.",
      white,
      "Position the LED behind a paper star. Keep the magnet away as the script starts.",
    ],
    tryIt: "First test the marked spot together. Look for “Getting warmer” and then a lit star. Hide the spot from your partner and trade roles after each find.",
    circuit: "The magnetic field moves contacts inside the glass capsule. The white LED board has a separate supply and a control signal.",
    code: `from gpiozero import Button, LED
from time import monotonic, sleep

with Button(17) as reed, LED(23) as star:
    away = reed.value
    since = None
    print("Search the map!")
    while True:
        if reed.value == away:
            since = None
            star.off()
        elif since is None:
            since = monotonic()
            print("Getting warmer...")
        elif not star.is_lit and monotonic() - since >= 1:
            star.on()
            print("You found the star!")
        sleep(0.02)`,
    walkthrough: [
      ["Start a timer", "None means no search hit yet. The first change stores one timestamp."],
      ["Stay on target", "Moving off the spot clears the timestamp. Only a continuous visit wins."],
    ],
    science: {
      hardware: "A reed responds to the strength and direction of the nearby magnetic field.",
      software: "Reading the clock each pass lets the program notice if you move away during the countdown.",
      connection: "The displayed clue means the switch changed state. It cannot tell how far away the magnet is.",
    },
    experiment: {tweak: "Raise the dwell time to two seconds.", logic: "Count how many false starts happen before a win.", creative: "Map the outline of the whole region that activates the switch. Rotate the magnet and compare."},
    fixes: [
      ["No warm clue", "Test through one sheet of paper with the magnet turned sideways. If it is too weak, try a different large enclosed fridge magnet."],
      ["The star lights when the magnet leaves", "Restart with the magnet well away so the script learns the correct resting value."],
    ],
  }),
  starter({
    level: 21, slug: "start-line", title: "Sled Race Showdown", badge: "Race Marshal",
    difficulty: 2, minutes: 20,
    kit: {modules: [37, 38, 28], extras: ["2 × 680 Ω resistors"], esp: "C3 or S3. Use two inputs and two outputs. Enable a pull-up on the black button input and measure the race in milliseconds."},
    description: "Claim a button each. Wait for green, then race to press first. Jumping the start cancels the heat. Swap buttons after three runs to see if the bigger cap helps.",
    skills: ["Two-player input", "Random delays", "Tie handling"],
    steps: [yellow, black, signals],
    tryIt: "With both hands off, wait for red to turn green. Hold your button until the result appears. Try a deliberate early press, then try to tie.",
    circuit: "Separate pins let the Pi read both players in the same loop. The Pi’s internal pull-up keeps the black button input high until the switch grounds it.",
    code: `from gpiozero import Button, LED
from random import uniform
from time import monotonic, sleep

with Button(17) as yellow, Button(27) as black, LED(23) as red, LED(24) as green:
    rest = yellow.value

    def players():
        return yellow.value != rest, black.is_pressed

    print("Release both buttons.")
    while True:
        while any(players()):
            sleep(0.01)
        sleep(0.15)
        red.on()
        go = monotonic() + uniform(1, 4)
        early = any(players())
        while not early and monotonic() < go:
            sleep(0.005)
            early = any(players())
        red.off()
        if early:
            print("False start! Replay.")
        else:
            green.on()
            start = monotonic()
            a, b = players()
            while not (a or b):
                sleep(0.005)
                a, b = players()
            elapsed = monotonic() - start
            sleep(0.03)
            late_a, late_b = players()
            if (a or late_a) and (b or late_b):
                print("Tie!")
            else:
                print("Yellow" if a or late_a else "Black", round(elapsed * 1000), "ms")
            green.off()
        sleep(1)`,
    walkthrough: [
      ["Hide the start", "uniform picks a fresh delay each heat. The red phase checks the buttons every few milliseconds."],
      ["Call a tie", "A second reading about 30 milliseconds later gives the other player a small grace period. Hold until the result."],
    ],
    science: {
      hardware: "Button size and travel can affect reaction time.",
      software: "any reports whether at least one player has pressed. The pair of readings preserves each player’s identity.",
      connection: "This is a game timer. Linux scheduling and sampling add small delays. Swap sides to test for bias.",
    },
    experiment: {tweak: "Double the tie window. Do more heats end in draws?", logic: "Keep a separate win count for each button.", creative: "Build a cardboard starting line and see if racing with the other hand changes the result."},
    fixes: [
      ["I always get a false start", "Start with the yellow button released. Check the black module is using only − and S."],
      ["Red never appears", "Check whether the black button is stuck down. Verify its switch contacts with the power disconnected."],
    ],
  }),
  starter({
    level: 22, slug: "tap-echo", title: "Four-Knock Light Echo", badge: "Rhythm Recorder",
    difficulty: 3, minutes: 25,
    kit: {modules: [2, 27], extras: ["Cardboard drum and tape", "680 Ω resistor"], esp: "C3 or S3. Use Pin.irq to flag a tap and collect timestamps in the main loop. Play the recorded gaps on a digital output."},
    description: "Play a four-tap rhythm on a cardboard drum. The Pi plays it back in white light. Ask your partner to copy the pattern by watching the flashes.",
    skills: ["Event callbacks", "Recording intervals", "Replay"],
    steps: [
      "Tape the spring knock board to a cardboard box. Connect S to GPIO17 (11), VCC to 3.3 V and GND to ground. Tap the box gently, away from the board.",
      white,
    ],
    tryIt: "Tap four times, at least half a second apart. Watch the terminal count each tap and the light copy the gaps. Restart to record a new beat.",
    circuit: "A vibrating spring can touch its contact for just an instant. A callback captures these brief changes while the main loop handles playback.",
    code: `from gpiozero import Button, LED
from time import monotonic, sleep
from queue import SimpleQueue

hits = SimpleQueue()

def record():
    hits.put(monotonic())

with Button(17) as drum, LED(23) as light:
    if drum.is_pressed:
        drum.when_released = record
    else:
        drum.when_pressed = record
    times = []
    print("Play four taps.")
    while len(times) < 4:
        if not hits.empty():
            now = hits.get()
            if not times or now - times[-1] >= 0.4:
                times.append(now)
                print("Tap", len(times))
        sleep(0.01)

    print("Watch!")
    sleep(1)
    start = monotonic()
    for hit in times:
        while monotonic() - start < hit - times[0]:
            sleep(0.005)
        light.on()
        sleep(0.15)
        light.off()`,
    walkthrough: [
      ["Catch the first edge", "Choose the change away from the resting state. The callback puts the time into a queue, ready for the loop to collect."],
      ["Replay the rhythm", "Subtract the first tap time from every tap. A pattern at 7, 8, 10 and 11 seconds becomes flashes at 0, 1, 3 and 4 seconds."],
    ],
    science: {
      hardware: "The spring can keep vibrating after a single tap.",
      software: "Ignoring contacts for 0.4 seconds after an accepted tap prevents one knock from filling the list.",
      connection: "The recording stores timing only. A soft tap and a loud tap produce the same flash if both trigger the switch.",
    },
    experiment: {tweak: "Try six taps instead of four.", logic: "Multiply the replay offsets by two to make a slow-motion echo.", creative: "Invent a rhythm for each animal and play a guessing game."},
    fixes: [
      ["One tap counts twice", "Move the box off a bouncy surface and increase the 0.4 second gap."],
      ["The fourth tap never arrives", "Wait half a second between taps and check that the board is snug against the cardboard."],
    ],
  }),
  starter({
    level: 23, slug: "light-cups", title: "Pour a Cup of Starlight", badge: "Starlight Courier",
    difficulty: 3, minutes: 25,
    kit: {modules: [4, 5], extras: ["2 × 680 Ω resistors", "Two dry paper cups and tape"], esp: "C3 or S3. Use two digital inputs and two PWM outputs. Set the duties with duty_u16 and keep their sum at 65535."},
    description: "Each builder gets a paper cup. Tip one to pour its light into the other. Can you split the light exactly in half without looking at the terminal?",
    skills: ["Paired sensors", "PWM fading", "Clamping values"],
    warnings: [tiltSafety],
    steps: [
      "Tape one Magic Cup board to each empty paper cup. Leave slack for tipping. Connect both VCC pins to 3.3 V and both GND pins to ground.",
      "On the left board connect S to GPIO17 (11) and L through 680 Ω to GPIO23 (16).",
      "On the right board connect S to GPIO27 (13) and L through 680 Ω to GPIO24 (18). Stand both cups upright.",
    ],
    tryIt: "Start with light on the left. Tip only the left cup until the right glows. Return both upright to pause. Tip the right to pour it back.",
    circuit: "Each S pin reports tilt. Each L pin accepts a brightness signal. The program moves a virtual amount of light between the two physical LEDs.",
    code: `from gpiozero import Button, PWMLED
from time import sleep

with Button(17) as a, Button(27) as b, PWMLED(23) as left, PWMLED(24) as right:
    upright_a, upright_b = a.value, b.value
    drops = 20
    left.on()
    print("Left 20   Right 0")
    while True:
        pouring_a = a.value != upright_a
        pouring_b = b.value != upright_b
        change = int(pouring_b) - int(pouring_a)
        new = max(0, min(20, drops + change))
        if new != drops:
            drops = new
            left.value = drops / 20
            right.value = 1 - left.value
            print("Left", drops, "  Right", 20 - drops)
        sleep(0.12)`,
    walkthrough: [
      ["Choose a direction", "A tipped cup counts as 1. Subtracting the two readings gives −1, 0 or 1. If both tip, the flow stops."],
      ["Keep every drop", "min and max hold the left cup between 0 and 20. The right cup gets everything left over."],
    ],
    science: {
      hardware: "PWM switches each LED rapidly. A longer on-time makes the light look brighter.",
      software: "One variable holds the entire state because the two amounts always add to twenty.",
      connection: "Ten drops each means equal duty cycles. The LEDs may still look slightly different to your eyes.",
    },
    experiment: {tweak: "Change 0.12 to 0.25 for a slower pour.", logic: "Print a special message when drops equals 10.", creative: "Hide the terminal. One partner names a target split and the other tries to pour it."},
    fixes: [
      ["The wrong cup empties", "Check the S and L pair for each board. Start with both cups upright."],
      ["The numbers move but the lights stay dark", "Verify L goes to the output through its own resistor. S is the input. Check both grounds."],
    ],
  }),
  starter({
    level: 24, slug: "color-match", title: "Twin Lantern Challenge", badge: "Lantern Matcher",
    difficulty: 3, minutes: 30,
    kit: {modules: [26, 31, 37, 38], extras: ["6 × 680 Ω resistors", "Paper diffusers"], esp: "Prefer the S3 for eight available GPIOs. A C3 works if your board exposes eight suitable free pins. Invert all three outputs on the + board."},
    description: "One lantern shows a mystery color, then goes dark. One player remembers it while the other cycles through colors and locks in a guess.",
    skills: ["Common anode and cathode", "Active-low outputs", "Color memory"],
    steps: [
      yellow, black, round,
      "Connect the square RGB board’s + to 3.3 V. Wire R, G and B through three more individual 680 Ω resistors to GPIO5 (29), GPIO6 (31) and GPIO12 (32), respectively.",
      "Place paper diffusers in front of both lights. The square LED shows the clue and the round LED shows your guess.",
    ],
    tryIt: "Watch the clue for two seconds. Tap yellow to change your guess, then press black to reveal the answer. Trade jobs each round.",
    circuit: "On the square board, a low output lets current flow from + into a selected channel. The round board shares ground, so its channels light on high.",
    code: `from gpiozero import Button, RGBLED
from random import choice
from time import sleep

colors = [(1,0,0), (0,1,0), (0,0,1), (1,1,0), (1,0,1), (0,1,1)]
with Button(17) as cycle, Button(27) as lock, \\
     RGBLED(5, 6, 12, active_high=False, pwm=False) as clue, \\
     RGBLED(23, 24, 25, pwm=False) as guess:
    rest = cycle.value
    while True:
        target = choice(colors)
        print("Remember the square light!")
        clue.color = target
        sleep(2)
        clue.off()
        index = 0
        guess.color = colors[index]
        while not lock.is_pressed:
            if cycle.value != rest:
                index = (index + 1) % len(colors)
                guess.color = colors[index]
                while cycle.value != rest:
                    sleep(0.01)
                sleep(0.08)
            sleep(0.01)
        clue.color = target
        print("Match!" if colors[index] == target else "Try again")
        sleep(2)
        clue.off()
        guess.off()
        while lock.is_pressed:
            sleep(0.02)
        sleep(0.5)`,
    walkthrough: [
      ["Reverse one board", "active_high=False makes gpiozero translate each color into the opposite electrical level for the square board."],
      ["Compare recipes", "The program checks the three channel settings. Two different lenses can show the same recipe with different brightness."],
    ],
    science: {
      hardware: "The + board shares a positive anode. The − board shares a negative cathode.",
      software: "An index cycles through the six color recipes and a second button confirms the selection.",
      connection: "The same RGB tuple works on both boards because the driver handles polarity.",
    },
    experiment: {tweak: "Show the clue for one second.", logic: "Keep a running streak and reset it after a miss.", creative: "Try giving only weather clues such as sunset or glacier to describe the color."},
    fixes: [
      ["The square board shows opposite colors", "Check its + goes to 3.3 V and keep active_high=False on the clue LED."],
      ["It accepts guesses by itself", "Check the black switch uses S and − with the center pin free. Release it before the next clue."],
    ],
  }),
  starter({
    level: 25, slug: "sleigh-crew", title: "Two-Person Sleigh Crew", badge: "Flight Director",
    difficulty: 3, minutes: 30,
    kit: {modules: [1, 16, 22, 28, 38], extras: ["2 × 680 Ω resistors", "Cardboard control panel"], esp: "C3 or S3 with six free GPIOs. Use four digital inputs and two outputs. Send instructions over USB and measure deadlines with ticks_diff."},
    description: "Build a cockpit together. The pilot handles the tilt and yellow button. The navigator gets the spiral and lever. Can you follow six flight commands before time runs out?",
    skills: ["Cooperative controls", "Input snapshots", "Deadlines"],
    warnings: [tiltSafety],
    steps: [
      yellow, signals,
      "Connect the tilt, touch and crash boards to the 3.3 V and ground rails using their VCC and GND labels. Connect their S pins to GPIO27 (13), GPIO22 (15) and GPIO5 (29), respectively.",
      "Label the controls Launch, Bank, Map and Cargo. Mount the tilt board on a hinged card. Leave the touch pad clear, the lever free and the card upright.",
    ],
    tryIt: "Read each command aloud. Change only that control, hold it until the verdict, then return it to rest. Green means a point. Red means a miss. Aim for six points.",
    circuit: "Each control has its own input and resting level. The Pi compares a set of four current readings with the four readings it learned at startup.",
    code: `from gpiozero import Button, LED
from random import choice
from time import monotonic, sleep

with Button(17) as key, Button(27) as tilt, Button(22, pull_up=False) as touch, \\
     Button(5) as lever, LED(23) as red, LED(24) as green:
    controls = [key, tilt, touch, lever]
    commands = ["Launch! Press yellow", "Bank! Tip the card",
                "Map! Touch the spiral", "Cargo! Press the lever"]
    sleep(1)
    rest = [control.value for control in controls]

    def changed():
        return [i for i in range(4) if controls[i].value != rest[i]]

    score = 0
    for turn in range(6):
        print("Return all controls to rest.")
        while changed():
            sleep(0.02)
        sleep(0.3)
        target = choice(range(4))
        print(commands[target])
        deadline = monotonic() + 4
        moves = []
        while monotonic() < deadline:
            moves = changed()
            if moves:
                break
            sleep(0.01)
        if moves == [target]:
            score += 1
            green.on()
            print("On course!")
        else:
            red.on()
            print("Too late!" if not moves else "Wrong control!")
        sleep(1)
        red.off()
        green.off()
    print("Flight score", score, "out of 6")`,
    walkthrough: [
      ["Match each command", "The control list and command list have the same order. A single random index selects both the sentence and the correct input."],
      ["Check a snapshot", "changed returns the positions of controls away from rest. Only a list containing the requested position alone scores."],
    ],
    science: {
      hardware: "A tilt, a touch and two mechanical presses all produce digital changes.",
      software: "Each turn ends on the first detected change or when the four-second deadline expires.",
      connection: "Returning to rest separates one move from the next. A stuck lever keeps the next command waiting.",
    },
    experiment: {tweak: "Give a new pilot six seconds per turn.", logic: "Subtract a quarter second from the allowance after every success.", creative: "Build a cardboard dashboard and swap pilot and navigator roles halfway through."},
    fixes: [
      ["It never leaves the rest message", "Return the tilt card to its original angle, release the lever and lift your finger. Restart with all controls clear."],
      ["The wrong command wins", "Trace the four S leads in command order. Physical pins should be 11, 13, 15 and 29."],
    ],
  }),
];
