// Mayra Wang

function getCanvasMouseLocation(e) {
  //provide the mouse location relative to the upper left corner
  //of the canvas

  /*
  This code took some trial and error. If someone wants to write a
  nice tutorial on how mouse-locations work that would be great.
  */
  let rect = canvas.getBoundingClientRect()

  //account for amount the document scroll bars might be scrolled

  //get the scroll offset
  const element = document.getElementsByTagName("html")[0]
  let scrollOffsetX = element.scrollLeft
  let scrollOffsetY = element.scrollTop

  let canX = e.pageX - rect.left - scrollOffsetX
  let canY = e.pageY - rect.top - scrollOffsetY

  return {
    x: canX,
    y: canY
  }
}

function handleMouseDown(e) {
  if(enableShooting === false) return //cannot shoot when stones are in motion
  if(!isClientFor(whosTurnIsIt)) return //only allow controlling client

  let canvasMouseLoc = getCanvasMouseLocation(e)
  let canvasX = canvasMouseLoc.x
  let canvasY = canvasMouseLoc.y

  stoneBeingShot =allStones.stoneAtLocation(canvasX, canvasY)

  if(stoneBeingShot === null){
    if(iceSurface.isInShootingCrosshairArea(canvasMouseLoc)){
      if(shootingQueue.isEmpty()) {
        stageStones();
      }
      stoneBeingShot = shootingQueue.front()

      stoneBeingShot.setLocation(canvasMouseLoc)
      console.log('mouse DOWN: shootingQueue.front()/STONEBEINGSHOT: ' + stoneBeingShot)
      //we clicked near the shooting crosshair

      let index = allStones.getIndex(stoneBeingShot);

      // debug
      console.log("mousedown(emitted) index of stoneBeingShot: " + index);

      socket.emit('stoneReadyToShoot', JSON.stringify({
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
    }
  }

  if (stoneBeingShot != null) {
    shootingCue = new Cue(canvasX, canvasY)
    document.getElementById('canvas1').addEventListener('mousemove', handleMouseMove)
    document.getElementById('canvas1').addEventListener('mouseup', handleMouseUp)
  }

  // Stop propagation of the event and stop any default browser action
  e.stopPropagation()
  e.preventDefault()

  drawCanvas()
}

function handleMouseMove(e) {
  let canvasMouseLoc = getCanvasMouseLocation(e)
  let canvasX = canvasMouseLoc.x
  let canvasY = canvasMouseLoc.y

  if (shootingCue != null) {
    shootingCue.setCueEnd(canvasX, canvasY)
    
    socket.emit('mouseMove', JSON.stringify({
      tipX: shootingCue.cueTipX,
      tipY: shootingCue.cueTipY,
      endX: shootingCue.cueEndX,
      endY: shootingCue.cueEndY
    }));
  }

  e.stopPropagation()
  drawCanvas()
}

function handleMouseUp(e) {
  e.stopPropagation()
  if (shootingCue != null) {
    let cueVelocity = shootingCue.getVelocity()
    if (stoneBeingShot != null) {
      stoneBeingShot.addVelocity(cueVelocity);
      
      let index = allStones.getIndex(stoneBeingShot);

      // debug
      console.log('mouseUp(emitted) stoneBeingShot: ' + stoneBeingShot)
      console.log("mouseUp(emitted) index of stoneBeingShot: " + index);

      socket.emit('shoot', JSON.stringify({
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
    }
    shootingCue = null
    shootingQueue.dequeue()
    enableShooting = false //disable shooting until shot stone stops
    justShot = true;
  }

  //remove mouse move and mouse up handlers but leave mouse down handler
  document.getElementById('canvas1').removeEventListener('mousemove', handleMouseMove)
  document.getElementById('canvas1').removeEventListener('mouseup', handleMouseUp)

  drawCanvas() //redraw the canvas
}
