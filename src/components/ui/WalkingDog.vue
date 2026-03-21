<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const position = ref(0)
const direction = ref(1)

const asciiArt = `                                                                                 
       .                                                                         
       ::                                                                        
      .:::                                                                       
      :::::                                                                      
      .::::                                                                      
      .:::::                            ....                            :==:     
       :::::                     ..::-=======-:::.                   .-=+**+-:   
       :::::                  .:-===+++=====-::::---::           :::-=******+=:  
        :::::               ::::--=========-:--:::----::         =-=********==   
        :..::             ::::::::--=============-:::::--.       =-=*******+==   
         ..::.           :::.::::::::::-=========+==-::::..      =-+*****====-   
         ::...          .::+=-:::::::::::-=======+===-:---.     :=-+***+-:===:   
         ...:==         . =%#+:::::=*#%%%*::::===========::::::=+=-========-:-   
            %%*:.    ::. .:-===++++=:::-:.  ..::-======-::-=---=%=-=++*+=---::   
           :-====----=-...:=++++==-::..    ..:::======::::-=-:::*=-=***=+-=:=    
           :--=%+======:.-*#***=-:::::..   .:::-==++=:::.::.     -:-+++++=-:-    
           .::=##-:--::::=%%%%%=:::::-=:: .::-=++++=::....::==    :-+++++=-:     
             -%%#      :::=+**=-::-=**=::.::-=====-:......:===    ::=+++=-::     
              %*%     ==-:..:=-:--=-::....:::::::::......:-==++== .::++==--      
                   .:-==--::. ......    ...............:=++===+===..:-+===       
                  .:--====++=:.              .......:::.     .  .   ::-==        
                    ::. ..     .::::.......::::::::.                  ::         
                                      .                                          
                                                                                 `

let positionInterval: number

onMounted(() => {
  positionInterval = window.setInterval(() => {
    position.value += direction.value * 1
    if (position.value > 15 || position.value < -25) {
      direction.value *= -1
    }
  }, 100)
})

onUnmounted(() => {
  if (positionInterval) clearInterval(positionInterval)
})
</script>

<template>
  <div class="hidden lg:flex flex-1 items-center justify-center w-full relative">
    <div class="overflow-hidden w-full">
      <pre 
        class="font-mono text-[0.35rem] leading-[1.1] text-zinc-600 whitespace-pre select-none opacity-40 transition-transform duration-100 w-fit mx-auto"
        :style="{ transform: `translateX(${position}px) scaleX(${-direction})` }"
      >{{ asciiArt }}</pre>
    </div>
  </div>
</template>
