import type { Language } from './regional';

type Localized = Record<Language, string>;
type VisitFacts = { hours?: Localized; price?: Localized; source: string };

const facts: Record<string, VisitFacts> = {
  'como-llegar-desde-medellin': {
    hours: {
      es: 'Sotrapeñol publica salidas desde la taquilla 9 de Terminal del Norte cada 30 minutos, de 5:00 a 20:00. Consulta el regreso al comprar el tiquete.',
      en: 'Sotrapeñol lists departures every 30 minutes from 5 am to 8 pm at ticket window 9, Terminal del Norte. Check the return time when buying your ticket.',
      zh: '索特拉佩尼奥尔公司的班车从麦德林北站9号窗口售票，公布发车时段为05:00至20:00，每30分钟一班。购票时一并问清返程班次。',
    },
    price: {
      es: 'La terminal publica COP 20.000 por trayecto de Medellín a Guatapé con Sotrapeñol.',
      en: 'The terminal lists COP 20,000 for a one-way Sotrapeñol ticket from Medellín to Guatapé.',
      zh: '北站公布的索特拉佩尼奥尔公司麦德林至瓜塔佩单程票价为20,000哥伦比亚比索。',
    },
    source: 'https://terminalesmedellin.com/rutas-de-transportes/sotrapenol/',
  },
  'museo-de-los-cristos-y-las-cruces': {
    hours: {
      es: 'La ficha de Minciencias indica visita con cita previa en el Museo Histórico y Arqueológico.',
      en: 'The Minciencias listing says to book your visit to the Historical and Archaeological Museum in advance.',
      zh: '哥伦比亚科学部的场馆资料列明，历史与考古博物馆须提前预约参观。',
    },
    price: {
      es: 'La ficha del museo indica entrada gratuita.',
      en: 'The museum listing shows free admission.',
      zh: '场馆资料列明免费参观。',
    },
    source: 'https://apropiaconsentido.minciencias.gov.co/conectar-para-fortalecer/',
  },
  'parque-comfama-guatape': {
    hours: {
      es: 'Martes a domingo y festivos, 9:00–17:00. Las actividades tienen horarios propios.',
      en: 'Tuesday to Sunday and public holidays, 9:00 am–5:00 pm. Activities run on separate schedules.',
      zh: '周二至周日及公共假日 09:00–17:00。各项目另有开放时段。',
    },
    price: {
      es: 'La entrada se cobra por categoría. Consulta la tabla de Comfama antes de ir.',
      en: 'Admission varies by visitor category. Check Comfama’s rate table before setting out.',
      zh: '门票按游客类别收费。出发前可查看科姆法马的票价表。',
    },
    source: 'https://www.comfama.com/parques/parques-comfama/guatape/',
  },
  'piedra-del-penol': {
    hours: {
      es: 'Horario publicado para la cima: 7:00–16:00. Llega temprano y consulta la hora del último ascenso en taquilla.',
      en: 'Published summit hours: 7:00 am–4:00 pm. Arrive early and ask the ticket office about the last ascent.',
      zh: '山顶公布的开放时间为 07:00–16:00。建议早到，在售票处询问最晚登山时间。',
    },
    price: {
      es: 'Ascenso: 35.000 COP según la tarifa de 2026 publicada por Turismo Guatapé. Compra la entrada en la taquilla del operador.',
      en: 'Stairway admission: COP 35,000 at the 2026 rate published by Guatapé Tourism. Buy the ticket at the operator’s ticket office.',
      zh: '瓜塔佩旅游部门公布的 2026 年登顶票价为 35,000 哥伦比亚比索，在运营方售票处购票。',
    },
    source: 'https://turismoguatape.com/piedra-del-penol/',
  },
  'museo-historico-de-el-penol': {
    hours: {
      es: 'Público general: jueves a domingo, 13:30–17:00. Martes y miércoles: grupos de investigación con cita. Lunes cerrado. Todos los grupos requieren cita.',
      en: 'General visits: Thursday to Sunday, 1:30–5:00 pm. Research groups by appointment on Tuesday and Wednesday. Closed Monday. All groups must book.',
      zh: '公众参观为周四至周日 13:30–17:00。周二、周三接待预约研究团体，周一闭馆。所有团体均须预约。',
    },
    source: 'https://www.museohistoricoelpenol.com/contactenos/',
  },
  'monasterio-de-los-benedictinos': {
    hours: {
      es: 'Misa: lunes a viernes a las 7:30; sábados, domingos y festivos a las 10:00. La tienda y la hospedería se organizan por separado.',
      en: 'Mass: Monday to Friday at 7:30 am; Saturdays, Sundays and public holidays at 10:00 am. Shop and guesthouse arrangements are separate.',
      zh: '弥撒为周一至周五 07:30，周六、周日及公共假日 10:00。商店与客舍分别接待。',
    },
    source: 'https://turismoguatape.com/imperdibles/',
  },
};

export function visitFacts(slug: string, lang: Language) {
  const current = facts[slug];
  return { hours: current?.hours?.[lang], price: current?.price?.[lang], source: current?.source };
}

export function terminalArrival(town: string, lang: Language) {
  if (town !== 'Guatapé' && town !== 'El Peñol' && town !== 'San Rafael') return undefined;
  const destination = lang === 'zh'
    ? { 'Guatapé': '瓜塔佩', 'El Peñol': '埃尔佩尼奥尔', 'San Rafael': '圣拉斐尔' }[town]
    : town;
  return {
    es: `En Medellín, compra el tiquete a ${destination} en la taquilla 9 de la Terminal del Norte. Al bajar, usa el acceso indicado abajo para el último tramo. Si el destino está en una vereda, acuerda primero el viaje de regreso.`,
    en: `In Medellín, buy a ticket to ${destination} at window 9 of the North Bus Terminal. Use the entrance below for the final leg. Arrange the return trip before continuing to a rural site.`,
    zh: `从麦德林出发，可在北站9号窗口购买前往${destination}的车票。下车后参照下方入口走最后一段。前往村道景点时，先约好返程接驳。`,
  }[lang];
}

const openAir = {
  es: ['¿Cómo adapto la visita después de la lluvia?', 'Haz el recorrido desde el acceso principal por superficies firmes y conserva el mismo punto de regreso. Deja el borde húmedo para otro día.'],
  en: ['How should I adapt the visit after rain?', 'Follow firm surfaces from the main approach and keep the same return point. Save the wet edge for another day.'],
  zh: ['雨后怎样调整路线？', '从主要入口沿稳固路面走，并记住原路返回的位置。潮湿的边缘地带留到干燥时再去。'],
};
const practical: Record<string, Record<Language, string[]>> = {
  river: {
    es: ['¿Cómo organizo la recogida desde el camino veredal?', 'Guarda el nombre de la vereda y marca el punto donde te dejan antes de bajar al cauce. Acuerda con el conductor la vuelta desde ese mismo punto.'],
    en: ['How do I arrange a pickup from the rural road?', 'Save the hamlet name and mark your drop-off before going down toward the water. Agree on a pickup at the same point.'],
    zh: ['村道接驳车在哪里等？', '下到水边前存好村落名称和下车点定位，与司机约好在同一位置接车。'],
  },
  museum: {
    es: ['¿Qué hago si tengo poco tiempo para las salas?', 'Pregunta en recepción qué sala contiene la colección principal. Empieza por ella y deja el patio, la fachada o las muestras temporales para la salida.'],
    en: ['What should I do on a short museum visit?', 'Ask reception which room holds the main collection. Start there and leave the courtyard, façade or temporary displays for the way out.'],
    zh: ['参观时间很短，馆内先看哪里？', '进门先问接待处主展室在哪里，优先看核心藏品，再把庭院、外观或临展留到离馆前。'],
  },
  church: {
    es: ['¿Cómo organizo la visita si empieza una celebración?', 'Empieza por el atrio y la fachada. Deja el paso libre a los feligreses y vuelve a la puerta cuando termine la celebración.'],
    en: ['How should I visit if a service starts?', 'Start with the forecourt and façade. Keep the entrance clear for worshippers and return to the door after the service.'],
    zh: ['遇上礼拜，怎样安排参观？', '先从前庭看外观，把入口让给信众，仪式结束后再回到门口询问入内。'],
  },
  square: {
    es: ['¿Cómo hago una vuelta fácil sin atravesar la plaza?', 'Sigue las aceras del perímetro desde la calle de llegada. Elige el mismo cruce para volver si quieres evitar escalones o el centro más concurrido.'],
    en: ['How can I make an easy loop around the square?', 'Follow the pavement around the perimeter from your arrival street. Use the same crossing on the way back if avoiding steps or the busier centre.'],
    zh: ['想避开阶梯或广场中央的人群，怎么走？', '从来时的街口沿四周的人行道走，返程从熟悉的人行路口出去。'],
  },
  rock: {
    es: ['¿Dónde puedo esperar a quienes suben a la cima?', 'Acordad la reunión en la zona de acceso, junto a la taquilla, antes de que el grupo entre a la escalera. Dejad tiempo para el descenso.'],
    en: ['Where can I wait for people climbing to the summit?', 'Agree to meet back by the ticket office before the group enters the staircase. Allow time for the descent.'],
    zh: ['同行的人登顶，在哪里等他们？', '分开前在入口售票处附近约定见面点，给同行者留出下台阶的时间。'],
  },
  bus: {
    es: ['¿Qué datos guardo al comprar el billete de regreso?', 'Anota empresa, hora, punto de embarque y destino. Conserva el billete y localiza la zona de salida antes de irte a pasear.'],
    en: ['What should I save when buying the return ticket?', 'Save the bus company, departure time, boarding point and destination. Keep the ticket and locate the departure area before leaving to explore.'],
    zh: ['买返程车票时要记下哪些信息？', '记录车公司、发车时间、上车点和目的地。保留车票，出站游览前先找到回程乘车位置。'],
  },
};

export function planningQuestion(profile: string, lang: Language) {
  const [question, answer] = (practical[profile] ?? openAir)[lang];
  return { question, answer };
}
