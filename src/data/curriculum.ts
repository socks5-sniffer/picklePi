import { Project } from '../types';

import { sensorProjects } from "./sensorProjects";

import { winterStarters } from "./winterStarters";
import { winterDisplays } from "./winterDisplays";
import { winterLab } from "./winterLab";

export const curriculum: Project[] = [
  {
    id: 'p1-intro',
    level: 1,
    levelName: 'Digital Output Basics',
    title: 'Hello, RGB LED',
    skillsLearned: ['gpiozero LED', 'Color mixing', 'signal.pause()', 'Multiple GPIO control'],
    badgeEarned: 'GPIO Initiate',
    content: {
      overview: {
        description: 'We are building the electronics version of "Hello, World!" with a common-cathode RGB LED. Its red, green, and blue channels make seven on/off color combinations; PWM can vary their brightness to make many more shades.',
        concepts: ['Digital Output', 'gpiozero LED class', 'Additive Color Mixing', 'Common Cathode LEDs'],
        difficulty: 1,
        estimatedTime: '15 mins'
      },
      pages: [
        {
          id: 'p1-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'We are building the electronics version of "Hello, World!" with a common-cathode RGB LED. Its red, green, and blue channels make seven on/off color combinations; PWM can vary their brightness to make many more shades.',
              concepts: ['Digital Output', 'gpiozero LED class', 'Additive Color Mixing', 'Common Cathode LEDs'],
              difficulty: 1,
              estimatedTime: '15 mins'
            },
            hardwareSetup: {
              warnings: [],
              steps: [],
              explanation: ''
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p1-hardware',
          title: 'Hardware Setup',
          content: {
            overview: {
              description: '',
              concepts: [],
              difficulty: 1,
              estimatedTime: ''
            },
            hardwareSetup: {
              warnings: [
                'Check the RGB module labels and resistors before wiring. If no series resistors are fitted, add 330Ω in series with EACH color GPIO wire.',
                'Use a common-cathode RGB module and identify R, G, B and common GND from its labels or datasheet. Leg length alone is not reliable; bare RGB LEDs can be common-anode.',
                'Default to 3.3V logic. Never connect the module directly to 5V.'
              ],
              steps: [
                'Identify R, G, B and the common cathode (-/GND) from the module labels or datasheet.',
                'Place the RGB LED module in your breadboard.',
                'Connect the common GND pin (marked - or GND) to the blue negative (-) rail on your breadboard.',
                'Connect a jumper wire from Raspberry Pi Physical Pin 6 (GND) to the blue negative rail.',
                'Connect Physical Pin 11 (GPIO 17) to the module\'s R (Red) input. Check your module documentation to confirm whether this channel has a current-limiting resistor. If it does, use a jumper; otherwise, add a suitable resistor in series.',
                'Connect Physical Pin 13 (GPIO 27) to the module\'s G (Green) input. Check your module documentation to confirm whether this channel has a current-limiting resistor. If it does, use a jumper; otherwise, add a suitable resistor in series.',
                'Connect Physical Pin 29 (GPIO 5) to the module\'s B (Blue) input. Check your module documentation to confirm whether this channel has a current-limiting resistor. If it does, use a jumper; otherwise, add a suitable resistor in series.'
              ],
              explanation: 'The RGB LED contains three LEDs (red, green, and blue) sharing a common ground (cathode). By controlling GPIO 17, 27, and 5 independently, you can mix colors - Red + Green = Yellow, Red + Blue = Magenta, Green + Blue = Cyan, All three = White!'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p1-code',
          title: 'The Code',
          content: {
            overview: {
              description: '',
              concepts: [],
              difficulty: 1,
              estimatedTime: ''
            },
            hardwareSetup: {
              warnings: [],
              steps: [],
              explanation: ''
            },
            code: `#!/usr/bin/env python3
"""
Level 1: Hello, RGB LED - Color mixing with gpiozero

🔒 SECURITY HARDENING:
- Verify series resistors are fitted; otherwise add 330 ohms to each color GPIO wire
- Disable unused interfaces: sudo raspi-config -> Interface Options
- Keep your Pi's OS updated: sudo apt update && sudo apt upgrade

📚 EDUCATIONAL MOMENT:
An RGB LED contains three color channels: red, green, and blue. Check your module documentation for its pin type and resistor details.
Red, Green, and Blue share a common cathode (ground).
With on/off control, the channels make seven color combinations: R+G=Yellow, R+B=Magenta, G+B=Cyan, and R+G+B=White. PWM can vary brightness for many more shades.
"""

from gpiozero import LED
from time import sleep

# ============================================
# HARDWARE ABSTRACTION
# Three separate LED objects for R, G, B
# ============================================

red_led = LED(17)    # Red pin on GPIO 17
green_led = LED(27)  # Green pin on GPIO 27
blue_led = LED(5)    # Blue pin on GPIO 5

# Helper function to set all colors at once
def set_color(r, g, b):
    red_led.value = r
    green_led.value = g
    blue_led.value = b

# ============================================
# HIGH-LEVEL LOGIC
# Cycle through primary and secondary colors
# ============================================

print("🌈 RGB LED Color Demo - Press Ctrl+C to exit.")

try:
    while True:
        # Primary colors
        print("🔴 Red")
        set_color(1, 0, 0)
        sleep(1)
        
        print("🟢 Green")
        set_color(0, 1, 0)
        sleep(1)
        
        print("🔵 Blue")
        set_color(0, 0, 1)
        sleep(1)
        
        # Secondary colors (mixing two)
        print("🟡 Yellow (Red + Green)")
        set_color(1, 1, 0)
        sleep(1)
        
        print("🟣 Magenta (Red + Blue)")
        set_color(1, 0, 1)
        sleep(1)
        
        print("🩵 Cyan (Green + Blue)")
        set_color(0, 1, 1)
        sleep(1)
        
        # All three = White!
        print("⚪ White (Red + Green + Blue)")
        set_color(1, 1, 1)
        sleep(1)
        
        # Off
        print("⚫ Off")
        set_color(0, 0, 0)
        sleep(1)

except KeyboardInterrupt:
    print("\\n👋 Exiting... LEDs turned off.")
    set_color(0, 0, 0)

# Note: gpiozero automatically cleans up GPIO pins on exit!`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p1-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: {
              description: '',
              concepts: [],
              difficulty: 1,
              estimatedTime: ''
            },
            hardwareSetup: {
              warnings: [],
              steps: [],
              explanation: ''
            },
            code: '',
            codeWalkthrough: [
              { section: 'Imports', explanation: '`from gpiozero import LED` gives us the LED class. We also import `sleep` from time for delays between colors.' },
              { section: 'Three LED Objects', explanation: '`LED(17)`, `LED(27)`, and `LED(5)` create separate control for each color. The RGB LED is really three LEDs in one package!' },
              { section: 'set_color() Helper', explanation: 'This function makes it easy to set all three colors at once. Pass 1 for on, 0 for off for each color channel.' },
              { section: 'Additive Color Mixing', explanation: 'Unlike paint, light colors ADD together. Red + Green = Yellow, Red + Blue = Magenta, Green + Blue = Cyan, All three = White!' },
              { section: 'The Loop', explanation: 'A `while True` loop cycles through all 7 color combinations plus off. Each color displays for 1 second.' },
              { section: 'Cleanup', explanation: 'The `except KeyboardInterrupt` catches Ctrl+C and turns off all LEDs before exiting cleanly.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p1-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: {
              description: '',
              concepts: [],
              difficulty: 1,
              estimatedTime: ''
            },
            hardwareSetup: {
              warnings: [],
              steps: [],
              explanation: ''
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: "The RGB LED contains three separate LED dies (red, green, and blue) in one package, sharing a common cathode (ground). Each color has its own anode that you control independently via GPIO pins.",
              software: 'Three separate LED objects let us control each color. On/off combinations make seven colors plus off. PWM can vary each channel\'s brightness to make many more shades.',
              connection: 'Each GPIO pin controls one color. HIGH (3.3V) = color on, LOW (0V) = color off. Combinations create secondary colors through additive mixing.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p1-experiment',
          title: 'Experiment Mode',
          content: {
            overview: {
              description: '',
              concepts: [],
              difficulty: 1,
              estimatedTime: ''
            },
            hardwareSetup: {
              warnings: [],
              steps: [],
              explanation: ''
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Change `sleep(1)` to `sleep(0.3)` for a faster color cycle. Try different timing for each color!',
              logic: 'Make a police light pattern: alternate between red and blue every 0.2 seconds!',
              creative: 'Create a rainbow sequence that smoothly transitions through all colors. Hint: you will need PWM from Level 3!'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p1-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: {
              description: '',
              concepts: [],
              difficulty: 1,
              estimatedTime: ''
            },
            hardwareSetup: {
              warnings: [],
              steps: [],
              explanation: ''
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: "Only one or two colors work", solution: 'Check that all three color pins are connected to the correct GPIO pins (R=GPIO 17, G=GPIO 27, B=GPIO 5).' },
              { issue: "LED doesn't light up at all", solution: 'Identify the common cathode (-/GND) using the module labels or datasheet, then check each color connection. Do not infer polarity from leg length; a common-anode LED needs different wiring and code.' },
              { issue: 'Colors are very dim', solution: 'Ensure you are using 3.3V GPIO pins. Check the module resistor values and polarity; blue and green LEDs can be dimmer at 3.3V.' },
              { issue: 'White looks pinkish or off-color', solution: 'This is normal! The three LEDs have different brightness levels. In Level 3, we will use PWM to balance them.' },
              { issue: 'Blue seems much brighter', solution: 'Blue LEDs are often brighter than red/green. PWM in Level 3 will let you adjust individual brightness.' }
            ]
          }
        }
      ],
      hardwareSetup: {
        warnings: [],
        steps: [],
        explanation: ''
      },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p2',
    level: 2,
    levelName: 'Digital Input',
    title: 'Button controls LED',
    skillsLearned: ['Button class', 'Event callbacks', 'Source binding'],
    badgeEarned: 'Input Investigator',
    content: {
      overview: {
        description: 'We will use a push button to control our LED. This introduces digital inputs, letting our code react to the physical world.',
        concepts: ['Digital Input', 'Event-Driven Programming', 'Source Binding'],
        difficulty: 2,
        estimatedTime: '20 mins'
      },
      pages: [
        {
          id: 'p2-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'We will use a push button to control our LED. This introduces digital inputs, letting our code react to the physical world.',
              concepts: ['Digital Input', 'Event-Driven Programming', 'Source Binding'],
              difficulty: 2,
              estimatedTime: '20 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p2-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 2, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'The button module has 3 pins: GND, VCC, and S (Signal).',
                'The module has a built-in pull-up resistor - when pressed, signal goes LOW.'
              ],
              steps: [
                'Keep the LED setup from Level 1 (RGB LED with GND to ground rail, Red to GPIO 17).',
                'Connect the button module GND pin to the ground rail (same as LED ground).',
                'Connect the button module VCC pin to Raspberry Pi Physical Pin 1 (3.3V).',
                'Connect the button module S (Signal) pin to Raspberry Pi Physical Pin 15 (GPIO 22).'
              ],
              explanation: 'The button module has a built-in pull-up resistor. When NOT pressed, Signal is HIGH (3.3V). When pressed, Signal goes LOW (0V) because it connects to GND internally.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p2-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 2, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 2: Button Controls LED - Event-driven input handling

🔒 SECURITY HARDENING:
- The button module has a built-in pull-up resistor
- Never connect button directly between 5V and GPIO (use 3.3V only!)
- Disable SSH password auth if not needed: edit /etc/ssh/sshd_config

📚 EDUCATIONAL MOMENT:
The Inland kit button module pulls the signal LOW when pressed.
We use pull_up=True and invert the logic so pressed = LED on.
"""

from gpiozero import LED, Button
from signal import pause

# ============================================
# HARDWARE ABSTRACTION
# Button module has built-in pull-up resistor
# ============================================

status_led = LED(17)
# pull_up=True because module has built-in pull-up
# Button reads LOW (False) when pressed, HIGH (True) when released
control_button = Button(22, pull_up=True)

# ============================================
# EVENT-DRIVEN LOGIC (No polling loops!)
# ============================================

# Use event callbacks - LED on when pressed, off when released
control_button.when_pressed = status_led.on
control_button.when_released = status_led.off

print("🔘 Press and hold the button to light the LED.")
print("   Press Ctrl+C to exit.")

try:
    pause()
except KeyboardInterrupt:
    print("\\n👋 Exiting...")
    status_led.off()`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p2-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 2, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'Button Object', explanation: '`Button(22, pull_up=True)` matches the module built-in pull-up resistor. The signal is HIGH when released, LOW when pressed.' },
              { section: 'Event Callbacks', explanation: '`.when_pressed` and `.when_released` trigger functions automatically. No polling loop needed!' },
              { section: 'Inverted Logic', explanation: 'The module pulls LOW when pressed. gpiozero Button class handles this - "pressed" means the button was activated regardless of voltage.' },
              { section: 'No CPU Waste', explanation: 'Unlike polling with `while True`, event-driven code only runs when something happens. The CPU stays idle otherwise.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p2-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 2, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'The 3-pin button module has a built-in pull-up resistor on the PCB. This keeps the signal HIGH (3.3V) until pressed, then it goes LOW (0V).',
              software: 'gpiozero Button class detects transitions. With pull_up=True, pressing the button (LOW signal) is detected as a "press" event.',
              connection: 'Physical press pulls Signal to GND (LOW). Software detects this transition and fires the when_pressed callback.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p2-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 2, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Change when_pressed to toggle the LED instead: `control_button.when_pressed = status_led.toggle`',
              logic: 'Make the button act as a toggle - press once to turn on, press again to turn off.',
              creative: 'Add both LED colors and make the button switch between red and green!'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p2-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 2, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: "LED is always on or always off", solution: "Make sure the button module GND is connected to the Pi's ground rail. All grounds must be connected!" },
              { issue: 'Button does nothing', solution: 'Check: S pin to GPIO 22, VCC to 3.3V, GND to ground rail. Ensure pull_up=True in code.' },
              { issue: 'LED turns OFF when pressed (inverted)', solution: 'This is expected behavior for source binding. Use when_pressed/when_released callbacks instead.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p3',
    level: 3,
    levelName: 'PWM & Analog Concepts',
    title: 'PWM brightness',
    skillsLearned: ['PWMLED', 'pulse() & value', 'Background threads'],
    badgeEarned: 'PWM Tamer',
    content: {
      overview: {
        description: 'Instead of just ON and OFF, we will use Pulse Width Modulation (PWM) to fade an LED in and out, simulating an analog output.',
        concepts: ['PWM & Duty Cycle', 'PWMLED class', 'Value property (0.0-1.0)'],
        difficulty: 3,
        estimatedTime: '25 mins'
      },
      pages: [
        {
          id: 'p3-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'Instead of just ON and OFF, we will use Pulse Width Modulation (PWM) to fade an LED in and out, simulating an analog output.',
              concepts: ['PWM & Duty Cycle', 'PWMLED class', 'Value property (0.0-1.0)'],
              difficulty: 3,
              estimatedTime: '25 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p3-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'No new hardware needed! We will use the exact same LED setup from Level 1.'
              ],
              steps: [
                'Ensure your RGB LED module is connected just like in Level 1 (Red input to GPIO 17, labeled common cathode (-/GND) to GND).'
              ],
              explanation: 'We are changing how we control the pin in software. Instead of a steady 3.3V, we will turn the pin on and off very fast to simulate a lower voltage.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p3-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 3: PWM Brightness - Smooth LED fading with PWMLED

🔒 SECURITY HARDENING:
- PWM frequency is software-controlled; use hardware PWM pins (GPIO 12, 13, 18, 19) for precision
- Limit script permissions: chmod 700 script.py (owner only)
- Consider running as non-root user with gpio group membership

📚 EDUCATIONAL MOMENT:
PWMLED.pulse() uses a background thread to fade brightness,
creating smooth fades without blocking your main program.
"""

from gpiozero import PWMLED
from signal import pause

# ============================================
# HARDWARE ABSTRACTION
# PWMLED handles PWM setup automatically
# ============================================

# Create a PWM-capable LED (supports brightness 0.0 to 1.0)
fading_led = PWMLED(17)

# ============================================
# HIGH-LEVEL LOGIC
# pulse() handles the fade animation internally
# ============================================

print("✨ LED pulsing smoothly... Press Ctrl+C to exit.")

# Pulse the LED: fade in over 1 sec, fade out over 1 sec
# This runs in a background thread - non-blocking!
fading_led.pulse(fade_in_time=1, fade_out_time=1)

# Alternative: Manual brightness control
# fading_led.value = 0.5  # Set to 50% brightness
# fading_led.value = 0    # Off
# fading_led.value = 1    # Full brightness

try:
    pause()
except KeyboardInterrupt:
    print("\\n🌙 Fading out...")
    fading_led.off()`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p3-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'PWMLED Class', explanation: '`PWMLED(17)` creates an LED with PWM capability. Unlike `LED`, it supports fractional brightness values from 0.0 to 1.0.' },
              { section: 'The pulse() Method', explanation: '`pulse()` repeatedly fades the LED in and out. It runs in a background thread automatically.' },
              { section: 'Value Property', explanation: '`fading_led.value = 0.5` sets brightness to 50%. This is more intuitive than raw duty cycle percentages.' },
              { section: 'Background Threading', explanation: 'gpiozero runs animations in separate threads, so your main code can do other things while the LED pulses.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p3-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'Digital pins can only output 3.3V or 0V. They cannot output 1.5V. PWM tricks the LED (and our eyes) by pulsing the 3.3V so fast that it averages out to a lower brightness.',
              software: 'The PWM library handles the rapid switching in the background. We just tell it what percentage of the time it should be ON (the duty cycle).',
              connection: 'A 50% duty cycle means the pin is HIGH for half the time and LOW for half the time. The LED flickers so fast it just looks dimmer.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p3-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Change `fade_in_time=1` to `fade_in_time=3`. How does the animation feel?',
              logic: 'Instead of `pulse()`, use a loop with `fading_led.value = x/100` to manually control brightness.',
              creative: 'Combine with the button: `led.source = (value * 0.5 + 0.5 for value in button.values)` to show half-brightness when released, full when pressed.'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p3-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'LED flickers visibly', solution: 'Your PWM frequency is too low. Ensure it is set to at least 50Hz or 100Hz.' },
              { issue: 'Error: "A PWM object already exists"', solution: 'Another running script may already be using this GPIO pin. Stop that script, then try again.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p4',
    level: 4,
    levelName: 'Sensors & Reactive Systems',
    title: 'Buzzer tones',
    skillsLearned: ['TonalBuzzer', 'Tone class', 'Musical notes'],
    badgeEarned: 'Signal Wrangler',
    content: {
      overview: {
        description: 'We will use a passive buzzer to generate different musical tones and sound effects using PWM frequencies.',
        concepts: ['TonalBuzzer', 'Musical Notes & Tone class', 'Lists & Loops'],
        difficulty: 3,
        estimatedTime: '20 mins'
      },
      pages: [
        {
          id: 'p4-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'We will use a passive buzzer to generate different musical tones and sound effects using PWM frequencies.',
              concepts: ['TonalBuzzer', 'Musical Notes & Tone class', 'Lists & Loops'],
              difficulty: 3,
              estimatedTime: '20 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p4-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'Make sure you are using a PASSIVE buzzer, not an active one. An active buzzer will just make a loud click or a single tone when given power.'
              ],
              steps: [
                'Connect the longer leg (positive) of the passive buzzer to Raspberry Pi Physical Pin 12 (GPIO 18).',
                'Connect the shorter leg (negative) of the buzzer to a Ground (GND) pin.'
              ],
              explanation: 'A passive buzzer contains a piezoelectric crystal. When voltage is applied, it flexes. By pulsing the voltage at specific frequencies, we make it vibrate and produce sound.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p4-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 4: Buzzer Tones - Play melodies with TonalBuzzer

🔒 SECURITY HARDENING:
- Passive buzzers draw more current than an LED; consider a transistor driver for louder output
- Use GPIO 18 (hardware PWM) for cleanest audio tones
- Avoid running audio scripts at boot (noisy on startup = security giveaway)

📚 EDUCATIONAL MOMENT:
TonalBuzzer uses musical note names (like "C4", "A4") instead of raw frequencies,
making code more readable and less error-prone.
"""

from gpiozero import TonalBuzzer
from gpiozero.tones import Tone
from time import sleep

# ============================================
# HARDWARE ABSTRACTION
# TonalBuzzer handles PWM frequency calculation
# ============================================

melody_buzzer = TonalBuzzer(18)

# ============================================
# HIGH-LEVEL LOGIC
# Use musical note names instead of frequencies!
# ============================================

# Define a melody using note names (C4 = Middle C, A4 = 440Hz)
melody = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5']
note_duration = 0.4

print("🎵 Playing C major scale...")

try:
    for note in melody:
        print(f"  ♪ {note}")
        melody_buzzer.play(Tone(note))  # Play the note
        sleep(note_duration)
    
    melody_buzzer.stop()
    print("🎶 Scale complete!")
    
    # Bonus: Play a simple tune (Twinkle Twinkle)
    sleep(1)
    print("\\n🌟 Bonus: Twinkle Twinkle...")
    twinkle = ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', None,
               'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4']
    
    for note in twinkle:
        if note:
            melody_buzzer.play(Tone(note))
        else:
            melody_buzzer.stop()  # Rest
        sleep(0.3)
    
    melody_buzzer.stop()
    
except KeyboardInterrupt:
    melody_buzzer.stop()
    print("\\n🔇 Stopped.")`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p4-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'TonalBuzzer', explanation: '`TonalBuzzer(18)` creates a buzzer that accepts musical notes. GPIO 18 is a hardware PWM pin for cleaner tones.' },
              { section: 'Tone Objects', explanation: '`Tone("C4")` converts a note name to a frequency. C4 is Middle C (261Hz), A4 is concert pitch (440Hz).' },
              { section: 'play() and stop()', explanation: '`buzzer.play(tone)` starts a note, `buzzer.stop()` silences it. Use `None` in a melody list for rests.' },
              { section: 'Readable Code', explanation: 'Note names like "G4" are much easier to read and debug than magic numbers like "392".' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p4-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'The piezoelectric buzzer translates electrical pulses into mechanical movement (sound waves). The faster the pulses, the higher the pitch.',
              software: 'We use the same PWM library as the LED, but we manipulate the `ChangeFrequency()` method instead of `ChangeDutyCycle()`.',
              connection: 'Code frequency directly maps to audio frequency. 261Hz in code creates a 261Hz sound wave in the air (Middle C).'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p4-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Change `note_duration = 0.4` to `0.15` to play the scale faster.',
              logic: 'Create a siren effect: `for note in ["A4", "E4"] * 10: buzzer.play(Tone(note)); sleep(0.1)`',
              creative: 'Look up note names for "Mary Had a Little Lamb" and program the Pi to play it! (E4, D4, C4, D4, E4, E4, E4...)'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p4-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 3, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'Buzzer only clicks or makes a harsh static noise', solution: 'You might have an Active buzzer instead of a Passive one. Active buzzers cannot play melodies.' },
              { issue: 'Sound is very quiet', solution: 'Ensure the duty cycle is set to 50. Also, some buzzers are naturally quiet unless driven by a transistor.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p5',
    level: 5,
    levelName: 'Displays & User Feedback',
    title: 'Motion or Light sensor',
    skillsLearned: ['MotionSensor', 'when_motion callback', 'Warm-up delay'],
    badgeEarned: 'Sensor Specialist',
    content: {
      overview: {
        description: 'We will use a PIR (Passive Infrared) motion sensor to detect movement and trigger an action. This introduces event-driven programming.',
        concepts: ['MotionSensor class', 'Event Callbacks', 'Asynchronous Code'],
        difficulty: 4,
        estimatedTime: '30 mins'
      },
      pages: [
        {
          id: 'p5-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'We will use a PIR (Passive Infrared) motion sensor to detect movement and trigger an action. This introduces event-driven programming.',
              concepts: ['MotionSensor class', 'Event Callbacks', 'Asynchronous Code'],
              difficulty: 4,
              estimatedTime: '30 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p5-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'PIR modules differ. Check the documentation for your exact module to confirm its supply voltage and that its OUT signal is compatible with the Pi’s 3.3V GPIO before connecting it. Never connect a 5V signal directly to a GPIO pin.'
              ],
              steps: [
                'If your module documentation specifies 5V, connect its VCC pin to Raspberry Pi Physical Pin 2 (5V); otherwise, use the specified supply voltage.',
                'Connect the GND pin of the PIR sensor to a Ground pin.',
                'Only after confirming its output is compatible with 3.3V GPIO, connect the PIR sensor OUT (or DATA) pin to Physical Pin 16 (GPIO 23).',
                'Keep your LED connected to GPIO 17 as an indicator.'
              ],
              explanation: 'A PIR sensor detects changes in infrared radiation. Its output voltage and behavior depend on the module; check its documentation before connecting OUT to the Pi.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p5-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 5: Motion Sensor - Event-driven PIR detection

🔒 SECURITY HARDENING:
- Check the exact PIR module documentation for its supply and output voltage; confirm the output is compatible with 3.3V GPIO before connecting it.
- Add a 1-minute warm-up delay before arming sensor (reduces false triggers)
- Consider rate-limiting callbacks to prevent log flooding attacks

📚 EDUCATIONAL MOMENT:
MotionSensor.when_motion and .when_no_motion are "event hooks" -
they register callback functions that execute asynchronously when triggered.
"""

from gpiozero import MotionSensor, LED
from signal import pause
from time import sleep

# ============================================
# HARDWARE ABSTRACTION
# MotionSensor wraps PIR sensor functionality
# ============================================

pir_sensor = MotionSensor(23)  # PIR OUT pin on GPIO 23
alert_led = LED(17)            # Indicator LED on GPIO 17

# ============================================
# EVENT-DRIVEN CALLBACKS
# Functions that run automatically on motion events
# ============================================

def on_motion_detected():
    """Called when PIR detects movement."""
    print("🚨 Motion Detected!")
    alert_led.on()

def on_motion_ended():
    """Called when PIR no longer detects movement."""
    print("✅ All Clear.")
    alert_led.off()

# Register the event callbacks
pir_sensor.when_motion = on_motion_detected
pir_sensor.when_no_motion = on_motion_ended

# ============================================
# MAIN PROGRAM
# ============================================

print("🔍 PIR Sensor Warming Up (10 seconds)...")
sleep(10)  # PIR sensors need time to calibrate
print("✅ Sensor Ready! Waiting for motion...")
print("   Press Ctrl+C to exit.\\n")

try:
    pause()  # Wait efficiently for events
except KeyboardInterrupt:
    alert_led.off()
    print("\\n👋 Sensor deactivated.")`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p5-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'MotionSensor', explanation: '`MotionSensor(23)` creates a PIR sensor object. It handles all the edge detection and debouncing internally.' },
              { section: 'Event Hooks', explanation: '`.when_motion` and `.when_no_motion` are properties that accept callback functions. When motion state changes, your function runs automatically.' },
              { section: 'Warm-up Period', explanation: 'PIR sensors take 10-60 seconds to calibrate to ambient infrared levels. Always add a warm-up delay before trusting readings.' },
              { section: 'No Polling', explanation: 'Unlike `while True: check_sensor()`, events fire only when state changes. This uses zero CPU while waiting.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p5-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'A PIR module processes changes in infrared radiation and provides a digital output. The output voltage and behavior depend on the specific module, so check its documentation before connecting it.',
              software: 'Instead of constantly asking "Is there motion?" in a `while` loop (polling), we use Interrupts. The Pi sleeps until the sensor interrupts it.',
              connection: 'The hardware sensor acts as a trigger. The software registers a listener for that trigger, creating an efficient, responsive system.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p5-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Adjust the PIR potentiometers to change sensitivity. Use `.motion_detected` property to check current state.',
              logic: 'Add `when_no_motion` callback that prints "Clear" and turns off the LED after motion ends.',
              creative: 'Add the buzzer from Level 4 and make an intruder alarm: `buzzer.play(Tone("A5"))` when motion detected!'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p5-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'Sensor triggers constantly with no movement', solution: 'The sensor might be too sensitive, or it needs a minute to "warm up" and calibrate to the room.' },
              { issue: 'Sensor never triggers', solution: 'Check the wiring. Ensure VCC is on 5V. Turn the sensitivity dial clockwise.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p6',
    level: 6,
    levelName: 'Multi-Module Systems',
    title: 'Tilt & Shake Detector',
    skillsLearned: ['I2C protocol', 'ADXL345 accelerometer', 'Adafruit CircuitPython library', '3-axis data interpretation'],
    badgeEarned: 'Motion Intelligence',
    content: {
      overview: {
        description: 'We will wire an ADXL345 3-axis accelerometer over I2C and read live tilt and shake data. This introduces complex modules that require external libraries and a communication protocol — the same skills used in real robotics and IoT projects.',
        concepts: ['I2C Protocol', 'External Libraries (Adafruit)', 'Accelerometer Axes', 'Shake Detection'],
        difficulty: 4,
        estimatedTime: '35 mins'
      },
      pages: [
        {
          id: 'p6-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'We will wire an ADXL345 3-axis accelerometer over I2C and read live tilt and shake data. This introduces complex modules that require external libraries and a communication protocol — the same skills used in real robotics and IoT projects.',
              concepts: ['I2C Protocol', 'External Libraries (Adafruit)', 'Accelerometer Axes', 'Shake Detection'],
              difficulty: 4,
              estimatedTime: '35 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p6-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'You MUST enable I2C on your Raspberry Pi first: `sudo raspi-config` → Interface Options → I2C → Enable.',
                'The ADXL345 runs on 3.3V — do NOT connect VCC to 5V or you will damage the chip.',
                'On Raspberry Pi OS Bookworm, run `sudo apt install python3-venv python3-gpiozero python3-lgpio python3-spidev`, then `python3 -m venv --system-site-packages ~/picklepi-env` and `source ~/picklepi-env/bin/activate`. Inside that environment run `python -m pip install adafruit-circuitpython-adxl34x` before starting this lesson.'
              ],
              steps: [
                'Connect ADXL345 GND → Raspberry Pi GND rail.',
                'Connect ADXL345 VCC → Raspberry Pi Physical Pin 1 (3.3V) — NOT 5V!',
                'Connect ADXL345 SDA → Raspberry Pi Physical Pin 3 (GPIO 2 / SDA1).',
                'Connect ADXL345 SCL → Raspberry Pi Physical Pin 5 (GPIO 3 / SCL1).',
                'Tie ADXL345 CS to 3.3V for I2C mode and SDO/ALT ADDRESS to GND for address 0x53, unless the breakout already provides those connections.',
                'Optionally connect the LED from Level 1: GPIO 17 → 330Ω resistor → LED anode (long leg); LED cathode (short leg) → GND.'
              ],
              explanation: "I2C uses just two wires (SDA for data and SCL for clock) to talk to many different sensors. The Pi is the I2C \"Master\" — it drives the clock and addresses each device by a unique 7-bit number. The ADXL345's default I2C address is 0x53. Inside the chip, a tiny suspended mass shifts position under acceleration; bridge circuits measure that shift and produce a voltage that the chip's internal ADC converts to a digital reading."
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p6-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 6: Tilt & Shake Detector using the ADXL345 accelerometer over I2C.

Setup:
  source ~/picklepi-env/bin/activate
  python -m pip install adafruit-circuitpython-adxl34x
  sudo raspi-config -> Interface Options -> I2C -> Enable

Wiring (3.3V only!):
  VCC -> Physical Pin 1 (3.3V)
  GND -> GND
  SDA -> Physical Pin 3 (GPIO 2)
  SCL -> Physical Pin 5 (GPIO 3)
"""

import time
import board
import busio
import adafruit_adxl34x
from gpiozero import LED

# ── I2C bus and sensor initialisation ────────────────────────────────────────
i2c  = busio.I2C(board.SCL, board.SDA)
accel = adafruit_adxl34x.ADXL345(i2c)           # default address 0x53

# Enable the built-in motion detection engine
accel.enable_motion_detection(threshold=18)      # shake sensitivity (1–255)

# Optional status LED wired to GPIO 17
status_led = LED(17)

# ── Tilt interpretation ───────────────────────────────────────────────────────
def describe_tilt(x, y, z):
    """Return a human-readable tilt direction from raw g-force values."""
    if z > 0.8:
        return "Flat (face up)"
    if z < -0.8:
        return "Upside down"
    if x > 0.5:
        return "Tilted RIGHT"
    if x < -0.5:
        return "Tilted LEFT"
    if y > 0.5:
        return "Tilted FORWARD"
    if y < -0.5:
        return "Tilted BACKWARD"
    return "Edge / diagonal"

print("ADXL345 Tilt & Shake Detector — press Ctrl+C to stop")
print(f"{'X':>8}  {'Y':>8}  {'Z':>8}  {'Tilt'}")
print("-" * 48)

try:
    while True:
        x, y, z = accel.acceleration          # returns (x, y, z) in m/s²
        # Convert from m/s² to g  (1 g ≈ 9.81 m/s²)
        gx, gy, gz = x / 9.81, y / 9.81, z / 9.81

        tilt = describe_tilt(gx, gy, gz)

        # Flash the LED when motion / shake is detected
        if accel.events["motion"]:
            status_led.blink(on_time=0.05, off_time=0.05, n=3, background=True)
            tilt = "*** SHAKE! ***"

        print(f"{gx:>+8.3f}  {gy:>+8.3f}  {gz:>+8.3f}  {tilt}", end="\\r")
        time.sleep(0.1)

except KeyboardInterrupt:
    status_led.off()
    print("\\n\\nSensor stopped.")`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p6-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'busio.I2C — Hardware Abstraction', explanation: '`busio.I2C(board.SCL, board.SDA)` opens the I2C bus using the board\'s named pins. The `board` module maps friendly names like `board.SDA` to the correct GPIO numbers, so the same code works on any Adafruit-supported board.' },
              { section: 'adafruit_adxl34x.ADXL345(i2c)', explanation: 'Passing the `i2c` bus object to the class constructor tells the library where to send its I2C read/write commands. The library handles the low-level register addressing; we just call `.acceleration`.' },
              { section: 'accel.acceleration — the data tuple', explanation: '`accel.acceleration` returns a 3-tuple `(x, y, z)` in metres per second squared (m/s²). We divide by 9.81 to convert to g-force. When the board is flat, z ≈ 1 g (Earth\'s gravity pulling straight down).' },
              { section: 'Motion detection events', explanation: '`accel.enable_motion_detection(threshold=18)` activates the ADXL345\'s internal interrupt engine. Reading `accel.events["motion"]` checks whether the chip flagged a sudden acceleration since the last read — no polling maths needed.' },
              { section: 'describe_tilt() — axis logic', explanation: 'Each axis reads the component of gravity along that direction. When tilted right, gravity pulls along the X axis, so x approaches ±1 g depending on direction. Checking thresholds on each axis lets us classify the dominant tilt.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p6-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'Inside the ADXL345 is a MEMS (Micro-Electro-Mechanical System) structure — a tiny silicon cantilever beam with a proof mass on the end. When the chip accelerates, the proof mass deflects, changing the capacitance between comb-like fingers etched into the silicon. An internal bridge circuit converts that capacitance change into a voltage, and a 13-bit ADC quantises it. All of this happens in a chip smaller than a fingernail.',
              software: 'The Adafruit CircuitPython library uses the standard Linux I2C kernel interface (`/dev/i2c-1`). Each call to `.acceleration` sends an I2C START condition, addresses the chip at 0x53, requests 6 bytes from register 0x32 (DATAX0 through DATAZ1), and reads them back — all hidden behind one Python property.',
              connection: 'I2C is a multi-master, multi-slave bus. The Pi generates clock pulses on SCL; on each rising edge, the ADXL345 samples SDA. Addresses are 7 bits, so up to 128 devices can share the same two wires. This is why I2C is used throughout Level 10 as well — it is the lingua franca of sensor modules.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p6-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Change `threshold=18` to `threshold=5` to make the shake detector hair-trigger, or `threshold=60` to require a really hard knock.',
              logic: 'Add a shake counter: increment a variable each time `accel.events["motion"]` is True and print the total shake count alongside the tilt reading.',
              creative: 'Combine with the button from Level 2: holding the button "arms" a tamper detector — if a shake is detected while armed, turn on the LED and print an alert. Press again to disarm.'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p6-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'ValueError: No I2C device at address 0x53', solution: 'Check that I2C is enabled (`sudo raspi-config` → Interface Options → I2C). Verify SDA is on Physical Pin 3 and SCL on Physical Pin 5. Run `sudo i2cdetect -y 1` — you should see 0x53 in the grid.' },
              { issue: 'ModuleNotFoundError: No module named adafruit_adxl34x', solution: 'Activate the lesson environment with `source ~/picklepi-env/bin/activate`, then run `python -m pip install adafruit-circuitpython-adxl34x`. Use the same environment to launch the script.' },
              { issue: 'All readings are exactly 0.0, 0.0, 0.0', solution: 'The sensor likely needs the CS pin tied HIGH to select I2C mode. Connect CS to the 3.3V pin. Also confirm VCC is on the 3.3V rail — connecting to 5V can damage or lock up the chip.' },
              { issue: 'Motion detection never triggers', solution: 'Increase sensitivity by lowering the threshold: `accel.enable_motion_detection(threshold=8)`. The chip must see an acceleration change above the threshold within a short time window.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p7',
    level: 7,
    levelName: 'Mini Capstone Projects',
    title: 'Multi-module alarm system',
    skillsLearned: ['Enum state machines', 'Threading Event', 'Multi-component integration'],
    badgeEarned: 'Mini Systems Architect',
    content: {
      overview: {
        description: 'The Capstone! We will combine the PIR sensor, LED, Buzzer, and Button to create a complete, state-based security alarm system.',
        concepts: ['State Machines (Enum)', 'Threading & Events', 'System Integration'],
        difficulty: 5,
        estimatedTime: '45 mins'
      },
      pages: [
        {
          id: 'p7-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'The Capstone! We will combine the PIR sensor, LED, Buzzer, and Button to create a complete, state-based security alarm system.',
              concepts: ['State Machines (Enum)', 'Threading & Events', 'System Integration'],
              difficulty: 5,
              estimatedTime: '45 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p7-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'Double-check all wiring before powering on. You have many components connected now.'
              ],
              steps: [
                'RGB LED module: Red input to GPIO 17, labeled common cathode (-/GND) to GND.',
                'Button module: VCC to 3.3V, GND to GND, S to GPIO 22, as in Level 2. A bare button connects GPIO 22 to GND when pressed.',
                'Passive Buzzer on GPIO 18.',
                'PIR Sensor on GPIO 23 (VCC to 5V).'
              ],
              explanation: 'We are building a complete system. The PIR acts as the trigger, the LED and Buzzer act as the alarm outputs, and the Button acts as the disarm switch.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p7-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 7: Multi-Module Alarm System - State machine with gpiozero

🔒 SECURITY HARDENING:
- Use a state machine pattern to prevent race conditions
- Add entry delay to prevent triggering while disarming
- Consider storing arm/disarm logs to a secure file
- Run as a systemd service for auto-restart on failure

📚 EDUCATIONAL MOMENT:
This uses a "state machine" pattern - the system's behavior depends on
its current state (ARMED, ALARM, DISARMED), not just raw sensor input.
"""

from gpiozero import LED, Button, TonalBuzzer, MotionSensor
from gpiozero.tones import Tone
from enum import Enum
from time import monotonic, sleep
from threading import Event

# ============================================
# STATE MACHINE DEFINITION
# ============================================

class AlarmState(Enum):
    DISARMED = "DISARMED"
    ARMING = "ARMING"
    ARMED = "ARMED"
    TRIGGERED = "TRIGGERED"

# ============================================
# HARDWARE ABSTRACTION
# ============================================

alert_led = LED(17)
alarm_buzzer = TonalBuzzer(18)
arm_button = Button(22, pull_up=True, bounce_time=0.1)
motion_sensor = MotionSensor(23)

# ============================================
# SYSTEM STATE
# ============================================

current_state = AlarmState.DISARMED
button_pressed = Event()
motion_detected = Event()
arm_at = 0.0
next_tone_at = 0.0
high_tone = True

# ============================================
# EVENT HANDLERS
# ============================================

def request_arm_toggle():
    """Let the main loop handle a press without blocking a GPIO callback."""
    button_pressed.set()

def request_motion_alarm():
    """Let the main loop decide whether motion should trigger an alarm."""
    motion_detected.set()

# ============================================
# REGISTER EVENT CALLBACKS
# ============================================

motion_sensor.when_motion = request_motion_alarm
arm_button.when_pressed = request_arm_toggle

# ============================================
# MAIN PROGRAM
# ============================================

print("🏠 Alarm System Initialized")
print("   Press button to ARM/DISARM")
print("   Press Ctrl+C to exit\\n")
print(f"Status: {current_state.value}")

try:
    while True:
        now = monotonic()

        if button_pressed.is_set():
            button_pressed.clear()
            if current_state == AlarmState.DISARMED:
                current_state = AlarmState.ARMING
                arm_at = now + 5
                motion_detected.clear()
                print("🔒 Arming in 5 seconds; press again to cancel.")
            else:
                current_state = AlarmState.DISARMED
                motion_detected.clear()
                alarm_buzzer.stop()
                alert_led.off()
                print("🔓 System DISARMED")

        if current_state == AlarmState.ARMING and now >= arm_at:
            current_state = AlarmState.ARMED
            motion_detected.clear()  # Ignore movement during the exit delay
            alert_led.on()
            print("🛡️ System ARMED")

        if motion_detected.is_set() or (current_state == AlarmState.ARMED and motion_sensor.motion_detected):
            motion_detected.clear()
            if current_state == AlarmState.ARMED:
                current_state = AlarmState.TRIGGERED
                next_tone_at = 0.0
                print("🚨 ALARM TRIGGERED!")

        if current_state == AlarmState.TRIGGERED and now >= next_tone_at:
            alert_led.toggle()
            alarm_buzzer.play(Tone("A5" if high_tone else "E5"))
            high_tone = not high_tone
            next_tone_at = now + 0.15

        sleep(0.05)
except KeyboardInterrupt:
    print("\\n👋 System shutdown.")
finally:
    alarm_buzzer.stop()
    alert_led.off()
    arm_button.close()
    motion_sensor.close()`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p7-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'Enum State Machine', explanation: '`AlarmState(Enum)` defines named states. Using Enums prevents typos like `"ARMD"` and makes code self-documenting.' },
              { section: 'Threading Event', explanation: '`Event()` from threading safely signals between the alarm loop and the disarm callback. This prevents race conditions.' },
              { section: 'State Transitions', explanation: 'The main loop checks `current_state` when the button event is set. The same button press does different things depending on state.' },
              { section: 'Arm Countdown', explanation: 'The 5-second countdown gives you time to leave the room. Real alarm systems work the same way!' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p7-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: "Multiple components share the Pi's power and ground rails. The Pi coordinates them, acting as the central nervous system.",
              software: 'Managing complex systems requires tracking "State". Without the `current_state` variable, the alarm would only sound for the exact millisecond the PIR detected motion.',
              connection: 'This project bridges the gap between simple scripts and real-world products. A commercial home alarm works on these exact same principles.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p7-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Change the buzzer tones in the `AlarmState.TRIGGERED` block to "C6" and "G5" for a different sound.',
              logic: 'Add an "entry delay" - when motion is detected, give 5 seconds to press disarm before the alarm sounds.',
              creative: 'Wire the Double Color LED to GPIO 16 (Red) and GPIO 20 (Green). Light Red while the alarm is sounding and Green while the system is armed and idle — instant visual state feedback!'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p7-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: "Alarm won't turn off", solution: 'Check the button signal is on GPIO 22 with ground connected. Each press sets an event; pressing during arming, armed, or triggered mode disarms the system.' },
              { issue: 'Code crashes with global variable error', solution: 'Use the complete script: callbacks only set events, and the main loop owns current_state. No global declaration is needed.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p8',
    level: 8,
    levelName: 'Analog Input & ADC',
    title: 'Twist to Control',
    skillsLearned: ['MCP3008 SPI ADC', 'source/values binding', 'Voltage division', 'SPI Protocol'],
    badgeEarned: 'Analog Alchemist',
    content: {
      overview: {
        description: 'The Raspberry Pi has NO built-in analog inputs. We will use an MCP3008 ADC chip over SPI to read a rotation sensor (potentiometer) and use it to control LED brightness — bridging the analog and digital worlds.',
        concepts: ['Analog-to-Digital Conversion', 'SPI Protocol', 'MCP3008 class', 'source/values pipeline'],
        difficulty: 4,
        estimatedTime: '30 mins'
      },
      pages: [
        {
          id: 'p8-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'The Raspberry Pi has NO built-in analog inputs. We will use an MCP3008 ADC chip over SPI to read a rotation sensor (potentiometer) and use it to control LED brightness — bridging the analog and digital worlds.',
              concepts: ['Analog-to-Digital Conversion', 'SPI Protocol', 'MCP3008 class', 'source/values pipeline'],
              difficulty: 4,
              estimatedTime: '30 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p8-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'You MUST enable SPI on your Raspberry Pi first: sudo raspi-config → Interface Options → SPI.',
                'Keep all MCP3008 signals at 3.3V. Do not feed 5V into any MCP3008 pin.'
              ],
              steps: [
                'Place the MCP3008 chip in the center of your breadboard straddling the gap.',
                'MCP3008 VDD (pin 16) → 3.3V rail. MCP3008 AGND (pin 14) and DGND (pin 9) → GND rail.',
                'MCP3008 VREF (pin 15) → 3.3V rail (same as VDD).',
                'MCP3008 CLK (pin 13) → Raspberry Pi Physical Pin 23 (GPIO 11 / SCLK).',
                'MCP3008 DOUT/MISO (pin 12) → Raspberry Pi Physical Pin 21 (GPIO 9 / MISO).',
                'MCP3008 DIN/MOSI (pin 11) → Raspberry Pi Physical Pin 19 (GPIO 10 / MOSI).',
                'MCP3008 CS/SHDN (pin 10) → Raspberry Pi Physical Pin 24 (GPIO 8 / CE0).',
                'Rotation sensor: connect one outer leg to GND, the other outer leg to 3.3V, and the middle wiper pin to MCP3008 CH0 (pin 1).',
                'Keep your RGB LED connected exactly as in Level 1 (Red to GPIO 17, GND to ground rail).'
              ],
              explanation: 'The rotation sensor is a potentiometer — a variable voltage divider. Turning the knob sweeps the wiper between 0V and 3.3V. The MCP3008 reads this voltage over SPI and sends a digital number (0.0–1.0) to the Pi, which we pipe directly into the PWMLED brightness.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p8-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 8: Twist to Control - Rotation sensor → LED brightness via MCP3008 ADC

🔒 SECURITY HARDENING:
- Enable SPI only when needed: sudo raspi-config -> Interface Options -> SPI
- The MCP3008 operates at 3.3V max; never exceed VDD on any input channel
- Input values from an ADC are untrusted hardware data - always clamp before use

📚 EDUCATIONAL MOMENT:
The Raspberry Pi has NO analog input pins!
The MCP3008 is an 8-channel ADC that converts voltages (0V-3.3V) into
digital numbers and sends them to the Pi over SPI.
gpiozero normalises the result to 0.0-1.0 for you automatically.
"""

from gpiozero import MCP3008, PWMLED
from signal import pause

# ============================================
# HARDWARE ABSTRACTION
# MCP3008 reads the rotation sensor voltage (0V-3.3V)
# and converts it to a float (0.0-1.0) over SPI
# ============================================

knob = MCP3008(channel=0)      # Rotation sensor wiper on CH0 (MCP3008 pin 1)
brightness_led = PWMLED(17)    # PWM red LED from Level 3

# ============================================
# HIGH-LEVEL LOGIC
# source/values pipeline: no loop, no polling!
# ============================================

print("🎛️  Turn the knob to control LED brightness!")
print("   Full left  = OFF   (0.0V → 0.0)")
print("   Full right = FULL  (3.3V → 1.0)")
print("   Press Ctrl+C to exit.\\n")

# ONE LINE of gpiozero magic:
# knob.values is a generator streaming 0.0-1.0 readings
# brightness_led.source consumes them in a background thread
brightness_led.source = knob.values

try:
    pause()
except KeyboardInterrupt:
    brightness_led.off()
    print("\\n👋 Exiting...")`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p8-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'Why We Need an ADC', explanation: 'GPIO pins can only read digital HIGH (3.3V) or LOW (0V). The MCP3008 samples an analog voltage and returns a precise number from 0.0 to 1.0 — this is Analog-to-Digital Conversion.' },
              { section: 'MCP3008(channel=0)', explanation: 'Creates a reader on CH0 of the chip. The MCP3008 has 8 channels (CH0–CH7), so you could read up to 8 different sensors simultaneously.' },
              { section: 'source/values Pipeline', explanation: '`brightness_led.source = knob.values` wires the two devices together in one line. gpiozero reads the knob in a background thread and instantly applies each value to the LED brightness.' },
              { section: 'No Loop Required', explanation: 'Unlike a `while True` polling loop, the source/values pipeline is non-blocking and CPU-efficient. The main thread just calls `pause()` and waits.' },
              { section: 'SPI Under the Hood', explanation: 'Every time gpiozero samples `knob.values`, it sends a command over SPI (4 wires: MOSI, MISO, SCLK, CS) and receives back a 10-bit number (0–1023) that gets normalised to 0.0–1.0.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p8-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'The potentiometer is a voltage divider. Its three legs form a resistive track (outer two) with a sliding wiper (middle). Turning the knob moves the wiper, outputting a proportional voltage between 0V and 3.3V. The MCP3008 samples this with a 10-bit resolution (1024 steps).',
              software: 'gpiozero\'s source/values API creates a reactive data pipeline. `knob.values` is a Python generator that yields an endless stream of readings. `brightness_led.source` consumes that stream in a background daemon thread, updating PWM duty cycle on every sample.',
              connection: 'SPI is synchronous master/slave communication. The Pi (master) toggles the SCLK clock line. On each tick, one bit travels from Pi→MCP3008 on MOSI (the command) and one bit returns on MISO (the result). After 24 clock ticks, the full 10-bit conversion is complete.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p8-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Replace `brightness_led.source = knob.values` with a `while True` loop that prints `print(f"Raw knob: {knob.value:.4f}")` to watch the live ADC values stream past.',
              logic: 'Read a second potentiometer on CH1 and use it to control a different LED color. Use `MCP3008(channel=1)` for the second channel.',
              creative: 'Map the knob position to a color hue by driving all three RGB LED channels: full left = pure red, center = pure green, full right = pure blue!'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p8-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'ImportError: No module named spidev', solution: 'Run `sudo apt install python3-spidev` and use the lesson environment created with `--system-site-packages` so gpiozero can access it.' },
              { issue: 'knob.value is always 0.0 or 1.0, never in between', solution: 'Check that the middle wiper connects to CH0, not an outer leg or digital output. Verify both outer legs reach 3.3V and GND. Swapping the outer legs only reverses rotation direction.' },
              { issue: 'LED never changes brightness', solution: 'First verify SPI is enabled in raspi-config. Then double-check all four SPI wires: MOSI→GPIO10, MISO→GPIO9, SCLK→GPIO11, CS→GPIO8.' },
              { issue: 'Values are noisy or jumping', solution: 'Add a small 100nF capacitor between the MCP3008 VREF pin and GND to filter power supply noise. Make sure all GND connections share a common rail.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p9',
    level: 9,
    levelName: 'Distance Sensing',
    title: 'Sonar Proximity Alert',
    skillsLearned: ['DistanceSensor class', 'Time-of-flight math', 'Threshold logic', 'Live terminal output'],
    badgeEarned: 'Sonar Scout',
    content: {
      overview: {
        description: 'We will use an HC-SR04 ultrasonic sensor to measure distance, then combine it with the RGB LED from Level 1 to create a color-coded proximity alert — green for safe, yellow for close, red for danger.',
        concepts: ['DistanceSensor class', 'Time-of-flight', 'Voltage dividers (5V→3.3V)', 'Threshold-based logic'],
        difficulty: 4,
        estimatedTime: '35 mins'
      },
      pages: [
        {
          id: 'p9-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'We will use an HC-SR04 ultrasonic sensor to measure distance, then combine it with the RGB LED from Level 1 to create a color-coded proximity alert — green for safe, yellow for close, red for danger.',
              concepts: ['DistanceSensor class', 'Time-of-flight', 'Voltage dividers (5V→3.3V)', 'Threshold-based logic'],
              difficulty: 4,
              estimatedTime: '35 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p9-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'CRITICAL: The HC-SR04 ECHO pin outputs 5V, but Raspberry Pi GPIO pins only tolerate 3.3V. You MUST use a voltage divider on the ECHO wire or you risk permanently damaging your Pi.',
                'The TRIG pin is safe to connect directly — it only receives a 3.3V input signal from the Pi.',
                'VCC on the HC-SR04 requires 5V power to operate correctly.'
              ],
              steps: [
                'Connect HC-SR04 VCC to Raspberry Pi Physical Pin 2 (5V).',
                'Connect HC-SR04 GND to the ground rail on the breadboard.',
                'Connect HC-SR04 TRIG directly to Raspberry Pi Physical Pin 18 (GPIO 24).',
                'Build the ECHO voltage divider: HC-SR04 ECHO → 1kΩ resistor → junction node → 2kΩ resistor → GND rail.',
                'Connect the junction node (between the two resistors) to Raspberry Pi Physical Pin 22 (GPIO 25).',
                'Keep the RGB LED module connected as in Level 1: Red pin → GPIO 17, Green → GPIO 27, Blue → GPIO 5, GND → ground rail.'
              ],
              explanation: 'The voltage divider reduces the 5V ECHO signal to a safe 3.3V before it reaches the Pi. Using Ohm\'s law: 5V × (2kΩ ÷ (1kΩ + 2kΩ)) = 3.33V — just safe enough. The sensor fires a 40kHz ultrasonic burst from TRIG and measures how long ECHO stays HIGH to calculate distance.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p9-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 9: Sonar Proximity Alert - HC-SR04 distance sensing with RGB feedback

🔒 SECURITY HARDENING:
- ECHO outputs 5V — ALWAYS use a voltage divider (1kΩ + 2kΩ) on the ECHO wire!
- Validate readings: HC-SR04 range is 2cm–400cm; reject values outside this window
- Cap polling rate to ~10Hz; faster polling can cause sonar interference

📚 EDUCATIONAL MOMENT:
The HC-SR04 fires an ultrasonic burst (40,000Hz — above human hearing range)
and measures the time until the echo returns.
Distance = (Speed of Sound × Echo Time) ÷ 2
gpiozero's DistanceSensor calculates all of this for you internally!
"""

from gpiozero import DistanceSensor, LED
from time import sleep

# ============================================
# HARDWARE ABSTRACTION
# DistanceSensor handles the TRIG pulse and ECHO timing
# ============================================

sonar = DistanceSensor(echo=25, trigger=24, max_distance=3)

# Reuse the RGB LED from Level 1
red_led   = LED(17)
green_led = LED(27)
blue_led  = LED(5)

# ============================================
# HELPER: Set RGB color
# ============================================

def set_color(r, g, b):
    red_led.value   = r
    green_led.value = g
    blue_led.value  = b

# ============================================
# HIGH-LEVEL LOGIC
# Threshold-based color coding
# ============================================

print("📡 Sonar Proximity Alert — Move your hand towards the sensor!")
print("   🟢 Far     (> 50 cm)")
print("   🟡 Close   (20 cm – 50 cm)")
print("   🔴 Danger  (< 20 cm)")
print("   Press Ctrl+C to exit.\\n")

try:
    while True:
        distance_m  = sonar.distance          # Returns metres (0.0 to max_distance)
        distance_cm = distance_m * 100        # Convert to centimetres

        # Overwrite the same terminal line for a live readout
        print(f"  Distance: {distance_cm:6.1f} cm", end="\\r")

        # Colour decisions based on proximity thresholds
        if distance_cm > 50:
            set_color(0, 1, 0)    # 🟢 Green — safe
        elif distance_cm > 20:
            set_color(1, 1, 0)    # 🟡 Yellow — getting close
        else:
            set_color(1, 0, 0)    # 🔴 Red — very close!

        sleep(0.1)                # 10 readings per second (safe polling rate)

except KeyboardInterrupt:
    set_color(0, 0, 0)
    print("\\n\\n👋 Sonar offline.")`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p9-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'DistanceSensor(echo, trigger)', explanation: '`DistanceSensor(echo=25, trigger=24)` tells gpiozero which GPIO pins control the sensor. gpiozero automatically fires the 10µs TRIG pulse and times the ECHO response — no manual timing code needed.' },
              { section: 'max_distance=3', explanation: 'This caps the measured range at 3 metres. `.distance` is already in metres: 1.0 means 1 metre. Only `.value` is normalized to 0–1. Multiply `.distance` by 100 for centimetres.' },
              { section: 'The Physics', explanation: 'Sound travels at ~343 m/s. If the echo returns after 5.8ms, the sound covered 2 metres total (out and back), so the object is 1 metre away. DistanceSensor does this calculation automatically.' },
              { section: 'Threshold Logic', explanation: 'Three `if/elif/else` blocks decide the LED color based on distance. This is the simplest form of a rule-based system — the same pattern used in industrial proximity switches.' },
              { section: 'end="\\r" Trick', explanation: '`print(..., end="\\r")` moves the cursor back to the start of the line without printing a new one. This creates a live, updating readout without scrolling the terminal.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p9-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'The HC-SR04 contains a 40kHz ultrasonic transmitter, a receiver, and a timing chip. The TRIG pulse starts a burst of 8 ultrasonic pulses. The ECHO pin goes HIGH immediately and stays HIGH until a reflection is received. The Pi measures this HIGH duration to calculate distance. Soft surfaces (cushions, fabric) absorb sound and give shorter or no readings.',
              software: 'gpiozero uses hardware GPIO interrupts — not polling — to time the ECHO pulse. This gives microsecond accuracy without wasting CPU time. The `.distance` property runs the full calculation (echo_time × 343/2) every time it is accessed.',
              connection: 'Voltage dividers are critical protection. Ohm\'s law: V_out = V_in × R2/(R1+R2). With R1=1kΩ and R2=2kΩ: V_out = 5V × 2/(1+2) = 3.33V. This is just inside the safe 3.3V GPIO threshold. Skipping this divider can permanently damage your Pi!'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p9-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Adjust the 50cm and 20cm thresholds to match your project space. Try placing the sensor in a doorway and changing the thresholds based on typical hallway widths.',
              logic: 'Add a buzzer (from Level 4) that beeps faster the closer an object gets — like a car parking sensor! Use `sleep(distance_cm / 500)` as the delay between beeps.',
              creative: 'Print the live distance value to the terminal with a simple ASCII bar chart: `print("[" + "#" * int(distance_cm / 5) + "]" + f" {distance_cm:.0f} cm")` — a real-time distance ruler in your console!'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p9-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'distance always reads 0 or max_distance', solution: 'Check that TRIG is on GPIO 24 and ECHO is on GPIO 25. Verify the voltage divider is wired correctly — measure the junction with a multimeter (should read ~2.5–3.3V when ECHO fires).' },
              { issue: 'Readings are very erratic or jump wildly', solution: 'Mount the sensor securely — even slight wobble causes noise. Avoid pointing it at angled or soft surfaces. Add `max_distance=3` to discard out-of-range noise.' },
              { issue: 'RuntimeError about GPIO already in use', solution: 'A previous script did not clean up. Run `sudo killall python3` and try again, or reboot the Pi. gpiozero cleans up automatically on normal exit.' },
              { issue: 'Pi reboots or freezes when sensor is connected', solution: 'You almost certainly connected ECHO directly to GPIO without the voltage divider. This forces 5V into the 3.3V GPIO. Disconnect power, build the voltage divider, then reconnect.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p10',
    level: 10,
    levelName: 'Full System Capstone',
    title: 'The Smart Guardian',
    skillsLearned: ['DS18B20 1-Wire sensor', 'OutputDevice for relay', '1-Wire filesystem reads', 'Fail-safe design', 'System orchestration'],
    badgeEarned: 'Systems Architect',
    content: {
      overview: {
        description: 'The ultimate capstone! We will wire a DS18B20 digital thermometer and a relay module, then combine them with the Double Color LED, RGB LED, and buzzer from previous levels to build a Smart Guardian — a temperature monitor that activates a real relay-controlled device when things get too hot.',
        concepts: ['DS18B20 1-Wire protocol', 'Relay as OutputDevice', 'Filesystem-based sensor reads', 'Hysteresis & fail-safe design', 'Full system integration'],
        difficulty: 5,
        estimatedTime: '50 mins'
      },
      pages: [
        {
          id: 'p10-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'The ultimate capstone! We will wire a DS18B20 digital thermometer and a relay module, then combine them with the Double Color LED, RGB LED, and buzzer from previous levels to build a Smart Guardian — a temperature monitor that activates a real relay-controlled device when things get too hot.',
              concepts: ['DS18B20 1-Wire protocol', 'Relay as OutputDevice', 'Filesystem-based sensor reads', 'Hysteresis & fail-safe design', 'Full system integration'],
              difficulty: 5,
              estimatedTime: '50 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p10-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'RELAY SAFETY: Use only a low-voltage, current-limited DC test load for this lesson. Never wire mains power to a breadboard or exposed relay terminals.',
                'You MUST enable 1-Wire on your Pi before the DS18B20 will be detected: sudo raspi-config → Interface Options → 1-Wire.',
                'The DS18B20 REQUIRES a 4.7kΩ pull-up resistor between its DATA pin and 3.3V. Without it, readings will fail or return garbage.'
              ],
              steps: [
                'DS18B20 sensor: flat face forward — left leg is GND, middle leg is DATA, right leg is VCC.',
                'Connect DS18B20 VCC (right leg) → 3.3V rail.',
                'Connect DS18B20 GND (left leg) → GND rail.',
                'Connect DS18B20 DATA (middle leg) → Raspberry Pi Physical Pin 7 (GPIO 4).',
                'Connect a 4.7kΩ resistor between the DS18B20 DATA wire and the 3.3V rail (this is the required 1-Wire pull-up).',
                'Use a 3.3V-input-compatible, active-HIGH relay module with a low-voltage test load only. Connect module VCC → its rated supply, GND → Pi GND, IN → Raspberry Pi Physical Pin 37 (GPIO 26). Check the module label or datasheet before wiring: many relay boards are active-LOW or require 5V on IN and will not match this code.',
                'Double Color LED status indicator: GPIO 16 → 330Ω resistor → Red anode; GPIO 20 → 330Ω resistor → Green anode; common cathode → GND. This gives a live red/green signal: Red = relay ON (hot!), Green = relay OFF (normal).',
                'Retain the RGB LED from Level 1: Red → GPIO 17, Green → GPIO 27, Blue → GPIO 5, GND → GND.',
                'Retain the passive buzzer from Level 4: positive leg → GPIO 18, negative → GND.'
              ],
              explanation: 'The DS18B20 uses the 1-Wire protocol — a single data line carries data while the sensor has separate 3.3V and ground wires. Linux creates a virtual text file for the reading. GPIO 26 sends a 3.3V control signal to a compatible relay module; the module supplies the coil current. In this lesson, use only a low-voltage test load on the Normally Open contact.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p10-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 10: The Smart Guardian — Temperature monitor with relay control

🔒 SECURITY HARDENING:
- Use a compatible active-HIGH relay module and a low-voltage DC test load.
- Normally-Open (NO) contacts open when the relay coil loses power.
- Validate ALL temperature reads: DS18B20 range is -55°C to +125°C. Reject anything outside.
- The CRC check in the sensor file (the 'YES' line) MUST pass before trusting any reading.
- Log all relay state changes with timestamps for traceability.

📚 EDUCATIONAL MOMENT:
The DS18B20 stores temperature as a 16-bit integer in its internal ROM.
Linux's 1-Wire driver (w1_therm) reads it and writes the result to a
virtual text file in /sys/bus/w1/devices/ — we just open and read it!
This is hardware abstraction at the operating-system level.
"""

import glob
import time
from datetime import datetime
from gpiozero import LED, TonalBuzzer, OutputDevice
from gpiozero.tones import Tone

# ============================================
# HARDWARE ABSTRACTION
# ============================================

# Relay uses OutputDevice (not LED — semantically correct)
# active_high=True: GPIO HIGH turns relay ON
# initial_value=False: relay starts OFF
relay = OutputDevice(26, active_high=True, initial_value=False)

red_led      = LED(17)       # RGB LED red channel (Level 1)
green_led    = LED(27)       # RGB LED green channel (Level 1)
alarm_buzzer = TonalBuzzer(18)

# Double Color LED: Red = relay ON (hot!), Green = relay OFF (normal)
status_red   = LED(16)
status_green = LED(20)

# ============================================
# CONFIGURATION
# ============================================

TEMP_ON_THRESHOLD_C  = 30.0   # °C — relay activates ABOVE this
TEMP_OFF_THRESHOLD_C = 27.0   # °C — relay deactivates BELOW this (hysteresis gap)
W1_DEVICES_PATH      = '/sys/bus/w1/devices/'

# ============================================
# 1-WIRE SENSOR FUNCTIONS
# ============================================

def find_sensor():
    """Locate the DS18B20 device file created by the Linux 1-Wire driver."""
    devices = glob.glob(W1_DEVICES_PATH + '28-*/w1_slave')
    if not devices:
        raise RuntimeError(
            "DS18B20 not found! Check:\\n"
            "  1. Enable 1-Wire: sudo raspi-config -> Interface Options -> 1-Wire\\n"
            "  2. Confirm 4.7kΩ pull-up resistor between DATA and 3.3V\\n"
            "  3. Confirm DATA pin is on GPIO 4 (Physical Pin 7)"
        )
    return devices[0]

def read_temperature(device_file):
    """
    Read and validate temperature from the sensor file.
    Returns float (°C) or None if the reading is invalid.
    """
    try:
        with open(device_file, 'r') as f:
            lines = f.readlines()

        # Line 1 must end with 'YES' — this is the CRC validity check
        if not lines[0].strip().endswith('YES'):
            return None  # Corrupt read — discard

        # Parse temperature from 't=XXXXX' in line 2
        raw_temp_str = lines[1].split('t=')[1].strip()
        temp_c = int(raw_temp_str) / 1000.0

        # Validate physical range of DS18B20 (-55°C to +125°C)
        if -55.0 <= temp_c <= 125.0:
            return temp_c

    except (IOError, IndexError, ValueError):
        pass

    return None  # Catch-all for any file/parse errors

# ============================================
# HELPERS
# ============================================

def set_status(relay_on):
    """Drive the Double Color LED: Red when relay is ON, Green when OFF."""
    if relay_on:
        status_red.on()
        status_green.off()
    else:
        status_red.off()
        status_green.on()

def log_event(message):
    """Append a timestamped log entry to guardian.log."""
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    with open('guardian.log', 'a') as f:
        f.write(f"[{timestamp}] {message}\\n")

# ============================================
# MAIN GUARDIAN LOOP
# ============================================

print("🌡️  Smart Guardian Starting...")
device = find_sensor()
print(f"   Sensor found: {device}")
print(f"   Relay ON  above: {TEMP_ON_THRESHOLD_C}°C")
print(f"   Relay OFF below: {TEMP_OFF_THRESHOLD_C}°C")
print("   Press Ctrl+C to exit.\\n")

relay_active = False  # Track relay state for hysteresis logic
green_led.on()
set_status(False)

try:
    while True:
        temp_c = read_temperature(device)

        if temp_c is None:
            # A missing/invalid sensor reading must not leave the relay ON.
            if relay_active:
                relay.off()
                relay_active = False
                red_led.off()
                green_led.off()
                set_status(False)
                log_event("RELAY OFF — invalid temperature reading")
            print("⚠️  Invalid reading — relay OFF; retrying...", end="\\r")
            time.sleep(1)
            continue

        temp_f = (temp_c * 9 / 5) + 32  # Fahrenheit for display
        print(f"  🌡️  {temp_c:.1f}°C / {temp_f:.1f}°F  Relay: {'ON ' if relay_active else 'OFF'}", end="\\r")

        # --- HYSTERESIS LOGIC ---
        # Turn ON only above the high threshold
        if not relay_active and temp_c > TEMP_ON_THRESHOLD_C:
            relay.on()
            relay_active = True
            green_led.off()
            red_led.on()
            set_status(True)
            alarm_buzzer.play(Tone("A5"))
            time.sleep(0.3)
            alarm_buzzer.stop()
            log_event(f"RELAY ON  — temp={temp_c:.2f}C")
            print(f"\\n🔴 RELAY ON  — {temp_c:.1f}°C exceeds threshold!")

        # Turn OFF only below the low threshold (prevents rapid cycling)
        elif relay_active and temp_c < TEMP_OFF_THRESHOLD_C:
            relay.off()
            relay_active = False
            red_led.off()
            green_led.on()
            set_status(False)
            log_event(f"RELAY OFF — temp={temp_c:.2f}C")
            print(f"\\n🟢 RELAY OFF — {temp_c:.1f}°C back to normal.")

        else:
            # Restore the indicator after a valid reading following a sensor fault.
            green_led.value = not relay_active
            red_led.value = relay_active
            set_status(relay_active)

        time.sleep(1)   # DS18B20 needs ~750ms per conversion

except KeyboardInterrupt:
    print("\\n\\n👋 Guardian shut down safely. Relay is OFF.")
finally:
    relay.off()        # Also runs if logging or another operation fails
    red_led.off()
    green_led.off()
    status_red.off()
    status_green.off()
    alarm_buzzer.stop()`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p10-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'OutputDevice for the Relay', explanation: '`OutputDevice(26, active_high=True, initial_value=False)` is the right class for a relay — it is an output device but semantically not an LED. `initial_value=False` ensures the relay starts OFF even before the code runs any logic.' },
              { section: 'find_sensor() — 1-Wire Discovery', explanation: 'Linux\'s 1-Wire driver automatically creates a file like `/sys/bus/w1/devices/28-xxxx/w1_slave` when it detects a DS18B20. We use `glob.glob()` with the `28-*` wildcard to find it — no hardcoded device IDs needed.' },
              { section: 'CRC Validity Check', explanation: 'Each DS18B20 reading includes a CRC (error check). Linux\'s driver writes "YES" on the first line if it passed, "NO" if not. We ALWAYS check for "YES" before trusting the temperature data.' },
              { section: 'Hysteresis Logic', explanation: 'Without hysteresis, a relay near the threshold would switch on and off dozens of times per minute, wearing out the contacts. Our two-threshold design (ON at 30°C, OFF at 27°C) creates a 3°C "dead zone" that prevents rapid cycling — the same technique used in real thermostats.' },
              { section: 'log_event() — Audit Trail', explanation: 'Every relay state change is logged to `guardian.log` with a timestamp. This is a minimal but real security practice: if something went wrong at 3am, you can check what the temperature was.' },
              { section: 'Fail-Safe Shutdown', explanation: 'The `finally` block calls `relay.off()` on Ctrl+C and on errors in the monitoring loop. Leaving a relay ON after code exits is a fire hazard. Always shut hardware down explicitly.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p10-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'The DS18B20 stores temperature in its scratchpad memory. The 4.7kΩ pull-up resistor holds the data line high between 1-Wire transfers. A compatible relay module drives the coil from its own supply; GPIO 26 only provides a 3.3V control signal. The relay contacts switch a separate low-voltage test circuit.',
              software: 'The Linux `w1_therm` kernel module handles all 1-Wire timing (microsecond-precision reset pulses, presence pulses, and bit reads) entirely in the kernel. Python just opens a text file. This is the power of OS-level hardware abstraction — complex hardware protocols become trivial file reads. The hysteresis pattern (`relay_active` boolean + two thresholds) is a classic control systems technique found in industrial PLCs and consumer thermostats.',
              connection: 'The 1-Wire kernel driver creates `/sys/bus/w1/` files, which Python reads with `open()`. On a compatible active-HIGH module, `relay.on()` sets GPIO 26 HIGH and the module energizes its coil. The Normally Open contacts then close the separate low-voltage test circuit.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p10-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Set `TEMP_ON_THRESHOLD_C` to your current room temperature plus 2°C. Then gently pinch the DS18B20 sensor between your fingers to warm it up and trigger the relay!',
              logic: 'Increase the hysteresis gap from 3°C to 5°C (e.g., ON at 32°C, OFF at 27°C) and observe how it affects relay cycling frequency. Smaller gaps = more switching = more wear.',
              creative: 'Add the button from Level 2 as a manual override: press it to force the relay ON or OFF regardless of temperature. Log "MANUAL OVERRIDE" events separately in the log file.'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p10-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'RuntimeError: DS18B20 not found', solution: 'Enable 1-Wire via `sudo raspi-config` → Interface Options → 1-Wire, then reboot. Confirm the 4.7kΩ pull-up resistor is between DS18B20 DATA and 3.3V, and DATA is on GPIO 4 (Physical Pin 7).' },
              { issue: 'Temperature always reads exactly 85.0°C', solution: '85°C is the DS18B20\'s power-on default value. It means the sensor is electrically detected but the conversion is failing. Check the pull-up resistor and try a lower resistance (4.7kΩ is standard, but 3.3kΩ can help on noisy breadboards).' },
              { issue: 'Relay clicking rapidly (chattering)', solution: 'Your two thresholds are too close together or equal. Ensure TEMP_OFF_THRESHOLD_C is at least 2–3°C lower than TEMP_ON_THRESHOLD_C to create a proper hysteresis gap.' },
              { issue: 'Relay clicks but connected device does nothing', solution: 'Confirm you are using the NO (Normally Open) screw terminal, not NC. With the relay coil unenergized, NO is open (off). Also check your load device and cable are fully connected.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p11',
    level: 11,
    levelName: 'Optical Security',
    title: 'The Laser Tripwire',
    skillsLearned: ['Laser emitter control', 'Photoresistor analog reads', 'Ambient light calibration', 'Beam-break detection', 'Alarm triggering'],
    badgeEarned: 'Optical Guardian',
    content: {
      overview: {
        description: 'Build a laser tripwire security system! The laser shines onto a photoresistor. When someone breaks the beam, the analog reading changes and the alarm triggers. We calibrate both beam states before arming.',
        concepts: ['Beam-Break Logic', 'Light-Dependent Resistors', 'Ambient Calibration', 'Security Bypass Attacks'],
        difficulty: 4,
        estimatedTime: '40 mins'
      },
      pages: [
        {
          id: 'p11-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'Build a laser tripwire security system! The laser shines onto a photoresistor. When someone breaks the beam, the analog reading changes and the alarm triggers. We calibrate both beam states before arming.',
              concepts: ['Beam-Break Logic', 'Light-Dependent Resistors', 'Ambient Calibration', 'Security Bypass Attacks'],
              difficulty: 4,
              estimatedTime: '40 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p11-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'LASER SAFETY: Never point the laser at eyes — even brief exposure can cause permanent retinal damage.',
                'The photoresistor module from your kit has a built-in comparator with a digital output (DO) and an analog output (AO). We will use the analog output.',
                'Position the laser and photoresistor on opposite sides of a doorway or box opening for a proper "tripwire" effect.'
              ],
              steps: [
                'Use a laser module with a documented 3.3V-compatible enable input that draws no load current from GPIO. Connect its power and ground as specified by its datasheet, then enable input → GPIO 23. If the module has only power pins or S is the laser power pin, use a transistor driver instead; do not power it directly from GPIO.',
                'Photoresistor Module: Connect VCC → 3.3V rail, GND → GND rail, AO (analog out) → MCP3008 CH0 (we need ADC for analog reads).',
                'MCP3008 ADC: Wire as in previous ADC projects — VDD & VREF → 3.3V, AGND & DGND → GND, CLK → GPIO 11 (SCLK), DOUT → GPIO 9 (MISO), DIN → GPIO 10 (MOSI), CS → GPIO 8 (CE0).',
                'Use an active buzzer module with a documented 3.3V-compatible, active-HIGH control input. Connect its power and ground as specified by its datasheet, then input → GPIO 18. A bare buzzer or incompatible module needs a transistor driver.',
                'Position the laser so its beam lands directly on the photoresistor\'s sensor window.',
                'Secure both modules so the beam alignment stays consistent.'
              ],
              explanation: 'The photoresistor changes resistance when the beam hits it. The MCP3008 measures the module\'s analog voltage. Because modules can wire the voltage divider in either direction, calibration measures both the lit and blocked readings before choosing thresholds.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p11-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 11: The Laser Tripwire — Optical beam-break security

🔒 SECURITY HARDENING:
- Calibrate ambient light BEFORE arming to reduce false positives.
- Use hysteresis (two thresholds) to prevent rapid alarm toggling.
- Log all breach events with timestamps for review.

📚 EDUCATIONAL MOMENT:
A photoresistor (LDR) changes resistance based on light intensity.
Bright light lowers the LDR resistance, but the analog voltage's direction
depends on the module's divider wiring. We measure both beam states first.
The MCP3008 returns a normalized reading between 0.0 and 1.0.
"""

import time
from datetime import datetime
from gpiozero import OutputDevice, MCP3008

# ============================================
# HARDWARE ABSTRACTION
# ============================================

laser = OutputDevice(23)         # Laser module — treat as simple on/off output
light_sensor = MCP3008(channel=0)  # Photoresistor via ADC channel 0
buzzer = OutputDevice(18, active_high=True)  # Active buzzer

# ============================================
# CONFIGURATION
# ============================================

CALIBRATION_SAMPLES = 20       # Number of samples to average during calibration
CALIBRATION_DELAY = 0.1        # Delay between calibration samples (seconds)
MIN_BEAM_CONTRAST = 0.05       # Reject poorly aligned beam/sensor setups

# ============================================
# CALIBRATION
# ============================================

def sample_light():
    """Average the ADC readings while the beam is held in one state."""
    laser.on()
    time.sleep(0.5)  # Let laser stabilize
    readings = []
    for _ in range(CALIBRATION_SAMPLES):
        readings.append(light_sensor.value)
        time.sleep(CALIBRATION_DELAY)
    return sum(readings) / len(readings)

def calibrate_beam():
    try:
        print("🔦 Aim the laser at the photoresistor and press Enter...")
        input()
        lit = sample_light()
        print("   Block the beam completely and press Enter...")
        input()
        blocked = sample_light()
        if abs(lit - blocked) < MIN_BEAM_CONTRAST:
            raise RuntimeError("Beam contrast is too small. Check alignment and ADC wiring.")
        print("   Unblock the beam and press Enter to arm...")
        input()
        print(f"✅ Calibration: lit={lit:.3f}, blocked={blocked:.3f}")
        return lit, blocked
    except BaseException:
        laser.off()
        raise

# ============================================
# ALARM FUNCTIONS
# ============================================

def trigger_alarm():
    """Sound the alarm buzzer."""
    buzzer.on()

def silence_alarm():
    """Turn off the alarm buzzer."""
    buzzer.off()

def log_breach(light_level, baseline):
    """Log a breach event with timestamp."""
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    with open('tripwire.log', 'a') as f:
        f.write(f"[{timestamp}] BREACH DETECTED — Light: {light_level:.3f}, Baseline: {baseline:.3f}\\n")

# ============================================
# MAIN TRIPWIRE LOOP
# ============================================

print("🔴 Laser Tripwire Security System")
print("=" * 40)

baseline, blocked_level = calibrate_beam()
direction = 1 if blocked_level > baseline else -1
breach_threshold = (baseline + blocked_level) / 2
reset_threshold = baseline + (blocked_level - baseline) * 0.25

print(f"   Breach threshold: {breach_threshold:.3f} (blocked direction: {direction:+d})")
print(f"   Reset threshold:  {reset_threshold:.3f} (towards lit baseline)")
print("\\n🛡️  SYSTEM ARMED — Press Ctrl+C to disarm.\\n")

alarm_active = False

try:
    while True:
        light_level = light_sensor.value
        
        if not alarm_active and direction * light_level > direction * breach_threshold:
            # BEAM BROKEN!
            alarm_active = True
            trigger_alarm()
            log_breach(light_level, baseline)
            print(f"🚨 BREACH! Light changed to {light_level:.3f} — ALARM ACTIVE")
        
        elif alarm_active and direction * light_level < direction * reset_threshold:
            # Beam restored
            alarm_active = False
            silence_alarm()
            print(f"✅ Beam restored ({light_level:.3f}) — Alarm reset")
        
        else:
            status = "🔴 ALARM" if alarm_active else "🟢 Armed"
            print(f"   {status} | Light: {light_level:.3f}", end="\\r")
        
        time.sleep(0.05)  # 50ms polling = responsive detection

except KeyboardInterrupt:
    print("\\n\\n🔓 System disarmed. Laser off.")
finally:
    laser.off()
    silence_alarm()
    light_sensor.close()`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p11-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'calibrate_beam()', explanation: 'Before arming, sample the sensor with the laser hitting it and again with the beam blocked. The script checks that the two readings differ enough to be useful.' },
              { section: 'MCP3008 for Analog Reads', explanation: 'The Raspberry Pi has no built-in ADC. The MCP3008 chip converts the photoresistor\'s analog voltage to a digital value (0-1023, normalized to 0.0-1.0 by gpiozero). Without this, we could only detect "dark" vs "bright" — not the subtle changes that distinguish a blocked beam from a shadow.' },
              { section: 'Beam Direction', explanation: 'Some photoresistor modules output a higher voltage when dark, others a lower one. The two calibration readings determine which direction means a blocked beam.' },
              { section: 'Hysteresis', explanation: 'The alarm triggers halfway between the lit and blocked readings, then resets only when the reading returns closer to the lit baseline. This gap reduces flicker near the boundary.' },
              { section: '50ms Polling Loop', explanation: 'A person walking through a doorway crosses the beam in about 100-300ms. Polling every 50ms ensures we never miss a breach — we\'ll catch at least 2-6 samples of the broken beam.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p11-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'The laser module emits coherent monochromatic light at 650nm (red). Unlike an LED that spreads light in a cone, a laser produces a tight parallel beam that stays focused over distance. The photoresistor (LDR) is made of cadmium sulfide — photons hitting the material knock electrons loose, reducing resistance. More light = more free electrons = lower resistance. Combined with a fixed resistor in a voltage divider, this creates a variable voltage that the ADC can read.',
              software: 'Calibration measures lit and blocked voltages so the program can choose the right direction and thresholds for this module. Hysteresis uses separate trigger and reset thresholds to prevent rapid alarm changes near the boundary.',
              connection: 'Physical security meets software logic: the laser creates a physical "fence" of light, the photoresistor detects its presence, the ADC digitizes the analog signal, Python runs the classification logic, and the buzzer creates an audible alert. Each layer transforms the signal — photons → resistance → voltage → digital value → boolean decision → sound waves.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p11-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Change MIN_BEAM_CONTRAST from 0.05 to 0.10. A larger value rejects setups where the blocked and lit readings are too similar.',
              logic: 'Add a "grace period" — if the beam is broken for less than 100ms, ignore it (might be a bug flying through). Only trigger alarm if the beam stays broken for 3+ consecutive readings.',
              creative: 'Discuss bypass attacks with your child: what if a thief brought their own laser and pointed it at the sensor while walking through? How could you detect this? (Hint: pulse your laser on/off in a secret pattern and only accept readings that match the pattern.)'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p11-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'Light sensor always reads 0.0 or 1.0', solution: 'Check MCP3008 wiring — especially VREF (must be 3.3V), CLK, DOUT, DIN, and CS pins. Ensure the photoresistor module AO pin is connected to CH0.' },
              { issue: 'Alarm triggers immediately after calibration', solution: 'The laser may have moved or the beam isn\'t hitting the sensor dead-center. Re-align and recalibrate. Also check that the threshold isn\'t set too high.' },
              { issue: 'Alarm doesn\'t trigger when beam is clearly blocked', solution: 'Recalibrate and confirm the lit and blocked readings differ by at least MIN_BEAM_CONTRAST. Check that the beam was completely blocked during the second calibration step.' },
              { issue: 'Laser module doesn\'t light up', solution: 'Check the module datasheet for its required supply and enable logic. GPIO 23 provides only 3.3V logic and cannot directly power a laser module; use a compatible enable input or a transistor driver.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p12',
    level: 12,
    levelName: 'Physical Security',
    title: 'The Magnetic Deadbolt',
    skillsLearned: ['Hall Effect sensing', 'Reed switch binary reads', 'Pull-up vs Pull-down resistors', 'Sensor redundancy', 'Tamper detection'],
    badgeEarned: 'Security Engineer',
    content: {
      overview: {
        description: 'Build a redundant door monitoring system using two different magnetic sensors — a digital reed switch and an analog Hall Effect sensor. Learn how combining sensors creates tamper-resistant security and how attackers might try to spoof magnetic sensors.',
        concepts: ['Magnetic Field Detection', 'Sensor Redundancy', 'Pull-up vs Pull-down Resistors', 'Tamper Detection', 'Magnet Spoofing'],
        difficulty: 4,
        estimatedTime: '35 mins'
      },
      pages: [
        {
          id: 'p12-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'Build a redundant door monitoring system using two different magnetic sensors — a digital reed switch and an analog Hall Effect sensor. Learn how combining sensors creates tamper-resistant security and how attackers might try to spoof magnetic sensors.',
              concepts: ['Magnetic Field Detection', 'Sensor Redundancy', 'Pull-up vs Pull-down Resistors', 'Tamper Detection', 'Magnet Spoofing'],
              difficulty: 4,
              estimatedTime: '35 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p12-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'Keep strong magnets away from electronics and credit cards.',
                'The reed switch is a glass tube — handle gently to avoid cracking.',
                'Mount both sensors close together (within 1-2cm) so they detect the same magnet.'
              ],
              steps: [
                'Reed Switch Module: Connect VCC → 3.3V, GND → GND, DO (digital out) → GPIO 17. The module has a built-in pull-up resistor.',
                'Hall Effect Sensor Module: Connect VCC → 3.3V, GND → GND, AO (analog out) → MCP3008 CH1. The DO pin is unused in this lesson.',
                'Double Color LED: GPIO 16 → 330Ω resistor → Red anode; GPIO 20 → 330Ω resistor → Green anode; common cathode → GND. Green = door closed (secure), Red = door open or sensor mismatch.',
                'MCP3008 ADC: Same wiring as Level 11 — CLK → GPIO 11, DOUT → GPIO 9, DIN → GPIO 10, CS → GPIO 8.',
                'Mount the sensors on a door frame. Attach a small magnet to the door so it aligns with both sensors when the door is closed.',
                'Test alignment: when the magnet is near, the reed switch should close and the Hall sensor should register a strong field.'
              ],
              explanation: 'The reed switch contains two metal reeds in a glass tube — a nearby magnetic field pulls them together. The Hall module provides an analog voltage that changes with magnetic field and depends on magnet polarity and module design. The program first measures the closed-door value, then flags a mismatch when the reed reports closed but the Hall reading leaves that range. This can signal misalignment, drift, or interference; it cannot prove an attack.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p12-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 12: The Magnetic Deadbolt — Redundant door security

🔒 SECURITY HARDENING:
- Two sensor types can reveal disagreement; they cannot prove tampering.
- A Hall reading outside the calibrated range can result from drift,
  misalignment, wiring problems, or magnetic interference.
- Log all state changes with timestamps.

📚 EDUCATIONAL MOMENT:
The reed switch is BINARY — closed or open, 1 or 0.
The Hall Effect sensor is ANALOG — it measures field STRENGTH.
A real door magnet produces a known field strength at a known distance.
Readings outside the calibrated range are logged as SENSOR MISMATCH.
Inspect the setup before drawing conclusions about the cause.
"""

import time
from datetime import datetime
from gpiozero import LED, Button, MCP3008

# ============================================
# HARDWARE ABSTRACTION
# ============================================

reed_switch = Button(17, pull_up=True)   # Reed switch — closed when magnet is near
hall_analog = MCP3008(channel=1)         # Hall sensor analog output

status_green = LED(20)  # Green = secure
status_red = LED(16)    # Red = open or sensor mismatch

# ============================================
# CONFIGURATION
# ============================================

# Accepted deviation from the measured closed-door Hall reading.
# Increase only after checking the sensor's normal noise and temperature drift.
HALL_TOLERANCE = 0.10

# ============================================
# CALIBRATION
# ============================================

def calibrate_door():
    """Measure the Hall sensor reading with the door properly closed."""
    print("🔧 Calibration Mode")
    print("   Close the door completely and press Enter...")
    input()
    if not reed_switch.is_pressed:
        raise RuntimeError("Reed switch is open. Check the door magnet before arming.")
    
    samples = []
    for i in range(20):
        samples.append(hall_analog.value)
        time.sleep(0.05)
    
    avg = sum(samples) / len(samples)
    min_val = min(samples)
    max_val = max(samples)

    print("\\n📊 Door Closed Readings:")
    print(f"   Average: {avg:.3f}")
    print(f"   Range:   {min_val:.3f} - {max_val:.3f}")
    if max_val - min_val > HALL_TOLERANCE:
        raise RuntimeError("Hall readings are unstable. Check wiring and magnet alignment.")
    return max(0.0, avg - HALL_TOLERANCE), min(1.0, avg + HALL_TOLERANCE)

# ============================================
# STATE DETECTION
# ============================================

def get_door_state():
    """
    Returns a tuple: (state, hall_value, reed_closed)
    where state is 'secure', 'open', or 'mismatch'.
    """
    reed_closed = reed_switch.is_pressed  # True when magnet closes the switch
    hall_value = hall_analog.value
    
    # SECURE: Reed says closed AND Hall is in expected range
    if reed_closed and HALL_CLOSED_MIN <= hall_value <= HALL_CLOSED_MAX:
        return 'secure', hall_value, reed_closed
    if reed_closed:
        return 'mismatch', hall_value, reed_closed  # Sensor disagreement
    # OPEN: Reed says open. A Hall reading alone cannot prove why.
    return 'open', hall_value, reed_closed

def set_status(state):
    """Update the status LED based on door state."""
    if state == 'secure':
        status_green.on()
        status_red.off()
    else:
        status_green.off()
        status_red.on()

def log_event(state, hall_value, reed_closed):
    """Log state changes."""
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    with open('deadbolt.log', 'a') as f:
        f.write(f"[{timestamp}] {state.upper()} — Hall: {hall_value:.3f}, Reed: {'closed' if reed_closed else 'open'}\\n")

# ============================================
# MAIN MONITOR LOOP
# ============================================

print("🚪 Magnetic Deadbolt Security System")
print("=" * 40)
HALL_CLOSED_MIN, HALL_CLOSED_MAX = calibrate_door()
print(f"   Hall expected range: {HALL_CLOSED_MIN:.2f} - {HALL_CLOSED_MAX:.2f}")
print("\\n🛡️  Monitoring... Press Ctrl+C to exit.\\n")

last_state = None

try:
    while True:
        state, hall_value, reed_closed = get_door_state()
        
        if state != last_state:
            set_status(state)
            log_event(state, hall_value, reed_closed)
            
            if state == 'secure':
                print(f"🟢 SECURE — Door closed (Hall: {hall_value:.3f})")
            elif state == 'mismatch':
                print(f"🔴 SENSOR MISMATCH! Unexpected Hall reading: {hall_value:.3f}")
                print("   Check alignment or investigate possible magnetic interference.")
            else:
                print(f"🟡 OPEN — Door opened (Hall: {hall_value:.3f}, Reed: {'closed' if reed_closed else 'open'})")
            
            last_state = state
        
        # Live status display
        reed_str = "CLOSED" if reed_closed else "OPEN"
        print(f"   Reed: {reed_str} | Hall: {hall_value:.3f} | State: {state.upper()}", end="\\r")
        
        time.sleep(0.1)

except KeyboardInterrupt:
    status_green.off()
    status_red.off()
    print("\\n\\n🔓 Monitoring stopped.")`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p12-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'Reed Switch as Button', explanation: 'We use gpiozero\'s Button class with `pull_up=True`. When the magnet is near, the reed switch closes, pulling the GPIO pin LOW — which Button interprets as "pressed." This is the same logic as a physical button!' },
              { section: 'Hall Analog Output', explanation: 'The Hall module provides an analog output (AO). Its voltage changes with magnetic field, but direction and scale depend on the sensor and magnet polarity. The digital output (DO) is unused here.' },
              { section: 'Closed-Door Calibration', explanation: 'At startup, close the door and press Enter. The script measures the Hall baseline and accepts readings within a tolerance around it.' },
              { section: 'Sensor Mismatch', explanation: 'If the reed reports closed while the Hall reading leaves the calibrated range, the system flags a mismatch. Check alignment and noise before interpreting it as tampering.' },
              { section: 'Three-State Logic', explanation: 'The states are SECURE (both sensors agree), OPEN (reed open), and MISMATCH (reed closed, Hall outside the expected range). A sensor mismatch is a warning, not proof of an attack.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p12-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'The reed switch uses ferromagnetic reeds (iron-nickel alloy) sealed in a glass tube. A magnetic field aligns their magnetic domains, causing attraction. The Hall Effect sensor uses a semiconductor — when current flows through it and a magnetic field is perpendicular, electrons are deflected to one side (Lorentz force), creating a measurable voltage difference. This voltage is directly proportional to field strength.',
              software: 'Pull-up resistors keep the GPIO pin at a known HIGH state when the switch is open. When the reed switch closes, it connects the pin to ground (LOW). "Pull-up" means the default is HIGH; "pull-down" means the default is LOW. Most security switches use pull-up logic so a cut wire (open circuit) reads as "alarm" rather than "secure."',
              connection: 'This project demonstrates defense-in-depth: layered security where compromising one sensor isn\'t enough to bypass the system. Real-world alarm systems use this principle — multiple sensor types, encrypted communication, tamper switches on the sensor housings, and supervision circuits that detect cut wires.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p12-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Move the magnet slightly closer to and farther from the Hall sensor while watching the AO reading in the terminal. Observe when it leaves the calibrated range and reports MISMATCH; return the magnet to its original position.',
              logic: 'Add a "sensor mismatch" check: if the reed switch says closed but the Hall analog is near zero (no magnetic field at all), the wire to the reed switch may have been bypassed with a jumper!',
              creative: 'Act out an attack scenario with your child: they try to open the "door" while holding a magnet near the sensors. Can they keep the reed switch closed while the Hall reading stays inside the calibrated range? Observe what happens and remember that a mismatch alone does not identify its cause.'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p12-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 4, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'Reed switch always reads as open', solution: 'The magnet may not be close enough or strong enough. Reed switches typically need the magnet within 10-15mm. Also check that pull_up=True is set.' },
              { issue: 'Hall sensor analog always reads ~0.5', solution: 'With no magnetic field, the Hall sensor outputs roughly VCC/2 (center of its range). This is normal! The reading should shift up or down when a magnet is near.' },
              { issue: 'Sensor mismatch with the door closed', solution: 'Check magnet alignment and noise, then restart with the door closed to recalibrate. Increase HALL_TOLERANCE only after observing the sensor\'s normal variation.' },
              { issue: 'State flickers between secure and open', solution: 'Add hysteresis or a debounce timer. Require 3+ consecutive readings in a new state before changing — this filters out noise and vibration.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  {
    id: 'p13',
    level: 13,
    levelName: 'Vibration & Impact',
    title: 'The Silent Guardian',
    skillsLearned: ['Spring vibration sensing', 'ADXL345 accelerometer I2C', 'G-force vectors', 'Impact detection', 'Physical tamper monitoring'],
    badgeEarned: 'Inertial Defender',
    content: {
      overview: {
        description: 'Protect a safe, server, or treasure box from being moved or tampered with! We combine a simple spring vibration sensor for immediate shock detection with an ADXL345 3-axis accelerometer for precise movement tracking. Learn about G-force, vector math, and physical security hardening.',
        concepts: ['Inertial Measurement', 'Spring Vibration Sensors', 'I2C Accelerometers', 'G-Force & Vectors', 'Physical Hardening'],
        difficulty: 5,
        estimatedTime: '45 mins'
      },
      pages: [
        {
          id: 'p13-overview',
          title: 'Project Overview',
          content: {
            overview: {
              description: 'Protect a safe, server, or treasure box from being moved or tampered with! We combine a simple spring vibration sensor for immediate shock detection with an ADXL345 3-axis accelerometer for precise movement tracking. Learn about G-force, vector math, and physical security hardening.',
              concepts: ['Inertial Measurement', 'Spring Vibration Sensors', 'I2C Accelerometers', 'G-Force & Vectors', 'Physical Hardening'],
              difficulty: 5,
              estimatedTime: '45 mins'
            },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p13-hardware',
          title: 'Hardware Setup',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: {
              warnings: [
                'Enable I2C on your Pi before using the ADXL345: sudo raspi-config → Interface Options → I2C.',
                'Use the shared lesson environment (`source ~/picklepi-env/bin/activate`), then run `python -m pip install smbus2` before starting this script.',
                'The ADXL345 is a 3.3V device. Never connect VCC to 5V!',
                'Mount both sensors firmly on the object you\'re protecting — loose mounting creates false positives.'
              ],
              steps: [
                'Spring Vibration Sensor Module: Connect VCC → 3.3V, GND → GND, DO (digital out) → GPIO 24. The spring detects physical shock.',
                'ADXL345 Accelerometer Module: Connect VCC → 3.3V, GND → GND, SDA → GPIO 2 (Physical Pin 3), SCL → GPIO 3 (Physical Pin 5).',
                'Run `sudo i2cdetect -y 1` — you should see address 0x53 (default ADXL345 address).',
                'RGB LED (from Level 1): Red → GPIO 17, Green → GPIO 27, Blue → GPIO 5, GND → GND. We\'ll use this for status.',
                'Active Buzzer Module: use one with a documented 3.3V-compatible, active-HIGH input; connect its rated supply and ground, then input → GPIO 18. Use a transistor driver for a bare buzzer or incompatible module.',
                'Mount the vibration sensor and accelerometer on a small box or book — this is your "protected asset."'
              ],
              explanation: 'The spring vibration sensor is a simple switch with a metal spring inside. Any shock or vibration causes the spring to touch the case, briefly closing the circuit. The ADXL345 uses MEMS (Micro-Electro-Mechanical Systems) — a tiny silicon mass suspended by springs. When the chip accelerates, the mass moves and changes capacitance, which is measured and converted to a digital G-force reading on each axis.'
            },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p13-code',
          title: 'The Code',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: `#!/usr/bin/env python3
"""
Level 13: The Silent Guardian — Vibration & Impact monitoring

🔒 SECURITY HARDENING:
- Dual sensors: vibration switch for instant shock detection, accelerometer for slow tilts.
- Log ALL events with G-force vectors for forensic analysis.
- A stationary object should read ~1G on the Z-axis (gravity) and ~0G on X/Y.

📚 EDUCATIONAL MOMENT:
The accelerometer doesn't just detect movement — it ALWAYS sees gravity!
At rest, the Z-axis reads ~1G (pointing down). If you tilt the box,
gravity's vector shifts to X and Y axes. We can detect even slow,
sneaky tilting that wouldn't register as "vibration."
"""

import time
import math
from datetime import datetime
from gpiozero import LED, Button, OutputDevice
from threading import Event

# For ADXL345 I2C communication
import smbus2

# Setup: source ~/picklepi-env/bin/activate; python -m pip install smbus2

# ============================================
# HARDWARE ABSTRACTION
# ============================================

vibration_sensor = Button(24, pull_up=True, bounce_time=0.1)  # Spring vibration sensor
buzzer = OutputDevice(18)

# RGB LED for status
red_led = LED(17)
green_led = LED(27)
blue_led = LED(5)

# ADXL345 I2C Setup
ADXL345_ADDR = 0x53
bus = smbus2.SMBus(1)

# ADXL345 Registers
REG_POWER_CTL = 0x2D
REG_DATA_FORMAT = 0x31
REG_DATAX0 = 0x32

# ============================================
# ADXL345 FUNCTIONS
# ============================================

def init_adxl345():
    """Initialize the ADXL345 accelerometer."""
    # Set data format: full resolution, +/-2g range
    bus.write_byte_data(ADXL345_ADDR, REG_DATA_FORMAT, 0x08)
    # Enable measurement mode
    bus.write_byte_data(ADXL345_ADDR, REG_POWER_CTL, 0x08)
    time.sleep(0.1)
    print("✅ ADXL345 initialized")

def read_accel():
    """
    Read X, Y, Z acceleration values.
    Returns tuple of (x, y, z) in G units.
    """
    # Read 6 bytes starting from DATAX0
    data = bus.read_i2c_block_data(ADXL345_ADDR, REG_DATAX0, 6)
    
    # Convert to signed 16-bit values (little-endian)
    x = (data[1] << 8) | data[0]
    y = (data[3] << 8) | data[2]
    z = (data[5] << 8) | data[4]
    
    # Convert to signed
    if x > 32767: x -= 65536
    if y > 32767: y -= 65536
    if z > 32767: z -= 65536
    
    # Convert to G (scale factor for +/-2g range)
    scale = 0.004  # 4mg per LSB
    return (x * scale, y * scale, z * scale)

def magnitude(x, y, z):
    """Calculate the magnitude of the acceleration vector."""
    return math.sqrt(x*x + y*y + z*z)

# ============================================
# CONFIGURATION
# ============================================

# Baseline calibration (will be set during startup)
baseline_x = 0.0
baseline_y = 0.0
baseline_z = 1.0  # At rest, Z should be ~1G (gravity)

TILT_THRESHOLD = 0.15       # G deviation on any axis = tilt detected
IMPACT_THRESHOLD = 1.5      # Total magnitude > 1.5G = impact detected
VIBRATION_COOLDOWN = 2.0    # Seconds to wait after vibration before re-alerting

# ============================================
# STATUS & LOGGING
# ============================================

def set_status(state):
    """Set RGB LED based on state: green=secure, yellow=alert, red=alarm"""
    if state == 'secure':
        green_led.on(); red_led.off(); blue_led.off()
    elif state == 'alert':
        green_led.on(); red_led.on(); blue_led.off()  # Yellow
    elif state == 'alarm':
        green_led.off(); red_led.on(); blue_led.off()

def sound_alarm(pulses=3):
    """Sound the buzzer in short pulses."""
    for _ in range(pulses):
        buzzer.on()
        time.sleep(0.1)
        buzzer.off()
        time.sleep(0.1)

def log_event(event_type, x, y, z, mag):
    """Log tampering events with full vector data."""
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    with open('guardian.log', 'a') as f:
        f.write(f"[{timestamp}] {event_type} — X:{x:.3f}G Y:{y:.3f}G Z:{z:.3f}G Mag:{mag:.3f}G\\n")

# ============================================
# VIBRATION CALLBACK
# ============================================

last_vibration_time = -VIBRATION_COOLDOWN
vibration_event = Event()
vibration_sensor.when_pressed = vibration_event.set

# ============================================
# CALIBRATION
# ============================================

def calibrate():
    """Calibrate the baseline orientation."""
    global baseline_x, baseline_y, baseline_z
    
    print("📐 Calibrating orientation...")
    print("   Keep the protected object completely still...")
    
    samples_x, samples_y, samples_z = [], [], []
    for i in range(20):
        x, y, z = read_accel()
        samples_x.append(x)
        samples_y.append(y)
        samples_z.append(z)
        time.sleep(0.05)
    
    baseline_x = sum(samples_x) / len(samples_x)
    baseline_y = sum(samples_y) / len(samples_y)
    baseline_z = sum(samples_z) / len(samples_z)
    
    print(f"   Baseline: X={baseline_x:.3f}G Y={baseline_y:.3f}G Z={baseline_z:.3f}G")
    return True

# ============================================
# MAIN MONITOR LOOP
# ============================================

print("🔐 Silent Guardian — Vibration & Impact Monitor")
print("=" * 50)

init_adxl345()
calibrate()

print(f"\\n   Tilt threshold:   ±{TILT_THRESHOLD}G deviation")
print(f"   Impact threshold: {IMPACT_THRESHOLD}G total")
print("\\n🛡️  ARMED — Press Ctrl+C to disarm.\\n")

set_status('secure')

try:
    while True:
        x, y, z = read_accel()
        mag = magnitude(x, y, z)
        
        # Deviation of each axis from the calibrated baseline
        dx = abs(x - baseline_x)
        dy = abs(y - baseline_y)
        dz = abs(z - baseline_z)

        # Handle the GPIO callback request here so I2C is read by one thread.
        vibration = vibration_event.is_set()
        vibration_event.clear()
        if vibration and time.monotonic() - last_vibration_time >= VIBRATION_COOLDOWN:
            last_vibration_time = time.monotonic()
            print(f"\\n⚡ VIBRATION DETECTED! (Mag: {mag:.2f}G)")
            log_event("VIBRATION", x, y, z, mag)
            set_status('alarm')
            sound_alarm(2)

        # Check for impact FIRST: a sudden hit spikes the total magnitude,
        # but it also throws the axes off baseline — so if we tested tilt
        # first, every impact would be misreported as a tilt.
        if mag > IMPACT_THRESHOLD:
            print(f"\\n💥 IMPACT DETECTED! Magnitude: {mag:.2f}G")
            log_event("IMPACT", x, y, z, mag)
            set_status('alarm')
            sound_alarm(3)

        # Then check for a slow tilt (gravity vector shifting across axes)
        elif dx > TILT_THRESHOLD or dy > TILT_THRESHOLD or dz > TILT_THRESHOLD:
            print(f"\\n📐 TILT DETECTED! ΔX:{dx:.2f} ΔY:{dy:.2f} ΔZ:{dz:.2f}")
            log_event("TILT", x, y, z, mag)
            set_status('alert')
            sound_alarm(1)

        else:
            set_status('secure')
        
        # Live display
        print(f"   X:{x:+.2f}G Y:{y:+.2f}G Z:{z:+.2f}G | Mag:{mag:.2f}G", end="\\r")
        
        time.sleep(0.1)

except KeyboardInterrupt:
    buzzer.off()
    red_led.off()
    green_led.off()
    blue_led.off()
    print("\\n\\n🔓 Guardian disarmed.")`,
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p13-walkthrough',
          title: 'Code Walkthrough',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [
              { section: 'smbus2 for I2C', explanation: 'The ADXL345 communicates via I2C — a two-wire protocol (SDA for data, SCL for clock). We use the smbus2 library to read registers from the accelerometer. Each axis has two bytes of data (16-bit signed integer) that we combine and convert to G-force.' },
              { section: 'read_accel() — Little-Endian Conversion', explanation: 'The ADXL345 stores data in little-endian format (low byte first). We read 6 bytes, combine each pair into a 16-bit value, convert to signed, and scale to G units. At +/-2G range, each LSB represents 4 milliG.' },
              { section: 'magnitude() — Vector Math', explanation: 'The total acceleration is the square root of X² + Y² + Z². At rest, this should be ~1G (just gravity). During an impact, it spikes well above 1G. This catches jolts in ANY direction, not just up/down.' },
              { section: 'Tilt vs Impact Detection', explanation: 'TILT checks if any single axis has deviated from baseline (slow, sneaky movement). IMPACT checks if total magnitude exceeds threshold (sudden shock). These catch different attack types — a thief slowly tilting a safe vs smashing it.' },
              { section: 'Vibration Callback with Cooldown', explanation: 'The spring sensor triggers on any bump. Without cooldown, a single impact could trigger dozens of callbacks as the spring bounces. We ignore repeat triggers within 2 seconds.' }
            ],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p13-deepdive',
          title: 'Concept Deep Dive',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: {
              hardware: 'The ADXL345 is a MEMS (Micro-Electro-Mechanical System) accelerometer. Inside the chip, a tiny proof mass is suspended by silicon springs. When the chip accelerates, the mass\'s inertia causes it to lag behind, changing the capacitance between fixed and moving plates. This capacitance change is measured and converted to a digital reading. The spring vibration sensor is far simpler — a coiled metal spring inside a metal tube. Any vibration causes the spring to touch the tube wall, completing a circuit.',
              software: 'G-force is acceleration relative to freefall. 1G is Earth\'s gravity (9.8 m/s²). At rest, the accelerometer reads 1G pointing toward Earth\'s center. If you flip it upside down, Z becomes -1G. This is how phones know which way is "up" for screen rotation. Vector math (magnitude calculation) lets us measure total motion regardless of direction.',
              connection: 'This is physical security at its core: the first line of defense isn\'t a password — it\'s bolting the server to the floor. If an attacker can physically carry away your hardware, no amount of encryption matters. Industrial servers use rack mounting, cable locks, and tamper-evident seals. Our accelerometer-based alarm is the same principle: detect unauthorized physical access before data theft begins.'
            },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: []
          }
        },
        {
          id: 'p13-experiment',
          title: 'Experiment Mode',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: {
              tweak: 'Lower TILT_THRESHOLD to 0.08 and see how sensitive the system becomes. Can you move the box at ALL without triggering? Try moving it VERY slowly over 30 seconds.',
              logic: 'Add a "sustained tilt" check: only alarm if tilt is detected for 3+ consecutive readings. This filters out brief vibrations that momentarily shift the readings.',
              creative: 'Discuss physical hardening with your child: what if you bolted this sensor to a concrete floor? What if you hid the wires inside a metal conduit? What if the buzzer was replaced by a silent SMS alert? Map out a "defense in depth" strategy for protecting a fictional bank vault.'
            },
            troubleshooting: []
          }
        },
        {
          id: 'p13-troubleshooting',
          title: 'Troubleshooting',
          content: {
            overview: { description: '', concepts: [], difficulty: 5, estimatedTime: '' },
            hardwareSetup: { warnings: [], steps: [], explanation: '' },
            code: '',
            codeWalkthrough: [],
            conceptDeepDive: { hardware: '', software: '', connection: '' },
            experimentMode: { tweak: '', logic: '', creative: '' },
            troubleshooting: [
              { issue: 'i2cdetect shows no device at 0x53', solution: 'Enable I2C via raspi-config and reboot. Check SDA→GPIO2, SCL→GPIO3 wiring. Ensure VCC is 3.3V, not 5V. Some modules have an address jumper — check if it\'s set to alternate address 0x1D.' },
              { issue: 'Readings are always 0,0,0', solution: 'The ADXL345 may not be in measurement mode. Verify init_adxl345() is called before any reads. Check that REG_POWER_CTL is set to 0x08.' },
              { issue: 'Z-axis doesn\'t read ~1G at rest', solution: 'The sensor may not be level, or the scale factor is wrong. At +/-2G range, scale should be 0.004 (4mg/LSB). With full-resolution mode enabled (0x08), the scale stays about 0.004 across ranges.' },
              { issue: 'Vibration sensor triggers constantly', solution: 'The spring is too sensitive for your surface. Add foam padding under the sensor, or increase bounce_time to 0.2 or higher. Ensure the module is firmly mounted — loose wires cause false triggers.' }
            ]
          }
        }
      ],
      hardwareSetup: { warnings: [], steps: [], explanation: '' },
      code: '',
      codeWalkthrough: [],
      conceptDeepDive: { hardware: '', software: '', connection: '' },
      experimentMode: { tweak: '', logic: '', creative: '' },
      troubleshooting: []
    }
  },
  ...sensorProjects,
  ...winterStarters,
  ...winterDisplays,
  ...winterLab,
];
