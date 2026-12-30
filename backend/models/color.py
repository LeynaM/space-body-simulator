PALETTE = ["#ff5c39", "#ffd21f", "#22d3ff", "#3df07c", "#c060ff"]


def blend(a: str, b: str, b_share: float) -> str:
    """Mix two #rrggbb colours, where b_share (0 to 1) is the weight of b."""
    channels = zip(bytes.fromhex(a[1:]), bytes.fromhex(b[1:]))
    return "#" + "".join(f"{round(x + (y - x) * b_share):02x}" for x, y in channels)
