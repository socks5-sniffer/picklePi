import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Package,
  Play,
  Terminal,
} from "lucide-react";
import type { AppTab } from "../lib/navigation";

interface SetupViewProps {
  onNavigate: (tab: AppTab) => void;
  onStartProject: () => void;
}

const ENV_SETUP_CMD = `sudo apt update
sudo apt install -y python3-full python3-venv python3-gpiozero python3-lgpio python3-spidev i2c-tools
python3 -m venv --system-site-packages ~/picklepi
source ~/picklepi/bin/activate`;

const INSTALL_ALL_CMD = `source ~/picklepi/bin/activate
python -m pip install --upgrade gpiozero adafruit-blinka adafruit-circuitpython-adxl34x adafruit-circuitpython-rgb-display pillow numpy smbus2`;

const INSTALL_GROUPS = [
  {
    id: "core",
    title: "Core GPIO (Levels 1–5, 7, 9, 16–25, 41–45)",
    note: "Ready right after Step 1. Update gpiozero inside ~/picklepi if you want the newest release.",
    command: `source ~/picklepi/bin/activate
python -m pip install --upgrade gpiozero`,
  },
  {
    id: "i2c",
    title: "I²C Accelerometer (Levels 6, 13, 27)",
    note: "Adds CircuitPython I²C drivers for the ADXL345 and smbus2 for Level 13.",
    command: `source ~/picklepi/bin/activate
python -m pip install adafruit-blinka adafruit-circuitpython-adxl34x smbus2`,
  },
  {
    id: "screens",
    title: "Tiny ST7789 TFT Screens (Levels 26–30)",
    note: "Adds SPI display drivers plus Pillow and NumPy for drawing pixels and graphs.",
    command: `source ~/picklepi/bin/activate
python -m pip install adafruit-blinka adafruit-circuitpython-rgb-display pillow numpy`,
  },
] as const;

const VERIFY_CMD = `source ~/picklepi/bin/activate
python -c "import gpiozero; print('Core GPIO ready!')"`;

const VERIFY_ALL_CMD = `source ~/picklepi/bin/activate
python -c "import gpiozero, board, busio, digitalio, adafruit_adxl34x, adafruit_rgb_display.st7789, PIL, numpy, smbus2; print('All 45 levels ready!')"`;

const RUN_SCRIPT_CMD = `source ~/picklepi/bin/activate
python3 project.py`;

const INTERFACE_ROWS = [
  {
    name: "SPI",
    levels: "Levels 8, 11–12, 14–15, 26–40",
    usedFor: "MCP3008 analog-to-digital converter and ST7789 TFT screens",
    check: "ls /dev/spidev*",
  },
  {
    name: "I²C",
    levels: "Levels 6, 13, 27",
    usedFor: "ADXL345 3-axis accelerometer",
    check: "i2cdetect -y 1",
  },
  {
    name: "1-Wire",
    levels: "Levels 10, 28",
    usedFor: "DS18B20 temperature probe on GPIO4",
    check: "ls /sys/bus/w1/devices/",
  },
] as const;

const SNAGS = [
  {
    problem: "error: externally-managed-environment when running pip",
    fix: "Raspberry Pi OS Bookworm and Trixie protect system Python from direct pip installs. Run source ~/picklepi/bin/activate first so your terminal prompt starts with (picklepi), then run python -m pip install again.",
  },
  {
    problem: "ModuleNotFoundError: No module named 'gpiozero' (or adafruit_*)",
    fix: "You are probably in a fresh terminal window where the virtual environment is not active yet. Run source ~/picklepi/bin/activate before running python3 project.py. If you use Thonny, point Run → Configure interpreter… to ~/picklepi/bin/python3.",
  },
  {
    problem: "BadPinFactory or lgpio errors on Raspberry Pi 5 or Bookworm",
    fix: "Install python3-lgpio via apt and make sure ~/picklepi was created with the --system-site-packages flag so the virtual environment can see the system GPIO driver.",
  },
  {
    problem: "SPI, I²C, or 28-* temperature device cannot be found",
    fix: "Open sudo raspi-config → Interface Options, enable the bus listed for your project, and reboot the Pi. Recheck wiring with the Pi powered off.",
  },
] as const;

interface CommandBlockProps {
  id: string;
  label: string;
  command: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}

function CommandBlock({
  id,
  label,
  command,
  copiedId,
  onCopy,
}: CommandBlockProps) {
  const captionId = useId();
  const isCopied = copiedId === id;
  return (
    <figure className="setup-cmd">
      <div className="setup-cmd-bar">
        <figcaption id={captionId}>{label}</figcaption>
        <button
          type="button"
          className="setup-copy-btn"
          onClick={() => onCopy(id, command)}
          aria-label={isCopied ? `Copied ${label}` : `Copy ${label}`}
        >
          {isCopied ? (
            <Check size={14} aria-hidden="true" />
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}
          <span>{isCopied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre role="region" aria-labelledby={captionId} tabIndex={0}>
        <code>{command}</code>
      </pre>
    </figure>
  );
}

export default function SetupView({
  onNavigate,
  onStartProject,
}: SetupViewProps) {
  const [installMode, setInstallMode] = useState<"all" | "by-group">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy(id: string, command: string) {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(id);
      setCopyStatus("Command copied to clipboard.");
      timerRef.current = setTimeout(() => {
        setCopiedId(null);
        setCopyStatus("");
      }, 2200);
    } catch {
      setCopiedId(null);
      setCopyStatus(
        "Clipboard access is unavailable. Select the command text and copy it manually.",
      );
    }
  }

  return (
    <div className="setup-view">
      <header className="home-heading">
        <div>
          <p className="eyebrow">
            <Terminal size={15} aria-hidden="true" /> BEFORE YOUR FIRST CIRCUIT
          </p>
          <h1>Pi Setup</h1>
          <p>
            Set up Python, libraries, and Raspberry Pi interfaces once so every
            project runs cleanly.
          </p>
        </div>
      </header>

      <p className="setup-lead">
        <strong>No Pi needed just to read:</strong> you can explore every lesson,
        the GPIO pinout, and the dictionary right in your browser. When you are
        ready to run code on a 40-pin Raspberry Pi running Raspberry Pi OS,
        follow the four steps below.
      </p>

      <p role="status" aria-live="polite" className="setup-status">
        {copyStatus}
      </p>

      <section className="kit-panel" aria-labelledby="setup-step-1">
        <small>STEP 01 · ONE-TIME ENVIRONMENT</small>
        <h2 id="setup-step-1">Create a reusable Python environment</h2>
        <p>
          Newer Raspberry Pi OS releases (Bookworm and Trixie) block direct{" "}
          <code>pip install</code> into system Python. Creating one virtual
          environment at <code>~/picklepi</code> with{" "}
          <code>--system-site-packages</code> keeps your packages tidy while
          letting <code>gpiozero</code> use the Pi’s hardware drivers (including{" "}
          <code>lgpio</code> on Raspberry Pi 5).
        </p>
        <CommandBlock
          id="env-setup"
          label="Create ~/picklepi virtual environment"
          command={ENV_SETUP_CMD}
          copiedId={copiedId}
          onCopy={handleCopy}
        />
        <p>
          When it is active, your terminal prompt starts with{" "}
          <code>(picklepi)</code>. Run{" "}
          <code>source ~/picklepi/bin/activate</code> whenever you open a fresh
          terminal window.
        </p>
      </section>

      <section className="kit-panel" aria-labelledby="setup-step-2">
        <small>STEP 02 · PYTHON LIBRARIES</small>
        <h2 id="setup-step-2">Install the libraries your lessons use</h2>
        <p>
          You can install everything once for all 45 levels, or install only the
          group you need right now.
        </p>
        <div
          className="stage-filters"
          role="group"
          aria-label="Choose library installation method"
        >
          <button
            type="button"
            aria-pressed={installMode === "all"}
            onClick={() => setInstallMode("all")}
          >
            All 45 levels at once
          </button>
          <button
            type="button"
            aria-pressed={installMode === "by-group"}
            onClick={() => setInstallMode("by-group")}
          >
            Install by project group
          </button>
        </div>

        {installMode === "all" ? (
          <CommandBlock
            id="install-all"
            label="Install all picklePi Python libraries"
            command={INSTALL_ALL_CMD}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
        ) : (
          <div className="setup-group-list">
            {INSTALL_GROUPS.map((group) => (
              <div key={group.id} className="setup-subgroup">
                <h3>{group.title}</h3>
                <p>{group.note}</p>
                <CommandBlock
                  id={`install-${group.id}`}
                  label={`Install libraries for ${group.title}`}
                  command={group.command}
                  copiedId={copiedId}
                  onCopy={handleCopy}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="kit-panel" aria-labelledby="setup-step-3">
        <small>STEP 03 · HARDWARE INTERFACES</small>
        <h2 id="setup-step-3">Turn on SPI, I²C, or 1-Wire when needed</h2>
        <p>
          Levels 1–5, 7, 9, 16–25, and 41–45 work with plain GPIO right away.
          For analog chips, accelerometers, tiny screens, or 1-Wire temperature
          probes, open <code>sudo raspi-config</code> →{" "}
          <strong>Interface Options</strong>, enable the bus below, and reboot
          the Pi.
        </p>
        <div className="setup-table-wrap">
          <table className="setup-table">
            <caption>Raspberry Pi hardware interfaces by lesson level</caption>
            <thead>
              <tr>
                <th scope="col">Interface</th>
                <th scope="col">Used in</th>
                <th scope="col">Hardware</th>
                <th scope="col">Quick check</th>
              </tr>
            </thead>
            <tbody>
              {INTERFACE_ROWS.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.levels}</td>
                  <td>{row.usedFor}</td>
                  <td>
                    <code>{row.check}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="kit-panel" aria-labelledby="setup-step-4">
        <small>STEP 04 · VERIFY &amp; RUN</small>
        <h2 id="setup-step-4">Test your setup and run a script</h2>
        <p>
          Run a quick import test before wiring your first circuit. If it prints
          the ready message with no errors, you are good to go.
        </p>
        <div className="winter-grid">
          <CommandBlock
            id="verify-core"
            label="Quick check (Core GPIO)"
            command={VERIFY_CMD}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
          <CommandBlock
            id="verify-all"
            label="Full check (All 45 levels)"
            command={VERIFY_ALL_CMD}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
        </div>
        <div className="winter-grid">
          <div className="setup-subgroup">
            <h3>Running from the terminal</h3>
            <p>
              Copy a lesson’s code into a file such as <code>project.py</code>,
              activate your environment, and run it. Press <code>Ctrl+C</code>{" "}
              at any time to stop cleanly.
            </p>
            <CommandBlock
              id="run-script"
              label="Run a saved lesson script"
              command={RUN_SCRIPT_CMD}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </div>
          <div className="setup-subgroup">
            <h3>Prefer Thonny on the Pi desktop?</h3>
            <p>
              Open <strong>Run → Configure interpreter…</strong> in Thonny, pick{" "}
              <strong>Local Python 3</strong>, and browse to{" "}
              <code>~/picklepi/bin/python3</code>. Once set, Thonny uses the
              exact same libraries you installed above.
            </p>
          </div>
        </div>
      </section>

      <section className="kit-panel" aria-labelledby="setup-snags">
        <small>TROUBLESHOOTING</small>
        <h2 id="setup-snags">Common setup snags</h2>
        <p>Open any message below to see the quickest fix.</p>
        <div className="setup-snags">
          {SNAGS.map((item) => (
            <details key={item.problem}>
              <summary>{item.problem}</summary>
              <p>{item.fix}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="kit-panel setup-next" aria-labelledby="setup-ready">
        <div>
          <small>READY TO BUILD</small>
          <h2 id="setup-ready">Next stops in your workshop</h2>
          <p>
            Jump straight into Level 1, check the 40-pin header diagram, or open
            the Expansion pack for the Parts box and ESP32 MicroPython setup.
          </p>
        </div>
        <div className="setup-actions">
          <button
            type="button"
            className="button-primary"
            onClick={onStartProject}
          >
            <Play size={16} aria-hidden="true" />
            Start Level 1
          </button>
          <button
            type="button"
            className="button-secondary"
            onClick={() => onNavigate("pinout")}
          >
            <Cpu size={16} aria-hidden="true" />
            GPIO Pinout
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="button-secondary"
            onClick={() => onNavigate("expansion")}
          >
            <Package size={16} aria-hidden="true" />
            Expansion pack &amp; ESP32
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
