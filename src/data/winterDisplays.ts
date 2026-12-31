import type { Project } from "../types";

// Each lesson expands into a standalone script, including display initialization.
// https://learn.adafruit.com/adafruit-1-3-and-1-54-240x240-wide-angle-tft-lcd-displays/python-usage
const warnings = [
  "Unplug the Pi before wiring. Check that your exact MRD board accepts 3.3 V power and logic. Never feed a Pi signal pin 5 V.",
  "The photos identify the controller but do not specify the BLK backlight circuit. Leave BLK open unless the seller confirms how to enable it. Never power a backlight from a GPIO.",
];
const screenSteps = [
  "Use a 40-pin Raspberry Pi and short jumpers. With power disconnected, take 3.3 V from physical pin 1 and ground from pin 6 to separate breadboard rails. Connect TFT VCC and GND to their matching rails.",
  "Wire the TFT by its front labels. SCL goes to GPIO11 (pin 23, SPI clock) and SDA to GPIO10 (pin 19, MOSI). The screen uses SPI even though these labels resemble I²C.",
  "Connect RES to GPIO24 (pin 18), DC to GPIO25 (pin 22) and CS to GPIO5 (pin 29). Leave the Pi’s CE0 and CE1 pins free.",
];
const yellow = "Connect the yellow button’s VCC to 3.3 V, GND to ground and S to GPIO16 (pin 36). Leave it released during startup so the program can learn the resting signal.";
const encoder = "Connect the encoder’s VCC to 3.3 V and GND to ground. Run CLK to GPIO17 (pin 11), DT to GPIO27 (pin 13) and SW to GPIO22 (pin 15).";
function runSteps(extra = "") {
  return [
    "Power up. In sudo raspi-config, open Interface Options and enable SPI" + extra + ". Reboot if prompted.",
    "In a Pi terminal, create a Python environment once with python3 -m venv --system-site-packages ~/picklepi and activate it in each new terminal with source ~/picklepi/bin/activate.",
    "Install the packages with python -m pip install adafruit-blinka adafruit-circuitpython-rgb-display pillow numpy gpiozero" + (extra === " and I²C" ? " adafruit-circuitpython-adxl34x" : ""),
    "Save the full script as project.py and run python project.py from that terminal. Press Ctrl+C to stop.",
  ];
}
const screenHelp = [
  { issue: "The backlight is dark or the screen stays blank", solution: "Power down. Verify VCC, ground and the seller’s BLK requirements first. If lit but blank, recheck CS, RES and DC, then confirm SPI is enabled and no other SPI program is running." },
  { issue: "Part of the picture is missing or upside down", solution: "Some 240-row panels start at a different row. Try y_offset=0 instead of 80. For an upside-down picture, change rotation from 180 to 0." },
];

const setup = `from time import sleep
import board
from digitalio import DigitalInOut
from adafruit_rgb_display import st7789
from PIL import Image, ImageDraw

spi = board.SPI()

def screen(select, data, reset):
    return st7789.ST7789(
        spi, cs=DigitalInOut(select), dc=DigitalInOut(data),
        rst=DigitalInOut(reset), width=240, height=240,
        y_offset=80, rotation=180
    )

panel = screen(board.D5, board.D25, board.D24)`;

export const winterDisplays: Project[] = [
  {
    id: "p26-snow-cabin", level: 26, levelName: "SPI picture making",
    title: "Snow Cabin Postcard", badgeEarned: "Cabin Illustrator",
    skillsLearned: ["ST7789 TFT", "Pillow drawing", "Button edges"],
    kit: { modules: [38], screens: 1, extras: [], esp: "C3 or S3. Use an ST7789 SPI driver and a digital input. Draw each shape directly on the panel to save memory." },
    content: {
      overview: { description: "Make a tiny winter postcard that switches from a sunny snowfield to a cabin under the stars. One builder can sketch the scene on grid paper while the other translates it into pixels.", concepts: ["Coordinates", "Drawing order", "Digital input"], difficulty: 3, estimatedTime: "40 mins" },
      hardwareSetup: {
        warnings, steps: [...screenSteps, yellow, ...runSteps(), "Press and hold the button. The sun should turn into a crescent once. Release and press again for daylight."],
        explanation: "The switch sends a single bit. The Pi uses it to choose a whole scene and sends the finished image through SPI.",
      },
      code: `from gpiozero import Button
${setup}

def postcard(night):
    card = Image.new("RGB", (240, 240), "#101939" if night else "#73cefa")
    pen = ImageDraw.Draw(card)
    pen.ellipse((166, 26, 212, 72), fill="#ffe692")
    if night:
        pen.ellipse((154, 18, 200, 64), fill="#101939")
        for x, y in [(25, 32), (75, 68), (99, 18), (142, 53), (210, 95)]:
            pen.ellipse((x, y, x+3, y+3), fill="white")
    pen.rectangle((0, 165, 239, 239), fill="#d8efff")
    pen.rectangle((62, 125, 178, 195), fill="#8c4635")
    pen.polygon([(42, 130), (120, 70), (198, 130)], fill="white")
    pen.rectangle((82, 145, 109, 172), fill="gold" if night else "#213251")
    pen.rectangle((128, 146, 157, 195), fill="#492836")
    panel.image(card)

with Button(16, bounce_time=0.04) as key:
    idle = key.is_pressed
    held = night = False
    postcard(night)
    print("Daylight! Press for moonlight.")
    while True:
        down = key.is_pressed != idle
        if down and not held:
            night = not night
            postcard(night)
        held = down
        sleep(0.02)`,
      codeWalkthrough: [
        { section: "Paint from the sky forward", explanation: "Pixels start at (0, 0) in the top left. A sky-colored circle hides part of the moon. Draw the door last so the wall cannot cover it." },
        { section: "Make a long press count once", explanation: "Only the transition from released to pressed flips night. Holding the button leaves the picture alone." },
      ],
      conceptDeepDive: { hardware: "CS tells this panel to listen. DC distinguishes commands from picture data.", software: "Pillow builds the whole picture in memory. panel.image sends it in one update.", connection: "The panel keeps the last picture while the Pi waits for another press." },
      experimentMode: { tweak: "Move the cabin window ten pixels to the left.", logic: "Cycle through morning, afternoon and night using a counter modulo three.", creative: "Exchange hand-drawn postcards and program each other’s designs." },
      troubleshooting: [{ issue: "The picture changes on release", solution: "Restart with the button untouched. Check that S reaches physical pin 36." }, ...screenHelp],
    },
  },
  {
    id: "p27-ice-pond", level: 27, levelName: "Tilt controls",
    title: "Tilt the Ice Pond", badgeEarned: "Ice Navigator",
    skillsLearned: ["ADXL345", "I²C and SPI", "Collision detection"],
    kit: { modules: [21], screens: 1, extras: ["Small piece of cardboard and tape"], esp: "C3 or S3 with enough free pins. Read the ADXL345 over I²C and redraw only the moving puck and target over SPI." },
    content: {
      overview: { description: "Turn a piece of cardboard into a steering wheel. Tip it gently to slide a snowball between four targets. Can you complete the course without touching the rim?", concepts: ["Acceleration", "Dead zone", "Distance"], difficulty: 4, estimatedTime: "45 mins" },
      hardwareSetup: {
        warnings, steps: [...screenSteps,
          "Use the ADXL345’s four-pin header. Connect VCC to 3.3 V, GND to ground, SDA to GPIO2 (pin 3) and SCL to GPIO3 (pin 5). Keep these two wires separate from the TFT’s SDA and SCL.",
          "Tape only the accelerometer to a cardboard paddle with a little slack in the leads. Leave the Pi and screen on the table. Rest the paddle flat for startup.",
          ...runSteps(" and I²C"), "Tip the paddle along one axis at a time. Steer the white puck into the gold ring and watch the ring move."],
        explanation: "At rest, the sensor measures gravity along its axes. Tilting the board changes the share measured along X and Y.",
      },
      code: `import busio
import adafruit_adxl34x
${setup}

sensor = adafruit_adxl34x.ADXL345(busio.I2C(board.SCL, board.SDA))
x0, y0, _ = sensor.acceleration
targets = [(55, 55), (185, 55), (185, 185), (55, 185)]
x = y = 120
score = 0

def slide(position, tilt):
    if abs(tilt) < 0.45:
        return position
    return max(10, min(229, position + round(tilt * 2)))

print("Steer the snowball into each ring.")
while True:
    ax, ay, _ = sensor.acceleration
    x = slide(x, ax - x0)
    y = slide(y, y0 - ay)
    tx, ty = targets[score % len(targets)]
    if (x - tx)**2 + (y - ty)**2 <= 14**2:
        score += 1
        print("Rings:", score)
        tx, ty = targets[score % len(targets)]
    ice = Image.new("RGB", (240, 240), "#0b465c")
    pen = ImageDraw.Draw(ice)
    pen.ellipse((tx-21, ty-21, tx+21, ty+21), outline="gold", width=4)
    pen.ellipse((x-7, y-7, x+7, y+7), fill="white")
    pen.text((92, 8), f"Rings {score}", fill="white")
    panel.image(ice)
    sleep(0.04)`,
      codeWalkthrough: [
        { section: "Give the paddle a neutral position", explanation: "The first reading becomes the center. Ignore changes under 0.45 m/s² so a tiny wobble cannot send the puck across the pond." },
        { section: "Score a ring", explanation: "Compare squared distance to the squared target radius. Moving the target immediately prevents repeat scores." },
      ],
      conceptDeepDive: { hardware: "This Keyes breakout exposes a four-wire I²C header beside the longer header.", software: "The slide function limits the center to a safe rectangle so every part of the puck stays visible.", connection: "Each frame borrows two accelerometer readings to decide how far the puck moves." },
      experimentMode: { tweak: "Try a tilt multiplier of 1 or 3 and compare steering.", logic: "Count rim touches when x or y first reaches 10 or 229.", creative: "Draw a course on paper, then replace the four targets with your route." },
      troubleshooting: [
        { issue: "The sensor cannot be found", solution: "Verify I²C is enabled and check the four-pin header. The library expects address 0x53. If your board is configured for 0x1D, pass address=0x1D to ADXL345." },
        { issue: "The puck rolls the wrong way", solution: "Rotate the paddle or swap the order of subtraction on the affected axis. Restart on a level surface." },
        ...screenHelp,
      ],
    },
  },
  {
    id: "p28-warm-hands", level: 28, levelName: "Temperature history",
    title: "Warm Hands Plotter", badgeEarned: "Curve Collector",
    skillsLearned: ["DS18B20", "1-Wire", "Rolling graph"],
    kit: { modules: [12], screens: 1, extras: ["4.7 kΩ resistor only if the board lacks a pull-up"], esp: "C3 or S3. Replace Linux sensor files with MicroPython’s onewire and ds18x20 modules. Keep the same graph scale and use an ST7789 driver." },
    content: {
      overview: { description: "Can you spot when someone warmed the sensor just by looking at a graph? Make the screen remember the last 50 readings and challenge a partner to read the curve.", concepts: ["Time series", "Error checks", "Scaling"], difficulty: 4, estimatedTime: "40 mins" },
      hardwareSetup: {
        warnings: [...warnings, "Keep the board dry. Touch only the black plastic sensor body with dry fingers. Keep liquids and heaters away."],
        steps: [...screenSteps,
          "Connect the DS18B20 board’s VCC to 3.3 V, GND to ground and S to GPIO4 (pin 7). Use one sensor for this test.",
          "Check for a pull-up between S and VCC. The photographed board has a resistor marked 472. Add an external 4.7 kΩ between S and 3.3 V only if no pull-up is fitted.",
          ...runSteps(" and 1-Wire"), "Collect ten room readings. Gently hold the black sensor body for 20 seconds, then release. Watch the line rise and drift back."],
        explanation: "The Pi reads temperature digitally. The graph places the newest sample on the right once the history fills up.",
      },
      code: `from glob import glob
from pathlib import Path
from collections import deque
${setup}

def read_celsius():
    try:
        file = glob('/sys/bus/w1/devices/28-*/w1_slave')[0]
        lines = Path(file).read_text().splitlines()
        if lines[0].endswith("YES") and "t=" in lines[1]:
            return int(lines[1].split("t=")[1]) / 1000
    except (OSError, IndexError, ValueError):
        pass
    return None

history = deque(maxlen=50)
while True:
    temp = read_celsius()
    chart = Image.new("RGB", (240, 240), "#0b2536")
    pen = ImageDraw.Draw(chart)
    label = "Check probe" if temp is None else f"{temp:.1f} C"
    print(label)
    pen.text((28, 10), "Warm hands    " + label, fill="white")
    for mark in (10, 20, 30, 40):
        y = 210 - (mark - 10) * 6
        pen.line((28, y, 224, y), fill="#34596c")
        pen.text((5, y-5), str(mark), fill="white")
    history.append(temp)
    previous = None
    for i, value in enumerate(history):
        if value is None:
            previous = None
            continue
        x = 28 + 4*i
        y = 210 - round((max(10, min(40, value)) - 10) * 6)
        if previous:
            pen.line([previous, (x, y)], fill="#55efc4", width=2)
        pen.ellipse((x-2, y-2, x+2, y+2), fill="gold")
        previous = (x, y)
    panel.image(chart)
    sleep(1)`,
      codeWalkthrough: [
        { section: "Read the checksum first", explanation: "Linux reports YES when the integrity check passes. Divide the temperature in thousandths of a degree by 1,000. A missing sensor or failed check leaves a gap." },
        { section: "Scale the graph", explanation: "The chart covers 10 to 40 °C at six pixels per degree. Numbers outside that range keep their true text value while the graph stops at its edge." },
      ],
      conceptDeepDive: { hardware: "A pull-up returns the shared data wire to its high state between pulses.", software: "A deque with a maximum length discards the oldest point automatically.", connection: "The chart spaces samples evenly. Each interval includes sensor conversion and drawing time plus a one-second pause." },
      experimentMode: { tweak: "Compare five seconds and twenty seconds of warming.", logic: "Use a different dot color when a reading is lower than the last.", creative: "Hide the sensor behind cardboard and ask a partner to narrate the graph." },
      troubleshooting: [{ issue: "The display says Check probe", solution: "Allow the Pi a few seconds to find a 28- device under /sys/bus/w1/devices. Check the 1-Wire setting, reboot and verify GPIO4 and the pull-up with power off." }, ...screenHelp],
    },
  },
  {
    id: "p29-snowflake-studio", level: 29, levelName: "Rotational symmetry",
    title: "Snowflake Studio", badgeEarned: "Symmetry Artist",
    skillsLearned: ["Rotary encoder", "Polar coordinates", "ST7789 drawing"],
    kit: { modules: [34], screens: 1, extras: [], esp: "C3 or S3. Use a quadrature encoder library and an ST7789 driver with line drawing. Keep the angle calculations." },
    content: {
      overview: { description: "Spin the dial to grow six matching branches. Click the shaft to change the ink. Trade places and see who can reproduce a partner’s snowflake.", concepts: ["Radians", "Rotational symmetry", "Counting steps"], difficulty: 4, estimatedTime: "45 mins" },
      hardwareSetup: { warnings, steps: [...screenSteps, encoder, ...runSteps(), "Turn the knob slowly. All six branch pairs should grow together. Click for a new color."], explanation: "The encoder reports how far you turned. Its push switch can change the ink without changing branch length." },
      code: `from gpiozero import RotaryEncoder, Button
from math import cos, sin, tau
${setup}

def point(origin, angle, length):
    x, y = origin
    return (x + round(length*cos(angle)), y + round(length*sin(angle)))

def snowflake(size, ink):
    frame = Image.new("RGB", (240, 240), "#132348")
    pen = ImageDraw.Draw(frame)
    center = (120, 120)
    for arm in range(6):
        angle = arm * tau / 6
        pen.line([center, point(center, angle, 104)], fill=ink, width=4)
        for radius in (42, 68):
            root = point(center, angle, radius)
            for side in (-1, 1):
                tip = point(root, angle + side*tau/8, size)
                pen.line([root, tip], fill=ink, width=3)
    panel.image(frame)

inks = ["white", "gold", "#75efde", "#ff91ad"]
print("Turn to grow branches. Click to change color.")
with RotaryEncoder(17, 27, max_steps=16) as dial, Button(22, bounce_time=0.05) as key:
    color = 0
    held = False
    last = None
    while True:
        down = key.is_pressed
        if down and not held:
            color = (color + 1) % len(inks)
        held = down
        design = (20 + dial.steps, inks[color])
        if design != last:
            snowflake(*design)
            last = design
        sleep(0.02)`,
      codeWalkthrough: [
        { section: "Repeat a branch six times", explanation: "tau is one full turn in radians. Each arm starts one sixth of a turn after the last. A pair of smaller lines points to either side." },
        { section: "Redraw only on change", explanation: "The pair of length and color uniquely describes a picture. Checking it against last avoids sending identical frames." },
      ],
      conceptDeepDive: { hardware: "CLK and DT change at slightly different times, revealing direction. SW reads the click separately.", software: "Sine and cosine turn length and angle into changes in screen coordinates.", connection: "The dial can move 16 steps either side of zero in this script, giving branch lengths from 4 to 36 pixels." },
      experimentMode: { tweak: "Change both sixes in the arm loop to eight.", logic: "Make the second pair of side branches half as long.", creative: "Choose two colors and alternate them between odd and even arms." },
      troubleshooting: [{ issue: "Turning stops changing the pattern", solution: "Reverse direction at the software limit. If the knob always acts backward, swap the two pin numbers inside RotaryEncoder." }, ...screenHelp],
    },
  },
  {
    id: "p30-tile-team", level: 30, levelName: "Two-player SPI game",
    title: "Two-Screen Tile Team", badgeEarned: "Twin Screen Teammate",
    skillsLearned: ["Dual ST7789 TFTs", "Shared SPI bus", "Sets and grids"],
    kit: { modules: [34, 38], screens: 2, extras: ["Cardboard divider"], esp: "Prefer an S3 with enough free GPIO. Share SPI clock and data, reserve separate chip selects and redraw tiles directly. Check your exact board’s pinout and power budget first." },
    content: {
      overview: { description: "Put a cardboard wall between the screens. The caller sees a secret constellation. The artist turns and clicks a knob to copy it using only spoken directions. The caller presses the yellow button to check the team’s work.", concepts: ["Chip select", "Grid indexing", "Set equality"], difficulty: 5, estimatedTime: "60 mins" },
      hardwareSetup: {
        warnings: [...warnings, "Test each panel separately with Snow Cabin Postcard first. Check combined 3.3 V current requirements against your Pi’s available supply before connecting both."],
        steps: [...screenSteps, "Label the first TFT Caller. On the Artist TFT, share the same VCC, GND, SCL and SDA connections. Use separate control wires for the next step.",
          "For Artist only, wire CS to GPIO6 (pin 31), DC to GPIO23 (pin 16) and RES to GPIO12 (pin 32). Place cardboard between panels so only the caller sees the secret.",
          encoder, yellow, ...runSteps(), "Start at the top left. The artist turns to move the gold border and clicks to toggle a square. The caller presses yellow to check. A match deals a fresh board. Swap jobs after each round."],
        explanation: "Both panels receive the same clock and data. Each listens only when its own CS signal selects it. Separate reset wires keep the second panel from resetting the first.",
      },
      code: `from random import sample
from gpiozero import RotaryEncoder, Button
${setup}
artist = screen(board.D6, board.D23, board.D12)

def draw(display, tiles, cursor, label):
    frame = Image.new("RGB", (240, 240), "#11243b")
    pen = ImageDraw.Draw(frame)
    pen.text((22, 8), label, fill="white")
    for i in range(16):
        x = 22 + (i % 4) * 50
        y = 29 + (i // 4) * 50
        pen.rectangle((x, y, x+44, y+44),
                      fill="#6af0df" if i in tiles else "#29435e",
                      outline="gold" if i == cursor else "#385674", width=3)
    display.image(frame)

target = set(sample(range(16), 5))
tiles = set()
wins = 0
message = "Copy five tiles"
print("Caller sees the target. Artist turns and clicks.")
with RotaryEncoder(17, 27, max_steps=0) as dial, Button(22, bounce_time=0.05) as ink, Button(16, bounce_time=0.05) as check:
    idle = check.is_pressed
    drawing = checking = False
    last = None
    draw(panel, target, None, "Caller / describe this")
    while True:
        cursor = dial.steps % 16
        mark, test = ink.is_pressed, check.is_pressed != idle
        if mark and not drawing:
            tiles.symmetric_difference_update({cursor})
            message = "Ready to check?"
        if test and not checking:
            if tiles == target:
                wins += 1
                tiles.clear()
                target = set(sample(range(16), 5))
                message = f"Matched! Wins {wins}"
                draw(panel, target, None, "New round / swap roles")
            else:
                message = f"{len(tiles ^ target)} tiles differ"
            print(message)
        drawing, checking = mark, test
        state = (cursor, frozenset(tiles), message)
        if state != last:
            draw(artist, tiles, cursor, message)
            last = state
        sleep(0.02)`,
      codeWalkthrough: [
        { section: "Find a tile", explanation: "Cells run from 0 to 15 across four rows. Remainder by four gives a column, integer division by four gives a row. Turning left from zero wraps to 15." },
        { section: "Compare two pictures", explanation: "Each set contains the lit cell numbers. Toggling adds an absent number or removes a present one. The ^ operator finds squares lit on exactly one screen." },
      ],
      conceptDeepDive: { hardware: "One SPI bus carries both pictures in turn. The driver controls two ordinary GPIO pins as separate chip selects.", software: "Each player has a different view of the same round. Only a correct check draws a fresh secret.", connection: "The Pi can send just the artist’s picture while the caller’s panel holds its pattern." },
      experimentMode: { tweak: "Try three secret tiles first, then seven. Update both sample calls and the opening message.", logic: "Track how many checks the team needs before each match.", creative: "Play without numbers. Invent directions such as north of the campfire or two steps toward sunrise." },
      troubleshooting: [
        { issue: "Both panels show the same picture", solution: "Unplug the Pi and separate the CS wires. Caller uses physical pin 29 and Artist uses pin 31. Check that the DC and RES pairs are separate too." },
        { issue: "The cursor moves but nothing lights", solution: "The encoder’s SW is separate from CLK and DT. Check the connection to physical pin 15 and press the shaft until it clicks." },
        ...screenHelp,
      ],
    },
  },
];

