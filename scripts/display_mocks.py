"""Exercise the ST7789 lesson scripts without a GPIO header or screen."""
from pathlib import Path
import sys
from types import ModuleType, SimpleNamespace
from unittest.mock import Mock

from gpiozero import Device

# A worker process executes just one lesson in a temporary directory.
frames: dict[int, list] = {}
probe = Path("28-display") / "w1_slave"


def install(name: str, snippet: str) -> str:
    board = sys.modules.setdefault("board", ModuleType("board"))
    bus = object()
    board.SPI = lambda: bus
    for pin in (5, 6, 12, 23, 24, 25):
        setattr(board, f"D{pin}", pin)

    class Panel:
        def __init__(self, spi, *, cs, dc, rst, width, height, y_offset, rotation):
            assert spi is bus and (width, height) == (240, 240)
            assert (dc, rst) == {5: (25, 24), 6: (23, 12)}[cs]
            assert cs not in frames, "Each panel needs its own chip select"
            self.cs = cs
            frames[cs] = []

        def image(self, frame):
            assert frame.size == (240, 240) and frame.mode == "RGB"
            frames[self.cs].append(frame)
            if len(frames[self.cs]) == 1:
                if name.startswith("p26-"):
                    Device.pin_factory.pin(16).drive_low()
                if name.startswith("p29-") or self.cs == 6:
                    Device.pin_factory.pin(22).drive_low()
                if name.startswith("p28-"):
                    probe.write_text("crc=00 NO\nt=22000\n", encoding="ascii")

    # CI only needs gpiozero. Use Pillow itself when installed.
    try:
        import PIL.Image
        import PIL.ImageDraw
    except ImportError:
        def image(mode, size, color):
            return SimpleNamespace(mode=mode, size=size, color=color,
                                   pen=Mock(spec=["ellipse", "rectangle", "polygon", "line", "text"]))
        sys.modules["PIL"] = SimpleNamespace(Image=SimpleNamespace(new=image),
                                             ImageDraw=SimpleNamespace(Draw=lambda frame: frame.pen))

    sys.modules["digitalio"] = SimpleNamespace(DigitalInOut=lambda pin: pin)
    sys.modules["adafruit_rgb_display"] = SimpleNamespace(st7789=SimpleNamespace(ST7789=Panel))
    if name.startswith("p28-"):
        probe.parent.mkdir()
        probe.write_text("crc=00 YES\nt=22000\n", encoding="ascii")
        snippet = snippet.replace("/sys/bus/w1/devices/28-*/w1_slave", "28-*/w1_slave")
    return snippet


def verify(name: str) -> None:
    level = int(name.split("-")[0][1:])
    counts = {cs: len(images) for cs, images in frames.items()}
    # A held button must change the scene or mark one tile only once.
    assert counts == {26: {5: 2}, 27: {5: 4}, 28: {5: 4},
                      29: {5: 2}, 30: {5: 1, 6: 2}}[level], counts
    if level == 28 and hasattr(frames[5][0], "pen"):
        labels = [frame.pen.text.call_args_list[0].args[1] for frame in frames[5]]
        assert labels[0].endswith("22.0 C") and labels[1].endswith("Check probe")

