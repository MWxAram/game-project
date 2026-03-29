const cs = {}
const game = {
    balls:[],
    blinks:[],
    countBalls:3,
    countBliking:3,
    flag:true,
    score:0,
    life:3,
}
let timer = document.getElementById('timer');
let seconds = 0;
let minutes = 0;
let interval;
let st = 0


button2 = document.createElement('button');
button = document.createElement('button');
button.id="Kn"
button2.id="Kn2"
button.textContent = 'START'; 
button2.textContent = 'RESET';
document.body.append(button);
document.body.append(button2);


function updateTime() {
    seconds++;
    if (seconds === 60) {
      minutes++;
      seconds = 0;
    }
    if (minutes === 1) {
        gameOver()
    }
    timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

function sleep(milliseconds) {
    var start = new Date().getTime();
    for (var i = 0; i < 1e7; i++) {
      if ((new Date().getTime() - start) > milliseconds){
        break;
      }
    }
  }
function setupCanvas(){
    cs.canvas = document.createElement("canvas")
    document.body.appendChild(cs.canvas)
    cs.canvas.width = window.innerWidth
    cs.canvas.height = window.innerHeight
    cs.ctx = cs.canvas.getContext("2d")
}

function getRandInt(min,max){
    return Math.round(Math.random() * (max - min) + min)
}

function createBall(){
    const r = 20
    let x , y;
    do{
        x = getRandInt(r,cs.canvas.width-r)
        y = getRandInt(r,cs.canvas.height-r)
    }while(overLaping(x,y))

    const colorArr = [getRandInt(0,255),getRandInt(0,255),getRandInt(0,255)]
    const ball = new Ball(x,y,r,colorArr.join(","),game.balls.length + 1)
    game.balls.push(ball)
    
}

setupCanvas()
function draw(){
    cs.ctx.clearRect(0,0,cs.canvas.width,cs.canvas.height)
    if(game.balls.length < game.countBalls){
        createBall()
    }
    else if(game.flag){
        blinkCount()
        game.flag = false
    }
    game.balls.forEach(function(ball){
        cs.ctx.fillStyle = ball.color
        cs.ctx.beginPath()
        cs.ctx.arc(ball.x,ball.y,ball.r,0,2 * Math.PI)
        cs.ctx.fill()
        cs.ctx.fillStyle = "black"
        cs.ctx.font = "30px serif"
        cs.ctx.textAlign = "center"
        cs.ctx.fillText(ball.index,ball.x,ball.y+10)
        cs.ctx.fillText(`score: ${game.score}`,cs.canvas.width / 2, 20)
    })
}


function blinking(){
    let count = 1
    for(let i = 0;i < count;i++){
        let ind = getRandInt(0,game.balls.length-1)
            if(game.blinks.indexOf(game.balls[ind]) < 0){
            game.blinks.push(game.balls[ind])
            game.balls[ind].blink('white')
            
        }
        else{
            count++
        }
    } 
}

function blinkCount(){
    let count = 1
    let id = setInterval(function(){
        count++
        if(count > game.countBliking){
            clearInterval(id)
        }
        blinking()
    },500)
}

function overLaping(x,y){
    return game.balls.some(function (ball) {
        const dx = x - ball.x
        const dy = y - ball.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        return distance <= ball.r * 2
        })
}

document.body.addEventListener("click",checkBall)

function checkBall(evt){
    const rect = cs.canvas.getBoundingClientRect()
    const mouseX = evt.clientX - rect.x
    const mouseY = evt.clientY - rect.y
    
    game.balls.forEach(function(ball){
        const dx = mouseX - ball.x
        const dy = mouseY - ball.y
        if (dx * dx + dy * dy <= ball.r * ball.r){
            if (game.blinks.indexOf(ball) == 0){
                ball.blink("green")
                game.blinks.shift()
            }else{
                game.life--
                ball.blink('red')
                if(game.life <= -1){
                    gameOver()
                }
            }
        }
    })
    if(st >= 1){
        if(game.blinks.length == 0){
        game.countBalls +=2
        game.countBliking +=
        game.score++
        if(game.score == 5){
            Win()
        }
        game.flag = true
    }
    }
    
}

function gameOver(){
    cs.ctx.clearRect(0,0,cs.canvas.width,cs.canvas.height)
    game.balls.splice(0,game.balls.length)
    game.blinks.splice(0,game.blinks.length)
    game.countBalls = 5
    game.flag = true
    game.life = 3
    cancelAnimationFrame(game.loopId)
    clearInterval(interval)
    cs.ctx.fillStyle = "red"
    cs.ctx.font = " 100px serif"
    cs.ctx.textAlign = "center"
    cs.ctx.fillText('GAME OVER',cs.canvas.width/2,cs.canvas.height/2)
    cs.ctx.fillStyle = "black"
    cs.ctx.fillText(`score: ${game.score}`,cs.canvas.width / 2, 100)
    game.score = 0
}

function Win(){
    cs.ctx.clearRect(0,0,cs.canvas.width,cs.canvas.height)
    game.balls.splice(0,game.balls.length)
    game.blinks.splice(0,game.blinks.length)
    game.countBalls = 5
    game.flag = true
    game.life = 3
    cancelAnimationFrame(game.loopId)
    clearInterval(interval)
    cs.ctx.fillStyle = "green"
    cs.ctx.font = " 100px serif"
    cs.ctx.textAlign = "center"
    cs.ctx.fillText('YOU WIN',cs.canvas.width/2,cs.canvas.height/2)
    cs.ctx.fillStyle = "black"
    cs.ctx.fillText(`score: ${game.score}`,cs.canvas.width / 2, 100)
    game.score = 0
}
function loop(){
    game.loopId = requestAnimationFrame(loop)
    draw()
}


        // const ball = bli.shift();
        // // ball.blink('white');
        // setTimeout(blinkNext, 500);

        // let ino = 0
button.addEventListener('click', () => {
    // game.life--
    // if(game.life <= 0){
    //     gameOver()
    // }else{
    //     let a = bli[ino]
    //     game.balls[a].blink("white")
    //     game.balls[a].blink("white")
    //     game.balls[a].blink("white")
    //     ino++
    // }


    // let a = bli[ino]
    
    //     game.balls[a].blink("white") 
    //     ino++
        
           
 
    // console.log(game.balls[a])
    // console.log(game.blinks)
    // game.bli[1].blink('white')
    // console.log(bli)
  
    button.style.display = "none"; 
    button2.style.left = "0px"
function start(){
    console.log(game.balls.length);
    interval = setInterval(updateTime, 1000);
    st++
    loop()
    // game.countBalls=5,
    // game.countBliking=3,
    // game.flag=true,
    // game.score=0,
    // game.life=3
    
}
start()
    
  });
button2.addEventListener('click', async() => {
    for (const ball of game.blinks) {
        await ball.blink("white")
    }
})



// [3,2,4]
// bli[]