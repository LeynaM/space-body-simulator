PALETTE = ["#ff5c39", "#ffd21f", "#22d3ff", "#3df07c", "#c060ff"]


def blend(a: str, b: str, b_share: float) -> str:
    channels = zip(bytes.fromhex(a[1:]), bytes.fromhex(b[1:]))
    return "#" + "".join(f"{round(x + (y - x) * b_share):02x}" for x, y in channels)
