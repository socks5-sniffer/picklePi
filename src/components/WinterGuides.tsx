const options = [
  ["APDS9960", "Wave to turn the page", "Pair a gesture breakout with one TFT. Draw a four-page comic and swipe left or right to change scenes. Use the yellow button to return home.", "adafruit-apds9960-breakout"],
  ["AMG8833", "Where did the hand go?", "Map the 8 × 8 thermal array to 30-pixel squares on the TFT. Warm a piece of cardboard briefly with your palm and see how long the shape lasts. Try a second material.", "adafruit-amg8833-8x8-thermal-camera-sensor"],
  ["MPR121", "Foil orchestra", "Give each of twelve foil keys a note or color. Show the last four touches on the TFT, then challenge your partner to play them back. Keep foil clear of the electronics.", "adafruit-mpr121-12-key-capacitive-touch-sensor-breakout-tutorial"],
  ["BME280", "Window weather journal", "Add air pressure to temperature and humidity. Use the encoder to choose a trace on the first screen and sketch tomorrow’s prediction on the second. Compare it with the next day’s readings.", "adafruit-bme280-humidity-barometric-pressure-temperature-sensor-breakout"],
  ["TCS34725", "Paint thief", "Read a block with the color sensor under steady light. Show the measured swatch on one TFT and the nearest color from a palette on the other. Sort ten blocks and count the matches.", "adafruit-color-sensors"],
];

export function BuyGuide() {
  return (
    <div className="winter-guide">
      <section className="kit-panel">
        <h2>Check the parts drawer first</h2>
        <p>All guided builds assume a 40-pin Raspberry Pi, power supply, breadboard and jumpers. Check each lesson for extras. The photo index covers modules only.</p>
        <p><strong>One MCP3008 DIP-16</strong> unlocks ten new analog lessons on the Pi. Reuse the one from the original sensor lab if you have it. <a href="https://learn.adafruit.com/raspberry-pi-analog-to-digital-converters/mcp3008">Check the SPI connections</a>.</p>
        <p>For lights, check for six 680 Ω resistors. For the HC-SR04 echo divider, find one 330 Ω and one 470 Ω resistor. Check for a 4.7 kΩ pull-up if the DS18B20 board lacks one.</p>
      </section>
      <h2>One new sensor per idea</h2>
      <p>These are optional design ideas. Pick one 3.3 V logic-compatible breakout with headers. Confirm the exact board and driver before buying. Start with the APDS9960 for a hands-free twist on the postcard.</p>
      <div className="winter-grid">
        {options.map(([part, name, idea, guide]) => (
          <section key={part} className="kit-panel">
            <small>1 × {part} · I²C</small>
            <h3>{name}</h3><p>{idea}</p>
            <a href={"https://learn.adafruit.com/" + guide + "/overview"}>{part} guide ↗</a>
          </section>
        ))}
      </div>
    </div>
  );
}

const freeze = `from machine import Pin
from time import ticks_ms, ticks_diff, sleep_ms

gpio = None  # Replace None with your verified GPIO number
if gpio is None:
    raise ValueError("Choose a free input GPIO first")
key = Pin(gpio, Pin.IN, Pin.PULL_UP)
rest = key.value()
print("Hold for five seconds, then release")
while True:
    while key.value() == rest:
        sleep_ms(10)
    start = ticks_ms()
    sleep_ms(50)
    while key.value() != rest:
        sleep_ms(10)
    elapsed = ticks_diff(ticks_ms(), start)
    print("Held", elapsed, "ms. Missed by", abs(elapsed - 5000), "ms")
    sleep_ms(150)`;

export function EspGuide() {
  return (
    <div className="winter-guide">
      <section className="kit-panel">
        <h2>One setup, many games</h2>
        <p>The kit profile covers two ESP32-C3 Super Minis and three longer ESP32-S3 boards. Try a C3 for a button game. Save an S3 with enough free pins for the dual display. The Pi lessons use Linux libraries. Look under each parts list for what to change.</p>
        <ol className="list-decimal pl-5 space-y-3">
          <li>Unplug the modules. Connect one board by USB data cable. Check its board name, revision, flash size and memory markings. Match its pin diagram before picking any GPIO. Keep USB, boot and memory pins free.</li>
          <li>Open the serial console in Thonny or run <code>mpremote repl</code>. If the banner says MicroPython and you see <code>&gt;&gt;&gt;</code>, try <code>print("Hello, picklePi!")</code>. You can skip flashing. A silent console can also mean a cable, port or driver issue.</li>
          <li>For a board without MicroPython, an adult should back up anything worth keeping first. Installing firmware can erase the entire board. Follow the matching <a href="https://micropython.org/download/ESP32_GENERIC_C3/">C3</a> or <a href="https://micropython.org/download/ESP32_GENERIC_S3/">S3</a> instructions after confirming compatibility. The generic C3 build requires revision 3 or later and at least 4 MiB flash. Check the S3 for octal PSRAM before choosing a build. Board length alone cannot tell us.</li>
          <li>With MicroPython installed, run new scripts from your computer over USB. In Thonny choose the board’s MicroPython interpreter, then run the local file. Or install mpremote on the computer with <code>python -m pip install mpremote</code> and use <code>mpremote run freeze.py</code> for a RAM-only run. Close other serial consoles first.</li>
        </ol>
        <p><a href="https://docs.micropython.org/en/latest/reference/mpremote.html">mpremote guide</a> · <a href="https://docs.micropython.org/en/latest/esp32/quickref.html">ESP32 pins, ADC and SPI</a></p>
      </section>
      <section className="kit-panel">
        <small>MICROPYTHON · C3 OR S3 · MOD-038</small>
        <h2>The Five-Second Freeze</h2>
        <p>Power off. Confirm the yellow module supports 3.3 V. Connect its VCC to 3V3, GND to GND and S to a verified free digital input. Reconnect USB and leave the button released. Save this file on your computer as freeze.py. Replace None with your GPIO number, run the file and play. Ctrl+C stops it.</p>
        <pre className="overflow-auto rounded-lg p-4 bg-slate-950 text-sm"><code>{freeze}</code></pre>
        <p>For a standalone build, back up any existing main.py first. Save the script to the board as main.py. Add a display or indicator if you want to see the result away from the computer.</p>
      </section>
    </div>
  );
}
