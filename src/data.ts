export interface Place {
  id: string;
  name: string;
  rating: number;
  usp: string;
  priceIndex: string;
  district: string;
  imageUrl: string;
}

export interface Category {
  title: string;
  places: Place[];
}

export interface Section {
  title: string;
  categories: Category[];
}

const generateMockPlaces = (names: string[], district: string = "Центр", priceIndex: string = "₽₽₽"): Place[] => {
  return names.map((name, index) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    name,
    rating: 4.5 + (Math.random() * 0.5),
    usp: `Лучшее место: ${name}. Атмосфера и сервис на высшем уровне.`,
    priceIndex,
    district,
    imageUrl: `https://images.unsplash.com/photo-${1500000000000 + index}?auto=format&fit=crop&q=80&w=800&h=1000` // Using consistent but unique-looking Unsplash IDs
  }));
};

export const data: Section[] = [
  {
    title: "I. Гастрономия и Бары",
    categories: [
      {
        title: "1. Донская & Локальная кухня",
        places: [
          { id: "onegin-dacha", name: "ОнегинДача", rating: 4.9, usp: "Премиальная русская и донская классика в утонченной чеховской атмосфере", priceIndex: "₽₽₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "raki-gady", name: "Раки и Гады", rating: 4.8, usp: "Концептуальный раковый ресторан", priceIndex: "₽₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "kazachiy-hutor", name: "Казачий Хутор", rating: 4.7, usp: "Традиционная кухня на Левом берегу", priceIndex: "₽₽₽", district: "Левбердон", imageUrl: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "obshestvo-sytyh", name: "Общество Сытыхъ", rating: 4.8, usp: "Исторические рецепты в современном прочтении", priceIndex: "₽₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800&h=1000" },
        ]
      },
      {
        title: "2. Specialty Кофейни (Третья волна)",
        places: [
          { id: "setters", name: "Setter's", rating: 4.9, usp: "Главный хипстерский спот с идеальным флэт-уайтом", priceIndex: "₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "skuratov", name: "Skuratov Coffee", rating: 4.8, usp: "Минималистичный сибирский сити-формат", priceIndex: "₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "smirnov", name: "Смирнов", rating: 4.7, usp: "Уютная кофейня в историческом здании", priceIndex: "₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "surf-coffee", name: "Surf Coffee x Port", rating: 4.8, usp: "Калифорнийский вайб на Пушкинской", priceIndex: "₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800&h=1000" },
        ]
      },
      {
        title: "3. Концептуальные бары (Барная миля)",
        places: [
          { id: "golodranets", name: "Голодранец", rating: 4.9, usp: "Легендарный пивной бар, культовое место", priceIndex: "₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "shanghai-12", name: "Shanghai 12", rating: 4.8, usp: "Спикизи-бар с азиатскими мотивами и секретным входом", priceIndex: "₽₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "hrustal", name: "Хрусталь", rating: 4.7, usp: "Интеллигентная рюмочная с локальными настойками", priceIndex: "₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1560508180-03f285f67ded?auto=format&fit=crop&q=80&w=800&h=1000" },
          { id: "siyanie", name: "Сияние", rating: 4.8, usp: "Винный бар во дворике с огоньками", priceIndex: "₽₽₽", district: "Центр", imageUrl: "https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?auto=format&fit=crop&q=80&w=800&h=1000" },
        ]
      },
      {
        title: "4. Ночные клубы & Техно-споты",
        places: generateMockPlaces(["Линия", "Embargo Вилла", "Heaven", "Чё Почём"], "Центр", "₽₽₽")
      },
      {
        title: "5. Гастромаркеты & Фуд-холлы",
        places: generateMockPlaces(["Фудмаркет «Галерея Astor»", "Гастродвор на Табачке", "Центральный Рынок (Фуд-зона)", "Вокруг Света"], "Центр", "₽₽")
      },
      {
        title: "6. Премиальные лаунжи & Кальянные",
        places: generateMockPlaces(["Tangiers Lounge", "HookahPlace Пушкинская", "Мята Lounge Premium", "Дымзавод"], "Центр", "₽₽₽")
      }
    ]
  },
  {
    title: "II. Прогулки и Городская Атмосфера",
    categories: [
      {
        title: "7. Набережные & Прогулочные зоны",
        places: generateMockPlaces(["Набережная реки Дон", "Улица Пушкинская", "Переулок Соборный", "Улица Большая Садовая"], "Центр", "Free")
      },
      {
        title: "8. Парки & Зеленые зоны",
        places: generateMockPlaces(["Парк Революции", "Парк Горького", "Левобережный парк", "Ботанический сад ЮФУ"], "Центр/Левбердон", "Free")
      },
      {
        title: "9. Исторические атмосферные локации",
        places: generateMockPlaces(["Парамоновские склады", "Подземные переходы с мозаиками", "Богатяновский спуск", "Дворики улицы Шаумяна"], "Центр", "Free")
      },
      {
        title: "10. Смотровые площадки & Крыши",
        places: generateMockPlaces(["Смотровая площадка на Седова", "Терраса ресторана Lilo", "Крыша БЦ «Лига Наций»", "Площадка у памятника Стачке 1902 года"], "Разные", "Free/₽₽₽")
      },
      {
        title: "11. Локации для фотосессий (Инстаграм-споты)",
        places: generateMockPlaces(["Оранжерея Ботанического сада", "Здание Городской Думы", "Арт-кластер D3", "Ажурный мост в парке Авиаторов"], "Разные", "Free")
      }
    ]
  },
  {
    title: "III. Культура, Искусство & Образование",
    categories: [
      {
        title: "12. Театры & Перформансы",
        places: generateMockPlaces(["Театр драмы им. Максима Горького", "Ростовский Музыкальный театр", "Молодежный театр (РАМТ)", "Театр «Муха»"], "Центр", "₽₽")
      },
      {
        title: "13. Музеи & Арт-галереи",
        places: generateMockPlaces(["Шолохов-центр", "РОМИИ", "Галерея М2", "Краеведческий музей"], "Центр", "₽")
      },
      {
        title: "14. Креативные кластеры & Пространства",
        places: generateMockPlaces(["Кластер «Табачка»", "Макаронка", "C-Space", "Творческое пространство «В порядке вещей»"], "Центр", "₽")
      },
      {
        title: "15. Книжные споты & Лектории",
        places: generateMockPlaces(["Донская государственная публичная библиотека", "Лекторий «Маяк»", "Книжный магазин «Чарли»", "Культурный центр «Степь»"], "Центр", "Free/₽")
      },
      {
        title: "16. Концептуальные кинотеатры",
        places: generateMockPlaces(["Горизонт CINEMA&EMOTIONS", "Дом Кино", "Большой", "Кинотеатр под открытым небом"], "Разные", "₽₽")
      }
    ]
  },
  {
    title: "IV. Активный отдых, Спорт & Экстрим",
    categories: [
      {
        title: "17. Спортивные локации",
        places: generateMockPlaces(["Ростов Арена", "Скалодром «Вверх»", "Ледовый дворец «Ice Arena»", "Картинг-центр «Ле-Ман»"], "Разные", "₽₽")
      },
      {
        title: "18. Экстремальный отдых",
        places: generateMockPlaces(["Rostov Extreme", "Аэроклуб «Доступное небо»", "Don-Moto", "Пейнтбольный клуб «Экстремал»"], "За городом", "₽₽₽")
      },
      {
        title: "19. Водный отдых & Яхтинг",
        places: generateMockPlaces(["ДонТур", "Яхт-клуб «Аврал»", "Rostov SUP", "South Wake Park"], "Дон", "₽₽₽")
      },
      {
        title: "20. VR-арены & Киберспорт",
        places: generateMockPlaces(["Portal VR", "CyberX", "True VR", "Black Star Gaming"], "Центр", "₽₽")
      },
      {
        title: "21. Иммерсивные квесты",
        places: generateMockPlaces(["iLocked", "Клаустрофобия", "Пятый угол", "Паника"], "Центр", "₽₽")
      }
    ]
  },
  {
    title: "V. Развлечения, Шоу & События",
    categories: [
      {
        title: "22. Стендап & Комеди-площадки",
        places: generateMockPlaces(["Stand Up Bar Rostov", "Стендап Хаус", "Бар O.W. Grant", "Клуб «Чехов»"], "Центр", "₽₽")
      },
      {
        title: "23. Караоке-клубы премиум-класса",
        places: generateMockPlaces(["Voice", "Синематограф", "Royal ViP", "Браво"], "Центр", "₽₽₽")
      },
      {
        title: "24. Концертные площадки & Фестивали",
        places: generateMockPlaces(["Rostov Roof Live", "Кроп Арена", "ДонЭкспоцентр", "Фестивальная зона «Левобережный»"], "Разные", "₽₽")
      },
      {
        title: "25. Творческие мастер-классы",
        places: generateMockPlaces(["Гончарная студия «Колокол»", "Кулинарная студия «Cream»", "Арт-студия «Палитра»", "Студия флористики «Vole»"], "Центр", "₽₽")
      }
    ]
  },
  {
    title: "VI. Релакс, Семья и Загородный отдых",
    categories: [
      {
        title: "26. Премиум СПА & Термы",
        places: generateMockPlaces(["H2O Парк", "City Creek", "Султан Спа", "Белуга Спа"], "Разные", "₽₽₽")
      },
      {
        title: "27. Загородный отдых & Левбердон",
        places: generateMockPlaces(["Уткино Country House", "Графский Парк", "Петровский Причал", "Высокий берег"], "Область/Левбердон", "₽₽₽₽")
      },
      {
        title: "28. Места для свиданий (Романтика)",
        places: generateMockPlaces(["Оранжерея Ботанического сада", "Ресторан «Лео Вин и Кухня»", "Секретный дворик Setter's", "Прогулка на катере под Ворошиловским мостом"], "Разные", "₽₽₽")
      },
      {
        title: "29. Семейный отдых & Зоопарки",
        places: generateMockPlaces(["Ростовский Зоопарк", "Кидбург", "Джоки Джоя", "Трогательный зоопарк"], "Разные", "₽₽")
      },
      {
        title: "30. Боулинг & Бильярд клубы",
        places: generateMockPlaces(["Боулинг в ТРК «Горизонт»", "Бильярдный клуб «Олимп»", "Бильярдный клуб «Охота»", "Strike"], "Разные", "₽₽")
      }
    ]
  }
];
