let sonido;
let isOn = false;

let handPose;
let video;
let hands = [];

let tono = 0;
let pinch = 0;

// imagen fondo
let fondoImg;

// botón
let empezar = false;
let btnX, btnY, btnW = 160, btnH = 50;

function preload() {
  handPose = ml5.handPose();
  sonido = loadSound("assets/sonido.mp3");
  fondoImg = loadImage("assets/fondo.png");
}

function setup() {
  createCanvas(640, 480);

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  handPose.detectStart(video, gotHands);

  btnX = width / 2 - btnW / 2;
  btnY = height - btnH - 20;

  textAlign(CENTER, CENTER);
}

function draw() {

  image(video, 0, 0, width, height);

  // TEXTO SUPERIOR
  if (empezar) {
    fill(255);
    textSize(18);
    text(
      "Controla el volumen con tu dedo pulgar e índice",
      width / 2,
      30
    );
  }

  if (hands.length > 0 && empezar) {

    let keypoints = hands[0].keypoints;
    let thumb = keypoints[4];
    let index = keypoints[8];

    let centerX = (thumb.x + index.x) / 2;
    let centerY = (thumb.y + index.y) / 2;

    pinch = dist(thumb.x, thumb.y, index.x, index.y);

    // volumen
    let vol = map(pinch, 20, 300, 0.05, 1);
    vol = constrain(vol, 0.05, 1);
    sonido.setVolume(vol);

    if (!isOn) {
      sonido.loop();
      isOn = true;
    }

    // OPACIDAD DEL FONDO SEGÚN PINCH
    let alphaFondo = map(pinch, 40, 300, 0, 180);
    alphaFondo = constrain(alphaFondo, 0, 180);

    tint(255, alphaFondo);
    image(fondoImg, 0, 0, width, height);
    noTint();

    // EMOJI
    let emojiSize = constrain(pinch, 20, 300);
    noStroke();
    fill(255);
    textSize(emojiSize);
    text("🔊", centerX, centerY);

  } else {

    if (isOn) {
      sonido.pause();
      isOn = false;
    }
  }

  // BOTÓN EMPEZAR
  if (!empezar) {
    fill(0, 0, 0, 160);
    noStroke();
    rect(btnX, btnY, btnW, btnH, 25);

    fill(255);
    textSize(18);
    text("EMPEZAR", width / 2, btnY + btnH / 2);
  }
}

function mousePressed() {
  if (
    mouseX > btnX &&
    mouseX < btnX + btnW &&
    mouseY > btnY &&
    mouseY < btnY + btnH
  ) {
    userStartAudio();
    empezar = true;
  }
}

function gotHands(results) {
  hands = results;
}
