# PicklePi expansion pack

Start in **Expansion pack → Build nights**. The six groups give you five choices apiece. They work in any order. One person can trace the wires while the other checks the printed labels. Swap jobs before the first experiment.

| Tonight | Pull out | How to play |
| --- | --- | --- |
| 16 · The Five-Second Freeze | Yellow button MOD-038 | Hold the button with eyes closed. Take three turns each. Closest release to five seconds wins. |
| 23 · Pour a Cup of Starlight | MOD-004 and MOD-005, two 680 Ω resistors, dry paper cups and tape | Tip one cup so the glow appears to pour into the other. Try to split the light evenly. |
| 26 · Snow Cabin Postcard | One TFT and MOD-038 | Switch the sky between day and night. Take turns adding stars or moving the moon. Test each screen separately. |
| 30 · Two-Screen Tile Team | Both TFTs, encoder MOD-034, yellow button and cardboard | Put a wall between the screens. One person describes a secret pattern and the other turns and clicks to draw it. Swap roles after a match. |
| 35 · Mirror Mitts | Both joysticks MOD-039 and MOD-040, MCP3008 | Point the sticks in matching directions. Hold for a second and return to center to rack up snowflakes. |
| 43 · Sled Run Stopwatch | MOD-014, MOD-036, cardboard ramp and a toy sled | Send a paper flag through the starting slot. Keep the reflective finish panel the same while testing different runners. |

## Find a part

**Parts box** matches the supplied grid from R1C1 to R8C5. Search by position, module number, markings or name. Select a photo for the notes and project list. The 35 **Remix cards** cover every module. They are open design challenges with a success test. The 30 guided expansion projects include complete Raspberry Pi scripts, wiring steps, experiments, troubleshooting and ESP32 notes.

## Check the drawer before shopping

The lessons assume a powered 40-pin Raspberry Pi running Raspberry Pi OS with Python and gpiozero, a breadboard and jumpers. Each lesson lists its other supplies. Check these first.

- One [MCP3008 DIP-16](https://learn.adafruit.com/raspberry-pi-analog-to-digital-converters/mcp3008) covers all ten analog builds at levels 31–40. Reuse one from the original lessons if available.
- Six 680 Ω resistors cover the largest expansion LED circuit. Check for a 4.7 kΩ pull-up if the DS18B20 module lacks one. The [HC-SR04 echo divider](https://gpiozero.readthedocs.io/en/stable/api_input.html#distancesensor-hc-sr04) in levels 44 and 45 uses a 330 Ω and a 470 Ω resistor.
- For ESP32 experiments, use a USB data cable. Start with one board until you have identified its exact variant.

## Optional one-sensor wish list

Choose a breakout with 3.3 V logic compatibility, headers and a documented driver for your board. Each row stands alone.

| One add-on | Pair with | Build idea |
| --- | --- | --- |
| [APDS9960 gesture sensor](https://learn.adafruit.com/adafruit-apds9960-breakout/overview) | TFT and yellow button | Turn pages of a homemade comic by waving and press to go home. |
| [AMG8833 thermal array](https://learn.adafruit.com/adafruit-amg8833-8x8-thermal-camera-sensor/overview) | TFT | Fill the screen with an 8 × 8 heat map. Time how long a warm palm print lasts on cardboard. |
| [MPR121 touch breakout](https://learn.adafruit.com/adafruit-mpr121-12-key-capacitive-touch-sensor-breakout-tutorial/overview) | TFT and foil | Build twelve touch keys. Repeat an on-screen sequence from memory. |
| [BME280 weather sensor](https://learn.adafruit.com/adafruit-bme280-humidity-barometric-pressure-temperature-sensor-breakout/overview) | Encoder and TFTs | Scroll through air pressure, humidity and temperature while tracking your own forecast. |
| [TCS34725 color sensor](https://learn.adafruit.com/adafruit-color-sensors/overview) | Both TFTs | Compare a scanned block with its closest palette match. |

## Screens and board setup

The photographed MRD panels say **1.54-inch IPS, 240 × 240, ST7789, SPI**. SCL is SPI clock and SDA is data to the screen. Check the seller’s power and BLK backlight specifications before wiring. Begin with one screen in lesson 26 and verify it before connecting a second. See the [ST7789 Python guide](https://learn.adafruit.com/adafruit-1-3-and-1-54-240x240-wide-angle-tft-lcd-displays/python-usage).

The Pi scripts run under Raspberry Pi OS. For MicroPython, open **Expansion pack → ESP32** for a separate Five-Second Freeze example. If a MicroPython prompt already works, skip installation. Otherwise back up the board and check the exact [C3](https://micropython.org/download/ESP32_GENERIC_C3/) or [S3](https://micropython.org/download/ESP32_GENERIC_S3/) build before flashing. Read the S3 shield and board markings first, including the complete memory suffix. Once set up, use [mpremote run freeze.py](https://docs.micropython.org/en/latest/reference/mpremote.html) to run a local file in RAM. Replace the GPIO placeholder with a verified free pin for your specific board first.

## Workbench checks

Power off before changing wires. An adult should check pin labels, 3.3 V signal limits, resistors, drivers and any needed level conversion before powering up. Keep the probable MQ boards, laser and relay disconnected for the expansion activities. The buzzer pair still needs identification. Use only verified boards and work with the real module specifications. The scripts have been exercised with simulated hardware. Test each circuit in stages.
