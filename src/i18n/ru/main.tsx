import type { MainText } from '../types'
import { OuterLink } from '../../Pages/Main/styles'

export const main: MainText = {
  intro: [
    `Проснись, Нео...`,
    `Ты увяз в Матрице...`,
    `Следуй за белым кроликом.`,
    `Тук-тук, Нео.`,
  ],
  greeting: `Приветствую! Я Сергей Сунцев.
                Всегда рад гостям. Чувствуйте себя как дома!`,
  headline: 'Я фулстек-разработчик и помогаю с задачами по веб-разработке, тестированию, Web3 и ИИ.',
  about: 'Больше десяти лет разрабатываю веб-приложения на JavaScript, TypeScript, React и Node.js, работаю с Web3 и нейросетями. Помогаю новичкам войти в профессию, а разработчикам вырасти: веду индивидуальные занятия, готовлю к собеседованиям и консультирую команды.',
  description: (
    <>
      О себе рассказываю в <OuterLink href="https://www.instagram.com/greyewi">Instagram</OuterLink> и <OuterLink href="https://www.linkedin.com/in/sergey-suntsev-219817113">LinkedIn</OuterLink>, а код выкладываю на <OuterLink href="https://github.com/Greyewi">GitHub</OuterLink>.
    </>
  ),
}
