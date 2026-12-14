/** The square artboard owns all coordinates, independent of scrolling and text layout. */
export function measurePlacement({ stage }) {
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const S = Math.min(W, H) * 0.745;
  // The apex sits twice as far from the centroid as the base.
  return { W, H, S, cx: W * 0.53, cy: H * 0.48 + S / (4 * Math.sqrt(3)) };
}
