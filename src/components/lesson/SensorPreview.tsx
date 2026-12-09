import { useState } from "react";

export default function SensorPreview({ thermometer }: { thermometer: boolean }) {
  const [resistance, setResistance] = useState(thermometer ? 10 : 25);
  const fraction = 10 / (10 + resistance);
  const temperature = 1 / (1 / 298.15 + Math.log(resistance / 10) / 3950) - 273.15;
  const reading = thermometer
    ? temperature.toFixed(1) + " °C"
    : fraction >= 0.5 ? "Pressed" : "Released";

  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-800 p-5 sm:p-8">
      <h2 className="text-xl font-bold text-slate-100">Try the sensor</h2>
      <p className="mt-2 text-slate-300">
        {thermometer ? "Warming the bead lowers its resistance." : "Pressing the pad lowers its resistance."}
        {" "}Slide left to simulate that change in a 3.3 V circuit with a 10 kΩ fixed resistor.
      </p>
      <div className="mt-5 grid gap-6 sm:grid-cols-2 items-center">
        <label className="font-semibold text-slate-200">
          Sensor resistance · {resistance} kΩ
          <input className="mt-3 block w-full accent-emerald-500" type="range"
            min="1" max="50" step="0.5" value={resistance}
            aria-label="Simulated sensor resistance" aria-valuetext={resistance + " kilohms"}
            onChange={(event) => setResistance(Number(event.target.value))} />
        </label>
        <div className="rounded-xl bg-slate-900 p-4">
          <p className="text-sm text-slate-400">Simulated output</p>
          <output className="text-2xl font-bold text-emerald-400">{reading}</output>
          <p className="mt-1 text-sm text-slate-300">CH0 · {(3.3 * fraction).toFixed(2)} V · {fraction.toFixed(3)} of full scale</p>
        </div>
      </div>
    </section>
  );
}
