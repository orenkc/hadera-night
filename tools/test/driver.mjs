// Test rider: the game's own autopilot, pointed at whatever the current order needs.
export const install = p => p.evaluate(() => { window.drive = (pace = 11) => __game.pilot.drive(__game.ride, __game.shift.target, pace); });
