// Mayra Wang

function handleTimer() {
  allStones.advance(iceSurface.getShootingArea())
  for (let stone1 of allStones.getCollection()) {
    for (let stone2 of allStones.getCollection()) {
      //check for possible collisions
      if ((stone1 !== stone2) && stone1.isTouching(stone2) && (stone1.isStoneMoving() || stone2.isStoneMoving())) {
        setOfCollisions.addCollision(new Collision(stone1, stone2));
      }
    }
  }

  setOfCollisions.removeOldCollisions()

  if(allStones.isAllStonesStopped()){
    if(!shootingQueue.isEmpty()) {
      whosTurnIsIt = shootingQueue.front().getColour();
    }
    score = iceSurface.getCurrentScore(allStones)
    enableShooting = true

    // if stone was just shot
    if (justShot) {
      let index = allStones.getIndex(stoneBeingShot);
      // debug
      console.log('allStones.stopped/doneShooting(emitted) stoneBeingShot: ' + stoneBeingShot)
      console.log("allStones.stopped/doneShooting(emitted) index of stoneBeingShot: " + index);
      console.log('allStones.stopped/doneShooting(emitted) ALL STONES: ' + allStones);

      if (shootingQueue.isEmpty()) {  // next round
        console.log('next round!')
        socket.emit('roundDone', JSON.stringify(score));
      } else {
        if (stoneBeingShot != null) {
          // emit the stone object and its index in allStones
          socket.emit('updateStone', JSON.stringify({
            stone: {
              x: stoneBeingShot.x,
              y: stoneBeingShot.y,
              radius: stoneBeingShot.radius,
              colour: stoneBeingShot.colour,
              velocityX: stoneBeingShot.velocityX,
              velocityY: stoneBeingShot.velocityY,
              isMoving: stoneBeingShot.isMoving
            },
            i: index
          }));

          socket.emit('updateStones', JSON.stringify({
            s1: {
              x: allStones.elementAt(0).x,
              y: allStones.elementAt(0).y,
              radius: allStones.elementAt(0).radius,
              colour: allStones.elementAt(0).colour,
              velocityX: allStones.elementAt(0).velocityX,
              velocityY: allStones.elementAt(0).velocityY,
              isMoving: allStones.elementAt(0).isMoving
            },
            s2: {
              x: allStones.elementAt(1).x,
              y: allStones.elementAt(1).y,
              radius: allStones.elementAt(1).radius,
              colour: allStones.elementAt(1).colour,
              velocityX: allStones.elementAt(1).velocityX,
              velocityY: allStones.elementAt(1).velocityY,
              isMoving: allStones.elementAt(1).isMoving
            },
            s3: {
              x: allStones.elementAt(2).x,
              y: allStones.elementAt(2).y,
              radius: allStones.elementAt(2).radius,
              colour: allStones.elementAt(2).colour,
              velocityX: allStones.elementAt(2).velocityX,
              velocityY: allStones.elementAt(2).velocityY,
              isMoving: allStones.elementAt(2).isMoving
            },
            s4: {
              x: allStones.elementAt(3).x,
              y: allStones.elementAt(3).y,
              radius: allStones.elementAt(3).radius,
              colour: allStones.elementAt(3).colour,
              velocityX: allStones.elementAt(3).velocityX,
              velocityY: allStones.elementAt(3).velocityY,
              isMoving: allStones.elementAt(3).isMoving
            },
            s5: {
              x: allStones.elementAt(4).x,
              y: allStones.elementAt(4).y,
              radius: allStones.elementAt(4).radius,
              colour: allStones.elementAt(4).colour,
              velocityX: allStones.elementAt(4).velocityX,
              velocityY: allStones.elementAt(4).velocityY,
              isMoving: allStones.elementAt(4).isMoving
            },
            s6: {
              x: allStones.elementAt(5).x,
              y: allStones.elementAt(5).y,
              radius: allStones.elementAt(5).radius,
              colour: allStones.elementAt(5).colour,
              velocityX: allStones.elementAt(5).velocityX,
              velocityY: allStones.elementAt(5).velocityY,
              isMoving: allStones.elementAt(5).isMoving
            },
            s7: {
              x: allStones.elementAt(6).x,
              y: allStones.elementAt(6).y,
              radius: allStones.elementAt(6).radius,
              colour: allStones.elementAt(6).colour,
              velocityX: allStones.elementAt(6).velocityX,
              velocityY: allStones.elementAt(6).velocityY,
              isMoving: allStones.elementAt(6).isMoving
            },
            s8: {
              x: allStones.elementAt(7).x,
              y: allStones.elementAt(7).y,
              radius: allStones.elementAt(7).radius,
              colour: allStones.elementAt(7).colour,
              velocityX: allStones.elementAt(7).velocityX,
              velocityY: allStones.elementAt(7).velocityY,
              isMoving: allStones.elementAt(7).isMoving
            }
          }));

          socket.emit('nextTurn', JSON.stringify(whosTurnIsIt));
          socket.emit('scoreChanged', JSON.stringify(score));
        }
      }
    }
    justShot = false;
  }

  drawCanvas()
}

