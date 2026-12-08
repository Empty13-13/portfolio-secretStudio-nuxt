import {ref} from "vue";
import type {ProjectType} from "~~/interfaces/project.interface";
import getRandomIntUtil from "~/utlis/getRandomInt.util";

export const useProjectStore = defineStore("project", () => {
  const list = ref<ProjectType[]>([
    {
      id: 1,
      title: "Demirs global",
      description: `Разработан элегантный и современный лендинг для DEMIRS GROUP, отражающий статус компании как лидера в сфере гостиничной недвижимости Турции.

Сайт подчеркивает профессионализм, надежность и экспертизу, предоставляя клиентам удобный доступ к
информации об услугах и инвестиционных возможностях.`,
      datetime: new Date("2024-01-01"),
      tags: ["HTML/CSS/JS", "Web-design(Figma)", "Адаптивный подход"],
      imgSrc: _getImagesLinks("demirs", 5),
      type: "Веб-сайт(Landing-page)",
      projectLink: "demirs",
      // addInfo: `Ещё какая-то дополнительная информация`,
    },
    {
      id: 2,
      title: "Botnectic",
      description: `Личный кабинет для магазинов в Telegram. Создание магазина, подключение к боту, управление товарами, заказами и командой — в одном интерфейсе. CRM-система, которая объединяет ежедневные задачи владельца магазина.`,
      datetime: new Date("2024-01-01"),
      tags: ["HTML/CSS/JS", "Web-design(Figma)", "Адаптивный подход"],
      imgSrc: _getImagesLinks("botnetic", 8),
      type: "CRM для Telegram",
      projectLink: "botnetic",
      // addInfo: `Ещё какая-то дополнительная информация`,
    },
    {
      id: 3,
      title: "SOLBREAKFAST",
      description: `Разработан концептуальный и визуально эффектный лендинг для SOLBREAKFAST — инновационного NFT-проекта, объединяющего цифровое искусство и блокчейн-технологии.

Сайт отражает уникальную философию проекта, подчеркивая его исключительность в пространстве цифровых коллекций. Современный дизайн с динамичными элементами передает дух креатива и технологичности, характерный для Web3-сообщества.`,
      datetime: new Date("2023-01-01"),
      tags: ["HTML/CSS/JS", "Горизонтальная прокрутка", "Адаптивный подход"],
      imgSrc: _getImagesLinks("solbreakfast", 5),
      type: "Горизонтальный Landing-page",
      projectLink: "solbreakfast",
    },
    {
      id: 4,
      title: "CHAINCHACKER",
      description: `Разработан лаконичный и атмосферный веб-сайт для CHAINCHACKER — IT-блога в стиле ретро-терминала, сочетающий ностальгию по эпохе UNIX с современными технологиями.

Сайт воссоздает эстетику классических компьютерных интерфейсов 1980-х, предлагая пользователям аутентичный опыт взаимодействия через командную строку. Монохромная цветовая гамма и шрифты семейства Monospace погружают аудиторию в атмосферу хакерской культуры, сохраняя при этом актуальную функциональность.`,
      datetime: new Date("2024-01-01"),
      tags: ["jekyll", "Дополнительные модули", "Адаптивный подход"],
      imgSrc: _getImagesLinks("chainhacker", 4),
      type: "Блог",
      projectLink: "chainhacker",
      // addInfo: `Ещё какая-то дополнительная информация`,
    },
    {
      id: 5,
      title: "XGame",
      description: `Разработан элегантный и современный лендинг для DEMIRS GROUP, отражающий статус компании как лидера в сфере гостиничной недвижимости Турции.

Сайт подчеркивает профессионализм, надежность и экспертизу, предоставляя клиентам удобный доступ к
информации об услугах и инвестиционных возможностях.`,
      datetime: new Date("2024-01-01"),
      tags: ["Игровой формат", "Телеграм бот", "HTML/CSS/JS"],
      imgSrc: _getImagesLinks("demirs", 5),
      type: "Веб-игра",
      projectLink: "xgame",
      // addInfo: `Ещё какая-то дополнительная информация`,
    },
    {
      id: 6,
      title: "Bunker Online",
      description: `От идеи до масштабной многопользовательской игровой платформы.

Bunker Online — многопользовательская игровая платформа, основанная на концепции настольной игры «Бункер». Команда Jazz Code создала продукт с нуля: от проектирования игровых механик и пользовательских сценариев до разработки технической архитектуры, внутриигровой экономики и инструментов управления платформой.`,
      datetime: new Date("2024-01-01"),
      tags: ["Full-stack разработка", "Полный цикл создания и развития продукта", "Продуктовое проектирование"],
      imgSrc: _getImagesLinks("bunkerOnline", 8),
      type: "Игровая веб-платформа",
      projectLink: "bunker-online",
      globalLink: "https://bunker-online.com/",
    },
  ]);
  const randomList = ref<ProjectType[]>([]);

  function setRandomProjects(actualIndex: number) {
    if (!(list.value.length > 0)) {
      return;
    }
    const num = 4;
    let unusedProjectsLocal = list.value
      .filter((item) => item.id !== actualIndex)
      .reduce((acc, cur) => {
        acc.push({...cur});
        return acc;
      }, [] as ProjectType[]);
    const resultArray = <ProjectType[]>[];
    while (resultArray.length < num && unusedProjectsLocal.filter((item) => !item.isUsed).length) {
      unusedProjectsLocal = unusedProjectsLocal.filter((item) => !item.isUsed);
      const index = getRandomIntUtil(0, unusedProjectsLocal.length - 1);
      if (unusedProjectsLocal[index]) {
        resultArray.push(unusedProjectsLocal[index]);
        unusedProjectsLocal[index].isUsed = true;
      }
    }
    randomList.value = resultArray;
  }

  //========================================================================================================================================================
  function _getImagesLinks(link: string, count: number) {
    const resultArray = [];
    let index = 1;
    while (index <= count) {
      resultArray.push(`/img/portfolio/${link}/${index}`);
      index++;
    }
    return resultArray;
  }

  return {
    list,
    randomList,
    setRandomProjects,
  };
});
