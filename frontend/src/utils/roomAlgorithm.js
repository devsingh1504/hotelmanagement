export function calculateTravelTime(room1, room2) {
  const verticalTime = Math.abs(room1.floor - room2.floor) * 2;
  const horizontalTime =
    room1.floor === room2.floor ? Math.abs(room1.position - room2.position) : 0;
  return verticalTime + horizontalTime;
}

export function selectOptimalRooms(availableRooms, numRooms) {
  if (availableRooms.length < numRooms) return null;

  // Group by floor
  const roomsByFloor = {};
  availableRooms.forEach((room) => {
    if (!roomsByFloor[room.floor]) roomsByFloor[room.floor] = [];
    roomsByFloor[room.floor].push(room);
  });

  // Priority 1: Same floor
  for (let floor in roomsByFloor) {
    const floorRooms = roomsByFloor[floor];
    if (floorRooms.length >= numRooms) {
      const sorted = floorRooms.sort((a, b) => a.position - b.position);
      let bestCombination = null;
      let minTime = Infinity;

      for (let i = 0; i <= sorted.length - numRooms; i++) {
        const combo = sorted.slice(i, i + numRooms);
        const time = combo[combo.length - 1].position - combo[0].position;
        if (time < minTime) {
          minTime = time;
          bestCombination = combo;
        }
      }
      return bestCombination;
    }
  }

  // Priority 2: Multi-floor with minimum travel time
  let bestCombination = null;
  let minTravelTime = Infinity;

  function findCombinations(rooms, n, start = 0, current = []) {
    if (current.length === n) {
      const sorted = current.sort((a, b) => {
        if (a.floor !== b.floor) return a.floor - b.floor;
        return a.position - b.position;
      });
      const totalTime = calculateTravelTime(
        sorted[0],
        sorted[sorted.length - 1]
      );
      if (totalTime < minTravelTime) {
        minTravelTime = totalTime;
        bestCombination = [...sorted];
      }
      return;
    }

    for (let i = start; i < rooms.length; i++) {
      findCombinations(rooms, n, i + 1, [...current, rooms[i]]);
    }
  }

  const searchRooms = availableRooms.slice(
    0,
    Math.min(40, availableRooms.length)
  );
  findCombinations(searchRooms, numRooms);

  return bestCombination;
}
