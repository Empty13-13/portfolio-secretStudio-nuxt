import {ref} from "vue";
import type {ProjectType} from "~~/interfaces/project.interface";
import getRandomIntUtil from "~/utlis/getRandomInt.util";


export const useProjectStore = defineStore('project', () => {
  const list = ref<ProjectType[]>([
    {
      id:1,
      title:"Demirs global",
      description:`Разработан элегантный и современный лендинг для DEMIRS GROUP, отражающий
              статус компании как лидера в сфере гостиничной недвижимости Турции.
              Сайт подчеркивает профессионализм, надежность и экспертизу, предоставляя клиентам удобный доступ к
              информации об услугах и инвестиционных возможностях.`,
      datetime:new Date('2024-01-01'),
      tags:['HTML/CSS/JS', 'Web-design(Figma)', 'Адаптивный подход'],
      imgSrc:_getImagesLinks('demirs', 5),
      type:'Веб-сайт(Landing-page)',
      projectLink:'demirs',
      globalLink:'#',
      globalLinkTitle:'demirs-global.com',
      addInfo:`Ещё какая-то дополнительная информация`,
    },
    {
      id:2,
      title:"Botnectic",
      description:`Разработан стильный и технологичный лендинг для Botnetic, подчеркивающий позиционирование компании как эксперта в создании интеллектуальных Telegram-ботов для бизнеса.

Сайт сочетает в себе современный дизайн и функциональность, демонстрируя инновационный подход компании к автоматизации бизнес-процессов. Четкая структура и продуманный UX обеспечивают клиентам легкий доступ к ключевым услугам и преимуществам решений Botnetic.`,
      datetime:new Date('2024-01-01'),
      tags:['HTML/CSS/JS', 'Web-design(Figma)', 'Адаптивный подход'],
      imgSrc:_getImagesLinks('botnetic', 8),
      type:'Веб-сайт(Landing-page)',
      projectLink:'botnectic',
      globalLink:'#',
      globalLinkTitle:'bothnetic.com',
      addInfo:`Ещё какая-то дополнительная информация`,
    },
    {
      id:3,
      title:"SOLBREAKFAST",
      description:`Разработан концептуальный и визуально эффектный лендинг для SOLBREAKFAST — инновационного NFT-проекта, объединяющего цифровое искусство и блокчейн-технологии.

Сайт отражает уникальную философию проекта, подчеркивая его исключительность в пространстве цифровых коллекций. Современный дизайн с динамичными элементами передает дух креатива и технологичности, характерный для Web3-сообщества.`,
      datetime:new Date('2023-01-01'),
      tags:['HTML/CSS/JS', 'Web-design(Figma)', 'Адаптивный подход'],
      imgSrc:_getImagesLinks('solbreakfast', 5),
      type:'Веб-сайт(Landing-page)',
      projectLink:'solbreakfast',
      globalLink:'#',
      globalLinkTitle:'solbreakfast.com',
      addInfo:`Ещё какая-то дополнительная информация`,
    },
    {
      id:4,
      title:"CHAINCHACKER",
      description:`Разработан лаконичный и атмосферный веб-сайт для CHAINCHACKER — IT-блога в стиле ретро-терминала, сочетающий ностальгию по эпохе UNIX с современными технологиями.

Сайт воссоздает эстетику классических компьютерных интерфейсов 1980-х, предлагая пользователям аутентичный опыт взаимодействия через командную строку. Монохромная цветовая гамма и шрифты семейства Monospace погружают аудиторию в атмосферу хакерской культуры, сохраняя при этом актуальную функциональность.`,
      datetime:new Date('2024-01-01'),
      tags:['HTML/CSS/JS', 'Web-design(Figma)', 'Адаптивный подход', 'jekyll'],
      imgSrc:_getImagesLinks('chainhacker', 4),
      type:'Веб-сайт(Landing-page)',
      projectLink:'chainhacker',
      globalLink:'#',
      globalLinkTitle:'chainhacker.com',
      addInfo:`Ещё какая-то дополнительная информация`,
    },
    {
      id:5,
      title:"RUSODIN",
      description:`Разработан сайт для RusOdin — технологической компании, специализирующейся на создании IT-продуктов для международного рынка.

Сайт отражает профессиональный подход компании к разработке программного обеспечения, подчеркивая ее экспертизу в работе с зарубежными заказчиками. Чистый, минималистичный дизайн с акцентами на технологичности и надежности передает корпоративный стиль RusOdin, сочетая в себе функциональность и элегантную простоту.`,
      datetime:new Date('2024-01-01'),
      tags:['HTML/CSS/JS', 'Web-design(Figma)', 'Адаптивный подход'],
      imgSrc:_getImagesLinks('rusodin', 5),
      type:'Веб-сайт(Landing-page)',
      projectLink:'rusodin',
      globalLink:'#',
      globalLinkTitle:'rusodin.com',
      addInfo:`Ещё какая-то дополнительная информация`,
    },
    {
      id:6,
      title:"Bunker Online",
      description:`Bunker Online - Онлайн игре по мотивам настольной игры "Бункер", в которой необходимо выбрать кто последним останется в бункере.
      Хоть дизайн здесь сделали не мы, но это один из самых больших проектов, который был сделан и до сих пор функционал дополняется по мере того как приходят новые идеи
      
      Что было сделано:
      Локализация
      Массовое кэширование элементов
      Система проверки на блеклист
      
      Главная:
        Подгрузки рандомных картинок в первом блоке
        Ограчение в количестве создание игр
        Разные изображения интерфейса для разных локализаций
        Сбор последних игр за 4 часа (кроме скрытых)
      
      Игра:
        Использование webSocket (socket.io)
        Автоматическая чистка от старых игр
        Страница ожидания игроков с возможностью выгонять и предупрждениями о 18+ если есть такой пак
        Возможность создать приватную игру (mvp)
        Подгрузка рандомных данных через бэк и БД при создании игры
        Подгрузка своих изображений и озвучивания текста
        Функции хоста:
          Характеристики
          Бункер
          Степени болезни, стаж специальности
          Характеристики по кругу
          Кража характеристик
          Удалить/очистить/Перенести инвентарь
          Бросить кубик
          Передать права ведущего другому игроку
          Изгнание игроков
        
      Кастомные игры (свои характеристики)
      Создание своего кастомного пака
      
      Страница логина и профиля:
        Подгрузка и изменение своих изображений
        Информация о себе
        Статистика игр
        Система ролей
        Возможность выбора пака для игр
        Смена пароля и email
        Оформление подписки:
          Подгрузка данных
          Поддержка разных локализаций
      
      Статические страницы:
        Система статических страниц с подгрузкой, при необходимости, на фронте
        
      Обновления:
        Подгрузка информации о последних обновлениях
        
      Страница с правилами игры:
        Также статическая страница
        Система автоматической навигации слева
        
      Страница с тестом Выживаемость бункера
      
      Админские функции на сайте:
        Открытие всех характеристик в игре
        Отправка сообщений в играх всем или одному человеку
        Закрытие любой игроковой комнаты
        Изменение информации об игроках
        Возможность забанить игрока
        Генерация ключей
      
      И многое-многое другое...
      `,
      datetime:new Date('2024-01-01'),
      tags:['HTML/CSS/JS', 'Адаптивный подход', 'VueJS 3', 'NodeJS', 'Веб-приложение'],
      imgSrc:_getImagesLinks('bunkerOnline', 8),
      type:'Веб-приложение',
      projectLink:'bunker-online',
      globalLink:'https://bunker-online.com/',
      globalLinkTitle:'Bunker-online.com',
      addInfo:`Поддержка проекта ведется уже больше года и постоянно дополняется`,
    },
  ])
  const randomList = ref<ProjectType[]>([])

  function setRandomProjects(actualIndex:number) {
    if (!(list.value.length > 0)) {
      return
    }
    const num = 4
    let unusedProjectsLocal = list.value
                                  .filter(item => item.id !== actualIndex)
                                  .reduce((acc, cur) => {
                                    acc.push({...cur});
                                    return acc;
                                  }, [] as ProjectType[])
    const resultArray = <ProjectType[]>[]
    while (resultArray.length < num && unusedProjectsLocal.filter(item => !item.isUsed).length) {
      unusedProjectsLocal = unusedProjectsLocal.filter(item => !item.isUsed)
      const index = getRandomIntUtil(0, unusedProjectsLocal.length - 1)
      if(unusedProjectsLocal[index]) {
        resultArray.push(unusedProjectsLocal[index])
        unusedProjectsLocal[index].isUsed = true
      }
    }
    randomList.value = resultArray
  }


  //========================================================================================================================================================
  function _getImagesLinks(link:string, count:number) {
    const resultArray = []
    let index = 1;
    while (index <= count) {
      resultArray.push(`/img/${link}/${index}`)
      index++
    }
    return resultArray
  }

  return {
    list,
    randomList,
    setRandomProjects,
  }
})