const RU_TO_UA_WORD_MAP = new Map([
    ['а', 'а'],
    ['без', 'без'],
    ['будь', 'будь'],
    ['быть', 'бути'],
    ['вас', 'вас'],
    ['вам', 'вам'],
    ['ваш', 'ваш'],
    ['ваша', 'ваша'],
    ['ваше', 'ваше'],
    ['ваши', 'ваші'],
    ['в', 'в'],
    ['вместе', 'разом'],
    ['все', 'усе'],
    ['всегда', 'завжди'],
    ['всех', 'усіх'],
    ['вы', 'ви'],
    ['где', 'де'],
    ['героям', 'героям'],
    ['год', 'рік'],
    ['годом', 'роком'],
    ['день', 'день'],
    ['дела', 'справи'],
    ['дело', 'справа'],
    ['для', 'для'],
    ['добро', 'добро'],
    ['дочь', 'донька'],
    ['дочка', 'донька'],
    ['друг', 'друг'],
    ['друга', 'друга'],
    ['друзья', 'друзі'],
    ['жизнь', 'життя'],
    ['здравствуй', 'привіт'],
    ['здравствуйте', 'добрий день'],
    ['и', 'і'],
    ['из', 'з'],
    ['или', 'або'],
    ['их', 'їх'],
    ['класс', 'клас'],
    ['классно', 'класно'],
    ['когда', 'коли'],
    ['как', 'як'],
    ['какая', 'яка'],
    ['какие', 'які'],
    ['какой', 'який'],
    ['каталог', 'каталог'],
    ['киев', 'київ'],
    ['кошка', 'кішка'],
    ['кот', 'кіт'],
    ['котик', 'котик'],
    ['круто', 'круто'],
    ['крутой', 'крутий'],
    ['крутая', 'крута'],
    ['красивый', 'гарний'],
    ['красивая', 'гарна'],
    ['красивое', 'гарне'],
    ['красиво', 'гарно'],
    ['кто', 'хто'],
    ['любимый', 'улюблений'],
    ['любимая', 'улюблена'],
    ['любимое', 'улюблене'],
    ['люблю', 'люблю'],
    ['любовь', 'любов'],
    ['лучшая', 'найкраща'],
    ['лучшее', 'найкраще'],
    ['лучшие', 'найкращі'],
    ['лучший', 'найкращий'],
    ['мама', 'мама'],
    ['мир', 'мир'],
    ['мечта', 'мрія'],
    ['меня', 'мене'],
    ['мне', 'мені'],
    ['мой', 'мій'],
    ['мои', 'мої'],
    ['моя', 'моя'],
    ['мое', 'моє'],
    ['мы', 'ми'],
    ['на', 'на'],
    ['над', 'над'],
    ['надежда', 'надія'],
    ['навсегда', 'назавжди'],
    ['начать', 'почати'],
    ['наша', 'наша'],
    ['наше', 'наше'],
    ['наши', 'наші'],
    ['наш', 'наш'],
    ['но', 'але'],
    ['новым', 'новим'],
    ['о', 'про'],
    ['об', 'про'],
    ['он', 'він'],
    ['она', 'вона'],
    ['они', 'вони'],
    ['от', 'від'],
    ['очень', 'дуже'],
    ['папа', 'тато'],
    ['подарок', 'подарунок'],
    ['подарки', 'подарунки'],
    ['победа', 'перемога'],
    ['по', 'по'],
    ['под', 'під'],
    ['пожалуйста', 'будь ласка'],
    ['посмотреть', 'переглянути'],
    ['почему', 'чому'],
    ['при', 'при'],
    ['привет', 'привіт'],
    ['принт', 'принт'],
    ['про', 'про'],
    ['размер', 'розмір'],
    ['рождения', 'народження'],
    ['с', 'з'],
    ['самая', 'найбільш'],
    ['самое', 'найбільш'],
    ['самый', 'найбільш'],
    ['свобода', 'свобода'],
    ['семья', 'сімʼя'],
    ['семье', 'сімʼї'],
    ['семью', 'сімʼю'],
    ['сестра', 'сестра'],
    ['сегодня', 'сьогодні'],
    ['сила', 'сила'],
    ['слава', 'слава'],
    ['собака', 'собака'],
    ['со', 'з'],
    ['спасибо', 'дякую'],
    ['супер', 'супер'],
    ['счастье', 'щастя'],
    ['сын', 'син'],
    ['там', 'там'],
    ['тебе', 'тобі'],
    ['тебя', 'тебе'],
    ['текст', 'текст'],
    ['термокружка', 'термочашка'],
    ['только', 'лише'],
    ['тут', 'тут'],
    ['ты', 'ти'],
    ['твой', 'твій'],
    ['твои', 'твої'],
    ['твоя', 'твоя'],
    ['твое', 'твоє'],
    ['украина', 'україна'],
    ['улыбка', 'усмішка'],
    ['хорошо', 'добре'],
    ['цвет', 'колір'],
    ['что', 'що'],
    ['это', 'це'],
    ['этот', 'цей'],
    ['эта', 'ця'],
    ['эти', 'ці'],
    ['нет', 'ні'],
    ['да', 'так'],
    ['я', 'я']
]);

const RU_TO_UA_PHRASE_MAP = new Map([
    ['добро пожаловать', 'ласкаво просимо'],
    ['с днем рождения', 'з днем народження'],
    ['с днём рождения', 'з днем народження'],
    ['с новым годом', 'з новим роком'],
    ['слава украине', 'слава україні'],
    ['героям слава', 'героям слава'],
    ['спокойной ночи', 'на добраніч']
]);

const CYRILLIC_TOKEN_REGEX = /[А-Яа-яЁёІіЇїЄєҐґ'-]+/g;
const DEFAULT_APPAREL_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'];
const HOODIE_APPAREL_SIZES = ['S', 'M', 'L', 'XL', '2XL'];
const APPAREL_PLUS_SIZE_CODE = '3XL';
const APPAREL_PLUS_SIZE_SURCHARGE = 200;

// Налаштування доплат за кожен додатковий принт по зонах (грн)
const EXTRA_MAIN_ZONE_SURCHARGE = {
    'tee-a7': 120,
    'tee-a6': 150,
    'tee-a5': 200,
    'tee-a4': 250,
    'tee-a3': 300,
    'tee-a2': 350
};

const PRINT_ZONES_CATALOG = {
    front: {
        id: 'front',
        label: 'Перед',
        shortLabel: 'Перед',
        kind: 'main'
    },
    back: {
        id: 'back',
        label: 'Спина',
        shortLabel: 'Спина',
        kind: 'main'
    },
    sleeve_left: {
        id: 'sleeve_left',
        label: 'Лівий рукав',
        shortLabel: 'Лів. рукав',
        kind: 'fixed',
        price: 180,
        format: {
            id: 'zone-sleeve-left',
            label: 'Лівий рукав',
            widthMm: 110,
            heightMm: 430,
            top: 17,
            left: 50,
            width: 17,
            height: 64,
            radius: 10,
            price: 180,
            note: 'Макс. зона на лівому рукаві (до 11 × 43 см).'
        }
    },
    sleeve_right: {
        id: 'sleeve_right',
        label: 'Правий рукав',
        shortLabel: 'Прав. рукав',
        kind: 'fixed',
        price: 180,
        format: {
            id: 'zone-sleeve-right',
            label: 'Правий рукав',
            widthMm: 110,
            heightMm: 430,
            top: 17,
            left: 50,
            width: 17,
            height: 64,
            radius: 10,
            price: 180,
            note: 'Макс. зона на правому рукаві (до 11 × 43 см).'
        }
    },
    hood_left: {
        id: 'hood_left',
        label: 'Капюшон (лівий бік)',
        shortLabel: 'Капюшон (ліво)',
        kind: 'fixed',
        price: 200,
        format: {
            id: 'zone-hood-left',
            label: 'Капюшон (лівий)',
            widthMm: 170,
            heightMm: 170,
            top: 30.5,
            left: 50,
            width: 34,
            height: 37,
            radius: 12,
            price: 200,
            note: 'Друк на лівому боці капюшона (до 17 × 17 см).'
        }
    },
    hood_right: {
        id: 'hood_right',
        label: 'Капюшон (правий бік)',
        shortLabel: 'Капюшон (право)',
        kind: 'fixed',
        price: 200,
        format: {
            id: 'zone-hood-right',
            label: 'Капюшон (правий)',
            widthMm: 170,
            heightMm: 170,
            top: 30.5,
            left: 50,
            width: 34,
            height: 37,
            radius: 12,
            price: 200,
            note: 'Друк на правому боці капюшона (до 17 × 17 см).'
        }
    },
    tag: {
        id: 'tag',
        label: 'Бірка',
        shortLabel: 'Бірка',
        kind: 'fixed',
        price: 120,
        format: {
            id: 'zone-tag',
            label: 'Бірка',
            widthMm: 70,
            heightMm: 50,
            top: 27,
            left: 50,
            width: 24,
            height: 14,
            radius: 8,
            price: 120,
            note: 'Друк всередині на місці бірки (7 × 5 см).'
        }
    }
};
const MAX_UPLOAD_ABSOLUTE_BYTES = 80 * 1024 * 1024;
const MAX_UPLOAD_DIRECT_BYTES = Math.round(1.5 * 1024 * 1024);
const MAX_UPLOAD_TARGET_BYTES = Math.round(1.25 * 1024 * 1024);
const MAX_UPLOAD_SIDE = 2600;
const HEAVY_UPLOAD_QUALITY_STEPS = [0.92, 0.88, 0.84, 0.8, 0.76, 0.72];
const MAX_ORDER_REQUEST_BYTES = Math.floor(4.4 * 1024 * 1024);
const CUSTOM_CART_ORDER_HEADROOM_BYTES = 512 * 1024;
const FALLBACK_IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.bmp', '.avif', '.jfif', '.pjpeg', '.pjp'];
const UNSUPPORTED_EDITOR_IMAGE_EXTENSIONS = ['.gif', '.heic', '.heif', '.tif', '.tiff', '.svg'];
const UNSUPPORTED_EDITOR_IMAGE_MIME_TYPES = new Set([
    'image/gif',
    'image/heic',
    'image/heic-sequence',
    'image/heif',
    'image/heif-sequence',
    'image/svg+xml',
    'image/tif',
    'image/tiff'
]);
const CUSTOM_ORDER_SUPPORT_THRESHOLD = 2;
const CUSTOM_ORDER_SUPPORT_MESSAGE = 'Якщо плануєш велике замовлення кастомних товарів, краще заздалегідь звернутися до підтримки, щоб уточнити дизайн.';
const CUSTOM_ORDER_SUPPORT_NOTICE_STORAGE_KEY = 'upf_custom_order_support_notice_v1';
const CART_ADD_FAILURE_TOAST_MESSAGE = 'На жаль, файл завеликий для завантаження в кошик. Зверніться до підтримки, і ми допоможемо завантажити файл ^_^';
const CART_ADD_FAILURE_TOAST_DURATION = 7000;
const CANVAS_OPTIMIZABLE_MIME_TYPES = new Set([
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'image/bmp',
    'image/avif'
]);

const Editor = {
    products: [
        {
            id: 'tshirt-white',
            name: 'Футболка',
            shortName: 'Футболка',
            icon: 'fa-shirt',
            artKind: 'tshirt',
            image: 'images/edtirofotik/photo_11_2026-12-13_20-16-56.jpg',
            imageAlt: 'Футболка для друку',
            kind: 'apparel',
            previewWidth: 840,
            price: 650,
            colorLabel: 'Білий',
            swatch: '#ffffff',
            defaultVariantId: 'white',
            defaultFormatId: 'tee-a3',
            zones: ['front', 'back', 'sleeve_left', 'sleeve_right', 'tag'],
            photoZoneBoxes: {
                sleeve_left: { top: 33, left: 51, width: 24, height: 36, radius: 10 },
                sleeve_right: { top: 33, left: 45, width: 24, height: 35, radius: 10 },
                tag: { top: 37, left: 50, width: 30, height: 21, radius: 10 }
            },
            zoneFormatOverrides: {
                sleeve_left: { widthMm: 100, heightMm: 120, note: 'Компактний принт на лівому рукаві футболки (до 10 × 12 см).' },
                sleeve_right: { widthMm: 100, heightMm: 120, note: 'Компактний принт на правому рукаві футболки (до 10 × 12 см).' }
            },
            variants: [
                {
                    id: 'white',
                    label: 'Біла',
                    colorLabel: 'Білий',
                    swatch: '#f1f5f9',
                    image: 'images/edtirofotik/photo_11_2026-12-13_20-16-56.jpg',
                    imageAlt: 'Біла футболка для друку',
                    photoZoneBoxes: {
                        sleeve_left: { top: 33, left: 51, width: 24, height: 36, radius: 10 },
                        sleeve_right: { top: 33, left: 45, width: 24, height: 35, radius: 10 }
                    },
                    zoneImages: {
                        front: 'images/edtirofotik/photo_11_2026-12-13_20-16-56.jpg',
                        back: 'images/edtirofotik/photo_13_2026-12-13_20-16-56.jpg',
                        sleeve_left: 'images/edtirofotik/photo_12_2026-12-13_20-16-56.jpg',
                        sleeve_right: 'images/edtirofotik/photo_14_2026-12-13_20-16-56.jpg',
                        tag: 'images/edtirofotik/photo_15_2026-12-13_20-16-56.jpg'
                    }
                },
                {
                    id: 'black',
                    label: 'Чорна',
                    colorLabel: 'Чорний',
                    swatch: '#0f172a',
                    image: 'images/edtirofotik/photo_20_2026-12-13_20-16-56.jpg',
                    imageAlt: 'Чорна футболка для друку',
                    photoZoneBoxes: {
                        sleeve_left: { top: 32, left: 60, width: 23, height: 36, radius: 10 },
                        sleeve_right: { top: 33, left: 46, width: 24, height: 35, radius: 10 }
                    },
                    zoneImages: {
                        front: 'images/edtirofotik/photo_20_2026-12-13_20-16-56.jpg',
                        back: 'images/edtirofotik/photo_18_2026-12-13_20-16-56.jpg',
                        sleeve_left: 'images/edtirofotik/photo_19_2026-12-13_20-16-56.jpg',
                        sleeve_right: 'images/edtirofotik/photo_17_2026-12-13_20-16-56.jpg',
                        tag: 'images/edtirofotik/photo_16_2026-12-13_20-16-56.jpg'
                    }
                }
            ],
            description: 'Перед, спина, два рукави та зона під біркою.',
            material: '100% бавовна, 180 г/м²',
            printTech: 'DTG, DTF та термоперенос',
            leadTime: '3-5 робочих днів',
            maxPrintHint: 'до 42 x 59.4 см + спина, рукави та бірка',
            printHint: 'Залишай 2-3 см від краю без важливих елементів — так дизайн виглядатиме чисто після друку.',
            text: { min: 14, max: 52, default: 28 },
            printArea: { top: 24, left: 50, width: 34, height: 43, radius: 12 },
            formats: [
                { id: 'tee-a7', label: 'A7', widthMm: 74, heightMm: 105, width: 11, height: 10, top: 27, left: 59, backWidth: 12, backHeight: 11, backTop: 26, backLeft: 50, vectorWidth: 11, vectorHeight: 10, vectorTop: 31, vectorLeft: 57, price: 550, note: 'Компактний формат для мінімалістичних акцентів.' },
                { id: 'tee-a6', label: 'A6', widthMm: 105, heightMm: 148, width: 14, height: 15, top: 27, left: 58, backWidth: 15, backHeight: 16, backTop: 25, backLeft: 50, vectorWidth: 14, vectorHeight: 15, vectorTop: 30, vectorLeft: 56, price: 580, note: 'Невеликий формат для акуратного принта.' },
                { id: 'tee-a5', label: 'A5', widthMm: 148, heightMm: 210, width: 20, height: 23, top: 26, left: 50, backWidth: 22, backHeight: 24, backTop: 24, backLeft: 50, vectorWidth: 20, vectorHeight: 24, vectorTop: 29, vectorLeft: 50, price: 600, note: 'Акуратний варіант для невеликих написів і знаків.' },
                { id: 'tee-a4', label: 'A4', widthMm: 210, heightMm: 297, width: 27, height: 32, top: 25, left: 50, backWidth: 28, backHeight: 33, backTop: 23, backLeft: 50, vectorWidth: 26, vectorHeight: 33, vectorTop: 28, vectorLeft: 50, price: 620, note: 'Комфортний формат для логотипів і середніх макетів.' },
                { id: 'tee-a3', label: 'A3', widthMm: 297, heightMm: 420, width: 34, height: 43, top: 24, left: 50, backWidth: 35, backHeight: 45, backTop: 22, backLeft: 50, vectorWidth: 34, vectorHeight: 40, vectorTop: 28, vectorLeft: 50, price: 650, note: 'Стандартна зона для центрального принта.' },
                { id: 'tee-a2', label: 'A2', widthMm: 420, heightMm: 594, width: 38, height: 50, top: 23, left: 50, backWidth: 39, backHeight: 52, backTop: 21, backLeft: 50, vectorWidth: 38, vectorHeight: 45, vectorTop: 27, vectorLeft: 50, price: 750, note: 'Максимальна фронтальна зона для великих ілюстрацій.' }
            ]
        },
        {
            id: 'longsleeve',
            name: 'Лонгслів',
            shortName: 'Лонгслів',
            icon: 'fa-shirt',
            artKind: 'longsleeve',
            image: 'images/edtirofotik/photo_10_2026-12-13_20-21-26.jpg',
            imageAlt: 'Лонгслів для друку',
            kind: 'apparel',
            previewWidth: 840,
            price: 850,
            colorLabel: 'Чорний',
            swatch: '#0f172a',
            defaultVariantId: 'black',
            defaultFormatId: 'tee-a3',
            zones: ['front', 'back', 'sleeve_left', 'sleeve_right', 'tag'],
            photoZoneBoxes: {
                sleeve_left: { top: 24, left: 50, width: 15, height: 64, radius: 10 },
                sleeve_right: { top: 24, left: 50, width: 15, height: 64, radius: 10 },
                tag: { top: 37, left: 50, width: 30, height: 21, radius: 10 }
            },
            variants: [
                {
                    id: 'black',
                    label: 'Чорний',
                    colorLabel: 'Чорний',
                    swatch: '#0f172a',
                    image: 'images/edtirofotik/photo_10_2026-12-13_20-21-26.jpg',
                    imageAlt: 'Чорний лонгслів для друку',
                    zoneImages: {
                        front: 'images/edtirofotik/photo_10_2026-12-13_20-21-26.jpg',
                        back: 'images/edtirofotik/photo_8_2026-12-13_20-21-26.jpg',
                        sleeve_left: 'images/edtirofotik/photo_7_2026-12-13_20-21-26.jpg',
                        sleeve_right: 'images/edtirofotik/photo_9_2026-12-13_20-21-26.jpg',
                        tag: 'images/edtirofotik/photo_6_2026-12-13_20-21-26.jpg'
                    }
                },
                {
                    id: 'white',
                    label: 'Білий',
                    colorLabel: 'Білий',
                    swatch: '#f1f5f9',
                    image: 'images/edtirofotik/photo_5_2026-12-13_20-21-26.jpg',
                    imageAlt: 'Білий лонгслів для друку',
                    zoneImages: {
                        front: 'images/edtirofotik/photo_5_2026-12-13_20-21-26.jpg',
                        back: 'images/edtirofotik/photo_4_2026-12-13_20-21-26.jpg',
                        sleeve_left: 'images/edtirofotik/photo_3_2026-12-13_20-21-26.jpg',
                        sleeve_right: 'images/edtirofotik/photo_2_2026-12-13_20-21-26.jpg',
                        tag: 'images/edtirofotik/photo_1_2026-12-13_20-21-26.jpg'
                    }
                }
            ],
            description: 'Перед, спина, лівий і правий рукави та внутрішня бірка.',
            material: '100% бавовна, 200 г/м²',
            printTech: 'DTG, DTF та термоперенос',
            leadTime: '3-5 робочих днів',
            maxPrintHint: 'Перед/спина до A2 • рукави 11 x 43 см • бірка 7 x 5 см',
            printHint: 'Обирай кожну потрібну зону вище — рукави позначаються зі сторони того, хто носить виріб.',
            text: { min: 14, max: 52, default: 28 },
            printArea: { top: 23, left: 50, width: 34, height: 42, radius: 12 },
            formats: [
                { id: 'tee-a7', label: 'A7', widthMm: 74, heightMm: 105, width: 11, height: 10, top: 27, left: 58, backWidth: 12, backHeight: 11, backTop: 26, backLeft: 50, vectorWidth: 11, vectorHeight: 10, vectorTop: 32, vectorLeft: 56, price: 750, note: 'Компактний принт.' },
                { id: 'tee-a6', label: 'A6', widthMm: 105, heightMm: 148, width: 14, height: 15, top: 26, left: 58, backWidth: 15, backHeight: 16, backTop: 25, backLeft: 50, vectorWidth: 14, vectorHeight: 14, vectorTop: 31, vectorLeft: 55, price: 780, note: 'Невеликий акцентний формат.' },
                { id: 'tee-a5', label: 'A5', widthMm: 148, heightMm: 210, width: 20, height: 22, top: 25, left: 50, backWidth: 22, backHeight: 23, backTop: 24, backLeft: 50, vectorWidth: 20, vectorHeight: 22, vectorTop: 30, vectorLeft: 50, price: 800, note: 'Акуратний центральний або грудний формат.' },
                { id: 'tee-a4', label: 'A4', widthMm: 210, heightMm: 297, width: 27, height: 31, top: 24, left: 50, backWidth: 28, backHeight: 32, backTop: 23, backLeft: 50, vectorWidth: 26, vectorHeight: 30, vectorTop: 29, vectorLeft: 50, price: 820, note: 'Середній формат для логотипів і артів.' },
                { id: 'tee-a3', label: 'A3', widthMm: 297, heightMm: 420, width: 34, height: 42, top: 23, left: 50, backWidth: 35, backHeight: 44, backTop: 22, backLeft: 50, vectorWidth: 34, vectorHeight: 37, vectorTop: 29, vectorLeft: 50, price: 850, note: 'Стандартний великий принт.' },
                { id: 'tee-a2', label: 'A2', widthMm: 420, heightMm: 594, width: 38, height: 50, top: 22, left: 50, backWidth: 39, backHeight: 52, backTop: 21, backLeft: 50, vectorWidth: 37, vectorHeight: 42, vectorTop: 28, vectorLeft: 50, price: 950, note: 'Максимальна зона на переді або спині.' }
            ]
        },
        {
            id: 'sweatshirt',
            name: 'Світшот',
            shortName: 'Світшот',
            icon: 'fa-shirt',
            artKind: 'sweatshirt',
            image: 'images/edtirofotik/photo_1_2026-12-13_20-16-56.jpg',
            imageAlt: 'Світшот для друку',
            kind: 'apparel',
            previewWidth: 840,
            price: 1200,
            colorLabel: 'Чорний',
            swatch: '#0f172a',
            defaultVariantId: 'black',
            defaultFormatId: 'tee-a3',
            zones: ['front', 'back', 'sleeve_left', 'sleeve_right', 'tag'],
            photoZoneBoxes: {
                sleeve_left: { top: 23, left: 50, width: 17, height: 62, radius: 10 },
                sleeve_right: { top: 23, left: 50, width: 17, height: 62, radius: 10 },
                tag: { top: 38, left: 50, width: 30, height: 21, radius: 10 }
            },
            variants: [
                {
                    id: 'black',
                    label: 'Чорний',
                    colorLabel: 'Чорний',
                    swatch: '#0f172a',
                    image: 'images/edtirofotik/photo_1_2026-12-13_20-16-56.jpg',
                    imageAlt: 'Чорний світшот для друку',
                    zoneImages: {
                        front: 'images/edtirofotik/photo_1_2026-12-13_20-16-56.jpg',
                        back: 'images/edtirofotik/photo_2_2026-12-13_20-16-56.jpg',
                        sleeve_left: 'images/edtirofotik/photo_3_2026-12-13_20-16-56.jpg',
                        sleeve_right: 'images/edtirofotik/photo_4_2026-12-13_20-16-56.jpg',
                        tag: 'images/edtirofotik/photo_5_2026-12-13_20-16-56.jpg'
                    }
                },
                {
                    id: 'white',
                    label: 'Білий',
                    colorLabel: 'Білий',
                    swatch: '#f1f5f9',
                    image: 'images/edtirofotik/photo_7_2026-12-13_20-16-56.jpg',
                    imageAlt: 'Білий світшот для друку',
                    zoneImages: {
                        front: 'images/edtirofotik/photo_7_2026-12-13_20-16-56.jpg',
                        back: 'images/edtirofotik/photo_8_2026-12-13_20-16-56.jpg',
                        sleeve_left: 'images/edtirofotik/photo_6_2026-12-13_20-16-56.jpg',
                        sleeve_right: 'images/edtirofotik/photo_9_2026-12-13_20-16-56.jpg',
                        tag: 'images/edtirofotik/photo_10_2026-12-13_20-16-56.jpg'
                    }
                }
            ],
            description: 'Перед, спина, два рукави та зона під біркою.',
            material: 'Трьохнитка бавовна/поліестер, 320 г/м²',
            printTech: 'DTG, DTF та термоперенос',
            leadTime: '3-5 робочих днів',
            maxPrintHint: 'Перед/спина до A3 • рукави 11 x 43 см • бірка 7 x 5 см',
            printHint: 'Залишай 2-3 см від швів, щоб друк рівно лягав на щільну тканину.',
            text: { min: 14, max: 52, default: 28 },
            printArea: { top: 25, left: 50, width: 35, height: 42, radius: 12 },
            formats: [
                { id: 'tee-a6', label: 'A6', widthMm: 105, heightMm: 148, width: 14, height: 15, top: 28, left: 59, backWidth: 15, backHeight: 15, backTop: 27, backLeft: 50, vectorWidth: 14, vectorHeight: 14, vectorTop: 30, vectorLeft: 55, price: 1050, note: 'Невеликий формат для акуратного логотипу.' },
                { id: 'tee-a5', label: 'A5', widthMm: 148, heightMm: 210, width: 20, height: 22, top: 27, left: 50, backWidth: 22, backHeight: 23, backTop: 26, backLeft: 50, vectorWidth: 20, vectorHeight: 22, vectorTop: 29, vectorLeft: 50, price: 1100, note: 'Акуратний варіант для написів і знаків.' },
                { id: 'tee-a4', label: 'A4', widthMm: 210, heightMm: 297, width: 27, height: 31, top: 26, left: 50, backWidth: 28, backHeight: 32, backTop: 25, backLeft: 50, vectorWidth: 26, vectorHeight: 31, vectorTop: 29, vectorLeft: 50, price: 1150, note: 'Комфортний формат для середніх макетів.' },
                { id: 'tee-a3', label: 'A3', widthMm: 297, heightMm: 420, width: 35, height: 42, top: 25, left: 50, backWidth: 36, backHeight: 43, backTop: 24, backLeft: 50, vectorWidth: 35, vectorHeight: 39, vectorTop: 28, vectorLeft: 50, price: 1200, note: 'Стандартна велика зона на грудях або спині.' }
            ]
        },
        {
            id: 'hoodie-black',
            name: 'Худі',
            shortName: 'Худі',
            icon: 'fa-shirt',
            artKind: 'hoodie',
            image: 'images/edtirofotik/photo_6_2026-12-13_20-03-45.jpg',
            imageAlt: 'Худі для друку',
            kind: 'apparel',
            previewWidth: 840,
            price: 1450,
            colorLabel: 'Чорний',
            swatch: '#0f172a',
            defaultVariantId: 'black',
            defaultFormatId: 'tee-a3',
            zones: ['front', 'back', 'sleeve_left', 'sleeve_right', 'hood_left', 'hood_right', 'tag'],
            photoZoneBoxes: {
                sleeve_left: { top: 25, left: 50, width: 15, height: 60, radius: 10 },
                sleeve_right: { top: 25, left: 50, width: 15, height: 60, radius: 10 },
                hood_left: { top: 22, left: 53, width: 34, height: 36, radius: 12 },
                hood_right: { top: 22, left: 47, width: 34, height: 36, radius: 12 },
                tag: { top: 40, left: 50, width: 28, height: 19, radius: 10 }
            },
            variants: [
                {
                    id: 'black',
                    label: 'Чорний',
                    colorLabel: 'Чорний',
                    swatch: '#0f172a',
                    image: 'images/edtirofotik/photo_6_2026-12-13_20-03-45.jpg',
                    imageAlt: 'Чорне худі для друку',
                    zoneImages: {
                        front: 'images/edtirofotik/photo_6_2026-12-13_20-03-45.jpg',
                        back: 'images/edtirofotik/photo_5_2026-12-13_20-03-45.jpg',
                        sleeve_left: 'images/edtirofotik/photo_7_2026-12-13_20-03-45.jpg',
                        sleeve_right: 'images/edtirofotik/photo_3_2026-12-13_20-03-45.jpg',
                        hood_left: 'images/edtirofotik/photo_4_2026-12-13_20-03-45.jpg',
                        hood_right: 'images/edtirofotik/photo_2_2026-12-13_20-03-45.jpg',
                        tag: 'images/edtirofotik/photo_1_2026-12-13_20-03-45.jpg'
                    }
                },
                {
                    id: 'white',
                    label: 'Білий',
                    colorLabel: 'Білий',
                    swatch: '#f1f5f9',
                    image: 'images/edtirofotik/photo_1_2026-12-13_20-16-51.jpg',
                    imageAlt: 'Біле худі для друку',
                    zoneImages: {
                        front: 'images/edtirofotik/photo_1_2026-12-13_20-16-51.jpg',
                        back: 'images/edtirofotik/photo_12_2026-12-13_20-03-45.jpg',
                        sleeve_left: 'images/edtirofotik/photo_13_2026-12-13_20-03-45.jpg',
                        sleeve_right: 'images/edtirofotik/photo_10_2026-12-13_20-03-45.jpg',
                        hood_left: 'images/edtirofotik/photo_11_2026-12-13_20-03-45.jpg',
                        hood_right: 'images/edtirofotik/photo_9_2026-12-13_20-03-45.jpg',
                        tag: 'images/edtirofotik/photo_8_2026-12-13_20-03-45.jpg'
                    }
                }
            ],
            description: 'Перед, спина, два рукави, дві сторони капюшона та бірка.',
            material: 'Бавовна/поліестер, 320 г/м²',
            printTech: 'DTG, DTF та термоперенос',
            leadTime: '3-5 робочих днів',
            maxPrintHint: 'Перед/спина A3 • рукави • 2 сторони капюшона • бірка',
            printHint: 'На худі доступні принти спереду, на спині, на рукавах, на обох боках капюшона та на місці бірки.',
            text: { min: 14, max: 52, default: 28 },
            printArea: { top: 32, left: 50, width: 32, height: 30, radius: 12 },
            formats: [
                { id: 'tee-a6', label: 'A6', widthMm: 105, heightMm: 148, width: 13, height: 14, top: 35, left: 57, backWidth: 15, backHeight: 15, backTop: 35, backLeft: 50, vectorWidth: 14, vectorHeight: 13, vectorTop: 31, vectorLeft: 55, price: 1300, note: 'Невеликий формат для акуратного принта.' },
                { id: 'tee-a5', label: 'A5', widthMm: 148, heightMm: 210, width: 19, height: 19, top: 34, left: 50, backWidth: 21, backHeight: 22, backTop: 33, backLeft: 50, vectorWidth: 20, vectorHeight: 20, vectorTop: 30, vectorLeft: 50, price: 1350, note: 'Акуратний варіант для невеликих написів і знаків.' },
                { id: 'tee-a4', label: 'A4', widthMm: 210, heightMm: 297, width: 25, height: 24, top: 33, left: 50, backWidth: 27, backHeight: 30, backTop: 32, backLeft: 50, vectorWidth: 26, vectorHeight: 28, vectorTop: 29, vectorLeft: 50, price: 1400, note: 'Комфортний формат для логотипів і середніх макетів.' },
                { id: 'tee-a3', label: 'A3', widthMm: 297, heightMm: 420, width: 32, height: 30, top: 32, left: 50, backWidth: 35, backHeight: 39, backTop: 31, backLeft: 50, vectorWidth: 34, vectorHeight: 34, vectorTop: 29, vectorLeft: 50, price: 1450, note: 'Стандартна зона для центрального принта.' }
            ]
        },
        {
            id: 'mug-metal',
            name: 'Керамічна чашка',
            shortName: 'Керамічна чашка',
            icon: 'fa-mug-hot',
            image: 'images/chana.jpg',
            imageAlt: 'Керамічна чашка для друку',
            kind: 'drinkware',
            previewWidth: 780,
            price: 449,
            colorLabel: 'Біла кераміка',
            swatch: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 55%, #e2e8f0 100%)',
            defaultVariantId: 'chana-photo',
            zones: ['front'],
            variants: [
                {
                    id: 'chana-photo',
                    label: 'Фото',
                    colorLabel: 'Реальне фото',
                    swatch: 'linear-gradient(135deg, #e2e8f0 0%, #94a3b8 100%)',
                    image: 'images/chana.jpg',
                    imageAlt: 'Керамічна чашка (фото)'
                }
            ],
            description: 'Класична керамічна чашка для повсякденного використання з панорамним друком.',
            material: 'Кераміка',
            printTech: 'Сублімація та UV DTF',
            leadTime: '3-5 робочих днів',
            maxPrintHint: 'до 20 x 8.5 см',
            printHint: 'Для чашки не став важливі елементи впритул до ручки — залишай безпечний зазор по краях.',
            text: { min: 12, max: 34, default: 20 },
            printArea: { top: 16, left: 43, width: 60, height: 72, radius: 18 },
            formats: [
                { id: 'metal-wrap', label: 'Панорама 360', widthMm: 200, heightMm: 85, width: 60, height: 72, left: 43, top: 16, price: 449, note: 'Панорамний принт по всій видимій площині чашки.' }
            ]
        }
    ],

    state: {
        productId: 'tshirt-white',
        formatId: null,
        activeZoneByProduct: {},
        zoneDesignsByProduct: {},
        variantByProduct: {},
        selectedSizeByProduct: {},
        mobilePanelId: 'mobile-panel-media',
        toolsSheetOpen: false
    },

    elements: {},
    previewImageEl: null,
    imageTransformBoxEl: null,
    imageIdCounter: 0,
    imageSourceById: {},
    imageUploadPendingCount: 0,
    imageHistoryStack: [],
    isRestoringImageSnapshot: false,
    imageScaleGestureActive: false,
    designDirty: true,
    isSavingDesign: false,
    savedDesignPreview: null,
    savedCartPreview: null,
    savedSourceImages: null,
    savedDesignKey: null,
    uploadedAssetUrlByDataUrl: {},
    pendingUploadPromisesByDataUrl: {},
    imageState: { x: 0, y: 0, scale: 1, rotate: 0 },
    imageDragState: { dragging: false, pointerId: null, imageId: null, startX: 0, startY: 0, startOffsetX: 0, startOffsetY: 0, historyPushed: false },
    imageResizeState: {
        active: false,
        pointerId: null,
        axis: 'both',
        startScale: 1,
        startStretchX: 1,
        startStretchY: 1,
        startDistance: 1,
        centerX: 0,
        centerY: 0
    },
    textTranslationTimeoutId: null,
    lastCartAddFailureToastAt: 0,
    EDITOR_DRAFT_STORAGE_KEY: 'upf_editor_draft_v1',

    saveEditorDraftToStorage() {
        try {
            const payload = {
                productId: this.state.productId,
                activeZoneByProduct: this.state.activeZoneByProduct || {},
                variantByProduct: this.state.variantByProduct || {},
                selectedSizeByProduct: this.state.selectedSizeByProduct || {},
                zoneDesignsByProduct: this.state.zoneDesignsByProduct || {}
            };
            window.localStorage.setItem(this.EDITOR_DRAFT_STORAGE_KEY, JSON.stringify(payload));
        } catch (_) {
            // If inline base64 exceeds localStorage quota before cloud upload completes, fail silently.
        }
    },

    loadEditorDraftFromStorage() {
        try {
            const raw = window.localStorage.getItem(this.EDITOR_DRAFT_STORAGE_KEY);
            if (!raw) return false;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return false;

            if (parsed.productId && this.products.some((p) => p.id === parsed.productId)) {
                this.state.productId = parsed.productId;
            }
            if (parsed.activeZoneByProduct && typeof parsed.activeZoneByProduct === 'object') {
                this.state.activeZoneByProduct = parsed.activeZoneByProduct;
            }
            if (parsed.variantByProduct && typeof parsed.variantByProduct === 'object') {
                this.state.variantByProduct = parsed.variantByProduct;
            }
            if (parsed.selectedSizeByProduct && typeof parsed.selectedSizeByProduct === 'object') {
                this.state.selectedSizeByProduct = parsed.selectedSizeByProduct;
            }
            if (parsed.zoneDesignsByProduct && typeof parsed.zoneDesignsByProduct === 'object') {
                this.state.zoneDesignsByProduct = parsed.zoneDesignsByProduct;
            }
            return true;
        } catch (_) {
            return false;
        }
    },

    showCartAddFailureToast() {
        const now = Date.now();
        if (now - this.lastCartAddFailureToastAt < CART_ADD_FAILURE_TOAST_DURATION) {
            return;
        }

        this.lastCartAddFailureToastAt = now;
        window.UI?.showToast?.(CART_ADD_FAILURE_TOAST_MESSAGE, {
            tone: 'warning',
            duration: CART_ADD_FAILURE_TOAST_DURATION
        });
    },

    cacheElements() {
        this.elements = {
            productSelector: document.getElementById('product-selector'),
            mobileToolsTabs: document.getElementById('mobile-tools-tabs'),
            mobileToolTabBtns: document.querySelectorAll('.mobile-tools-tab'),
            toolPanels: document.querySelectorAll('.tool-panel'),
            editorTools: document.querySelector('.editor-tools'),
            openEditorSheetBtn: document.getElementById('open-editor-sheet-btn'),
            closeEditorSheetBtn: document.getElementById('close-editor-sheet-btn'),
            editorToolsBackdrop: document.getElementById('editor-tools-backdrop'),
            selectedProductDescription: document.getElementById('selected-product-description'),
            selectedProductChip: document.getElementById('selected-product-chip'),
            selectedProductName: document.getElementById('selected-product-name'),
            previewDetailProduct: document.getElementById('preview-detail-product'),
            previewProductPill: document.getElementById('preview-product-pill'),
            previewFormatPill: document.getElementById('preview-format-pill'),
            productFormatSummary: document.getElementById('product-format-summary'),
            previewZoneInfo: document.getElementById('preview-zone-info'),
            productColorSelectorWrap: document.getElementById('product-color-selector-wrap'),
            productColorSelector: document.getElementById('product-color-selector'),
            orderColorSelectorWrap: document.getElementById('order-color-selector-wrap'),
            orderColorSelector: document.getElementById('order-color-selector'),
            productSizeSelectorWrap: document.getElementById('product-size-selector-wrap'),
            productSizeSelector: document.getElementById('product-size-selector'),
            editorSizeChartBtn: document.getElementById('editor-size-chart-btn'),
            editorSizeChartModal: document.getElementById('editor-size-chart-modal'),
            editorSizeChartClose: document.getElementById('editor-size-chart-close'),
            editorSizeChartBackdrop: document.querySelector('[data-close-editor-size-chart]'),
            editorSizeChartTitle: document.getElementById('editor-size-chart-title'),
            editorSizeChartImage: document.getElementById('editor-size-chart-image'),
            editorFormatGuideBtn: document.getElementById('editor-format-guide-btn'),
            editorFormatGuideModal: document.getElementById('editor-format-guide-modal'),
            editorFormatGuideClose: document.getElementById('editor-format-guide-close'),
            editorFormatGuideBackdrop: document.querySelector('[data-close-editor-format-guide]'),
            productColorSwatch: document.getElementById('product-color-swatch'),
            productColorName: document.getElementById('product-color-name'),
            productMaterial: document.getElementById('product-material'),
            productPrintTech: document.getElementById('product-print-tech'),
            productLeadTime: document.getElementById('product-lead-time'),
            productMaxArea: document.getElementById('product-max-area'),
            productPrintHint: document.getElementById('product-print-hint'),
            priceValue: document.getElementById('price-value'),
            textInput: document.getElementById('text-input'),
            previewText: document.getElementById('preview-text'),
            colorPicker: document.getElementById('color-picker'),
            sizeSlider: document.getElementById('size-slider'),
            imageUpload: document.getElementById('image-upload'),
            imageUploadTrigger: document.getElementById('image-upload-trigger'),
            imageScale: document.getElementById('image-scale'),
            imageOrientationControls: document.getElementById('image-orientation-controls'),
            imageOrientationButtons: document.querySelectorAll('[data-image-orientation]'),
            imageRotateBtn: document.getElementById('image-rotate-btn'),
            imageResetBtn: document.getElementById('image-reset-btn'),
            imageRemoveBtn: document.getElementById('image-remove-btn'),
            uploadLabel: document.getElementById('upload-label'),
            uploadLabelTitle: document.getElementById('upload-label-title'),
            uploadLabelSubtitle: document.getElementById('upload-label-subtitle'),
            printArea: document.getElementById('print-area'),
            printAreaBadge: document.getElementById('print-area-badge'),
            printCanvas: document.getElementById('print-canvas'),
            printDimensions: document.getElementById('print-dimensions'),
            formatNote: document.getElementById('format-note'),
            formatButtons: document.getElementById('format-buttons'),
            productMockupImage: document.getElementById('product-mockup-image'),
            mockupContainer: document.getElementById('mockup-container'),
            mockupStage: document.getElementById('mockup-stage'),
            zoneBar: document.getElementById('editor-zone-bar'),
            zoneCounter: document.getElementById('editor-zone-counter'),
            zoneButtons: document.getElementById('editor-zone-buttons'),
            priceBreakdown: document.getElementById('price-breakdown'),
            saveDesignBtn: document.getElementById('save-design-btn'),
            addToCartBtn: document.getElementById('add-to-cart-btn')
        };
    },

    init() {
        this.cacheElements();
        if (!this.elements.productSelector || !this.elements.printArea) return;

        this.loadEditorDraftFromStorage();
        this.applyInitialRouteState();
        this.renderProductSelector();
        this.bindEvents();
        this.applySaveButtonState();
        this.selectProduct(this.state.productId, this.requestedRouteFormatId ? { formatId: this.requestedRouteFormatId } : {});
        this.requestedRouteFormatId = null;
        this.updatePreviewText();
        this.updatePreviewColor();
        this.setupUploadDragAndDrop();
        this.setupMobileTools();
        this.applyConstructorOrderControlsState();
        this.syncImageRotateButtonState();
    },

    applyInitialRouteState() {
        const params = new URLSearchParams(window.location.search);
        const requestedProduct = params.get('product');
        const requestedVariant = params.get('variant');
        const requestedFormat = params.get('format');
        const requestedText = params.get('text');
        const requestedPanel = params.get('panel');

        this.requestedRouteFormatId = requestedFormat ? String(requestedFormat).trim() : null;

        if (requestedProduct && this.products.some((product) => product.id === requestedProduct)) {
            this.state.productId = requestedProduct;
        }

        if (requestedVariant) {
            const targetProductId = requestedProduct && this.products.some((product) => product.id === requestedProduct)
                ? requestedProduct
                : this.state.productId;
            const targetProduct = this.products.find((product) => product.id === targetProductId);
            const hasVariant = Array.isArray(targetProduct?.variants)
                && targetProduct.variants.some((variant) => variant.id === requestedVariant);
            if (hasVariant) {
                this.state.variantByProduct[targetProductId] = requestedVariant;
            }
        }

        if (this.requestedRouteFormatId) {
            this.state.formatId = this.requestedRouteFormatId;
        }

        if (requestedText && this.elements.textInput) {
            this.elements.textInput.value = requestedText;
        }

        if (requestedPanel) {
            const panelId = requestedPanel === 'media'
                ? 'mobile-panel-media'
                : requestedPanel === 'text'
                    ? 'mobile-panel-text'
                    : requestedPanel === 'order'
                        ? 'mobile-panel-media'
                        : requestedPanel === 'product'
                            ? 'mobile-panel-product'
                            : null;
            if (panelId) {
                this.state.mobilePanelId = panelId;
            }
        }
    },

    bindEvents() {
        this.elements.productSelector.addEventListener('click', (event) => {
            const button = event.target.closest('[data-product-id]');
            if (!button) return;
            this.selectProduct(button.getAttribute('data-product-id'));
        });

        if (this.elements.productColorSelector) {
            this.elements.productColorSelector.addEventListener('click', (event) => {
                const button = event.target.closest('[data-variant-id]');
                if (!button) return;
                this.selectProductVariant(button.getAttribute('data-variant-id'));
            });
        }

        if (this.elements.orderColorSelector) {
            this.elements.orderColorSelector.addEventListener('click', (event) => {
                const button = event.target.closest('[data-variant-id]');
                if (!button) return;
                this.selectProductVariant(button.getAttribute('data-variant-id'));
            });
        }

        if (this.elements.productSizeSelector) {
            this.elements.productSizeSelector.addEventListener('click', (event) => {
                const button = event.target.closest('[data-product-size]');
                if (!button) return;
                this.selectProductSize(button.getAttribute('data-product-size'));
            });
        }

        this.elements.formatButtons.addEventListener('click', (event) => {
            const button = event.target.closest('[data-format-id]');
            if (!button) return;
            this.selectFormat(button.getAttribute('data-format-id'));
        });

        if (this.elements.zoneButtons) {
            this.elements.zoneButtons.addEventListener('click', (event) => {
                const button = event.target.closest('[data-zone-key]');
                if (!button) return;
                this.selectZone(button.getAttribute('data-zone-key'));
            });
        }

        if (this.elements.textInput) {
            this.elements.textInput.addEventListener('input', () => {
                this.markDesignDirty();
                this.handleTextInput();
            });
            this.elements.textInput.addEventListener('blur', () => this.translateTextInputToUkrainian());
        }
        if (this.elements.colorPicker) {
            this.elements.colorPicker.addEventListener('input', () => {
                this.markDesignDirty();
                this.updatePreviewColor();
            });
        }
        if (this.elements.sizeSlider) {
            this.elements.sizeSlider.addEventListener('input', () => {
                this.markDesignDirty();
                this.updatePreviewSize();
            });
        }
        this.elements.imageUpload.addEventListener('change', (event) => {
            const selectedFiles = Array.from(event.target.files || []);
            if (this.hasUnsupportedEditorImageFiles(selectedFiles)) {
                this.showUnsupportedImageFormatToast();
            }
            const files = this.filterUploadImageFiles(selectedFiles);
            const [file] = files;
            if (!file) {
                this.elements.imageUpload.value = '';
                return;
            }
            this.handleImageUpload(file);
        });
        this.elements.imageUploadTrigger.addEventListener('click', () => this.elements.imageUpload.click());
        this.elements.imageScale.addEventListener('pointerdown', () => {
            if (!this.previewImageEl || this.imageScaleGestureActive) return;
            this.pushImageHistorySnapshot();
            this.imageScaleGestureActive = true;
            this.markDesignDirty();
        });
        this.elements.imageScale.addEventListener('pointerup', () => {
            this.imageScaleGestureActive = false;
        });
        this.elements.imageScale.addEventListener('pointercancel', () => {
            this.imageScaleGestureActive = false;
        });
        this.elements.imageScale.addEventListener('change', () => {
            this.imageScaleGestureActive = false;
        });
        this.elements.imageScale.addEventListener('input', () => this.updateImageScale());
        if (this.elements.imageOrientationControls) {
            this.elements.imageOrientationControls.addEventListener('click', (event) => {
                const button = event.target.closest('#image-rotate-btn');
                if (!button) return;
                this.rotateImageClockwise();
            });
        }
        this.elements.saveDesignBtn?.addEventListener('click', () => this.saveCurrentDesign());
        this.elements.imageResetBtn.addEventListener('click', () => this.undoLastImageAction());
        this.elements.imageRemoveBtn.addEventListener('click', () => this.removeImage());
        this.elements.addToCartBtn.addEventListener('click', () => this.addToCartDemo());
        this.elements.productMockupImage?.addEventListener('load', () => this.updateImageTransformBox());
        this.elements.editorSizeChartBtn?.addEventListener('click', () => this.openEditorSizeChartModal());
        this.elements.editorSizeChartClose?.addEventListener('click', () => this.closeEditorSizeChartModal());
        this.elements.editorSizeChartBackdrop?.addEventListener('click', () => this.closeEditorSizeChartModal());
        this.elements.editorFormatGuideBtn?.addEventListener('click', () => this.openEditorFormatGuideModal());
        this.elements.editorFormatGuideClose?.addEventListener('click', () => this.closeEditorFormatGuideModal());
        this.elements.editorFormatGuideBackdrop?.addEventListener('click', () => this.closeEditorFormatGuideModal());

        if (this.elements.mobileToolsTabs) {
            this.elements.mobileToolsTabs.addEventListener('click', (event) => {
                const tab = event.target.closest('[data-mobile-panel]');
                if (!tab) return;
                this.activateMobilePanel(tab.getAttribute('data-mobile-panel'));
            });
        }

        if (this.elements.openEditorSheetBtn) {
            this.elements.openEditorSheetBtn.addEventListener('click', () => this.openToolsSheet());
        }

        if (this.elements.closeEditorSheetBtn) {
            this.elements.closeEditorSheetBtn.addEventListener('click', () => this.closeToolsSheet());
        }

        if (this.elements.editorToolsBackdrop) {
            this.elements.editorToolsBackdrop.addEventListener('click', () => this.closeToolsSheet());
        }

        this.elements.printArea.addEventListener('click', (event) => {
            if (event.target.closest('.preview-image') || event.target.closest('.image-transform-handle') || event.target.closest('#upload-label')) return;
            if (this.elements.textInput) {
                this.elements.textInput.focus();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.elements.editorSizeChartModal && !this.elements.editorSizeChartModal.classList.contains('hidden')) {
                this.closeEditorSizeChartModal();
                return;
            }
            if (event.key === 'Escape' && this.elements.editorFormatGuideModal && !this.elements.editorFormatGuideModal.classList.contains('hidden')) {
                this.closeEditorFormatGuideModal();
                return;
            }
            if (event.key === 'Escape' && this.state.toolsSheetOpen) {
                this.closeToolsSheet();
            }
        });
    },

    openEditorSizeChartModal() {
        this.syncEditorSizeChartModal();
        window.UI?.openModal('editor-size-chart-modal');
    },

    closeEditorSizeChartModal() {
        window.UI?.closeModal('editor-size-chart-modal');
    },

    getEditorSizeChartConfig(product = this.getSelectedProduct()) {
        if (product?.id === 'hoodie-black') {
            return {
                title: 'Таблиця розмірів для худі',
                image: 'images/setkarozmera.jpg',
                alt: 'Розмірна сітка для худі'
            };
        }

        return {
            title: 'Порівняння форматів друку',
            image: 'images/Screenshot_214%20(1).png',
            alt: 'Розмірна сітка форматів друку'
        };
    },

    syncEditorSizeChartModal(product = this.getSelectedProduct()) {
        const config = this.getEditorSizeChartConfig(product);

        if (this.elements.editorSizeChartTitle) {
            this.elements.editorSizeChartTitle.textContent = config.title;
        }

        if (this.elements.editorSizeChartImage) {
            this.elements.editorSizeChartImage.src = config.image;
            this.elements.editorSizeChartImage.alt = config.alt;
        }
    },

    openEditorFormatGuideModal() {
        window.UI?.openModal('editor-format-guide-modal');
    },

    closeEditorFormatGuideModal() {
        window.UI?.closeModal('editor-format-guide-modal');
    },

    isMobileViewport() {
        return window.matchMedia('(max-width: 768px)').matches;
    },

    setupMobileTools() {
        const sync = () => {
            this.applyMobileToolsState();
            this.applyToolsSheetState();
            this.syncUploadPromptMode();
            this.syncDesktopToolsOffset();
            this.updateImageTransformBox();
        };
        sync();
        window.addEventListener('resize', sync);
    },

    activateMobilePanel(panelId) {
        if (!panelId) return;
        this.state.mobilePanelId = panelId;
        this.applyMobileToolsState();
    },

    applyMobileToolsState() {
        const fallbackPanelId = 'mobile-panel-media';
        const panelId = document.getElementById(this.state.mobilePanelId) ? this.state.mobilePanelId : fallbackPanelId;
        this.state.mobilePanelId = panelId;

        this.elements.mobileToolTabBtns?.forEach((tab) => {
            const isActive = tab.getAttribute('data-mobile-panel') === panelId;
            tab.classList.toggle('is-active', isActive);
            tab.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        this.elements.toolPanels?.forEach((panel) => {
            panel.classList.toggle('is-active', panel.id === panelId);
        });
    },

    openToolsSheet() {
        if (!this.isMobileViewport()) return;
        this.state.toolsSheetOpen = true;
        this.applyToolsSheetState();
    },

    closeToolsSheet() {
        this.state.toolsSheetOpen = false;
        this.applyToolsSheetState();
    },

    applyToolsSheetState() {
        const isMobile = this.isMobileViewport();
        if (!isMobile) {
            this.state.toolsSheetOpen = false;
        }

        const isOpen = isMobile && this.state.toolsSheetOpen;

        if (this.elements.editorTools) {
            this.elements.editorTools.classList.toggle('is-open', isOpen);
        }

        if (this.elements.editorToolsBackdrop) {
            this.elements.editorToolsBackdrop.classList.toggle('is-open', isOpen);
        }

        if (this.elements.openEditorSheetBtn) {
            this.elements.openEditorSheetBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }

        document.body.classList.toggle('editor-sheet-open', isOpen);
    },

    syncDesktopToolsOffset() {
        const tools = this.elements.editorTools;
        const stage = this.elements.mockupStage;
        const parent = tools?.parentElement;
        if (!tools || !stage || !parent) return;

        if (!window.matchMedia('(min-width: 769px)').matches) {
            tools.style.removeProperty('margin-top');
            return;
        }

        const offset = Math.max(0, Math.round(stage.getBoundingClientRect().top - parent.getBoundingClientRect().top));
        tools.style.setProperty('margin-top', `${offset}px`, 'important');
    },

    getProductById(productId) {
        return this.products.find((product) => product.id === productId) || this.products[0];
    },

    getSelectedProduct() {
        return this.getProductById(this.state.productId);
    },

    getSelectedVariant(product = this.getSelectedProduct()) {
        const variants = Array.isArray(product.variants) ? product.variants : [];
        if (!variants.length) return null;

        const storedVariantId = this.state.variantByProduct?.[product.id];
        return variants.find((variant) => variant.id === storedVariantId)
            || variants.find((variant) => variant.id === product.defaultVariantId)
            || variants[0];
    },

    getProductZones(product = this.getSelectedProduct()) {
        if (!Array.isArray(product?.zones) || !product.zones.length) {
            return ['front'];
        }
        return product.zones;
    },

    getActiveZoneKey(product = this.getSelectedProduct()) {
        const zones = this.getProductZones(product);
        const stored = this.state.activeZoneByProduct?.[product?.id];
        if (stored && zones.includes(stored)) {
            return stored;
        }
        const fallback = zones[0] || 'front';
        if (product?.id) {
            this.state.activeZoneByProduct[product.id] = fallback;
        }
        return fallback;
    },

    getZoneDefinition(zoneKey = 'front') {
        return PRINT_ZONES_CATALOG[zoneKey] || PRINT_ZONES_CATALOG.front;
    },

    getZoneStoreForProduct(productId) {
        if (!productId) return {};
        if (!this.state.zoneDesignsByProduct[productId]) {
            this.state.zoneDesignsByProduct[productId] = {};
        }
        return this.state.zoneDesignsByProduct[productId];
    },

    isZoneFilled(product = this.getSelectedProduct(), zoneKey = this.getActiveZoneKey(product)) {
        if (!product) return false;
        const activeZone = this.getActiveZoneKey(product);
        if (product.id === this.state.productId && zoneKey === activeZone) {
            const hasActiveImages = this.getImageLayers().length > 0;
            const hasActiveText = Boolean(this.elements.textInput?.value?.trim());
            return hasActiveImages || hasActiveText;
        }
        const saved = this.getZoneStoreForProduct(product.id)?.[zoneKey];
        if (!saved) return false;
        const hasLayers = Array.isArray(saved.layers) && saved.layers.length > 0;
        const hasText = Boolean(String(saved.text || '').trim());
        return hasLayers || hasText;
    },

    getZoneDataSnapshot(product = this.getSelectedProduct(), zoneKey = this.getActiveZoneKey(product)) {
        if (!product) return { formatId: null, text: '', textColor: '', textSize: '', layers: [] };
        const activeZone = this.getActiveZoneKey(product);
        if (product.id === this.state.productId && zoneKey === activeZone) {
            return {
                formatId: this.getSelectedFormat(product, zoneKey)?.id || null,
                text: this.elements.textInput?.value || '',
                textColor: this.elements.colorPicker?.value || '#1d4ed8',
                textSize: this.elements.sizeSlider?.value || '',
                layers: this.getImageLayers().map((layer) => {
                    const imageId = layer.dataset.imageId;
                    const src = this.imageSourceById?.[imageId] || layer.src || '';
                    return {
                        id: imageId,
                        src,
                        state: this.getImageState(layer)
                    };
                }).filter((entry) => Boolean(entry.src))
            };
        }

        const stored = this.getZoneStoreForProduct(product.id)?.[zoneKey];
        if (stored) return stored;

        return {
            formatId: this.getDefaultFormatIdForZone(product, zoneKey),
            text: '',
            textColor: '#1d4ed8',
            textSize: '',
            layers: []
        };
    },

    getDefaultFormatIdForZone(product = this.getSelectedProduct(), zoneKey = 'front') {
        const zoneDef = this.getZoneDefinition(zoneKey);
        if (zoneDef.kind === 'fixed' && zoneDef.format) {
            return zoneDef.format.id;
        }
        return product?.defaultFormatId || product?.formats?.[0]?.id || null;
    },

    saveCurrentZoneToStore() {
        const product = this.getSelectedProduct();
        if (!product) return;
        const zoneKey = this.getActiveZoneKey(product);
        const store = this.getZoneStoreForProduct(product.id);
        const canvasRect = this.elements.printCanvas?.getBoundingClientRect();
        const canvasW = canvasRect?.width || 0;
        const canvasH = canvasRect?.height || 0;

        store[zoneKey] = {
            formatId: this.getSelectedFormat(product, zoneKey)?.id || null,
            text: this.elements.textInput?.value || '',
            textColor: this.elements.colorPicker?.value || '#1d4ed8',
            textSize: this.elements.sizeSlider?.value || '',
            layers: this.getImageLayers().map((layer) => {
                const imageId = layer.dataset.imageId;
                const src = this.imageSourceById?.[imageId] || layer.src || '';
                const state = this.getImageState(layer);
                let relX = 0.5;
                let relY = 0.5;
                let relW = 0.6;
                let relH = 0.6;
                if (canvasW > 0 && canvasH > 0) {
                    const computed = window.getComputedStyle(layer);
                    const anchorLeft = this.resolveCssLength(computed.left, canvasW);
                    const anchorTop = this.resolveCssLength(computed.top, canvasH);
                    relX = (anchorLeft + state.x) / canvasW;
                    relY = (anchorTop + state.y) / canvasH;
                    if (layer.clientWidth > 0 && layer.clientHeight > 0) {
                        relW = layer.clientWidth / canvasW;
                        relH = layer.clientHeight / canvasH;
                    }
                }
                return {
                    id: imageId,
                    src,
                    state,
                    relX,
                    relY,
                    relW,
                    relH
                };
            }).filter((entry) => Boolean(entry.src))
        };
    },

    restoreZoneFromStore(product = this.getSelectedProduct(), zoneKey = this.getActiveZoneKey(product)) {
        if (!product) return;
        const stored = this.getZoneStoreForProduct(product.id)?.[zoneKey];
        this.imageHistoryStack = [];
        this.imageScaleGestureActive = false;

        this.getImageLayers().forEach((layer) => layer.remove());
        this.removeImageTransformBox();

        const restoredLayers = Array.isArray(stored?.layers) ? stored.layers : [];
        let lastCreated = null;
        restoredLayers.forEach((entry) => {
            if (!entry?.src) return;
            const imageId = entry.id || `img-${Date.now()}-${++this.imageIdCounter}`;
            this.imageSourceById[imageId] = entry.src;
            lastCreated = this.createImageLayer({
                id: imageId,
                src: entry.src,
                state: entry.state || this.createDefaultImageState()
            });
        });

        if (this.elements.textInput) {
            this.elements.textInput.value = stored?.text || '';
        }
        if (this.elements.colorPicker && stored?.textColor) {
            this.elements.colorPicker.value = stored.textColor;
        }
        if (this.elements.sizeSlider && stored?.textSize) {
            this.elements.sizeSlider.value = stored.textSize;
        }

        this.setActiveImage(lastCreated, { syncControls: true });
        this.updateUploadPromptVisibility();
        this.updateCanvasLayout();
        this.updatePreviewText();
        this.updatePreviewColor();
        this.updatePreviewSize();
        window.requestAnimationFrame(() => this.updateImageTransformBox());
    },

    usesVectorMockup(product = this.getSelectedProduct(), zoneKey = this.getActiveZoneKey(product), variant = this.getSelectedVariant(product)) {
        if (!product || product.kind !== 'apparel') return false;
        if (variant?.zoneImages?.[zoneKey]) return false;
        if (zoneKey !== 'front') return true;
        if (variant?.useVectorAllZones) return true;
        return !variant?.image;
    },

    getProductVisual(product = this.getSelectedProduct(), zoneKey = this.getActiveZoneKey(product)) {
        const variant = this.getSelectedVariant(product);
        const useVector = this.usesVectorMockup(product, zoneKey, variant);
        let image = variant?.zoneImages?.[zoneKey] || variant?.image || product.image;

        if (useVector && window.EditorGarmentArt?.getMockupDataUrl) {
            image = window.EditorGarmentArt.getMockupDataUrl(
                product.artKind || 'tshirt',
                variant?.id || 'black',
                zoneKey
            );
        }

        const zoneLabel = this.getZoneDefinition(zoneKey)?.label || '';
        const baseAlt = variant?.imageAlt || product.imageAlt || product.name;
        return {
            image,
            imageAlt: zoneLabel && product?.kind === 'apparel' ? `${baseAlt} (${zoneLabel})` : baseAlt,
            colorLabel: variant?.colorLabel || product.colorLabel,
            swatch: variant?.swatch || product.swatch,
            isVector: useVector
        };
    },

    getPreviewProductLabel(product = this.getSelectedProduct()) {
        const variant = this.getSelectedVariant(product);
        const variantLabel = (variant?.label || '').trim();
        const shortName = (product?.shortName || '').trim();

        // For apparel variants like "Біла/Чорна", show variant + base name in the preview pills.
        if (product?.kind === 'apparel' && variantLabel && shortName) {
            return `${variantLabel} ${shortName.toLowerCase()}`;
        }

        return product?.name || '';
    },

    getConstructorOrderTitle(product = this.getSelectedProduct()) {
        if (!product) return 'Товар з власним принтом';

        if (product.id === 'tshirt-white') {
            return 'Футболка з власним принтом';
        }

        if (product.id === 'longsleeve') {
            return 'Лонгслів з власним принтом';
        }

        if (product.id === 'sweatshirt') {
            return 'Світшот з власним принтом';
        }

        if (product.id === 'hoodie-black') {
            return 'Худі з власним принтом';
        }

        if (product.id === 'mug-metal') {
            return 'Чашка з власним принтом';
        }

        if (product.id === 'mug-thermo') {
            return 'Термочашка з власним принтом';
        }

        return `${product.name} з власним принтом`;
    },

    extractPrimarySwatchColor(swatch = '') {
        if (typeof swatch !== 'string' || !swatch) return null;

        const hexMatch = swatch.match(/#([0-9a-f]{3}|[0-9a-f]{6})\b/i);
        if (!hexMatch) return null;

        let hex = hexMatch[1];
        if (hex.length === 3) {
            hex = hex.split('').map((ch) => ch + ch).join('');
        }

        return `#${hex.toLowerCase()}`;
    },

    isDarkColor(hexColor) {
        if (typeof hexColor !== 'string' || !/^#[0-9a-f]{6}$/i.test(hexColor)) {
            return false;
        }

        const red = parseInt(hexColor.slice(1, 3), 16);
        const green = parseInt(hexColor.slice(3, 5), 16);
        const blue = parseInt(hexColor.slice(5, 7), 16);
        const luminance = (0.2126 * red) + (0.7152 * green) + (0.0722 * blue);
        return luminance < 150;
    },

    updateUploadPromptTone(visual = this.getProductVisual()) {
        const titleEl = this.elements.uploadLabelTitle;
        const subtitleEl = this.elements.uploadLabelSubtitle;
        if (!titleEl || !subtitleEl) return;

        const swatchColor = this.extractPrimarySwatchColor(visual?.swatch);
        const useLightText = swatchColor ? this.isDarkColor(swatchColor) : false;

        this.elements.printArea?.setAttribute('data-garment-tone', useLightText ? 'dark' : 'light');

        const titleColor = useLightText ? '#f8fafc' : '#0f172a';
        const subtitleColor = useLightText ? '#cbd5e1' : '#475569';
        const textShadow = useLightText ? '0 1px 2px rgba(2, 6, 23, 0.45)' : 'none';

        titleEl.style.setProperty('color', titleColor, 'important');
        subtitleEl.style.setProperty('color', subtitleColor, 'important');
        titleEl.style.setProperty('text-shadow', textShadow);
        subtitleEl.style.setProperty('text-shadow', textShadow);
    },

    syncUploadPromptMode(format = this.getSelectedFormat()) {
        const titleEl = this.elements.uploadLabelTitle;
        const subtitleEl = this.elements.uploadLabelSubtitle;
        if (!titleEl || !subtitleEl) return;

        const box = this.getEffectiveFormatBox(this.getSelectedProduct(), this.getActiveZoneKey(), format);
        const label = String(format?.label || '').trim().toUpperCase();
        const isTinyZone = Number(box?.width || 100) <= 16 || Number(box?.height || 100) <= 16;
        const iconOnlyMode = isTinyZone || (this.isMobileViewport() && (label === 'A4' || label === 'A5' || label === 'A6' || label === 'A7'));

        this.elements.printArea?.classList?.toggle('is-tiny-zone', isTinyZone);
        titleEl.classList.toggle('hidden', iconOnlyMode);
        subtitleEl.classList.toggle('hidden', iconOnlyMode);
    },

    getResolvedZoneFixedFormat(product = this.getSelectedProduct(), zoneKey = this.getActiveZoneKey(product), zoneDef = this.getZoneDefinition(zoneKey)) {
        if (zoneDef?.kind !== 'fixed' || !zoneDef?.format) return null;
        const override = product?.zoneFormatOverrides?.[zoneKey];
        return override ? { ...zoneDef.format, ...override } : zoneDef.format;
    },

    getSelectedFormat(product = this.getSelectedProduct(), zoneKey = this.getActiveZoneKey(product)) {
        const zoneDef = this.getZoneDefinition(zoneKey);
        const fixedFormat = this.getResolvedZoneFixedFormat(product, zoneKey, zoneDef);
        if (fixedFormat) {
            return fixedFormat;
        }
        const storedZoneFormatId = this.getZoneStoreForProduct(product?.id)?.[zoneKey]?.formatId;
        const isActiveMainZone = product?.id === this.state.productId && zoneKey === this.getActiveZoneKey(product);
        const targetId = isActiveMainZone
            ? (this.state.formatId || storedZoneFormatId || product.defaultFormatId)
            : (storedZoneFormatId || product.defaultFormatId);
        return product.formats.find((format) => format.id === targetId)
            || product.formats.find((format) => format.id === product.defaultFormatId)
            || product.formats[0];
    },

    getAvailableProductSizes(product = this.getSelectedProduct()) {
        const configured = Array.isArray(product?.sizes)
            ? product.sizes.filter((size) => typeof size === 'string' && size.trim())
            : [];

        if (configured.length) {
            return configured;
        }

        if (product?.kind === 'apparel') {
            if (product?.id === 'hoodie-black') {
                return [...HOODIE_APPAREL_SIZES];
            }
            return [...DEFAULT_APPAREL_SIZES];
        }

        return [];
    },

    getSelectedProductSize(product = this.getSelectedProduct()) {
        const sizes = this.getAvailableProductSizes(product);
        if (!sizes.length) return '';

        const stored = this.state.selectedSizeByProduct?.[product.id];
        if (stored && sizes.includes(stored)) {
            return stored;
        }

        const fallback = sizes[0];
        this.state.selectedSizeByProduct[product.id] = fallback;
        return fallback;
    },

    normalizeSizeCode(size) {
        return String(size || '').trim().toUpperCase().replace(/\s+/g, '');
    },

    getFormatBasePrice(product = this.getSelectedProduct(), format = this.getSelectedFormat()) {
        const formatPrice = Number(format?.price);
        if (Number.isFinite(formatPrice) && formatPrice > 0) {
            return Math.round(formatPrice);
        }

        const productPrice = Number(product?.price);
        return Number.isFinite(productPrice) && productPrice > 0 ? Math.round(productPrice) : 0;
    },

    getSizeSurcharge(product = this.getSelectedProduct(), size = this.getSelectedProductSize(product)) {
        if (product?.kind !== 'apparel') return 0;
        return this.normalizeSizeCode(size) === APPAREL_PLUS_SIZE_CODE ? APPAREL_PLUS_SIZE_SURCHARGE : 0;
    },

    getExtraMainZoneSurcharge(format) {
        const formatId = String(format?.id || '').trim();
        if (Object.prototype.hasOwnProperty.call(EXTRA_MAIN_ZONE_SURCHARGE, formatId)) {
            return EXTRA_MAIN_ZONE_SURCHARGE[formatId];
        }
        return 250;
    },

    calculateProductPricing(product = this.getSelectedProduct(), size = this.getSelectedProductSize(product)) {
        if (!product) {
            return { totalPrice: 0, basePrice: 0, sizeSurcharge: 0, extras: [], filledZones: [] };
        }

        const zones = this.getProductZones(product);
        const sizeSurcharge = this.getSizeSurcharge(product, size);

        if (product.kind !== 'apparel') {
            const activeFormat = this.getSelectedFormat(product, 'front');
            const basePrice = this.getFormatBasePrice(product, activeFormat);
            const filledZones = this.isZoneFilled(product, 'front')
                ? [{ zoneKey: 'front', label: 'Панорама 360', formatLabel: activeFormat?.label || '', price: 0, isPrimary: true }]
                : [];
            return {
                totalPrice: basePrice + sizeSurcharge,
                basePrice,
                sizeSurcharge,
                extras: [],
                filledZones,
                primaryZoneKey: 'front',
                primaryFormat: activeFormat
            };
        }

        const filledKeys = zones.filter((key) => this.isZoneFilled(product, key));
        const hasFront = filledKeys.includes('front');
        const hasBack = filledKeys.includes('back');

        let primaryZoneKey = 'front';
        if (!hasFront && hasBack) {
            primaryZoneKey = 'back';
        }
        const primaryFormat = this.getSelectedFormat(product, primaryZoneKey);
        const basePrice = this.getFormatBasePrice(product, primaryFormat);

        const extras = [];
        const filledZones = [];

        zones.forEach((zoneKey) => {
            const zoneDef = this.getZoneDefinition(zoneKey);
            const zoneSnapshot = this.getZoneDataSnapshot(product, zoneKey);
            const format = this.getSelectedFormat(product, zoneKey);
            const isFilled = filledKeys.includes(zoneKey);

            if (!isFilled) return;

            if (zoneKey === primaryZoneKey) {
                filledZones.push({
                    zoneKey,
                    label: zoneDef.label,
                    shortLabel: zoneDef.shortLabel,
                    formatLabel: format?.label || '',
                    price: 0,
                    isPrimary: true,
                    snapshot: zoneSnapshot
                });
                return;
            }

            const surcharge = zoneDef.kind === 'fixed'
                ? Math.round(Number(zoneDef.price || 0))
                : this.getExtraMainZoneSurcharge(format);

            const entry = {
                zoneKey,
                label: zoneDef.label,
                shortLabel: zoneDef.shortLabel,
                formatLabel: zoneDef.kind === 'main' ? (format?.label || '') : '',
                price: surcharge,
                isPrimary: false,
                snapshot: zoneSnapshot
            };
            extras.push(entry);
            filledZones.push(entry);
        });

        const extrasSum = extras.reduce((sum, item) => sum + Number(item.price || 0), 0);
        return {
            totalPrice: basePrice + extrasSum + sizeSurcharge,
            basePrice,
            sizeSurcharge,
            extras,
            filledZones,
            primaryZoneKey,
            primaryFormat
        };
    },

    getSelectedProductPrice(
        product = this.getSelectedProduct(),
        format = null,
        size = this.getSelectedProductSize(product)
    ) {
        if (!product) return 0;
        const pricing = this.calculateProductPricing(product, size);
        return pricing.totalPrice;
    },

    normalizeQuantity(value) {
        const parsed = Number(value);
        if (!Number.isFinite(parsed)) return 1;
        return Math.max(1, Math.floor(parsed));
    },

    getByteLength(text) {
        if (typeof text !== 'string') return 0;
        if (typeof TextEncoder !== 'undefined') {
            return new TextEncoder().encode(text).length;
        }
        try {
            return unescape(encodeURIComponent(text)).length;
        } catch (_) {
            return text.length;
        }
    },

    isConstructorCartItem(item) {
        const category = String(item?.category || '').trim().toLowerCase();
        return Boolean(String(item?.customKey || '').trim()) || category.includes('конструкт');
    },

    buildCheckoutPayloadProbe(cartEntries = []) {
        const items = (Array.isArray(cartEntries) ? cartEntries : []).map((entry) => {
            const item = entry?.item || {};
            const selectedSize = String(item?.selectedSize || '').trim();
            return {
                title: String(item?.title || '').trim(),
                category: String(item?.category || '').trim(),
                source: String(item?.source || '').trim(),
                color: String(item?.color || '').trim(),
                size: selectedSize,
                price: Number(item?.price || 0),
                quantity: this.normalizeQuantity(entry?.quantity),
                image: String(item?.image || '').trim(),
                telegramPreview: String(item?.telegramPreview || '').trim(),
                customKey: String(item?.customKey || '').trim(),
                sourceImages: Array.isArray(item?.sourceImages)
                    ? item.sourceImages.map((value) => String(value || '').trim()).filter(Boolean)
                    : []
            };
        });

        const total = items.reduce((sum, item) => sum + (Number(item.price || 0) * Number(item.quantity || 0)), 0);
        return {
            name: 'probe',
            city: 'probe',
            shipping: '',
            telegram: '',
            phone: 'probe',
            comment: '',
            paymentMethod: 'wallet',
            items,
            total
        };
    },

    stripConstructorPreviewImagesFromPayload(payload) {
        return {
            ...(payload || {}),
            items: Array.isArray(payload?.items)
                ? payload.items.map((item) => {
                    if (!this.isConstructorCartItem(item)) return { ...(item || {}) };
                    const nextItem = { ...(item || {}) };
                    delete nextItem.image;
                    delete nextItem.telegramPreview;
                    return nextItem;
                })
                : []
        };
    },

    wouldCartRequireDroppingSourceImages(cartEntries = []) {
        const safeTransportLimit = Math.max(1, MAX_ORDER_REQUEST_BYTES - CUSTOM_CART_ORDER_HEADROOM_BYTES);
        const probePayload = this.buildCheckoutPayloadProbe(cartEntries);
        const directBytes = this.getByteLength(JSON.stringify(probePayload));
        if (directBytes <= safeTransportLimit) {
            return false;
        }

        const withoutConstructorPreviews = this.stripConstructorPreviewImagesFromPayload(probePayload);
        const withoutPreviewBytes = this.getByteLength(JSON.stringify(withoutConstructorPreviews));
        return withoutPreviewBytes > safeTransportLimit;
    },

    countCustomCartItems(cartItems = []) {
        return cartItems.reduce((sum, entry) => {
            if (!entry?.item?.customKey) return sum;
            return sum + this.normalizeQuantity(entry.quantity);
        }, 0);
    },

    shouldShowCustomOrderSupportNotice(customItemsCount) {
        if (customItemsCount < CUSTOM_ORDER_SUPPORT_THRESHOLD) {
            try {
                window.localStorage.removeItem(CUSTOM_ORDER_SUPPORT_NOTICE_STORAGE_KEY);
            } catch (error) {
                console.warn('Failed to reset custom order support notice state.', error);
            }
            return false;
        }

        try {
            if (window.localStorage.getItem(CUSTOM_ORDER_SUPPORT_NOTICE_STORAGE_KEY) === '1') {
                return false;
            }

            window.localStorage.setItem(CUSTOM_ORDER_SUPPORT_NOTICE_STORAGE_KEY, '1');
            return true;
        } catch (error) {
            console.warn('Failed to persist custom order support notice state.', error);
            return true;
        }
    },

    getFormatPriceBaseLabel(product = this.getSelectedProduct()) {
        if (product?.kind !== 'apparel') return '';
        const labelsByProductId = {
            'tshirt-white': ' разом з футболкою',
            longsleeve: ' разом з лонгслівом',
            sweatshirt: ' разом зі світшотом',
            'hoodie-black': ' разом з худі'
        };
        return labelsByProductId[product?.id] || ' разом з виробом';
    },

    getProductIconHtml(product, sizePx = 21) {
        const key = product?.artKind || product?.id || '';
        const svgAttrs = `viewBox="0 0 24 24" width="${sizePx}" height="${sizePx}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;flex-shrink:0;"`;

        if (key === 'tshirt' || key === 'tshirt-white') {
            return `<svg ${svgAttrs}><path d="M8.5 4.5a3.5 3.5 0 0 0 7 0l3.8 1.9 2.2 4.3-3.1 1.6-1.4-2.1V20H7v-9.8l-1.4 2.1-3.1-1.6 2.2-4.3 3.8-1.9Z" fill="currentColor" fill-opacity="0.14"/></svg>`;
        }

        if (key === 'longsleeve') {
            return `<svg ${svgAttrs}><path d="M8.8 4.2a3.2 3.2 0 0 0 6.4 0l3.6 1.5 2.9 12.6-2.9.8-1.8-9.2V20H7V9.9l-1.8 9.2-2.9-.8 2.9-12.6 3.6-1.5Z" fill="currentColor" fill-opacity="0.14"/></svg>`;
        }

        if (key === 'sweatshirt') {
            return `<svg ${svgAttrs}><path d="M8.5 4.2a3.5 3.5 0 0 0 7 0l3.8 1.7 2.4 11.8-3 .7-1.6-8V20H6.9v-9.6l-1.6 8-3-.7L4.7 5.9l3.8-1.7Z" fill="currentColor" fill-opacity="0.14"/><path d="M10.5 7.4L12 9.4l1.5-2"/><path d="M6.9 17.6h10.2"/><path d="M2.6 16.3l2.9.6m15.9-.6l-2.9.6"/></svg>`;
        }

        if (key === 'hoodie' || key === 'hoodie-black') {
            return `<svg ${svgAttrs}><path d="M9.2 6.8C9.2 3.8 10.4 2.4 12 2.4s2.8 1.4 2.8 4.4l4.1 1.6 2.6 10.2-2.9.7-1.6-7.6V21H7v-9.3l-1.6 7.6-2.9-.7L5.1 8.4l4.1-1.6Z" fill="currentColor" fill-opacity="0.14"/><path d="M9.4 6.9c.7 1.4 1.6 2 2.6 2s1.9-.6 2.6-2"/><path d="M10.8 8.9v3.2m2.4-3.2v3.2"/><path d="M9 17.3h6l.8 3.7H8.2l.8-3.7Z"/></svg>`;
        }

        return `<i class="fa-solid ${product?.icon || 'fa-mug-hot'}"></i>`;
    },

    renderProductSelector() {
        this.elements.productSelector.innerHTML = this.products.map((product) => `
            <button type="button" class="product-option" data-product-id="${product.id}" aria-pressed="false">
                <span class="product-option__icon">${this.getProductIconHtml(product, 21)}</span>
                <span>
                    <span class="product-option__title">${product.name}</span>
                    <span class="product-option__meta">${product.description}</span>
                </span>
            </button>
        `).join('');
    },

    renderProductColorSelector() {
        const product = this.getSelectedProduct();
        const variants = Array.isArray(product.variants) ? product.variants : [];

        const renderTarget = (wrap, container) => {
            if (!wrap || !container) return;
            if (!variants.length) {
                container.innerHTML = '';
                wrap.classList.add('hidden');
                return;
            }
            wrap.classList.remove('hidden');
            container.innerHTML = variants.map((variant) => `
                <button
                    type="button"
                    class="product-color-btn"
                    data-variant-id="${variant.id}"
                    aria-pressed="false"
                    title="${variant.label}"
                >
                    <span class="product-color-btn__swatch" style="background:${variant.swatch};"></span>
                    <span class="product-color-btn__label">${variant.label}</span>
                </button>
            `).join('');
        };

        renderTarget(this.elements.productColorSelectorWrap, this.elements.productColorSelector);
        renderTarget(this.elements.orderColorSelectorWrap, this.elements.orderColorSelector);

        this.syncProductVariantButtons();
    },

    renderProductSizeSelector() {
        if (!this.elements.productSizeSelector || !this.elements.productSizeSelectorWrap) return;

        const product = this.getSelectedProduct();
        const sizes = this.getAvailableProductSizes(product);

        if (!sizes.length) {
            this.elements.productSizeSelector.innerHTML = '';
            this.elements.productSizeSelectorWrap.classList.add('hidden');
            return;
        }

        this.elements.productSizeSelectorWrap.classList.remove('hidden');
        this.elements.productSizeSelector.innerHTML = sizes.map((size) => `
            <button
                type="button"
                class="product-card-v2__size"
                data-product-size="${size}"
                aria-pressed="false"
            >${size}</button>
        `).join('');

        this.syncProductSizeButtons();
    },

    syncProductVariantButtons() {
        const selectedVariant = this.getSelectedVariant();
        const selectedVariantId = selectedVariant?.id;

        const syncTarget = (container) => {
            if (!container) return;
            container.querySelectorAll('[data-variant-id]').forEach((button) => {
                const isActive = button.getAttribute('data-variant-id') === selectedVariantId;
                button.classList.toggle('is-active', isActive);
                button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
        };

        syncTarget(this.elements.productColorSelector);
        syncTarget(this.elements.orderColorSelector);
    },

    selectProductVariant(variantId) {
        const product = this.getSelectedProduct();
        const variants = Array.isArray(product.variants) ? product.variants : [];
        if (!variants.length) return;

        const chosenVariant = variants.find((variant) => variant.id === variantId) || variants[0];
        this.state.variantByProduct[product.id] = chosenVariant.id;
        this.updateProductMockup(product);
        const zoneKey = this.getActiveZoneKey(product);
        const currentFormat = this.getSelectedFormat(product, zoneKey);
        this.selectFormat(currentFormat?.id, { preserveDesignDirty: true });
        this.updateProductMeta(product);
        this.syncProductVariantButtons();
        this.markDesignDirty();
        this.saveEditorDraftToStorage();
    },

    syncProductSizeButtons() {
        if (!this.elements.productSizeSelector) return;
        const product = this.getSelectedProduct();
        const selectedSize = this.getSelectedProductSize(product);

        this.elements.productSizeSelector.querySelectorAll('[data-product-size]').forEach((button) => {
            const isActive = button.getAttribute('data-product-size') === selectedSize;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    },

    selectProductSize(size) {
        const product = this.getSelectedProduct();
        const sizes = this.getAvailableProductSizes(product);
        if (!sizes.length) return;

        const chosenSize = sizes.includes(size) ? size : sizes[0];
        this.state.selectedSizeByProduct[product.id] = chosenSize;
        this.syncProductSizeButtons();
        this.updateProductMeta(product);
        this.renderFormatButtons();
        this.syncFormatButtons();
        this.markDesignDirty();
        this.saveEditorDraftToStorage();
    },

    renderZoneButtons() {
        const bar = this.elements.zoneBar;
        const container = this.elements.zoneButtons;
        const counterEl = this.elements.zoneCounter;
        if (!bar || !container) return;

        const product = this.getSelectedProduct();
        const zones = this.getProductZones(product);

        if (!product || product.kind !== 'apparel' || zones.length <= 1) {
            bar.classList.add('hidden');
            container.innerHTML = '';
            return;
        }

        bar.classList.remove('hidden');
        const activeZone = this.getActiveZoneKey(product);
        const filledCount = zones.filter((key) => this.isZoneFilled(product, key)).length;
        if (counterEl) {
            counterEl.textContent = `Заповнено: ${filledCount} / ${zones.length}`;
        }

        container.innerHTML = zones.map((zoneKey) => {
            const def = this.getZoneDefinition(zoneKey);
            const isActive = zoneKey === activeZone;
            const isFilled = this.isZoneFilled(product, zoneKey);
            const isBackPrimaryOnly = zoneKey === 'back' && !this.isZoneFilled(product, 'front') && isFilled;
            const extraText = def.kind === 'fixed' && def.price
                ? `+${def.price}₴`
                : (zoneKey === 'back' && !isBackPrimaryOnly ? `+${this.getExtraMainZoneSurcharge(this.getSelectedFormat(product, 'back'))}₴` : '');

            return `
                <button
                    type="button"
                    class="editor-zone-btn ${isActive ? 'is-active' : ''}"
                    data-zone-key="${zoneKey}"
                    aria-pressed="${isActive ? 'true' : 'false'}"
                >
                    ${isFilled ? '<span class="editor-zone-btn__dot" aria-hidden="true"></span>' : ''}
                    <span>${def.label}</span>
                    ${extraText ? `<span class="editor-zone-btn__price">${extraText}</span>` : ''}
                </button>
            `;
        }).join('');
    },

    selectZone(zoneKey) {
        const product = this.getSelectedProduct();
        if (!product) return;
        const zones = this.getProductZones(product);
        if (!zones.includes(zoneKey)) return;

        const currentZone = this.getActiveZoneKey(product);
        if (currentZone === zoneKey) return;

        this.saveCurrentZoneToStore();
        this.state.activeZoneByProduct[product.id] = zoneKey;

        const targetSnapshot = this.getZoneStoreForProduct(product.id)?.[zoneKey];
        const nextFormatId = targetSnapshot?.formatId || this.getDefaultFormatIdForZone(product, zoneKey);

        this.restoreZoneFromStore(product, zoneKey);
        this.updateProductMockup(product);
        this.renderFormatButtons();
        this.selectFormat(nextFormatId, { preserveDesignDirty: true, skipSaveStore: true });
        this.renderZoneButtons();
        this.updateProductMeta(product);
        this.saveEditorDraftToStorage();

        if (zoneKey === 'sleeve_left' || zoneKey === 'sleeve_right') {
            window.UI?.showToast?.('Рукави позначаються зі сторони того, хто носить виріб', { tone: 'info' });
        }
    },

    renderFormatButtons() {
        const product = this.getSelectedProduct();
        const zoneKey = this.getActiveZoneKey(product);
        const zoneDef = this.getZoneDefinition(zoneKey);
        const selectedSize = this.getSelectedProductSize(product);
        const priceBaseLabel = this.getFormatPriceBaseLabel(product);

        if (zoneDef.kind === 'fixed' && zoneDef.format) {
            const fixed = this.getSelectedFormat(product, zoneKey);
            this.elements.formatButtons.innerHTML = `
                <button type="button" class="format-btn is-active col-span-2" data-format-id="${fixed.id}" aria-pressed="true">
                    <span class="format-btn__title">${fixed.label}</span>
                    <span class="format-btn__meta">${fixed.widthMm} x ${fixed.heightMm} мм</span>
                    <span class="format-btn__meta">Доплата за зону: +${zoneDef.price} грн</span>
                </button>
            `;
            return;
        }

        const isSecondaryBack = zoneKey === 'back' && this.isZoneFilled(product, 'front');
        this.elements.formatButtons.innerHTML = product.formats.map((format) => {
            const priceLabel = isSecondaryBack
                ? `+${this.getExtraMainZoneSurcharge(format)} грн за спину`
                : `${this.getFormatBasePrice(product, format)} грн${priceBaseLabel}${this.getSizeSurcharge(product, selectedSize) ? ' (+200 грн за 3XL)' : ''}`;
            return `
                <button type="button" class="format-btn" data-format-id="${format.id}" aria-pressed="false">
                    <span class="format-btn__title">${format.label}</span>
                    <span class="format-btn__meta">${format.widthMm} x ${format.heightMm} мм</span>
                    <span class="format-btn__meta">${priceLabel}</span>
                </button>
            `;
        }).join('');
    },

    selectProduct(productId, options = {}) {
        const previousProduct = this.getProductById(this.state.productId);
        if (previousProduct && previousProduct.id !== productId) {
            this.saveCurrentZoneToStore();
        }

        const product = this.getProductById(productId);
        this.state.productId = product.id;

        if (Array.isArray(product.variants) && product.variants.length) {
            const currentVariantId = this.state.variantByProduct[product.id];
            const hasStoredVariant = product.variants.some((variant) => variant.id === currentVariantId);
            if (!hasStoredVariant) {
                this.state.variantByProduct[product.id] = product.defaultVariantId || product.variants[0].id;
            }
        }

        const zones = this.getProductZones(product);
        if (!zones.includes(this.state.activeZoneByProduct[product.id])) {
            this.state.activeZoneByProduct[product.id] = zones[0] || 'front';
        }
        const activeZone = this.getActiveZoneKey(product);

        const storedFormatId = this.getZoneStoreForProduct(product.id)?.[activeZone]?.formatId;
        const zoneDef = this.getZoneDefinition(activeZone);
        let nextFormatId = this.getDefaultFormatIdForZone(product, activeZone);

        if (zoneDef.kind === 'fixed' && zoneDef.format) {
            nextFormatId = zoneDef.format.id;
        } else if (options.formatId && product.formats.some((format) => format.id === options.formatId)) {
            nextFormatId = options.formatId;
        } else if (storedFormatId && product.formats.some((format) => format.id === storedFormatId)) {
            nextFormatId = storedFormatId;
        }

        this.state.formatId = nextFormatId;
        this.renderZoneButtons();
        this.renderFormatButtons();
        this.renderProductColorSelector();
        this.renderProductSizeSelector();
        this.syncProductButtons();
        this.configureTextSlider(product);
        this.updateProductMockup(product);
        this.syncEditorSizeChartModal(product);
        this.elements.mockupContainer.style.setProperty('--mockup-max-width', `${product.previewWidth}px`);
        this.elements.mockupStage.dataset.productKind = product.kind;
        this.elements.printCanvas.dataset.productKind = product.kind;

        this.restoreZoneFromStore(product, activeZone);
        this.selectFormat(nextFormatId, { preserveDesignDirty: true, skipSaveStore: true });
        this.renderZoneButtons();
        this.updateCanvasLayout();
        this.syncDesktopToolsOffset();
        this.markDesignDirty();
    },

    updateProductMockup(product = this.getSelectedProduct()) {
        const zoneKey = this.getActiveZoneKey(product);
        const visual = this.getProductVisual(product, zoneKey);
        this.elements.productMockupImage.src = visual.image;
        this.elements.productMockupImage.alt = visual.imageAlt;
    },

    syncProductButtons() {
        this.elements.productSelector.querySelectorAll('[data-product-id]').forEach((button) => {
            const isActive = button.getAttribute('data-product-id') === this.state.productId;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    },

    configureTextSlider(product) {
        const slider = this.elements.sizeSlider;
        if (!slider || !product?.text) return;
        const currentValue = Number(slider.value || product.text.default);
        slider.min = String(product.text.min);
        slider.max = String(product.text.max);
        slider.value = String(Math.min(product.text.max, Math.max(product.text.min, currentValue || product.text.default)));
        this.updatePreviewSize();
    },

    getEffectiveFormatBox(product = this.getSelectedProduct(), zoneKey = this.getActiveZoneKey(product), format = this.getSelectedFormat(product, zoneKey)) {
        const isVector = this.usesVectorMockup(product, zoneKey);
        const zoneDef = this.getZoneDefinition(zoneKey);
        const variant = this.getSelectedVariant(product);
        const variantPhotoBox = variant?.photoZoneBoxes?.[zoneKey];

        if (!isVector && (variantPhotoBox || product?.photoZoneBoxes?.[zoneKey])) {
            const photoBox = variantPhotoBox || product.photoZoneBoxes[zoneKey];
            return {
                top: photoBox.top,
                left: photoBox.left,
                width: photoBox.width,
                height: photoBox.height,
                radius: photoBox.radius ?? 10
            };
        }

        if (zoneDef.kind === 'fixed' && zoneDef.format) {
            return {
                top: zoneDef.format.top,
                left: zoneDef.format.left,
                width: zoneDef.format.width,
                height: zoneDef.format.height,
                radius: zoneDef.format.radius ?? 10
            };
        }

        if (isVector) {
            return {
                top: format?.vectorTop ?? format?.top ?? product?.printArea?.top ?? 28,
                left: format?.vectorLeft ?? format?.left ?? product?.printArea?.left ?? 50,
                width: format?.vectorWidth ?? format?.width ?? product?.printArea?.width ?? 34,
                height: format?.vectorHeight ?? format?.height ?? product?.printArea?.height ?? 38,
                radius: format?.radius ?? product?.printArea?.radius ?? 12
            };
        }

        if (zoneKey === 'back') {
            return {
                top: format?.backTop ?? format?.top ?? product?.printArea?.top ?? 31,
                left: format?.backLeft ?? format?.left ?? product?.printArea?.left ?? 50,
                width: format?.backWidth ?? format?.width ?? product?.printArea?.width ?? 35,
                height: format?.backHeight ?? format?.height ?? product?.printArea?.height ?? 39,
                radius: format?.radius ?? product?.printArea?.radius ?? 12
            };
        }

        return {
            top: format?.top ?? product?.printArea?.top ?? 27,
            left: format?.left ?? product?.printArea?.left ?? 50,
            width: format?.width ?? product?.printArea?.width ?? 36,
            height: format?.height ?? product?.printArea?.height ?? 50,
            radius: format?.radius ?? product?.printArea?.radius ?? 12
        };
    },

    selectFormat(formatId, options = {}) {
        const product = this.getSelectedProduct();
        const zoneKey = this.getActiveZoneKey(product);
        const zoneDef = this.getZoneDefinition(zoneKey);
        const fixedFormat = this.getResolvedZoneFixedFormat(product, zoneKey, zoneDef);
        const format = fixedFormat
            || product.formats.find((item) => item.id === formatId)
            || product.formats.find((item) => item.id === product.defaultFormatId)
            || product.formats[0];

        this.state.formatId = format.id;
        const zoneStore = this.getZoneStoreForProduct(product.id);
        if (zoneStore[zoneKey]) {
            zoneStore[zoneKey].formatId = format.id;
        }
        const box = this.getEffectiveFormatBox(product, zoneKey, format);

        this.elements.printArea.style.setProperty('--print-top', `${box.top}%`);
        this.elements.printArea.style.setProperty('--print-left', `${box.left}%`);
        this.elements.printArea.style.setProperty('--print-w', `${box.width}%`);
        this.elements.printArea.style.setProperty('--print-h', `${box.height}%`);
        this.elements.printArea.style.setProperty('--print-radius', `${box.radius}px`);
        this.elements.printArea.classList.toggle('is-compact-zone', Number(box.width) <= 27 || Number(box.height) <= 24);

        this.elements.printAreaBadge.innerHTML = `<span>${format.label}</span> • ${format.widthMm} x ${format.heightMm} мм`;
        this.elements.printDimensions.textContent = `${format.widthMm} x ${format.heightMm} мм`;
        this.elements.formatNote.textContent = format.note;
        this.elements.previewFormatPill.innerHTML = `<i class="fa-solid fa-ruler-combined"></i><span>${format.label}</span> • ${format.widthMm} x ${format.heightMm} мм`;
        this.elements.productFormatSummary.innerHTML = `<span>${format.label}</span> — <span>${format.note}</span>`;
        this.syncUploadPromptMode(format);
        this.syncFormatButtons();
        if (!options.skipSaveStore) {
            this.saveCurrentZoneToStore();
            this.saveEditorDraftToStorage();
        }
        this.renderZoneButtons();
        this.updateProductMeta(product);
        window.requestAnimationFrame(() => this.updateImageTransformBox());
        window.setTimeout(() => this.updateImageTransformBox(), 280);
        if (!options.preserveDesignDirty) {
            this.markDesignDirty();
        }
    },

    syncFormatButtons() {
        this.elements.formatButtons.querySelectorAll('[data-format-id]').forEach((button) => {
            const isActive = button.getAttribute('data-format-id') === this.state.formatId;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    },

    updateProductMeta(product) {
        const zoneKey = this.getActiveZoneKey(product);
        const zoneDef = this.getZoneDefinition(zoneKey);
        const visual = this.getProductVisual(product, zoneKey);
        const previewProductLabel = this.getPreviewProductLabel(product);
        const format = this.getSelectedFormat(product, zoneKey);
        const selectedSize = this.getSelectedProductSize(product);
        const pricing = this.calculateProductPricing(product, selectedSize);

        this.elements.selectedProductDescription.textContent = product.description;
        this.elements.selectedProductChip.textContent = previewProductLabel;
        this.elements.selectedProductName.innerHTML = `<span>${previewProductLabel}</span> <span>для кастомного друку</span>`;
        this.elements.previewDetailProduct.textContent = previewProductLabel;
        const zoneSuffix = product.kind === 'apparel' && zoneDef?.label ? ` • ${zoneDef.label}` : '';
        this.elements.previewProductPill.innerHTML = `${this.getProductIconHtml(product, 15)}<span>${previewProductLabel}${zoneSuffix}</span>`;
        this.elements.previewZoneInfo.textContent = product.maxPrintHint;
        this.elements.productColorName.textContent = visual.colorLabel;
        this.elements.productColorSwatch.style.background = visual.swatch;
        this.updateUploadPromptTone(visual);
        this.elements.productMaterial.textContent = product.material;
        this.elements.productPrintTech.textContent = product.printTech;
        this.elements.productLeadTime.textContent = product.leadTime;
        this.elements.productMaxArea.textContent = product.maxPrintHint;
        this.elements.productPrintHint.textContent = product.printHint;
        this.elements.priceValue.textContent = `${pricing.totalPrice} грн`;

        if (this.elements.priceBreakdown) {
            if (product.kind === 'apparel' && (pricing.extras.length || pricing.sizeSurcharge > 0)) {
                const lines = [];
                const primaryName = this.getZoneDefinition(pricing.primaryZoneKey)?.label || 'Перед';
                const primaryFmt = pricing.primaryFormat?.label ? ` (${pricing.primaryFormat.label})` : '';
                lines.push(`<div>База + ${primaryName}${primaryFmt}: <strong>${pricing.basePrice} грн</strong></div>`);
                pricing.extras.forEach((extra) => {
                    const fmtPart = extra.formatLabel ? ` (${extra.formatLabel})` : '';
                    lines.push(`<div>+ ${extra.label}${fmtPart}: <strong>+${extra.price} грн</strong></div>`);
                });
                if (pricing.sizeSurcharge > 0) {
                    lines.push(`<div>+ Розмір 3XL: <strong>+${pricing.sizeSurcharge} грн</strong></div>`);
                }
                this.elements.priceBreakdown.innerHTML = lines.join('');
                this.elements.priceBreakdown.classList.remove('hidden');
            } else {
                this.elements.priceBreakdown.innerHTML = '';
                this.elements.priceBreakdown.classList.add('hidden');
            }
        }
    },

    handleTextInput() {
        this.updatePreviewText();
        this.scheduleTextTranslation();
    },

    scheduleTextTranslation() {
        if (this.textTranslationTimeoutId) {
            window.clearTimeout(this.textTranslationTimeoutId);
        }

        this.textTranslationTimeoutId = window.setTimeout(() => {
            this.textTranslationTimeoutId = null;
            this.translateTextInputToUkrainian();
        }, 240);
    },

    translateTextInputToUkrainian() {
        const input = this.elements.textInput;
        if (!input) return;

        const source = input.value || '';
        const translated = this.translateRussianText(source);
        if (!translated || translated === source) return;

        const isFocused = document.activeElement === input;
        input.value = translated;

        if (isFocused && typeof input.setSelectionRange === 'function') {
            input.setSelectionRange(translated.length, translated.length);
        }

        this.updatePreviewText(translated);
    },

    translateRussianText(text) {
        if (!/[А-Яа-яЁё]/.test(text)) return text;
        let output = text;

        RU_TO_UA_PHRASE_MAP.forEach((uaPhrase, ruPhrase) => {
            const phrasePattern = new RegExp(this.escapeRegex(ruPhrase), 'gi');
            output = output.replace(phrasePattern, (match) => this.applyWordCase(match, uaPhrase));
        });

        output = output.replace(CYRILLIC_TOKEN_REGEX, (token) => this.translateRussianToken(token));
        return output;
    },

    translateRussianToken(token) {
        if (!/[А-Яа-яЁё]/.test(token)) return token;
        if (/[ІіЇїЄєҐґ]/.test(token) && !/[ЁёЫыЭэЪъ]/.test(token)) return token;

        if (token.includes('-')) {
            return token
                .split('-')
                .map((part) => this.translateRussianToken(part))
                .join('-');
        }

        const loweredToken = token.toLowerCase();
        const dictionaryHit = RU_TO_UA_WORD_MAP.get(loweredToken);
        if (dictionaryHit) {
            return this.applyWordCase(token, dictionaryHit);
        }

        if (/[ЁёЫыЭэЪъ]/.test(token)) {
            const normalized = loweredToken
                .replace(/ё/g, 'йо')
                .replace(/ы/g, 'и')
                .replace(/э/g, 'е')
                .replace(/ъ/g, '');
            return this.applyWordCase(token, normalized);
        }

        return token;
    },

    applyWordCase(source, target) {
        if (!source) return target;

        if (source === source.toUpperCase()) {
            return target.toUpperCase();
        }

        const isCapitalized =
            source[0] === source[0].toUpperCase() &&
            source.slice(1) === source.slice(1).toLowerCase();
        if (isCapitalized) {
            return `${target.charAt(0).toUpperCase()}${target.slice(1)}`;
        }

        return target;
    },

    escapeRegex(value) {
        return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    },

    updatePreviewText(previewValue = this.elements.textInput?.value || '') {
        const value = String(previewValue || '').trim();
        if (this.elements.previewText) {
            this.elements.previewText.textContent = value ? value.toUpperCase() : '';
            this.elements.previewText.style.opacity = value ? '1' : '0';
        }
        this.updateUploadPromptVisibility();
        this.updateCanvasLayout();
    },

    updatePreviewColor() {
        if (this.elements.previewText && this.elements.colorPicker) {
            this.elements.previewText.style.color = this.elements.colorPicker.value;
        }
    },

    updatePreviewSize() {
        if (this.elements.previewText && this.elements.sizeSlider) {
            this.elements.previewText.style.fontSize = `${this.elements.sizeSlider.value}px`;
        }
    },

    applyConstructorOrderControlsState() {
        const addButton = this.elements.addToCartBtn;
        if (!addButton) return;

        const isReady = !this.designDirty && Boolean(this.savedDesignPreview);
        addButton.disabled = !isReady;
        addButton.classList.toggle('opacity-60', !isReady);
        addButton.classList.toggle('pointer-events-none', !isReady);
    },

    applySaveButtonState() {
        const saveButton = this.elements.saveDesignBtn;
        if (!saveButton) return;
        const isPending = this.imageUploadPendingCount > 0;
        saveButton.disabled = isPending;
        saveButton.classList.toggle('opacity-60', isPending);
        saveButton.classList.toggle('pointer-events-none', isPending);
    },

    setImageUploadPending(isPending) {
        if (isPending) {
            this.imageUploadPendingCount += 1;
        } else {
            this.imageUploadPendingCount = Math.max(0, this.imageUploadPendingCount - 1);
        }
        this.applySaveButtonState();
    },

    markDesignDirty() {
        this.designDirty = true;
        this.applyConstructorOrderControlsState();
    },

    resolveCssLength(value, base) {
        if (typeof value === 'number') return value;
        const normalized = String(value || '').trim();
        if (!normalized) return 0;
        if (normalized.endsWith('%')) {
            const percent = Number.parseFloat(normalized.slice(0, -1));
            return Number.isFinite(percent) ? (base * percent) / 100 : 0;
        }
        const px = Number.parseFloat(normalized);
        return Number.isFinite(px) ? px : 0;
    },

    buildDesignSnapshotDataUrl() {
        const mockupImage = this.elements.productMockupImage;
        const printArea = this.elements.printArea;
        if (!mockupImage || !printArea) return null;
        if (!mockupImage.complete || !mockupImage.naturalWidth || !mockupImage.naturalHeight) {
            return null;
        }

        const mockupRect = mockupImage.getBoundingClientRect();
        const printAreaRect = printArea.getBoundingClientRect();
        if (!mockupRect.width || !mockupRect.height) return null;

        const sourceWidth = mockupImage.naturalWidth;
        const sourceHeight = mockupImage.naturalHeight;
        const maxSide = 960;
        const downscale = Math.min(1, maxSide / Math.max(sourceWidth, sourceHeight));

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(sourceWidth * downscale));
        canvas.height = Math.max(1, Math.round(sourceHeight * downscale));
        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        const ratioX = canvas.width / mockupRect.width;
        const ratioY = canvas.height / mockupRect.height;

        ctx.drawImage(mockupImage, 0, 0, canvas.width, canvas.height);

        const clipX = (printAreaRect.left - mockupRect.left) * ratioX;
        const clipY = (printAreaRect.top - mockupRect.top) * ratioY;
        const clipW = printAreaRect.width * ratioX;
        const clipH = printAreaRect.height * ratioY;
        const printCanvasRect = this.elements.printCanvas.getBoundingClientRect();

        ctx.save();
        ctx.beginPath();
        ctx.rect(clipX, clipY, clipW, clipH);
        ctx.clip();

        this.getImageLayers().forEach((layer) => {
            if (!layer.complete) return;
            const state = this.getImageState(layer);
            const computed = window.getComputedStyle(layer);
            const anchorLeft = this.resolveCssLength(computed.left, printCanvasRect.width);
            const anchorTop = this.resolveCssLength(computed.top, printCanvasRect.height);

            const centerX = clipX + (anchorLeft + state.x) * ratioX;
            const centerY = clipY + (anchorTop + state.y) * ratioY;
            const baseW = layer.clientWidth * ratioX;
            const baseH = layer.clientHeight * ratioY;
            const scaleX = state.scale * state.stretchX;
            const scaleY = state.scale * state.stretchY;

            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate((state.rotate * Math.PI) / 180);
            ctx.scale(scaleX, scaleY);
            ctx.drawImage(layer, -baseW / 2, -baseH / 2, baseW, baseH);
            ctx.restore();
        });

        const previewText = this.elements.previewText;
        const textValue = previewText?.textContent?.trim() || '';
        if (previewText && textValue) {
            const textRect = previewText.getBoundingClientRect();
            const textCenterX = (textRect.left - mockupRect.left + textRect.width / 2) * ratioX;
            const textCenterY = (textRect.top - mockupRect.top + textRect.height / 2) * ratioY;
            const textStyle = window.getComputedStyle(previewText);
            const fontSize = Math.max(12, Number.parseFloat(textStyle.fontSize || '24') * ((ratioX + ratioY) / 2) * 0.9);
            ctx.save();
            ctx.fillStyle = textStyle.color || '#1e40af';
            ctx.font = `800 ${fontSize}px Arial, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(textValue, textCenterX, textCenterY);
            ctx.restore();
        }

        ctx.restore();

        const jpegQualities = [0.9, 0.82, 0.74];
        for (const quality of jpegQualities) {
            try {
                const jpeg = canvas.toDataURL('image/jpeg', quality);
                if (typeof jpeg === 'string' && jpeg.startsWith('data:image/jpeg')) {
                    return jpeg;
                }
            } catch (_) {}
        }

        try {
            return canvas.toDataURL('image/png');
        } catch (_) {
            return null;
        }
    },

    syncActiveZoneUiAfterEdit() {
        const product = this.getSelectedProduct();
        this.saveCurrentZoneToStore();
        this.renderZoneButtons();
        this.renderFormatButtons();
        this.syncFormatButtons();
        this.updateProductMeta(product);
        this.saveEditorDraftToStorage();
    },

    loadCanvasImageSafe(src) {
        return new Promise((resolve) => {
            if (!src) {
                resolve(null);
                return;
            }
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
        });
    },

    async renderZoneSnapshotCanvas(product, zoneKey, snapshot) {
        const visual = this.getProductVisual(product, zoneKey);
        const mockupImg = await this.loadCanvasImageSafe(visual.image);
        if (!mockupImg || !mockupImg.naturalWidth || !mockupImg.naturalHeight) return null;

        const tileWidth = 700;
        const tileHeight = Math.max(1, Math.round((tileWidth * mockupImg.naturalHeight) / mockupImg.naturalWidth));
        const canvas = document.createElement('canvas');
        canvas.width = tileWidth;
        canvas.height = tileHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        ctx.drawImage(mockupImg, 0, 0, tileWidth, tileHeight);

        const zoneFormat = this.getSelectedFormat(product, zoneKey);
        const box = this.getEffectiveFormatBox(product, zoneKey, zoneFormat);
        const clipW = tileWidth * (box.width / 100);
        const clipH = tileHeight * (box.height / 100);
        const clipX = tileWidth * (box.left / 100) - (clipW / 2);
        const clipY = tileHeight * (box.top / 100);

        ctx.save();
        ctx.beginPath();
        ctx.rect(clipX, clipY, clipW, clipH);
        ctx.clip();

        const layers = Array.isArray(snapshot?.layers) ? snapshot.layers : [];
        for (const entry of layers) {
            const img = await this.loadCanvasImageSafe(entry.src);
            if (!img || !img.naturalWidth || !img.naturalHeight) continue;

            let baseW = entry.relW > 0 ? (entry.relW * clipW) : (clipW * 0.72);
            let baseH = entry.relH > 0 ? (entry.relH * clipH) : (baseW * (img.naturalHeight / img.naturalWidth));
            if (baseH > clipH * 0.9) {
                const ratio = (clipH * 0.85) / baseH;
                baseW *= ratio;
                baseH *= ratio;
            }
            const centerX = clipX + (Number.isFinite(entry.relX) ? entry.relX : 0.5) * clipW;
            const centerY = clipY + (Number.isFinite(entry.relY) ? entry.relY : 0.5) * clipH;
            const st = entry.state || this.createDefaultImageState();
            const scaleX = (st.scale || 1) * (st.stretchX || 1);
            const scaleY = (st.scale || 1) * (st.stretchY || 1);

            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(((st.rotate || 0) * Math.PI) / 180);
            ctx.scale(scaleX, scaleY);
            ctx.drawImage(img, -baseW / 2, -baseH / 2, baseW, baseH);
            ctx.restore();
        }

        const textVal = String(snapshot?.text || '').trim();
        if (textVal) {
            ctx.save();
            ctx.fillStyle = snapshot?.textColor || '#1d4ed8';
            ctx.font = '800 26px Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(textVal, clipX + clipW / 2, clipY + clipH / 2, clipW * 0.9);
            ctx.restore();
        }

        ctx.restore();
        return { canvas, zoneKey, zoneFormat };
    },

    async buildMultiZoneDesignSnapshotDataUrl() {
        const product = this.getSelectedProduct();
        this.saveCurrentZoneToStore();
        const zones = this.getProductZones(product);
        const filledKeys = zones.filter((key) => this.isZoneFilled(product, key));
        const activeZone = this.getActiveZoneKey(product);

        if (filledKeys.length <= 1) {
            const targetKey = filledKeys[0] || activeZone;
            if (targetKey === activeZone) {
                return this.buildDesignSnapshotDataUrl();
            }
            const tile = await this.renderZoneSnapshotCanvas(
                product,
                targetKey,
                this.getZoneDataSnapshot(product, targetKey)
            );
            if (!tile?.canvas) return this.buildDesignSnapshotDataUrl();
            return tile.canvas.toDataURL('image/jpeg', 0.86);
        }

        const tiles = [];
        for (const zoneKey of filledKeys) {
            const snap = this.getZoneDataSnapshot(product, zoneKey);
            const tile = await this.renderZoneSnapshotCanvas(product, zoneKey, snap);
            if (tile) tiles.push(tile);
        }

        if (!tiles.length) return this.buildDesignSnapshotDataUrl();

        const cols = 2;
        const rows = Math.ceil(tiles.length / cols);
        const gap = 16;
        const pad = 16;
        const tileW = 540;
        const tileH = Math.round((tileW * tiles[0].canvas.height) / tiles[0].canvas.width);

        const composite = document.createElement('canvas');
        composite.width = pad * 2 + cols * tileW + (cols - 1) * gap;
        composite.height = pad * 2 + rows * tileH + (rows - 1) * gap;
        const ctx = composite.getContext('2d');
        if (!ctx) return this.buildDesignSnapshotDataUrl();

        ctx.fillStyle = '#071121';
        ctx.fillRect(0, 0, composite.width, composite.height);

        tiles.forEach((tile, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const dx = pad + col * (tileW + gap);
            const dy = pad + row * (tileH + gap);

            ctx.drawImage(tile.canvas, dx, dy, tileW, tileH);
            ctx.strokeStyle = 'rgba(96, 165, 250, 0.45)';
            ctx.lineWidth = 2;
            ctx.strokeRect(dx, dy, tileW, tileH);

            const def = this.getZoneDefinition(tile.zoneKey);
            const fmtSuffix = def.kind === 'main' && tile.zoneFormat?.label ? ` • ${tile.zoneFormat.label}` : '';
            const label = `${def.label}${fmtSuffix}`;

            ctx.font = '700 18px system-ui, -apple-system, sans-serif';
            const textWidth = ctx.measureText(label).width;
            ctx.fillStyle = 'rgba(8, 17, 34, 0.86)';
            ctx.fillRect(dx + 12, dy + 12, textWidth + 22, 32);
            ctx.fillStyle = '#e2e8f0';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, dx + 23, dy + 28);
        });

        for (const quality of [0.86, 0.78, 0.7]) {
            try {
                const jpeg = composite.toDataURL('image/jpeg', quality);
                if (typeof jpeg === 'string' && jpeg.startsWith('data:image/jpeg')) {
                    return jpeg;
                }
            } catch (_) {}
        }

        try {
            return composite.toDataURL('image/png');
        } catch (_) {
            return this.buildDesignSnapshotDataUrl();
        }
    },

    async buildFrontDesignSnapshotDataUrl() {
        const product = this.getSelectedProduct();
        this.saveCurrentZoneToStore();
        const zones = this.getProductZones(product);
        const activeZone = this.getActiveZoneKey(product);
        const frontZoneKey = zones.includes('front') ? 'front' : (zones[0] || activeZone);

        if (frontZoneKey === activeZone) {
            return this.buildDesignSnapshotDataUrl();
        }

        const tile = await this.renderZoneSnapshotCanvas(
            product,
            frontZoneKey,
            this.getZoneDataSnapshot(product, frontZoneKey)
        );
        if (!tile?.canvas) {
            return this.buildDesignSnapshotDataUrl();
        }

        const jpegQualities = [0.88, 0.8];
        for (const quality of jpegQualities) {
            try {
                const jpeg = tile.canvas.toDataURL('image/jpeg', quality);
                if (typeof jpeg === 'string' && jpeg.startsWith('data:image/jpeg')) {
                    return jpeg;
                }
            } catch (_) {}
        }

        try {
            return tile.canvas.toDataURL('image/png');
        } catch (_) {
            return this.buildDesignSnapshotDataUrl();
        }
    },

    async uploadCustomAssetWithFallback(dataUrl, fileName = 'zone-art') {
        const value = String(dataUrl || '').trim();
        if (!value || /^https?:\/\//i.test(value)) {
            return value;
        }
        if (this.uploadedAssetUrlByDataUrl[value]) {
            return this.uploadedAssetUrlByDataUrl[value];
        }
        if (this.pendingUploadPromisesByDataUrl[value]) {
            return this.pendingUploadPromisesByDataUrl[value];
        }

        const runUploadAttempt = async () => {
            const controller = typeof AbortController === 'function' ? new AbortController() : null;
            const timeoutId = controller ? setTimeout(() => controller.abort(), 25000) : null;
            try {
                const response = await fetch('/api/orders/upload-asset', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ dataUrl: value, fileName }),
                    ...(controller ? { signal: controller.signal } : {})
                });
                const result = await response.json().catch(() => ({}));
                if (response.ok && result?.publicUrl) {
                    return result.publicUrl;
                }
                const error = new Error(result?.error || `HTTP ${response.status}`);
                error.status = response.status;
                throw error;
            } finally {
                if (timeoutId) clearTimeout(timeoutId);
            }
        };

        const uploadPromise = (async () => {
            for (let attempt = 1; attempt <= 2; attempt += 1) {
                try {
                    const publicUrl = await runUploadAttempt();
                    if (publicUrl) {
                        this.uploadedAssetUrlByDataUrl[value] = publicUrl;
                        return publicUrl;
                    }
                } catch (error) {
                    const status = Number(error?.status || 0);
                    const nonRetryable = status >= 400 && status < 500 && status !== 429 && status !== 408;
                    if (attempt >= 2 || nonRetryable) {
                        console.warn('Cloud asset upload fallback to inline base64.', error);
                        break;
                    }
                    await new Promise((resolve) => setTimeout(resolve, 400));
                }
            }
            return value;
        })();

        this.pendingUploadPromisesByDataUrl[value] = uploadPromise;
        try {
            return await uploadPromise;
        } finally {
            delete this.pendingUploadPromisesByDataUrl[value];
        }
    },

    replaceLayerSourceInZoneStore(productId, zoneKey, oldSrc, newSrc) {
        if (!productId || !zoneKey || !oldSrc || !newSrc || oldSrc === newSrc) return;
        const zoneStore = this.zoneDataByProduct?.[productId]?.zones?.[zoneKey];
        if (!Array.isArray(zoneStore?.layers)) return;
        zoneStore.layers.forEach((layer) => {
            if (layer && layer.src === oldSrc) {
                layer.src = newSrc;
            }
        });
    },

    collectCurrentZoneSourceEntries() {
        this.saveCurrentZoneToStore();
        const product = this.getSelectedProduct();
        const zones = this.getProductZones(product);
        const entries = [];
        const seen = new Set();

        zones.forEach((zoneKey) => {
            const snap = this.getZoneDataSnapshot(product, zoneKey);
            const layers = Array.isArray(snap?.layers) ? snap.layers : [];
            layers.forEach((entry, idx) => {
                const normalizedSource = String(entry?.src || '').trim();
                if (!normalizedSource) return;
                const isDataFile = /^data:[^;,]+(?:;[^,]*)?;base64,/i.test(normalizedSource);
                const isRemoteFile = /^https?:\/\//i.test(normalizedSource);
                if (!isDataFile && !isRemoteFile) return;
                if (seen.has(normalizedSource)) return;
                seen.add(normalizedSource);
                entries.push({
                    zoneKey,
                    fileName: `${product.id}-${zoneKey}-${idx + 1}`,
                    src: normalizedSource
                });
            });
        });

        return entries;
    },

    async saveCurrentDesign() {
        if (this.isSavingDesign) return;
        if (this.imageUploadPendingCount > 0) {
            window.UI?.showToast?.('Зачекай, фото ще обробляється...', { tone: 'info' });
            return;
        }

        const saveBtn = this.elements.saveDesignBtn;
        const originalBtnHtml = saveBtn ? saveBtn.innerHTML : '';
        this.isSavingDesign = true;
        if (saveBtn) {
            saveBtn.disabled = true;
            saveBtn.classList.add('opacity-60', 'pointer-events-none');
            saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Зберігаю...';
        }

        try {
            const product = this.getSelectedProduct();
            const [snapshot, frontSnapshot] = await Promise.all([
                this.buildMultiZoneDesignSnapshotDataUrl(),
                this.buildFrontDesignSnapshotDataUrl()
            ]);
            if (!snapshot) {
                window.UI?.showToast?.('Не вдалося зберегти макет. Спробуйте ще раз.', { tone: 'warning' });
                return;
            }

            const sourceEntries = this.collectCurrentZoneSourceEntries();
            const needsSeparateCartFront = Boolean(frontSnapshot && frontSnapshot !== snapshot);

            const [uploadedPreview, uploadedCartFront, ...uploadedSources] = await Promise.all([
                this.uploadCustomAssetWithFallback(snapshot, `${product?.id || 'custom'}-preview`),
                needsSeparateCartFront
                    ? this.uploadCustomAssetWithFallback(frontSnapshot, `${product?.id || 'custom'}-cart-front`)
                    : Promise.resolve(''),
                ...sourceEntries.map((item) => this.uploadCustomAssetWithFallback(item.src, item.fileName))
            ]);

            this.savedDesignPreview = uploadedPreview || snapshot;
            this.savedCartPreview = needsSeparateCartFront
                ? (uploadedCartFront || frontSnapshot || this.savedDesignPreview)
                : this.savedDesignPreview;
            this.savedSourceImages = uploadedSources.filter(Boolean);
            this.savedDesignKey = `constructor-design-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
            this.designDirty = false;
            this.applyConstructorOrderControlsState();
            window.UI?.showToast?.('Макет збережено', { tone: 'info' });
        } finally {
            this.isSavingDesign = false;
            if (saveBtn) {
                saveBtn.innerHTML = originalBtnHtml;
            }
            this.applySaveButtonState();
        }
    },

    createDefaultImageState() {
        return { x: 0, y: 0, scale: 1, stretchX: 1, stretchY: 1, rotate: 0 };
    },

    getImageLayers() {
        return Array.from(this.elements.printCanvas?.querySelectorAll('.preview-image') || []);
    },

    collectCurrentSourceImages() {
        this.saveCurrentZoneToStore();
        const product = this.getSelectedProduct();
        const zones = this.getProductZones(product);
        const result = [];
        const seen = new Set();

        zones.forEach((zoneKey) => {
            const snap = this.getZoneDataSnapshot(product, zoneKey);
            const layers = Array.isArray(snap?.layers) ? snap.layers : [];
            layers.forEach((entry) => {
                const normalizedSource = String(entry?.src || '').trim();
                if (!normalizedSource) return;
                const isDataFile = /^data:[^;,]+(?:;[^,]*)?;base64,/i.test(normalizedSource);
                const isRemoteFile = /^https?:\/\//i.test(normalizedSource);
                if (!isDataFile && !isRemoteFile) return;
                if (seen.has(normalizedSource)) return;
                seen.add(normalizedSource);
                result.push(normalizedSource);
            });
        });

        return result;
    },

    getImageState(image) {
        if (!image) return this.createDefaultImageState();
        if (!image.__imageState) {
            image.__imageState = this.createDefaultImageState();
        }
        return image.__imageState;
    },

    setImageState(image, nextState) {
        if (!image) return;
        image.__imageState = {
            x: Number(nextState?.x || 0),
            y: Number(nextState?.y || 0),
            scale: this.clampImageScale(Number(nextState?.scale || 1)),
            stretchX: this.clampImageStretch(Number(nextState?.stretchX || 1)),
            stretchY: this.clampImageStretch(Number(nextState?.stretchY || 1)),
            rotate: Number(nextState?.rotate || 0)
        };
    },

    setActiveImage(image, options = {}) {
        const syncControls = options.syncControls !== false;
        const layers = this.getImageLayers();
        layers.forEach((layer) => layer.classList.remove('is-active'));

        const nextImage = image && layers.includes(image) ? image : null;
        this.previewImageEl = nextImage;

        if (!nextImage) {
            this.imageState = this.createDefaultImageState();
            if (syncControls) {
                this.syncImageScaleControl();
                this.syncImageOrientationButtons('landscape');
            }
            this.syncImageRotateButtonState();
            this.updateImageTransformBox();
            return;
        }

        nextImage.classList.add('is-active');
        this.imageState = { ...this.getImageState(nextImage) };
        if (syncControls) {
            this.syncImageScaleControl();
            this.syncImageOrientationButtons(this.imageState.rotate === 90 ? 'portrait' : 'landscape');
        }
        this.syncImageRotateButtonState();
        this.updateImageTransformBox();
    },

    syncImageRotateButtonState() {
        const button = this.elements.imageRotateBtn;
        if (!button) return;
        const hasImage = Boolean(this.previewImageEl);
        button.disabled = !hasImage;
        button.classList.toggle('is-active', hasImage);
        button.classList.toggle('is-disabled', !hasImage);
        button.setAttribute('aria-disabled', hasImage ? 'false' : 'true');
    },

    resetAllImageTransforms() {
        this.imageHistoryStack = [];
        this.imageScaleGestureActive = false;
        const layers = this.getImageLayers();

        if (!layers.length) {
            this.setActiveImage(null, { syncControls: true });
            this.updateUploadPromptVisibility();
            this.updateCanvasLayout();
            return;
        }

        layers.forEach((layer) => {
            this.setImageState(layer, this.createDefaultImageState());
            this.applyImageTransformToImage(layer, { updateBox: false });
        });

        const nextActive = this.previewImageEl && layers.includes(this.previewImageEl)
            ? this.previewImageEl
            : layers[layers.length - 1];

        this.setActiveImage(nextActive, { syncControls: true });
        this.updateUploadPromptVisibility();
        this.updateCanvasLayout();
        this.updateImageTransformBox();
    },

    captureImageSnapshot() {
        return {
            layers: this.getImageLayers().map((layer) => ({
                id: layer.dataset.imageId,
                state: { ...this.getImageState(layer) }
            })),
            activeImageId: this.previewImageEl?.dataset.imageId || null
        };
    },

    isSameImageSnapshot(first, second) {
        if (!first || !second) return false;
        return JSON.stringify(first) === JSON.stringify(second);
    },

    pushImageHistorySnapshot() {
        if (this.isRestoringImageSnapshot) return;
        const snapshot = this.captureImageSnapshot();
        const prevSnapshot = this.imageHistoryStack[this.imageHistoryStack.length - 1];
        if (prevSnapshot && this.isSameImageSnapshot(prevSnapshot, snapshot)) return;
        this.imageHistoryStack.push(snapshot);
        if (this.imageHistoryStack.length > 80) {
            this.imageHistoryStack.shift();
        }
    },

    undoLastImageAction() {
        if (!this.imageHistoryStack.length) return;
        const currentSnapshot = this.captureImageSnapshot();
        let targetSnapshot = this.imageHistoryStack.pop();

        while (targetSnapshot && this.isSameImageSnapshot(targetSnapshot, currentSnapshot)) {
            targetSnapshot = this.imageHistoryStack.pop();
        }

        if (!targetSnapshot) return;
        this.restoreImageSnapshot(targetSnapshot);
        this.markDesignDirty();
    },

    restoreImageSnapshot(snapshot) {
        if (!snapshot) return;

        this.isRestoringImageSnapshot = true;
        this.imageScaleGestureActive = false;
        this.getImageLayers().forEach((layer) => layer.remove());

        const restoredLayers = [];
        snapshot.layers.forEach((layerSnapshot) => {
            const source = this.imageSourceById[layerSnapshot.id];
            if (!source) return;
            const layer = this.createImageLayer({
                id: layerSnapshot.id,
                src: source,
                state: layerSnapshot.state
            });
            restoredLayers.push(layer);
        });

        const nextActive = restoredLayers.find((layer) => layer.dataset.imageId === snapshot.activeImageId)
            || restoredLayers[restoredLayers.length - 1]
            || null;

        this.isRestoringImageSnapshot = false;
        this.setActiveImage(nextActive, { syncControls: true });
        this.updateUploadPromptVisibility();
        this.updateCanvasLayout();
        this.updateImageTransformBox();
        this.syncActiveZoneUiAfterEdit();
    },

    createImageLayer({ id, src, state }) {
        const image = document.createElement('img');
        image.src = src;
        image.alt = 'Завантажений принт';
        image.className = 'preview-image';
        image.draggable = false;
        image.dataset.imageId = id;
        this.setImageState(image, state || this.createDefaultImageState());
        image.addEventListener('load', () => this.updateImageTransformBox());

        this.elements.printCanvas.appendChild(image);
        this.bindImageDrag(image);
        this.applyImageTransformToImage(image, { updateBox: false });
        return image;
    },

    updateUploadPromptVisibility() {
        const hasText = Boolean(this.elements.textInput?.value?.trim()?.length);
        const hasImage = this.getImageLayers().length > 0;
        this.elements.uploadLabel?.classList?.toggle('hidden', hasText || hasImage);
        const uploadIcon = this.elements.uploadLabel?.querySelector('.upload-prompt__icon');
        if (uploadIcon) {
            uploadIcon.classList.toggle('hidden', hasImage);
        }
    },

    updateCanvasLayout() {
        const hasText = Boolean(this.elements.textInput?.value?.trim()?.length);
        const hasImage = this.getImageLayers().length > 0;
        let layout = 'empty';

        if (hasText && hasImage) {
            layout = 'split';
        } else if (hasText) {
            layout = 'text-only';
        } else if (hasImage) {
            layout = 'image-only';
        }

        if (this.elements.printCanvas) {
            this.elements.printCanvas.dataset.layout = layout;
        }
        window.requestAnimationFrame(() => this.updateImageTransformBox());
    },

    readFileAsDataUrl(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (event) => resolve(String(event?.target?.result || ''));
            reader.onerror = () => reject(new Error('failed_to_read_file'));
            reader.readAsDataURL(file);
        });
    },

    loadImageFromObjectUrl(objectUrl) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('failed_to_decode_image'));
            image.src = objectUrl;
        });
    },

    canvasToBlob(canvas, type, quality) {
        return new Promise((resolve) => {
            canvas.toBlob((blob) => resolve(blob), type, quality);
        });
    },

    isLikelyImageFile(file) {
        if (!(file instanceof File)) return false;
        if (this.isUnsupportedEditorImageFile(file)) return false;
        const mimeType = String(file.type || '').trim().toLowerCase();
        if (mimeType.startsWith('image/')) return true;

        const fileName = String(file.name || '').trim().toLowerCase();
        return FALLBACK_IMAGE_EXTENSIONS.some((extension) => fileName.endsWith(extension));
    },

    isUnsupportedEditorImageFile(file) {
        if (!(file instanceof File)) return false;
        const mimeType = String(file.type || '').trim().toLowerCase();
        if (UNSUPPORTED_EDITOR_IMAGE_MIME_TYPES.has(mimeType)) return true;

        const fileName = String(file.name || '').trim().toLowerCase();
        return UNSUPPORTED_EDITOR_IMAGE_EXTENSIONS.some((extension) => fileName.endsWith(extension));
    },

    hasUnsupportedEditorImageFiles(fileList) {
        return Array.from(fileList || []).some((file) => this.isUnsupportedEditorImageFile(file));
    },

    showUnsupportedImageFormatToast() {
        window.UI?.showToast?.('Формат файлу не підтримується', { tone: 'warning' });
    },

    filterUploadImageFiles(fileList) {
        return Array.from(fileList || []).filter((file) => this.isLikelyImageFile(file));
    },

    async getOptimizedUploadDataUrl(file) {
        if (!(file instanceof File)) {
            return { dataUrl: '', optimized: false };
        }

        if (file.size > MAX_UPLOAD_ABSOLUTE_BYTES) {
            throw new Error('file_too_large');
        }

        if (file.size <= MAX_UPLOAD_DIRECT_BYTES) {
            return { dataUrl: await this.readFileAsDataUrl(file), optimized: false };
        }

        const mimeType = String(file.type || '').trim().toLowerCase();
        if (!CANVAS_OPTIMIZABLE_MIME_TYPES.has(mimeType)) {
            return { dataUrl: await this.readFileAsDataUrl(file), optimized: false };
        }

        const objectUrl = URL.createObjectURL(file);
        try {
            let image;
            try {
                image = await this.loadImageFromObjectUrl(objectUrl);
            } catch (_) {
                return { dataUrl: await this.readFileAsDataUrl(file), optimized: false };
            }
            const sourceWidth = Math.max(1, Number(image.naturalWidth || image.width || 0));
            const sourceHeight = Math.max(1, Number(image.naturalHeight || image.height || 0));
            const scale = Math.min(1, MAX_UPLOAD_SIDE / Math.max(sourceWidth, sourceHeight));
            const targetWidth = Math.max(1, Math.round(sourceWidth * scale));
            const targetHeight = Math.max(1, Math.round(sourceHeight * scale));

            const canvas = document.createElement('canvas');
            canvas.width = targetWidth;
            canvas.height = targetHeight;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                return { dataUrl: await this.readFileAsDataUrl(file), optimized: false };
            }

            ctx.drawImage(image, 0, 0, targetWidth, targetHeight);

            const outputFormats = [
                { type: 'image/webp', extension: 'webp' },
                { type: 'image/jpeg', extension: 'jpg' }
            ];

            let bestCandidate = null;
            for (const format of outputFormats) {
                for (const quality of HEAVY_UPLOAD_QUALITY_STEPS) {
                    const blob = await this.canvasToBlob(canvas, format.type, quality);
                    if (!blob) continue;

                    const candidate = {
                        blob,
                        type: format.type,
                        extension: format.extension,
                        quality
                    };

                    if (!bestCandidate) {
                        bestCandidate = candidate;
                    } else {
                        const currentWithinTarget = bestCandidate.blob.size <= MAX_UPLOAD_TARGET_BYTES;
                        const nextWithinTarget = blob.size <= MAX_UPLOAD_TARGET_BYTES;

                        if (nextWithinTarget && !currentWithinTarget) {
                            bestCandidate = candidate;
                        } else if (nextWithinTarget && currentWithinTarget && blob.size > bestCandidate.blob.size) {
                            // Prefer the largest file that still fits the target to preserve more detail.
                            bestCandidate = candidate;
                        } else if (!nextWithinTarget && !currentWithinTarget && blob.size < bestCandidate.blob.size) {
                            // If nothing fits yet, keep the smallest candidate seen so far.
                            bestCandidate = candidate;
                        }
                    }

                    if (blob.size <= MAX_UPLOAD_TARGET_BYTES) {
                        break;
                    }
                }
            }

            if (!bestCandidate) {
                return { dataUrl: await this.readFileAsDataUrl(file), optimized: false };
            }

            const optimizedBlob = bestCandidate.blob;
            const reducedDimensions = targetWidth < sourceWidth || targetHeight < sourceHeight;
            if (!reducedDimensions && optimizedBlob.size >= Math.round(file.size * 0.97)) {
                return { dataUrl: await this.readFileAsDataUrl(file), optimized: false };
            }

            const optimizedFile = new File(
                [optimizedBlob],
                `${Date.now()}-optimized.${bestCandidate.extension}`,
                { type: bestCandidate.type }
            );
            return { dataUrl: await this.readFileAsDataUrl(optimizedFile), optimized: true };
        } finally {
            URL.revokeObjectURL(objectUrl);
        }
    },

    async handleImageUpload(file, options = {}) {
        if (!file) return;
        const shouldRecordHistory = options.recordHistory !== false;
        if (shouldRecordHistory) {
            this.pushImageHistorySnapshot();
        }

        this.setImageUploadPending(true);
        try {
            const { dataUrl, optimized } = await this.getOptimizedUploadDataUrl(file);
            if (!dataUrl) {
                throw new Error('empty_image_payload');
            }

            const imageId = `img-${Date.now()}-${++this.imageIdCounter}`;
            this.imageSourceById[imageId] = dataUrl;
            this.getImageLayers().forEach((layer) => layer.remove());
            const image = this.createImageLayer({
                id: imageId,
                src: dataUrl,
                state: this.createDefaultImageState()
            });

            this.setActiveImage(image, { syncControls: true });
            this.ensureImageTransformBox();
            this.updateUploadPromptVisibility();
            this.updateCanvasLayout();
            this.elements.imageUpload.value = '';
            this.syncActiveZoneUiAfterEdit();
            this.markDesignDirty();

            const product = this.getSelectedProduct();
            const targetProductId = product?.id;
            const zoneKey = this.getActiveZoneKey(product);
            this.uploadCustomAssetWithFallback(dataUrl, `${targetProductId || 'custom'}-${zoneKey}`).then((uploadedUrl) => {
                if (uploadedUrl && uploadedUrl !== dataUrl) {
                    this.imageSourceById[imageId] = uploadedUrl;
                    this.replaceLayerSourceInZoneStore(targetProductId, zoneKey, dataUrl, uploadedUrl);
                    const currentProduct = this.getSelectedProduct();
                    if (currentProduct?.id === targetProductId && this.getActiveZoneKey(currentProduct) === zoneKey) {
                        this.saveCurrentZoneToStore();
                    }
                    this.saveEditorDraftToStorage();
                }
            });

            if (optimized) {
                window.UI?.showToast?.('Велике фото оптимізовано для стабільної роботи редактора', { tone: 'info' });
            }
        } catch (error) {
            const message = error?.message === 'file_too_large'
                ? 'Файл занадто великий. Спробуй фото до 80 МБ.'
                : 'Не вдалося завантажити фото. Спробуй інший файл.';
            window.UI?.showToast?.(message, { tone: 'warning' });
            console.warn('Failed to process upload image.', error);
        } finally {
            this.setImageUploadPending(false);
        }
    },

    bindImageDrag(image) {
        image.addEventListener('pointerdown', (event) => {
            this.setActiveImage(image, { syncControls: true });
            event.preventDefault();
            image.setPointerCapture(event.pointerId);
            this.imageDragState.dragging = true;
            this.imageDragState.pointerId = event.pointerId;
            this.imageDragState.imageId = image.dataset.imageId;
            this.imageDragState.startX = event.clientX;
            this.imageDragState.startY = event.clientY;
            const state = this.getImageState(image);
            this.imageDragState.startOffsetX = state.x;
            this.imageDragState.startOffsetY = state.y;
            this.imageDragState.historyPushed = false;
        });

        image.addEventListener('pointermove', (event) => {
            if (!this.imageDragState.dragging || event.pointerId !== this.imageDragState.pointerId) return;
            if (!this.imageDragState.historyPushed) {
                this.pushImageHistorySnapshot();
                this.imageDragState.historyPushed = true;
                this.markDesignDirty();
            }
            const deltaX = event.clientX - this.imageDragState.startX;
            const deltaY = event.clientY - this.imageDragState.startY;
            const nextState = this.getImageState(image);
            let nextX = this.imageDragState.startOffsetX + deltaX;
            let nextY = this.imageDragState.startOffsetY + deltaY;

            // Gentle magnetic snap to zone center and clamp within the print contour
            if (Math.abs(nextX) <= 6) nextX = 0;
            if (Math.abs(nextY) <= 6) nextY = 0;
            const clamped = this.clampImageOffsetsToArea(image, nextX, nextY, nextState);
            nextState.x = clamped.x;
            nextState.y = clamped.y;

            this.setImageState(image, nextState);
            this.applyImageTransformToImage(image);
        });

        const stopDrag = (event) => {
            if (event.pointerId !== this.imageDragState.pointerId) return;
            this.imageDragState.dragging = false;
            this.imageDragState.pointerId = null;
            this.imageDragState.imageId = null;
            this.imageDragState.historyPushed = false;
            this.saveCurrentZoneToStore();
            this.saveEditorDraftToStorage();
        };

        image.addEventListener('pointerup', stopDrag);
        image.addEventListener('pointercancel', stopDrag);
        image.addEventListener('lostpointercapture', stopDrag);
    },

    clampImageOffsetsToArea(image, offsetX, offsetY, state = this.getImageState(image)) {
        const canvasRect = this.elements.printCanvas?.getBoundingClientRect();
        if (!canvasRect || !canvasRect.width || !canvasRect.height || !image) {
            return { x: offsetX, y: offsetY };
        }
        const halfCanvasW = canvasRect.width / 2;
        const halfCanvasH = canvasRect.height / 2;
        const effW = (image.clientWidth || canvasRect.width * 0.5) * (state.scale || 1) * (state.stretchX || 1);
        const effH = (image.clientHeight || canvasRect.height * 0.5) * (state.scale || 1) * (state.stretchY || 1);
        const maxOffsetX = Math.max(8, Math.abs(halfCanvasW - effW / 2) + Math.min(effW * 0.25, 24));
        const maxOffsetY = Math.max(8, Math.abs(halfCanvasH - effH / 2) + Math.min(effH * 0.25, 24));
        return {
            x: Math.max(-maxOffsetX, Math.min(maxOffsetX, offsetX)),
            y: Math.max(-maxOffsetY, Math.min(maxOffsetY, offsetY))
        };
    },

    applyImageTransformToImage(image, options = {}) {
        if (!image) {
            if (options.updateBox !== false) {
                this.updateImageTransformBox();
            }
            return;
        }
        const state = this.getImageState(image);
        const effectiveScaleX = state.scale * state.stretchX;
        const effectiveScaleY = state.scale * state.stretchY;
        image.style.transform = `translate(calc(-50% + ${state.x}px), calc(-50% + ${state.y}px)) scale(${effectiveScaleX}, ${effectiveScaleY}) rotate(${state.rotate}deg)`;
        if (image === this.previewImageEl) {
            this.imageState = { ...state };
            if (options.updateBox !== false) {
                this.updateImageTransformBox();
            }
        }
    },

    applyImageTransform() {
        this.applyImageTransformToImage(this.previewImageEl);
    },

    updateImageScale() {
        if (!this.previewImageEl) return;
        this.markDesignDirty();
        if (!this.imageScaleGestureActive) {
            this.pushImageHistorySnapshot();
        }
        const state = this.getImageState(this.previewImageEl);
        state.scale = this.clampImageScale(Number(this.elements.imageScale.value) / 100);
        this.setImageState(this.previewImageEl, state);
        this.imageState = { ...state };
        this.syncImageScaleControl();
        this.applyImageTransformToImage(this.previewImageEl);
    },

    rotateImageClockwise() {
        if (!this.previewImageEl) return;
        this.pushImageHistorySnapshot();
        const state = this.getImageState(this.previewImageEl);
        const currentRotate = Number.isFinite(Number(state.rotate)) ? Number(state.rotate) : 0;
        state.rotate = ((currentRotate + 90) % 360 + 360) % 360;
        this.setImageState(this.previewImageEl, state);
        this.imageState = { ...state };
        this.applyImageTransformToImage(this.previewImageEl);
        this.saveCurrentZoneToStore();
        this.saveEditorDraftToStorage();
        this.markDesignDirty();
    },

    setImageOrientation(orientation) {
        if (!this.previewImageEl) return;
        const normalizedOrientation = orientation === 'portrait' ? 'portrait' : 'landscape';
        const nextRotate = normalizedOrientation === 'portrait' ? 90 : 0;
        const state = this.getImageState(this.previewImageEl);
        if (state.rotate === nextRotate) {
            this.syncImageOrientationButtons(normalizedOrientation);
            return;
        }
        this.pushImageHistorySnapshot();
        state.rotate = nextRotate;
        this.setImageState(this.previewImageEl, state);
        this.imageState = { ...state };
        this.syncImageOrientationButtons(normalizedOrientation);
        this.applyImageTransformToImage(this.previewImageEl);
    },

    syncImageOrientationButtons(activeOrientation = null) {
        const resolvedOrientation = activeOrientation
            || (this.previewImageEl && this.getImageState(this.previewImageEl).rotate === 90 ? 'portrait' : 'landscape');
        this.elements.imageOrientationButtons?.forEach((button) => {
            const orientation = button.getAttribute('data-image-orientation');
            const isActive = orientation === resolvedOrientation;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    },

    removeImage() {
        if (!this.previewImageEl) return;
        this.pushImageHistorySnapshot();
        this.previewImageEl.remove();
        const remainingLayers = this.getImageLayers();
        const nextActive = remainingLayers[remainingLayers.length - 1] || null;
        this.setActiveImage(nextActive, { syncControls: true });
        this.updateUploadPromptVisibility();
        this.updateCanvasLayout();
        this.updateImageTransformBox();
        this.syncActiveZoneUiAfterEdit();
        this.markDesignDirty();
    },

    clampImageScale(scale) {
        const minScale = Number(this.elements.imageScale?.min || 40) / 100;
        const maxScale = Number(this.elements.imageScale?.max || 220) / 100;
        return Math.min(maxScale, Math.max(minScale, scale));
    },

    clampImageStretch(stretch) {
        const minStretch = 0.45;
        const maxStretch = 3;
        return Math.min(maxStretch, Math.max(minStretch, stretch));
    },

    syncImageScaleControl() {
        if (!this.elements.imageScale) return;
        const state = this.previewImageEl ? this.getImageState(this.previewImageEl) : this.createDefaultImageState();
        this.elements.imageScale.value = String(Math.round(state.scale * 100));
    },

    ensureImageTransformBox() {
        if (this.imageTransformBoxEl || !this.elements.printCanvas) return;

        const box = document.createElement('div');
        box.className = 'image-transform-box is-hidden';
        box.setAttribute('aria-hidden', 'true');

        const handles = [
            { pos: 'nw', axis: 'both' },
            { pos: 'n', axis: 'y' },
            { pos: 'ne', axis: 'both' },
            { pos: 'e', axis: 'x' },
            { pos: 'se', axis: 'both' },
            { pos: 's', axis: 'y' },
            { pos: 'sw', axis: 'both' },
            { pos: 'w', axis: 'x' }
        ];

        box.innerHTML = handles.map((handle) => `
            <button
                type="button"
                class="image-transform-handle"
                data-handle="${handle.pos}"
                data-axis="${handle.axis}"
                tabindex="-1"
                aria-hidden="true"
            ></button>
        `).join('');

        box.addEventListener('pointerdown', (event) => {
            const handle = event.target.closest('.image-transform-handle');
            if (!handle) return;
            this.startImageResize(event, handle);
        });

        this.elements.printCanvas.appendChild(box);
        this.imageTransformBoxEl = box;
        this.updateImageTransformBox();
    },

    removeImageTransformBox() {
        if (this.imageTransformBoxEl) {
            this.imageTransformBoxEl.remove();
            this.imageTransformBoxEl = null;
        }
        this.imageResizeState.active = false;
    },

    updateImageTransformBox() {
        if (!this.imageTransformBoxEl) return;
        if (!this.previewImageEl) {
            this.imageTransformBoxEl.classList.add('is-hidden');
            return;
        }

        const canvasRect = this.elements.printCanvas.getBoundingClientRect();
        const imageRect = this.previewImageEl.getBoundingClientRect();
        if (!canvasRect.width || !canvasRect.height || !imageRect.width || !imageRect.height) {
            this.imageTransformBoxEl.classList.add('is-hidden');
            return;
        }

        this.imageTransformBoxEl.classList.remove('is-hidden');
        this.imageTransformBoxEl.style.left = `${imageRect.left - canvasRect.left}px`;
        this.imageTransformBoxEl.style.top = `${imageRect.top - canvasRect.top}px`;
        this.imageTransformBoxEl.style.width = `${imageRect.width}px`;
        this.imageTransformBoxEl.style.height = `${imageRect.height}px`;
    },

    getPointerPositionInCanvas(event) {
        const canvasRect = this.elements.printCanvas.getBoundingClientRect();
        return {
            x: event.clientX - canvasRect.left,
            y: event.clientY - canvasRect.top
        };
    },

    computeResizeDistance(point, axis, centerX, centerY) {
        if (axis === 'x') return Math.max(12, Math.abs(point.x - centerX));
        if (axis === 'y') return Math.max(12, Math.abs(point.y - centerY));
        return Math.max(16, Math.hypot(point.x - centerX, point.y - centerY));
    },

    startImageResize(event, handle) {
        if (!this.previewImageEl) return;
        event.preventDefault();
        event.stopPropagation();
        this.pushImageHistorySnapshot();
        this.markDesignDirty();

        const pointer = this.getPointerPositionInCanvas(event);
        const imageRect = this.previewImageEl.getBoundingClientRect();
        const canvasRect = this.elements.printCanvas.getBoundingClientRect();
        const centerX = imageRect.left - canvasRect.left + (imageRect.width / 2);
        const centerY = imageRect.top - canvasRect.top + (imageRect.height / 2);
        const axis = handle.getAttribute('data-axis') || 'both';
        const startDistance = this.computeResizeDistance(pointer, axis, centerX, centerY);
        const currentState = this.getImageState(this.previewImageEl);

        this.imageResizeState = {
            active: true,
            pointerId: event.pointerId,
            axis,
            startScale: currentState.scale,
            startStretchX: currentState.stretchX,
            startStretchY: currentState.stretchY,
            startDistance,
            centerX,
            centerY
        };

        handle.setPointerCapture(event.pointerId);

        const onMove = (moveEvent) => {
            if (!this.imageResizeState.active || moveEvent.pointerId !== this.imageResizeState.pointerId) return;
            moveEvent.preventDefault();
            const movePoint = this.getPointerPositionInCanvas(moveEvent);
            const distance = this.computeResizeDistance(
                movePoint,
                this.imageResizeState.axis,
                this.imageResizeState.centerX,
                this.imageResizeState.centerY
            );
            const ratio = distance / this.imageResizeState.startDistance;
            const state = this.getImageState(this.previewImageEl);

            if (this.imageResizeState.axis === 'both') {
                // Corners: proportional zoom in/out.
                state.scale = this.clampImageScale(this.imageResizeState.startScale * ratio);
            } else if (this.imageResizeState.axis === 'x') {
                // Side handles: horizontal stretch only.
                state.stretchX = this.clampImageStretch(this.imageResizeState.startStretchX * ratio);
            } else if (this.imageResizeState.axis === 'y') {
                // Top/bottom handles: vertical stretch only.
                state.stretchY = this.clampImageStretch(this.imageResizeState.startStretchY * ratio);
            }

            this.setImageState(this.previewImageEl, state);
            this.imageState = { ...state };
            this.syncImageScaleControl();
            this.applyImageTransformToImage(this.previewImageEl);
        };

        const stop = (stopEvent) => {
            if (stopEvent.pointerId !== this.imageResizeState.pointerId) return;
            this.imageResizeState.active = false;
            handle.removeEventListener('pointermove', onMove);
            handle.removeEventListener('pointerup', stop);
            handle.removeEventListener('pointercancel', stop);
            handle.removeEventListener('lostpointercapture', stop);
            this.saveCurrentZoneToStore();
            this.saveEditorDraftToStorage();
        };

        handle.addEventListener('pointermove', onMove);
        handle.addEventListener('pointerup', stop);
        handle.addEventListener('pointercancel', stop);
        handle.addEventListener('lostpointercapture', stop);
    },

    setupUploadDragAndDrop() {
        const area = this.elements.printArea;
        const highlight = () => area.classList.add('upload-active');
        const clear = () => area.classList.remove('upload-active');

        area.addEventListener('dragover', (event) => {
            event.preventDefault();
            highlight();
        });

        area.addEventListener('dragenter', (event) => {
            event.preventDefault();
            highlight();
        });

        area.addEventListener('dragleave', (event) => {
            if (area.contains(event.relatedTarget)) return;
            clear();
        });

        area.addEventListener('drop', (event) => {
            event.preventDefault();
            clear();
            const droppedFiles = Array.from(event.dataTransfer?.files || []);
            if (this.hasUnsupportedEditorImageFiles(droppedFiles)) {
                this.showUnsupportedImageFormatToast();
            }
            const files = this.filterUploadImageFiles(droppedFiles);
            const [file] = files;
            if (!file) return;
            this.handleImageUpload(file);
        });
    },

    addToCartDemo() {
        if (this.designDirty || !this.savedDesignPreview || !this.savedDesignKey) {
            window.UI?.showToast?.('Спочатку натисни "Зберегти"', { tone: 'warning' });
            return;
        }

        if (this.elements.textInput) {
            this.translateTextInputToUkrainian();
        }
        this.saveCurrentZoneToStore();
        const product = this.getSelectedProduct();
        const format = this.getSelectedFormat(product);
        const selectedVariant = this.getSelectedVariant(product);
        const selectedColor = String(selectedVariant?.label || this.getProductVisual(product).colorLabel || '').trim();
        const text = this.elements.textInput?.value?.trim() || '';
        const cartStorageKey = 'upf_cart_v1';
        const sourceImages = Array.isArray(this.savedSourceImages) && this.savedSourceImages.length
            ? [...this.savedSourceImages]
            : this.collectCurrentSourceImages();
        const selectedSize = this.getSelectedProductSize(product);
        const pricing = this.calculateProductPricing(product, selectedSize);
        const zoneTags = pricing.filledZones.length
            ? pricing.filledZones.map((zone) => (zone.formatLabel ? `${zone.label} (${zone.formatLabel})` : zone.label))
            : [pricing.primaryFormat?.label || format?.label || 'A3'];
        const primaryName = this.getZoneDefinition(pricing.primaryZoneKey)?.label || 'Перед';
        const primaryFmt = pricing.primaryFormat?.label ? ` ${pricing.primaryFormat.label}` : '';
        const detailParts = [`База + ${primaryName}${primaryFmt}: ${pricing.basePrice} грн`];
        pricing.extras.forEach((extra) => {
            const fmtPart = extra.formatLabel ? ` (${extra.formatLabel})` : '';
            detailParts.push(`+ ${extra.label}${fmtPart}: +${extra.price} грн`);
        });
        if (pricing.sizeSurcharge > 0) {
            detailParts.push(`+ 3XL: +${pricing.sizeSurcharge} грн`);
        }
        const zonesDetail = detailParts.join(' • ');
        const itemTitle = `${this.getConstructorOrderTitle(product)} • ${zoneTags.join(', ')}`;
        const zonePriceDetails = pricing.extras.length
            ? ` Додаткові принти: ${pricing.extras.map((extra) => `${extra.label} (+${extra.price} грн)`).join(', ')}.`
            : '';
        const cartPreviewImage = this.savedCartPreview || this.savedDesignPreview;
        const telegramPreviewImage = this.savedDesignPreview && this.savedDesignPreview !== cartPreviewImage
            ? this.savedDesignPreview
            : '';
        const cartItem = {
            title: itemTitle,
            category: 'Конструктор',
            customKey: this.savedDesignKey,
            selectedSize,
            color: selectedColor,
            price: pricing.totalPrice,
            image: cartPreviewImage,
            ...(telegramPreviewImage ? { telegramPreview: telegramPreviewImage } : {}),
            sourceImages,
            zonesDetail,
            description: `${product.description}${zonePriceDetails}${text ? ` Текст: ${text}` : ''}`
        };

        try {
            const raw = window.localStorage.getItem(cartStorageKey);
            let parsed = [];
            try {
                parsed = JSON.parse(raw || '[]');
            } catch (parseError) {
                console.warn('Cart JSON is corrupted. Reinitializing cart payload.', parseError);
                parsed = [];
            }
            const cartItems = Array.isArray(parsed) ? parsed : [];

            const itemKey = cartItem.customKey || `${cartItem.category || ''}::${cartItem.title || ''}`;
            const existingIndex = cartItems.findIndex((entry) => {
                const customKey = entry?.item?.customKey || '';
                const entrySize = String(entry?.item?.selectedSize || '').trim();
                const targetSize = String(cartItem.selectedSize || '').trim();
                if (customKey && cartItem.customKey) {
                    return customKey === cartItem.customKey && entrySize === targetSize;
                }
                const title = entry?.item?.title || '';
                const category = entry?.item?.category || '';
                return `${category}::${title}` === itemKey;
            });

            if (existingIndex >= 0) {
                const currentQty = Number(cartItems[existingIndex]?.quantity || 1);
                cartItems[existingIndex].quantity = Number.isFinite(currentQty) ? Math.max(1, Math.floor(currentQty + 1)) : 1;
            } else {
                cartItems.push({
                    item: cartItem,
                    quantity: 1
                });
            }

            if (this.wouldCartRequireDroppingSourceImages(cartItems)) {
                window.UI?.showToast?.('Ще один кастомний товар уже не вміститься без втрати вихідного фото. Оформи поточні товари окремим замовленням.', { tone: 'warning', duration: 9000 });
                return;
            }

            const payload = JSON.stringify(cartItems);
            const isQuotaError = (error) => {
                const name = String(error?.name || '');
                const message = String(error?.message || '');
                return name === 'QuotaExceededError'
                    || Number(error?.code) === 22
                    || /quota|storage/i.test(message);
            };
            const currentCartIndex = existingIndex >= 0 ? existingIndex : (cartItems.length - 1);
            const isCurrentCartItem = (entry, index) => {
                if (!entry || !entry.item) return false;
                if (index === currentCartIndex) return true;

                const entrySize = String(entry.item.selectedSize || '').trim();
                const targetSize = String(cartItem.selectedSize || '').trim();
                if (cartItem.customKey && entry.item.customKey) {
                    return entry.item.customKey === cartItem.customKey && entrySize === targetSize;
                }

                const fallbackEntryKey = `${entry.item.category || ''}::${entry.item.title || ''}`;
                return fallbackEntryKey === itemKey;
            };

            try {
                window.localStorage.setItem(cartStorageKey, payload);
            } catch (storageError) {
                if (!isQuotaError(storageError)) {
                    throw storageError;
                }

                throw storageError;

                const toCompactEntries = (entries, mode = 'keep-current-sources') => entries.map((entry, index) => {
                    const nextItem = { ...(entry?.item || {}) };
                    delete nextItem.gallery;
                    const keepCurrentSources = isCurrentCartItem(entry, index);

                    if (Array.isArray(nextItem.sourceImages)) {
                        if (mode === 'keep-current-sources') {
                            if (!keepCurrentSources) {
                                delete nextItem.sourceImages;
                            }
                        } else if (mode === 'drop-all-sources') {
                            delete nextItem.sourceImages;
                        }
                    }

                    return {
                        item: nextItem,
                        quantity: this.normalizeQuantity(entry?.quantity)
                    };
                });

                let persisted = false;
                const compactKeepCurrentSources = toCompactEntries(cartItems, 'keep-current-sources');
                try {
                    window.localStorage.setItem(cartStorageKey, JSON.stringify(compactKeepCurrentSources));
                    persisted = true;
                    window.UI?.showToast?.('Кошик збережено, але частину файлів старих макетів прибрано', { tone: 'info' });
                } catch (secondStorageError) {
                    if (!isQuotaError(secondStorageError)) throw secondStorageError;
                }

                if (!persisted) {
                    const compactDropAllSources = toCompactEntries(cartItems, 'drop-all-sources');
                    window.localStorage.setItem(cartStorageKey, JSON.stringify(compactDropAllSources));
                    window.UI?.showToast?.('Кошик збережено у спрощеному режимі для великих файлів', { tone: 'info' });
                }
            }

            window.MainApp?.syncCartBadges?.();
            window.UI?.showToast?.('Додано в кошик', { tone: 'success' });

            const customItemsCount = this.countCustomCartItems(cartItems);
            if (this.shouldShowCustomOrderSupportNotice(customItemsCount)) {
                window.UI?.showToast?.(CUSTOM_ORDER_SUPPORT_MESSAGE, { tone: 'warning', duration: 10000 });
            }
        } catch (error) {
            console.warn('Failed to add constructor item to cart.', error);
            this.showCartAddFailureToast();
        }
    }
};

window.Editor = Editor;
