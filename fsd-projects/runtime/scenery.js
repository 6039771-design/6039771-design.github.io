// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/







// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 400, width: 100, height: 300, speedX: -2 },
      { x: 150, width: 80, height: 220, speedX: -1 },
      { x: 750, width: 130, height: 380, speedX: -3 },
      { x: 1100, width: 1000, height: 670, speedX: -8 }
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 700, width: 50, height: 150, speedX: 0 },
      { x: 200, width: 40, height: 120, speedX: -2 },
      { x: 500, width: 60, height: 180, speedX: -4 },
      { x: 1050, width: 10, height: 167, speedX: -3 }
    ],
  },
};
