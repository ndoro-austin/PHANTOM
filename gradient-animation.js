// Smooth Gradient Animation using requestAnimationFrame
const gradientElements = document.querySelectorAll(
  ".content, .description-section",
);

// Define colors in HSL for smooth transitions
const colors = {
  blue: { h: 218, s: 91, l: 22 }, // #0f3a7a
  orange: { h: 20, s: 95, l: 44 }, // #e55c1f
};

let animationStartTime = Date.now();
const animationDuration = 8000; // 8 seconds

function hslToString(h, s, l) {
  return `hsl(${h}, ${s}%, ${l}%)`;
}

function interpolateColor(color1, color2, progress) {
  return {
    h: color1.h + (color2.h - color1.h) * progress,
    s: color1.s + (color2.s - color1.s) * progress,
    l: color1.l + (color2.l - color1.l) * progress,
  };
}

function getGradientColors(progress) {
  // Normalize progress to 0-1 for the full cycle
  progress = progress % 1;

  let color1, color2;

  // Cycle between blue and orange
  if (progress < 0.5) {
    // Blue to orange
    color1 = interpolateColor(colors.blue, colors.orange, progress * 2);
    color2 = interpolateColor(colors.orange, colors.blue, progress * 2);
  } else {
    // Orange to blue
    color1 = interpolateColor(colors.orange, colors.blue, (progress - 0.5) * 2);
    color2 = interpolateColor(colors.blue, colors.orange, (progress - 0.5) * 2);
  }

  return {
    color1: hslToString(color1.h, color1.s, color1.l),
    color2: hslToString(color2.h, color2.s, color2.l),
  };
}

function animate() {
  const currentTime = Date.now();
  const elapsed = currentTime - animationStartTime;
  const progress = elapsed / animationDuration;

  const { color1, color2 } = getGradientColors(progress);
  const gradient = `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;

  gradientElements.forEach((element) => {
    element.style.background = gradient;
  });

  requestAnimationFrame(animate);
}

// Start animation
animate();
