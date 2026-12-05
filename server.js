// Mayra Wang

/*
(c) Louis D. Nel 2018

Use browser to view pages at http://localhost:3000/curling.html
*/

// Server Code (Cntl+C to stop server)
const app = require('http').createServer(handler);
const io = require('socket.io')(app) //wrap server app in socket io capability
const fs = require("fs"); //needed if you want to read and write files
const url = require("url"); //to parse url strings

const PORT = 3000;
app.listen(PORT);
const ROOT_DIR = "html"; //dir to serve static files from

const MIME_TYPES = {
  css: "text/css",
  gif: "image/gif",
  htm: "text/html",
  html: "text/html",
  ico: "image/x-icon",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  js: "text/javascript", //should really be application/javascript
  json: "application/json",
  png: "image/png",
  svg: "image/svg+xml",
  txt: "text/plain"
}

function get_mime(filename) {
  //Get MIME type based on extension of requested file name
  //e.g. index.html --> text/html
  for (let ext in MIME_TYPES) {
    if (filename.indexOf(ext, filename.length - ext.length) !== -1) {
      return MIME_TYPES[ext]
    }
  }
  return MIME_TYPES["txt"]
}

function handler(request, response) {
  let urlObj = url.parse(request.url, true, false);

  let receivedData = "";

  let dataObj = null
  let returnObj = null

  //attached event handlers to collect the message data
  request.on("data", function(chunk) {
    receivedData += chunk;
  })

  //event handler for the end of the message
  request.on("end", function() {
    //Handle the client POST requests
    //If it is a POST request then we will check the data.
    if (request.method == "POST") {
      //Do this for all POST messages
      //echo back the data to the client FOR NOW
      dataObj = JSON.parse(receivedData)
      console.log("received data object: ", dataObj)
      console.log("type: ", typeof dataObj)
      console.log("USER REQUEST: " + dataObj.text)
      returnObj = {}
      returnObj.text = dataObj.text
      response.writeHead(200, {
        "Content-Type": MIME_TYPES["json"]
      })
      response.end(JSON.stringify(returnObj))
    }
    else if (request.method == "GET") {
      //handle GET requests as static file requests
      var filePath = ROOT_DIR + urlObj.pathname
      if (urlObj.pathname === "/") filePath = ROOT_DIR + "/index.html"

      fs.readFile(filePath, function(err, data) {
        if (err) {
          //report error to console
          console.log("ERROR: " + JSON.stringify(err))
          //respond with not found 404 to client
          response.writeHead(404)
          response.end(JSON.stringify(err))
          return
        }
        response.writeHead(200, {
          "Content-Type": get_mime(filePath)
        })
        response.end(data)
      })
    }
  })
}

// server socket
const HOME_COLOUR = 'red';
const VISITOR_COLOUR = 'yellow';
const SPECTATOR_COLOUR = 'green';

let state = {
  users: {},  // stores socket id as key and array of type (home, visitor, spectator) colours as value
  currentTurnColour: HOME_COLOUR,
  homeScore: 0,
  visitorScore: 0
};

io.on('connection', function(socket) {
  console.log('connected!');
  io.emit('updateAllUsers', JSON.stringify(state));

  // when a user joins the curling game as either home, visitor or spectator
  socket.on('join', function(userType) {
      let type = JSON.parse(userType);
      // add joined user to users list
      if (state.users.hasOwnProperty(socket.id)) {
        state.users[socket.id].push(type);
      } else {
        state.users[socket.id] = [type];
      }
      console.log(state.users);

      io.emit('updateAllUsers', JSON.stringify(state));
  });

  // mouse down
  socket.on('stoneReadyToShoot', function(data){
    let dataObj = JSON.parse(data);
    console.log('mouseDown data received: ' + data);
    // emit to all but sender
    socket.broadcast.emit('updateStonePos', JSON.stringify(dataObj));
  })

  // mouse move
  socket.on('mouseMove', function(data){
    let dataObj = JSON.parse(data);
    socket.broadcast.emit('updateMove', JSON.stringify(dataObj));
  })

  // mouse up
  socket.on('shoot', function(data) {
    let dataObj = JSON.parse(data);
   console.log('mouseUp (shoot) data received: ' + data);
   socket.broadcast.emit('shot', JSON.stringify(dataObj));
  });

  // after stone stops moving
  socket.on('updateStone', function(data) {
    let dataObj = JSON.parse(data);
    socket.broadcast.emit('doneShooting', JSON.stringify(dataObj));
  });

  socket.on('updateStones', function(data) {
    let dataObj = JSON.parse(data);
    socket.broadcast.emit('updateOtherStones', JSON.stringify(dataObj))
  });

  // update turn
  socket.on('nextTurn', function(turnColour) {
    let turnColourObj = JSON.parse(turnColour);
    state.currentTurnColour = turnColourObj;
    // send to everyone except sender since sender's turn already changed
    socket.broadcast.emit('updateTurn', JSON.stringify(turnColourObj));  
  });

  // update score
  socket.on('scoreChanged', function(data) {
    let score = JSON.parse(data);
    state.homeScore = score.home;
    state.visitorScore = score.visitor;
    io.emit('updateScore', JSON.stringify(score));
    
  });

  // move on to next round
  socket.on('roundDone', function(data) {
    let dataObj = JSON.parse(data);
    io.emit('nextRound', JSON.stringify(dataObj));
  })

  // when a socket is disconnected, update users
  socket.on('disconnect', function() {
    console.log("user with socket ID " + socket.id + " disconnected with roles: " + state.users[socket.id]);
    delete state.users[socket.id];
    io.emit('updateAllUsers', JSON.stringify(state));
  });
})

console.log("Server Running at PORT 3000 CNTL-C to quit")
console.log("To Test")
console.log("http://localhost:3000/curling.html")