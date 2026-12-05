// Mayra Wang

const socket = io('http://' + window.document.location.host);
let justShot = false;

socket.on('updateStonePos', function(data) {
    let dataObj = JSON.parse(data);
    let newStone = new Stone(
        dataObj.stone.x,
        dataObj.stone.y,
        dataObj.stone.radius,
        dataObj.stone.colour
    );
    let index = dataObj.i;

    newStone.setVelocityXY(dataObj.stone.velocityX, dataObj.stone.velocityY);
    newStone.setIsMoving(dataObj.stone.isMoving);
    stoneBeingShot = newStone;
    allStones.removeAtIndex(index);
    allStones.addAtIndex(index, newStone); 

    console.log('mousedown(other sockets) stoneBeingShot/newStone data: ' + stoneBeingShot);
    console.log("mousedown(other sockets) index of stoneBeingShot: " + allStones.getIndex(stoneBeingShot));
    console.log('mousedown(other sockets) data index (should =stoneBeingShot): ' + index);

    drawCanvas();   // show changes
});

socket.on('updateMove', function(data) {
    let cue = JSON.parse(data);
    
    shootingCue = new Cue(cue.tipX, cue.tipY);
    shootingCue.setCueEnd(cue.endX, cue.endY);
    
    drawCanvas();
});

socket.on('shot', function(data) {
    let dataObj = JSON.parse(data);
    
    let newStone = new Stone(
        dataObj.stone.x,
        dataObj.stone.y,
        dataObj.stone.radius,
        dataObj.stone.colour
    );
    newStone.setVelocityXY(dataObj.stone.velocityX, dataObj.stone.velocityY);
    newStone.setIsMoving(dataObj.stone.isMoving);
    stoneBeingShot = newStone;
    let indexOfStone = dataObj.i;

    allStones.removeAtIndex(indexOfStone);
    allStones.addAtIndex(indexOfStone, newStone);

    console.log('mouseUp/shot(other sockets) stoneBeingShot/newStone data: ' + stoneBeingShot);
    console.log("mouseUp/shot(other sockets) index of stoneBeingShot: " + allStones.getIndex(stoneBeingShot));
    console.log('mouseUp/shot(other sockets) data index (should =stoneBeingShot): ' + indexOfStone);

    shootingCue = null

    drawCanvas();   // show changes
});

socket.on('doneShooting', function(data) {
    let dataObj = JSON.parse(data);    
    let newStone = new Stone(
        dataObj.stone.x,
        dataObj.stone.y,
        dataObj.stone.radius,
        dataObj.stone.colour
    );
    newStone.setVelocityXY(dataObj.stone.velocityX, dataObj.stone.velocityY);
    newStone.setIsMoving(dataObj.stone.isMoving);

    let indexOfStone = dataObj.i;
    allStones.removeAtIndex(indexOfStone);
    allStones.addAtIndex(indexOfStone, newStone);
    stoneBeingShot = newStone;

    console.log('allStones.stopped/doneShooting(other sockets) stoneBeingShot/newStone data: ' + stoneBeingShot);
    console.log("allStones.stopped/doneShooting(other sockets) index of stoneBeingShot: " + allStones.getIndex(stoneBeingShot));
    console.log('allStones.stopped/doneShooting(other sockets) data index (should =stoneBeingShot): ' + indexOfStone);
    console.log('allStones.stopped/doneShooting(other sockets) ALL STONES: ' + allStones);

    drawCanvas();   // show changes
});

socket.on('updateOtherStones', function(data) {
    let dataObj = JSON.parse(data);    
    allStones.elementAt(0).setLocationXY(dataObj.s1.x, dataObj.s1.y);
    allStones.elementAt(0).setRadius(dataObj.s1.radius);
    allStones.elementAt(0).setColour(dataObj.s1.colour);
    allStones.elementAt(0).setVelocityXY(dataObj.s1.velocityX, dataObj.s1.velocityY);
    allStones.elementAt(0).setIsMoving(dataObj.s1.isMoving);

    allStones.elementAt(1).setLocationXY(dataObj.s2.x, dataObj.s2.y);
    allStones.elementAt(1).setRadius(dataObj.s2.radius);
    allStones.elementAt(1).setColour(dataObj.s2.colour);
    allStones.elementAt(1).setVelocityXY(dataObj.s2.velocityX, dataObj.s2.velocityY);
    allStones.elementAt(1).setIsMoving(dataObj.s2.isMoving);

    allStones.elementAt(2).setLocationXY(dataObj.s3.x, dataObj.s3.y);
    allStones.elementAt(2).setRadius(dataObj.s3.radius);
    allStones.elementAt(2).setColour(dataObj.s3.colour);
    allStones.elementAt(2).setVelocityXY(dataObj.s3.velocityX, dataObj.s3.velocityY);
    allStones.elementAt(2).setIsMoving(dataObj.s3.isMoving);

    allStones.elementAt(3).setLocationXY(dataObj.s4.x, dataObj.s4.y);
    allStones.elementAt(3).setRadius(dataObj.s4.radius);
    allStones.elementAt(3).setColour(dataObj.s4.colour);
    allStones.elementAt(3).setVelocityXY(dataObj.s4.velocityX, dataObj.s4.velocityY);
    allStones.elementAt(3).setIsMoving(dataObj.s4.isMoving);

    allStones.elementAt(4).setLocationXY(dataObj.s5.x, dataObj.s5.y);
    allStones.elementAt(4).setRadius(dataObj.s5.radius);
    allStones.elementAt(4).setColour(dataObj.s5.colour);
    allStones.elementAt(4).setVelocityXY(dataObj.s5.velocityX, dataObj.s5.velocityY);
    allStones.elementAt(4).setIsMoving(dataObj.s5.isMoving);

    allStones.elementAt(5).setLocationXY(dataObj.s6.x, dataObj.s6.y);
    allStones.elementAt(5).setRadius(dataObj.s6.radius);
    allStones.elementAt(5).setColour(dataObj.s6.colour);
    allStones.elementAt(5).setVelocityXY(dataObj.s6.velocityX, dataObj.s6.velocityY);
    allStones.elementAt(5).setIsMoving(dataObj.s6.isMoving);

    allStones.elementAt(6).setLocationXY(dataObj.s7.x, dataObj.s7.y);
    allStones.elementAt(6).setRadius(dataObj.s7.radius);
    allStones.elementAt(6).setColour(dataObj.s7.colour);
    allStones.elementAt(6).setVelocityXY(dataObj.s7.velocityX, dataObj.s7.velocityY);
    allStones.elementAt(6).setIsMoving(dataObj.s7.isMoving);

    allStones.elementAt(7).setLocationXY(dataObj.s8.x, dataObj.s8.y);
    allStones.elementAt(7).setRadius(dataObj.s8.radius);
    allStones.elementAt(7).setColour(dataObj.s8.colour);
    allStones.elementAt(7).setVelocityXY(dataObj.s8.velocityX, dataObj.s8.velocityY);
    allStones.elementAt(7).setIsMoving(dataObj.s8.isMoving);

    drawCanvas();   // show changes
});

socket.on('updateTurn', function(turn) {
    let currentTurnColour = JSON.parse(turn);
    whosTurnIsIt = currentTurnColour;
    shootingQueue.dequeue()
    drawCanvas();
});

socket.on('updateScore', function(data) {
    // update score
    let scoreData = JSON.parse(data);
    score = scoreData;
    drawCanvas();   // show changes
});

socket.on('updateAllUsers', function(data) {
    let state = JSON.parse(data);
    // set score
    score = {
        home: state.homeScore,
        visitor: state.visitorScore
    }
    // update usersRegistered variable on client-side
    let usersRegistered = state.users;

    let hasHome = false, hasVisitor = false;
    let homeBtn = document.getElementById("JoinAsHomeButton");
    let visitorBtn = document.getElementById("JoinAsVisitorButton");

    // loop through each user and adjust the hasHome and hasVisitor variables
    // to disable or enable the join as HOME/VISITOR buttons and the colours accordingly
    for (let userID in usersRegistered) {        
        for (let i=0; i<usersRegistered[userID].length; i++) {
            if (usersRegistered[userID][i] === HOME_COLOUR) {
                hasHome = true;
            } else if (usersRegistered[userID][i] === VISITOR_COLOUR) {
                hasVisitor = true;
            }
        }
    }
    if (!hasHome) {
        homeBtn.disabled = false;
        homeBtn.style.backgroundColor= HOME_PROMPT_COLOUR;
    } else {
        homeBtn.disabled = true;
        homeBtn.style.backgroundColor="lightgray";
    }
    if (!hasVisitor) {
        visitorBtn.disabled = false;
        visitorBtn.style.backgroundColor= VISITOR_PROMPT_COLOUR;
    } else {
        visitorBtn.disabled = true;
        visitorBtn.style.backgroundColor="lightgray";
    }
    // set turn
    whosTurnIsIt = state.currentTurnColour;
    // set score
    let scoreData = {home: state.homeScore, visitor: state.visitorScore};
    score = scoreData;

    drawCanvas();
});

socket.on('nextRound', function(data) {
    scoreData = JSON.parse(data);
    score = scoreData;
    // HAMMER (whoever has the most points at the end of the round
    // gets to start the next round)
    if (score.home > score.visitor) {
        whosTurnIsIt = HOME_COLOUR;
      } else {
        whosTurnIsIt = VISITOR_COLOUR;
      }

    allStones = new SetOfStones();
    homeStones = new SetOfStones();
    visitorStones = new SetOfStones();
    whos = new Queue();
    stoneBeingShot = null;

    createStones();
    stageStones();
    
    // reset scores
    score.home = 0;
    score.visitor = 0;

    drawCanvas();   // show changes
});