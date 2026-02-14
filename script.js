const noText = [
  'Нет',
  'Уверен?',
  'Точно уверен?',
  'Подумай ещё раз',
  'Последний шанс',
  'Точно нет?',
  'Прям точно-точно\nуверен?',
  'Не совершай\nошибку!',
  'У тебя вообще есть\nсердце?',
  'Не будь так жесток\nко мне',
  'Может, всё же\nпередумаешь?',
  'Это твой оконча-\nтельный ответ?',
  'Ты разбиваешь\nмне сердце',
  'Неправильная\nкнопка',
  'Хорошо, я принимаю\nтвой выбор',
  'Ну блин :с',
  'Окей, помогу тебе,\nа то ты что-то всё время\nне туда жмёшь',
  'Бля, серьёзно?\nТы нажал на очевидно\nнеактивную кнопку?',
  'Ещё раз? Пиздец...',
]
let noCount = 0
let extraChromosome = 0

const appEl = document.getElementById('app')

const noBtn = document.getElementById('no_btn')
noBtn.innerText = noText[noCount]
noBtn.addEventListener('click', noClickHandler)

const yesBtn = document.getElementById('yes_btn')
yesBtn.addEventListener('click', yesClickHandler)

function noClickHandler(event) {
  noCount += 1
  noBtn.innerText = noText[noCount]
  yesBtn.style.fontSize = `${Math.min(30 + noCount * 5, 110)}px`

  if (noCount >= 16) {
    noBtn.classList.add('disabled')
  }

  if (noCount >= 19) {
    extraChromosome += 1
    noBtn.innerText = `Счётчик лишних\nхромосом: ${extraChromosome}`
  }
}

function yesClickHandler(event) {
  appEl.innerHTML = ''
  const img = document.createElement('img')
  img.src = './src/ha.gif'
  img.classList.add('ha_img')
  appEl.append(img)
}