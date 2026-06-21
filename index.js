const canvas = document.querySelector("canvas")
const ctx = canvas.getContext('2d')
canvas.width = 1024
canvas.height = 576 
const gravity = 0.2
ctx.fillRect(0,0,canvas.width,canvas.height)

class Sprite {
  constructor({position,velocity,color,offset}) {
    this.position = position
    this.velocity = velocity
    this.height = 160
    this.width = 50
    this.attackbox = {
      position : {
        x : this.position.x ,
        y : this.position.y
      } , // for moving attackbox acc to need == offset
      offset : offset,
      width : 100 ,
      height : 50 
    }
    this.color = color
    this.isAttacking
    this.hasHit = false
  
  }
  draw(){
    ctx.fillStyle = this.color
    ctx.fillRect(this.position.x,this.position.y,50,160)

     if(this.isAttacking){
     ctx.fillStyle = 'green'
     ctx.fillRect(this.attackbox.position.x,this.attackbox.position.y,this.attackbox.width , this.attackbox.height)
      
      }
    }
  update(){ //basically for updating movements, position [for change in smth ]
    this.draw()
    //manually changing attackbox posn according to th posn of main object
    this.attackbox.position.x = this.position.x + this.attackbox.offset.x  
    this.attackbox.position.y = this.position.y

    if(this.position.y + this.height + this.velocity.y >= canvas.height){
      this.position.y = canvas.height - this.height 
    }else{
      this.velocity.y += gravity
      this.position.y += this.velocity.y
    }
  
 
  }
  attack(){
    this.isAttacking = true
    this.hasHit = false
    setTimeout(() => {
      this.isAttacking = false 
    },100) 
  }
}

const player = new Sprite({position :{
    x:0,
    y: 0
  } , velocity: {
    x : 0,
    y : 0 
  },
  color : 'red' ,
  offset : {
    x : 0 ,
    y : 0
  }
 }
)
console.log(player)

const enemy = new Sprite({
position : {
  x : 950,
  y : 0 
},
velocity : {
  x: 0,
  y: 0
}, color : 'yellow' ,
offset : {
  x : -50 ,
  y : 0
}
}
)

let playerHealth = 100
let enemyHealth = 100

const playerHealthBar = document.getElementById('player-health')
const enemyHealthBar = document.getElementById('enemy-health')
const timerEl = document.getElementById('timer')

function updatePlayerHealth(){
  playerHealthBar.style.width = playerHealth + '%'
}

function updateEnemyHealth(){
  enemyHealthBar.style.width = enemyHealth + '%'
}

const keys = {
  d : {
    pressed : false 
  } , a : {
    pressed :  false 
  },w : {
    pressed : false
  },ArrowLeft : {
    pressed : false 
  } , ArrowRight : {
    pressed :  false 
  }, ArrowUp: {
    pressed : false
  }
}


let lastKey 
let timeLeft = 60

setInterval(function() {
  timeLeft = timeLeft - 1
  timerEl.textContent = timeLeft

  if(timeLeft == 0){
    alert('Time Up!')
  }
}, 1000)


function animate(){
  window.requestAnimationFrame(animate)
  ctx.fillStyle = "black"
  ctx.fillRect(0,0,canvas.width,canvas.height)
  player.update()
  enemy.update()
 // ki player canvas ke bahar na jaaye and velocity tabhi add ho position pe jab vo canvas ke andar ho . so two works , canvas ke bahar ni and velocity being added to posn
if(player.position.x == 0 && keys.a.pressed){
  player.velocity.x = 0
}else if( player.position.x + player.width == canvas.width && keys.d.pressed){
  player.velocity.x = 0 
}else{
player.position.x += player.velocity.x
}
// player li konsi key pe konsi velocity hogi in below 
if (keys.a.pressed) {
    player.velocity.x = -4
}  
else if (keys.d.pressed ){
      player.velocity.x = 4
  }
  else{
    player.velocity.x = 0 
  }
  // enemy ka canvas restriction and posn additon with velocity
  if(enemy.position.x == 0 && keys.ArrowLeft.pressed){
  enemy.velocity.x = 0
}else if( enemy.position.x + enemy.width == canvas.width && keys.ArrowRight.pressed){
  enemy.velocity.x = 0 
}else{
 enemy.position.x += enemy.velocity.x
}
  // enemy ki velocity  acc to keys
if (keys.ArrowLeft.pressed) {
    enemy.velocity.x = -4
}  
else if (keys.ArrowRight.pressed ){
      enemy.velocity.x = 4
  }
  else{
    enemy.velocity.x = 0 
  }

  // detect collision for player
  if (player.attackbox.position.x + player.attackbox.width >= enemy.position.x && 
    player.attackbox.position.x <= enemy.position.x + enemy.width &&
    player.attackbox.position.y + player.attackbox.height >= enemy.position.y &&
    player.attackbox.position.y <= enemy.position.y + enemy.height &&
    player.isAttacking && !player.hasHit
  ){
    player.hasHit = true
   
enemyHealth = enemyHealth - 10
updateEnemyHealth()
console.log('enemy health is now ' + enemyHealth)
if(enemyHealth <= 0){
  alert('Shivansh Wins')
}
}
     
  
 // detect collision for enemy 
  if (enemy.attackbox.position.x + enemy.attackbox.width >= player.position.x && 
    enemy.attackbox.position.x <= player.position.x + player.width &&
    enemy.attackbox.position.y + enemy.attackbox.height >= player.position.y &&
    enemy.attackbox.position.y <= player.position.y + player.height &&
    enemy.isAttacking && !enemy.hasHit
  ){
    
    
enemy.hasHit = true
playerHealth = playerHealth - 10
updatePlayerHealth()
console.log('player health is now ' + playerHealth)
if(playerHealth <= 0){
  alert('Ashima Mam Wins!')

}
}
}  

animate()

window.addEventListener('keydown',(event) => {
  // player vaali keys in wasd
  switch (event.key){
    case 'd' :
    keys.d.pressed = true
    
    break;
    
    case 'a' :
      keys.a.pressed = true 
          
       break;
    case 'w' :
      keys.w.pressed = true
      player.velocity.y = -8
      break;

      // enemy vaali with arrowkeys
     case 'ArrowLeft' :
    keys.ArrowLeft.pressed = true
    
    break;
    
    case 'ArrowRight' :
      keys.ArrowRight.pressed = true 
          
       break;
    case 'ArrowUp' :
      keys.ArrowUp.pressed = true
      enemy.velocity.y = -8
      break;

    case ' ' :
       player.attack()
       
      
      break;
      case 'Enter' :
      enemy.attack()
      
      break;

  }
  console.log(event)
})

window.addEventListener('keyup',(event_2) => {
switch(event_2.key){
  case 'd' :
    keys.d.pressed = false
   
  break;
  case 'a' :
    keys.a.pressed = false 
    
  break;
  case 'ArrowRight' :
    keys.ArrowRight.pressed = false
   
  break;
  case 'ArrowLeft' :
    keys.ArrowLeft.pressed = false 
    
  break; 
}
})