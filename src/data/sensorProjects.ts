import type { Project } from "../types";

export const spiSteps = [
  "With the Pi shut down and unplugged, place the MCP3008 DIP chip across the breadboard gap. The dot marks pin 1. Count counterclockwise from above.",
  "Connect Pi physical pin 1 (3.3 V) to the positive rail and pin 6 (GND) to ground. Connect MCP3008 pins 15 and 16 to positive, and pins 9 and 14 to ground.",
  "Connect MCP3008 CLK (13), DOUT (12), DIN (11) and CS (10) to Pi physical pins 23, 21, 19 and 24 respectively.",
];
const runStep = "Power up, enable SPI in raspi-config and reboot if prompted. Save the script as sensor.py on the Pi and run python3 sensor.py in your gpiozero environment. Press Ctrl+C to stop.";
const warnings = ["Use a 3.3 V rail for this divider and the MCP3008. Disconnect power before moving wires."];

export const sensorProjects: Project[] = [
  {
    id: "p14-pressure-pad", sensorPreview: "pressure", level: 14, levelName: "Resistive force sensing",
    title: "Pressure Pad", badgeEarned: "Touch Designer",
    skillsLearned: ["Force-sensitive resistor (FSR)", "Voltage divider", "Threshold calibration"],
    content: {
      overview: { description: "Turn a finger press into a signal. Build a pressure pad, measure a gentle squeeze, and choose how firmly someone has to press to trigger it.", concepts: ["Variable resistance", "Analog threshold"], difficulty: 3, estimatedTime: "25 mins" },
      hardwareSetup: { warnings, steps: [...spiSteps, "Connect one leg of a two-terminal force-sensitive resistor to positive. Connect its other leg to CH0 (MCP3008 pin 1). Add a 10 kΩ resistor from CH0 to ground.", runStep], explanation: "Pressing the pad lowers its resistance. More of the supply voltage appears across the fixed resistor, raising the CH0 reading." },
      code: `from gpiozero import MCP3008
from time import sleep

threshold = 0.50
with MCP3008(channel=0) as pad:
    while True:
        reading = pad.value
        state = "Pressed" if reading >= threshold else "Released"
        print(f"{reading:.3f}  {state}")
        sleep(0.2)`,
      codeWalkthrough: [{section: "Find your trigger point", explanation: "Record the reading with your hand off the pad, then again at a comfortable press. Set threshold halfway between the two readings and rerun the script."}],
      conceptDeepDive: { hardware: "The pad and fixed resistor form a voltage divider. When both are 10 kΩ, CH0 sees half the supply voltage.", software: "gpiozero scales the ADC result from 0 to 1. A threshold turns that continuous signal into a decision.", connection: "This is a relative measurement. Pad size and contact area affect how high the reading goes." },
      experimentMode: { tweak: "Lower the threshold and repeat the same gentle press.", logic: "Count presses by detecting the transition from Released to Pressed.", creative: "Use the pad as a silent game button. Record which threshold feels most reliable." },
      troubleshooting: [{issue: "The number changes but the pad never triggers", solution: "Observe the highest comfortable press reading. Pick a threshold below it and above the resting value."}, {issue: "The value stays at zero", solution: "Check that the pad bridges the positive rail and CH0 and that the resistor connects CH0 to ground."}],
    },
  },
  {
    id: "p15-thermistor", sensorPreview: "thermistor", level: 15, levelName: "Analog temperature measurement",
    title: "Pocket Thermometer", badgeEarned: "Temperature Tracker",
    skillsLearned: ["NTC thermistor", "Beta equation", "ADC range checks"],
    content: {
      overview: { description: "Watch a bead thermistor warm between your fingers. Turn its changing resistance into a temperature in degrees Celsius.", concepts: ["Negative temperature coefficient", "Resistance curve"], difficulty: 4, estimatedTime: "30 mins" },
      hardwareSetup: { warnings, steps: [...spiSteps, "Use a two-lead 10 kΩ NTC thermistor rated at 25 °C with beta 3950 K. Connect one lead to positive and the other to CH0 (MCP3008 pin 1). Add a 10 kΩ fixed resistor from CH0 to ground.", runStep, "Let the bead settle in room air. Hold the insulated bead between two fingers, then release it and watch the reading return."], explanation: "Warming this thermistor lowers its resistance and raises CH0 voltage. At 25 °C the two resistances match and the signal sits near half scale." },
      code: `from math import log
from time import sleep
from gpiozero import MCP3008

with MCP3008(channel=0) as channel:
    while True:
        fraction = channel.value
        if 0 < fraction < 1:
            ohms = 10000 * (1 / fraction - 1)
            inverse_kelvin = 1 / 298.15 + log(ohms / 10000) / 3950
            celsius = 1 / inverse_kelvin - 273.15
            print(f"{celsius:.1f} °C")
        else:
            print("Check divider wiring")
        sleep(0.5)`,
      codeWalkthrough: [{ section: "Recover the resistance", explanation: "The fixed resistor is the lower half of the divider. Divide the supply voltage by the measured voltage, subtract one, and multiply by the fixed resistance." }, {section: "Convert to Celsius", explanation: "The beta equation uses the resistance at 25 °C as its reference. It returns an absolute temperature in kelvin. Subtract 273.15 for Celsius."}],
      conceptDeepDive: { hardware: "An NTC bead conducts more readily as it warms.", software: "The range check keeps a disconnected or shorted divider from reaching division by zero or log(0).", connection: "The curve depends on the bead. Check the nominal resistance and beta value printed in its datasheet." },
      experimentMode: { tweak: "Record room temperature before touching the bead.", logic: "Save the highest temperature observed during a ten-second hold.", creative: "Time how long the bead takes to return within one degree of its starting value." },
      troubleshooting: [{issue: "Temperature falls when I warm the bead", solution: "Power down and check the divider orientation. The thermistor goes to positive and the fixed resistor goes to ground."}, {issue: "Room temperature looks far off", solution: "Check the fixed resistor value and match the thermistor rating to 10 kΩ at 25 °C and beta 3950 K."}],
    },
  },
];
