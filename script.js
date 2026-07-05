// ! CARA 1
// const lampu1 = document.getElementById('lampu1')
// const lampu2 = document.getElementById('lampu2')
// const lampu3 = document.getElementById('lampu3')

// const onOffBtn1 = document.getElementById('on-off1')
// const onOffBtn2 = document.getElementById('on-off2')
// const onOffBtn3 = document.getElementById('on-off3')

// function toggleLamp(lampu, button) {
//   const isOff = lampu.src.includes('assets/off.gif')

//   lampu.src = isOff ? 'assets/on.gif' : 'assets/off.gif'

//   button.classList.toggle('bg-blue-500', !isOff)
//   button.classList.toggle('bg-red-600', isOff)

//   button.textContent = isOff ? 'Matikan Lampu' : 'Nyalakan Lampu'
// }

// onOffBtn1.addEventListener('click', () => toggleLamp(lampu1, onOffBtn1))
// onOffBtn2.addEventListener('click', () => toggleLamp(lampu2, onOffBtn2))
// onOffBtn3.addEventListener('click', () => toggleLamp(lampu3, onOffBtn3))

// ! CARA 2
document.querySelectorAll('.lamp').forEach((lamp) => {
  const image = lamp.querySelector('.lamp-image')
  const button = lamp.querySelector('.toggle-btn')

  button.addEventListener('click', () => {
    const isOff = image.src.includes('assets/off.gif')

    image.src = isOff ? 'assets/on.gif' : 'assets/off.gif'

    button.classList.toggle('bg-blue-500', !isOff)
    button.classList.toggle('bg-red-600', isOff)

    button.textContent = isOff ? 'Matikan Lampu' : 'Nyalakan Lampu'
  })
})
