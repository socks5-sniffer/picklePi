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

const setup = `# Shared ST7789 SPI display setup (240x240 pixels)
from time import sleep
import board
from digitalio import DigitalInOut
from adafruit_rgb_display import st7789
from PIL import Image, ImageDraw

spi = board.SPI()

def screen(select, data, reset):
    """Create an ST7789 display object on the shared SPI bus."""
    return st7789.ST7789(
        spi,
        cs=DigitalInOut(select),
        dc=DigitalInOut(data),
        rst=DigitalInOut(reset),
        width=240,
        height=240,
        y_offset=80,
        rotation=180,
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
      code: `"""
Level 26: Snow Cabin Postcard — Toggle a day/night scene on an ST7789 display.
"""

from gpiozero import Button
${setup}

def draw_postcard(night):
    """Draw the cabin scene in memory and push it to the TFT."""
    sky_color = "#101939" if night else "#73cefa"
    card = Image.new("RGB", (240, 240), sky_color)
    pen = ImageDraw.Draw(card)

    # Sun or crescent moon in the upper right
    pen.ellipse((166, 26, 212, 72), fill="#ffe692")
    if night:
        pen.ellipse((154, 18, 200, 64), fill="#101939")
        stars = [(25, 32), (75, 68), (99, 18), (142, 53), (210, 95)]
        for x, y in stars:
            pen.ellipse((x, y, x + 3, y + 3), fill="white")

    # Snow ground, cabin walls, roof, window, and door
    pen.rectangle((0, 165, 239, 239), fill="#d8efff")
    pen.rectangle((62, 125, 178, 195), fill="#8c4635")
    pen.polygon([(42, 130), (120, 70), (198, 130)], fill="white")
    window_color = "gold" if night else "#213251"
    pen.rectangle((82, 145, 109, 172), fill=window_color)
    pen.rectangle((128, 146, 157, 195), fill="#492836")

    panel.image(card)

# Read the yellow button on GPIO 16 and flip between day and night on each press
with Button(16, bounce_time=0.04) as key:
    idle_state = key.is_pressed
    was_pressed = False
    night = False

    draw_postcard(night)
    print("Daylight! Press for moonlight.")

    try:
        while True:
            is_down = key.is_pressed != idle_state
            if is_down and not was_pressed:
                night = not night
                draw_postcard(night)
            was_pressed = is_down
            sleep(0.02)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
      codeWalkthrough: [
        { section: "SPI Screen Setup", explanation: "`screen()` opens the 240×240 ST7789 display using CS on GPIO 5, DC on GPIO 25, and RESET on GPIO 24." },
        { section: "Paint from the sky forward", explanation: "Pixels start at `(0, 0)` in the top left. A sky-colored circle hides part of the moon. Draw the door last so the wall cannot cover it." },
        { section: "Make a long press count once", explanation: "Comparing `is_down` with `was_pressed` flips `night` only on the moment the button is pressed, so holding it down will not flicker the screen." },
        { section: "Clean Exit", explanation: "Pressing Ctrl+C exits the loop cleanly while the `with` block releases GPIO 16." },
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
      code: `"""
Level 27: Tilt the Ice Pond — Steer a snowball across an ST7789 screen with an ADXL345.
"""

import busio
import adafruit_adxl34x
${setup}

# Connect to the ADXL345 accelerometer over I2C and record flat rest values
sensor = adafruit_adxl34x.ADXL345(busio.I2C(board.SCL, board.SDA))
rest_x, rest_y, _ = sensor.acceleration

# Four target rings around the corners of the pond
targets = [(55, 55), (185, 55), (185, 185), (55, 185)]
puck_x = 120
puck_y = 120
score = 0

def slide(position, tilt):
    """Move the puck along one axis, ignoring tiny hand wobble."""
    if abs(tilt) < 0.45:
        return position
    moved = position + round(tilt * 2)
    return max(10, min(229, moved))

print("Steer the snowball into each ring.")

try:
    while True:
        # Read tilt relative to the starting flat position
        accel_x, accel_y, _ = sensor.acceleration
        puck_x = slide(puck_x, accel_x - rest_x)
        puck_y = slide(puck_y, rest_y - accel_y)

        # Check if the puck reached the current gold ring
        target_x, target_y = targets[score % len(targets)]
        distance_sq = (puck_x - target_x) ** 2 + (puck_y - target_y) ** 2
        if distance_sq <= 14 ** 2:
            score += 1
            print("Rings:", score)
            target_x, target_y = targets[score % len(targets)]

        # Draw the updated ice pond frame
        ice = Image.new("RGB", (240, 240), "#0b465c")
        pen = ImageDraw.Draw(ice)
        pen.ellipse((target_x - 21, target_y - 21, target_x + 21, target_y + 21), outline="gold", width=4)
        pen.ellipse((puck_x - 7, puck_y - 7, puck_x + 7, puck_y + 7), fill="white")
        pen.text((92, 8), f"Rings {score}", fill="white")
        panel.image(ice)
        sleep(0.04)
except KeyboardInterrupt:
    print("\\nStopped.")`,
      codeWalkthrough: [
        { section: "I²C & SPI Together", explanation: "The accelerometer talks over I²C (`board.SCL`/`board.SDA`) while the display uses SPI, so both buses run side by side." },
        { section: "Give the paddle a neutral position", explanation: "The first reading (`rest_x`, `rest_y`) becomes the center. `slide()` ignores changes under `0.45 m/s²` so a tiny wobble cannot send the puck across the pond." },
        { section: "Score a ring", explanation: "Compare squared distance to the squared target radius (`14 ** 2`). Moving to the next target immediately prevents repeat scores." },
        { section: "Redrawing Each Frame", explanation: "Each loop builds a fresh 240×240 image and sends it to the screen about 25 times per second (`sleep(0.04)`)." },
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
      code: `"""
Level 28: Warm Hands Plotter — Plot a rolling DS18B20 temperature graph on the TFT.
"""

from glob import glob
from pathlib import Path
from collections import deque
${setup}

def read_celsius():
    """Read the 1-Wire DS18B20 temperature file, or return None on an error."""
    try:
        device_file = glob('/sys/bus/w1/devices/28-*/w1_slave')[0]
        lines = Path(device_file).read_text().splitlines()
        if lines[0].endswith("YES") and "t=" in lines[1]:
            millidegrees = int(lines[1].split("t=")[1])
            return millidegrees / 1000
    except (OSError, IndexError, ValueError):
        pass
    return None

# Remember the 50 most recent readings
history = deque(maxlen=50)

try:
    while True:
        temp = read_celsius()
        chart = Image.new("RGB", (240, 240), "#0b2536")
        pen = ImageDraw.Draw(chart)

        label = "Check probe" if temp is None else f"{temp:.1f} C"
        print(label)
        pen.text((28, 10), "Warm hands    " + label, fill="white")

        # Draw horizontal reference lines for 10, 20, 30, and 40 °C
        for mark in (10, 20, 30, 40):
            y = 210 - (mark - 10) * 6
            pen.line((28, y, 224, y), fill="#34596c")
            pen.text((5, y - 5), str(mark), fill="white")

        # Append the new reading and plot the connected curve
        history.append(temp)
        previous_point = None
        for index, value in enumerate(history):
            if value is None:
                previous_point = None
                continue
            x = 28 + 4 * index
            clamped = max(10, min(40, value))
            y = 210 - round((clamped - 10) * 6)
            if previous_point:
                pen.line([previous_point, (x, y)], fill="#55efc4", width=2)
            pen.ellipse((x - 2, y - 2, x + 2, y + 2), fill="gold")
            previous_point = (x, y)

        panel.image(chart)
        sleep(1)
except KeyboardInterrupt:
    print("\\nStopped.")`,
      codeWalkthrough: [
        { section: "Read the checksum first", explanation: "Linux reports `YES` on the first line when the 1-Wire integrity check passes. Dividing the `t=` number by `1000` gives degrees Celsius. A missing sensor returns `None` and leaves a gap." },
        { section: "Rolling History with deque", explanation: "`deque(maxlen=50)` automatically drops the oldest temperature as new readings arrive, keeping the chart scrolling." },
        { section: "Scale the graph", explanation: "The chart covers `10` to `40 °C` at six pixels per degree. Readings outside that range still print their true text value while the plotted dot stays inside the frame." },
        { section: "Clean Exit", explanation: "Press Ctrl+C to stop the one-second sampling loop cleanly." },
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
      code: `"""
Level 29: Snowflake Studio — Grow a six-arm snowflake with a rotary encoder.
"""

from gpiozero import RotaryEncoder, Button
from math import cos, sin, tau
${setup}

def point(origin, angle, length):
    """Find the end coordinates of a line given a start point, angle, and length."""
    x, y = origin
    end_x = x + round(length * cos(angle))
    end_y = y + round(length * sin(angle))
    return (end_x, end_y)

def draw_snowflake(branch_size, ink):
    """Draw six symmetric arms and push the image to the display."""
    frame = Image.new("RGB", (240, 240), "#132348")
    pen = ImageDraw.Draw(frame)
    center = (120, 120)

    for arm in range(6):
        angle = arm * tau / 6
        pen.line([center, point(center, angle, 104)], fill=ink, width=4)
        for radius in (42, 68):
            root = point(center, angle, radius)
            for side in (-1, 1):
                tip = point(root, angle + side * tau / 8, branch_size)
                pen.line([root, tip], fill=ink, width=3)

    panel.image(frame)

inks = ["white", "gold", "#75efde", "#ff91ad"]
print("Turn to grow branches. Click to change color.")

with RotaryEncoder(17, 27, max_steps=16) as dial, Button(22, bounce_time=0.05) as click_button:
    color_index = 0
    was_pressed = False
    last_design = None

    try:
        while True:
            is_down = click_button.is_pressed
            if is_down and not was_pressed:
                color_index = (color_index + 1) % len(inks)
            was_pressed = is_down

            # Only redraw when the size or ink actually changes
            design = (20 + dial.steps, inks[color_index])
            if design != last_design:
                draw_snowflake(*design)
                last_design = design

            sleep(0.02)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
      codeWalkthrough: [
        { section: "Polar Coordinates", explanation: "`point()` converts an angle and length into screen `(x, y)` coordinates using `cos` and `sin`." },
        { section: "Repeat a branch six times", explanation: "`tau` is one full turn in radians. Each arm starts one sixth of a turn after the last, with matching side branches pointing left and right." },
        { section: "Redraw only on change", explanation: "Comparing `(branch_size, ink)` against `last_design` avoids re-sending identical frames when the dial is still." },
        { section: "Clean Exit", explanation: "The `with` block closes the rotary encoder and push button cleanly when you press Ctrl+C." },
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
      code: `"""
Level 30: Two-Screen Tile Team — A two-player puzzle across two SPI displays.
"""

from random import sample
from gpiozero import RotaryEncoder, Button
${setup}

# Second display shares the SPI bus with its own CS, DC, and RESET pins
artist_screen = screen(board.D6, board.D23, board.D12)

def draw_board(display, tiles, cursor, label):
    """Draw a 4x4 grid of tiles and an optional gold cursor on one screen."""
    frame = Image.new("RGB", (240, 240), "#11243b")
    pen = ImageDraw.Draw(frame)
    pen.text((22, 8), label, fill="white")

    for index in range(16):
        col = index % 4
        row = index // 4
        x = 22 + col * 50
        y = 29 + row * 50
        fill_color = "#6af0df" if index in tiles else "#29435e"
        border_color = "gold" if index == cursor else "#385674"
        pen.rectangle((x, y, x + 44, y + 44), fill=fill_color, outline=border_color, width=3)

    display.image(frame)

# Pick 5 random tiles for the first secret constellation
target_tiles = set(sample(range(16), 5))
artist_tiles = set()
wins = 0
message = "Copy five tiles"

print("Caller sees the target. Artist turns and clicks.")

with RotaryEncoder(17, 27, max_steps=0) as dial, \\
     Button(22, bounce_time=0.05) as toggle_button, \\
     Button(16, bounce_time=0.05) as check_button:
    idle_check = check_button.is_pressed
    was_toggling = False
    was_checking = False
    last_state = None

    # Show the secret pattern on the Caller's screen
    draw_board(panel, target_tiles, None, "Caller / describe this")

    try:
        while True:
            cursor = dial.steps % 16
            is_toggling = toggle_button.is_pressed
            is_checking = check_button.is_pressed != idle_check

            # Artist clicks the encoder shaft to flip the highlighted tile
            if is_toggling and not was_toggling:
                artist_tiles.symmetric_difference_update({cursor})
                message = "Ready to check?"

            # Caller presses the yellow button to compare the two boards
            if is_checking and not was_checking:
                if artist_tiles == target_tiles:
                    wins += 1
                    artist_tiles.clear()
                    target_tiles = set(sample(range(16), 5))
                    message = f"Matched! Wins {wins}"
                    draw_board(panel, target_tiles, None, "New round / swap roles")
                else:
                    difference = len(artist_tiles ^ target_tiles)
                    message = f"{difference} tiles differ"
                print(message)

            was_toggling = is_toggling
            was_checking = is_checking

            # Update the Artist screen only when the cursor, tiles, or status changes
            state = (cursor, frozenset(artist_tiles), message)
            if state != last_state:
                draw_board(artist_screen, artist_tiles, cursor, message)
                last_state = state

            sleep(0.02)
    except KeyboardInterrupt:
        print("\\nStopped.")`,
      codeWalkthrough: [
        { section: "Two Screens on One SPI Bus", explanation: "`panel` (Caller) and `artist_screen` (Artist) share SPI clock and data, while separate `CS` pins let the Pi update one screen without disturbing the other." },
        { section: "Find a tile", explanation: "Cells run from `0` to `15` across four rows. `index % 4` gives the column, `index // 4` gives the row, and `dial.steps % 16` wraps around smoothly." },
        { section: "Compare two pictures", explanation: "Each set holds the lit tile numbers. `symmetric_difference_update` flips one tile on or off, and `artist_tiles ^ target_tiles` counts how many tiles still differ." },
        { section: "Clean Exit", explanation: "Press Ctrl+C to finish the match and release the encoder and buttons cleanly." },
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

