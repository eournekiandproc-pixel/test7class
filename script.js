
// ==========================================
// ԹՎԱՅԻՆ ԳԻՏԵԼԻՔՆԵՐԻ ԱՄՓՈՓԻՉ ԱՇԽԱՏԱՆՔ
// 5 թեմա, 40 հարց
// ==========================================

const questions = {

  topic1: [
    {
      q: "Ո՞ր տվյալը չի կարելի հրապարակել համացանցում անծանոթ մարդկանց համար։",
      a: ["Սիրելի գույնը", "Տան հասցեն և հեռախոսահամարը", "Սիրելի առարկան", "Հոբբին"],
      c: 1,
      e: "Անձնական տվյալները պետք է պաշտպանել։"
    },
    {
      q: "Ի՞նչ է ֆիշինգը։",
      a: ["Համակարգչային խաղ", "Կեղծ հաղորդագրություններով տվյալներ գողանալու փորձ", "Ֆայլերի տեսակ", "Նկարի խմբագրման ծրագիր"],
      c: 1,
      e: "Ֆիշինգը խաբեության եղանակ է՝ գաղտնաբառեր և այլ տվյալներ ստանալու համար։"
    },
    {
      q: "Ի՞նչ պետք է անել կասկածելի հղում ստանալու դեպքում։",
      a: ["Անմիջապես բացել", "Ուղարկել ընկերներին", "Չբացել և ստուգել աղբյուրը", "Մուտքագրել գաղտնաբառը"],
      c: 2,
      e: "Կասկածելի հղումները կարող են տանել վտանգավոր կայքեր։"
    },
    {
      q: "Ի՞նչ է կիբերբուլինգը։",
      a: ["Առցանց վիրավորանք և հետապնդում", "Համակարգչի վերանորոգում", "Տեղեկության որոնում", "Էլեկտրոնային նամակ ուղարկել"],
      c: 0,
      e: "Կիբերբուլինգը համացանցում իրականացվող վիրավորանք կամ հետապնդում է։"
    },
    {
      q: "Ինչո՞ւ է կարևոր օգտագործել բարդ գաղտնաբառ։",
      a: ["Որպեսզի հեշտ հիշվի", "Որպեսզի հաշիվն ավելի լավ պաշտպանված լինի", "Որպեսզի համակարգիչն արագ աշխատի", "Որպեսզի ինտերնետն անվճար լինի"],
      c: 1,
      e: "Բարդ գաղտնաբառը դժվարացնում է հաշվի կոտրումը։"
    },
    {
      q: "Ի՞նչ է երկքայլ հաստատումը։",
      a: ["Երկու հաշիվ ունենալը", "Գաղտնաբառը երկու անգամ գրելը", "Մուտքի հաստատում երկու տարբեր եղանակով", "Երկու համակարգիչ օգտագործելը"],
      c: 2,
      e: "Երկքայլ հաստատումը լրացուցիչ պաշտպանություն է ապահովում։"
    },
    {
      q: "Ի՞նչ պետք է անել, եթե համացանցում վիրավորական հաղորդագրություն ես ստանում։",
      a: ["Պատասխանել նույն ձևով", "Տարածել բոլորին", "Պահպանել ապացույցը, արգելափակել և տեղեկացնել վստահելի մեծահասակին", "Ուղարկել գաղտնաբառը"],
      c: 2,
      e: "Պետք է պահպանել ապացույցը և դիմել վստահելի մեծահասակի։"
    }
  ],

  topic2: [
    {
      q: "Ի՞նչ նպատակով է օգտագործվում էլեկտրոնային փոստը։",
      a: ["Միայն խաղեր խաղալու", "Նամակներ և ֆայլեր ուղարկելու ու ստանալու", "Միայն նկարներ նկարելու", "Համակարգիչը անջատելու"],
      c: 1,
      e: "Էլեկտրոնային փոստը հաղորդակցման և ֆայլերի փոխանակման միջոց է։"
    },
    {
      q: "Ո՞րն է էլեկտրոնային փոստի ճիշտ հասցեի օրինակ։",
      a: ["anna.gmail.com", "anna@gmail.com", "anna@gmail", "www.anna@gmail.com"],
      c: 1,
      e: "Էլեկտրոնային հասցեում օգտագործվում է @ նշանը։"
    },
    {
      q: "Ի՞նչ է նշանակում CC դաշտը։",
      a: ["Գաղտնաբառ", "Նամակի պատճենը լրացուցիչ հասցեատերերին ուղարկելու դաշտ", "Նամակի վերնագիր", "Կցված ֆայլ"],
      c: 1,
      e: "CC դաշտում նշվում են այն հասցեատերերը, որոնք ստանում են նամակի պատճենը։"
    },
    {
      q: "Ի՞նչ նպատակ ունի BCC դաշտը։",
      a: ["Թաքցնում է մյուս ստացողների հասցեներից տվյալ հասցեատիրոջը", "Ջնջում է նամակը", "Փոխում է նամակի գույնը", "Արգելափակում է ուղարկողին"],
      c: 0,
      e: "BCC դաշտի հասցեները թաքնված են մյուս ստացողների համար։"
    },
    {
      q: "Ինչպե՞ս կարելի է նամակին կցել փաստաթուղթ։",
      a: ["Սեղմել թղթասեղմակի նշանը", "Սեղմել Delete", "Փակել փոստը", "Սեղմել Caps Lock"],
      c: 0,
      e: "Թղթասեղմակի նշանը սովորաբար նախատեսված է ֆայլ կցելու համար։"
    },
    {
      q: "Ո՞ր դաշտում է գրվում նամակի հիմնական բովանդակությունը։",
      a: ["To", "Subject", "Message body", "CC"],
      c: 2,
      e: "Message body դաշտում գրվում է նամակի հիմնական տեքստը։"
    },
    {
      q: "Ի՞նչ պետք է ստուգել նամակն ուղարկելուց առաջ։",
      a: ["Միայն տառատեսակը", "Հասցեատիրոջ հասցեն, վերնագիրը, տեքստը և կցված ֆայլերը", "Միայն համակարգչի ժամը", "Միայն էկրանի պայծառությունը"],
      c: 1,
      e: "Ուղարկելուց առաջ անհրաժեշտ է ստուգել նամակի բոլոր կարևոր տվյալները։"
    }
  ],

  topic3: [
    {
      q: "Ի՞նչ է հեղինակային իրավունքը։",
      a: ["Համակարգչի կարգավորում", "Ստեղծագործության հեղինակի իրավունքների պաշտպանություն", "Ինտերնետային կապ", "Ֆայլի անվանում"],
      c: 1,
      e: "Հեղինակային իրավունքը պաշտպանում է ստեղծագործության հեղինակի իրավունքները։"
    },
    {
      q: "Ո՞ր նյութն է կարող լինել հեղինակային իրավունքով պաշտպանված։",
      a: ["Գիրքը", "Երաժշտական ստեղծագործությունը", "Լուսանկարը", "Բոլոր նշվածները"],
      c: 3,
      e: "Գրքերը, երաժշտությունը և լուսանկարները կարող են պաշտպանված լինել հեղինակային իրավունքով։"
    },
    {
      q: "Ի՞նչ պետք է անել համացանցից վերցրած լուսանկար օգտագործելիս։",
      a: ["Ներկայացնել որպես սեփական", "Նշել հեղինակի կամ աղբյուրի տվյալները և պահպանել օգտագործման պայմանները", "Ջնջել հեղինակի անունը", "Փոխել միայն լուսանկարի չափը"],
      c: 1,
      e: "Անհրաժեշտ է հարգել հեղինակի իրավունքները և նշել աղբյուրը։"
    },
    {
      q: "Ի՞նչ է նշանակում ծրագրային ապահովման լիցենզիա։",
      a: ["Ծրագրի գույնը", "Ծրագիրն օգտագործելու իրավական պայմանները", "Համակարգչի անունը", "Ֆայլի չափը"],
      c: 1,
      e: "Լիցենզիան սահմանում է ծրագրի օգտագործման պայմանները։"
    },
    {
      q: "Ի՞նչ է բաց կոդով ծրագիրը։",
      a: ["Ծրագիր, որի սկզբնական կոդը հասանելի է համապատասխան լիցենզիայի պայմաններով", "Ծրագիր, որը չունի անուն", "Միայն վճարովի ծրագիր", "Ծրագիր, որը չի աշխատում"],
      c: 0,
      e: "Բաց կոդով ծրագրերի սկզբնական կոդը հասանելի է լիցենզիայի պայմաններին համապատասխան։"
    },
    {
      q: "Ի՞նչ է Creative Commons-ը։",
      a: ["Համակարգչային վիրուս", "Լիցենզիաների համակարգ, որը թույլ է տալիս հեղինակին սահմանել ստեղծագործության օգտագործման պայմանները", "Էլեկտրոնային փոստ", "Ֆայլերի տեսակ"],
      c: 1,
      e: "Creative Commons լիցենզիաները սահմանում են ստեղծագործությունների օգտագործման թույլատրելի պայմանները։"
    },
    {
      q: "Ի՞նչ է գրագողությունը։",
      a: ["Սեփական կարծիք արտահայտելը", "Ուրիշի աշխատանքը սեփականի նման ներկայացնելը՝ առանց պատշաճ հղման", "Գիրք կարդալը", "Տեղեկություն որոնելը"],
      c: 1,
      e: "Գրագողությունը ուրիշի ստեղծած աշխատանքը սեփականի պես ներկայացնելն է։"
    }
  ],

  topic4: [
    {
      q: "Ի՞նչ է ֆայլը։",
      a: ["Տվյալների անվանված հավաքածու", "Միայն թղթապանակ", "Համակարգչի էկրան", "Ստեղնաշարի կոճակ"],
      c: 0,
      e: "Ֆայլը համակարգչում պահպանված տվյալների անվանված միավոր է։"
    },
    {
      q: "Ի՞նչ նպատակ ունի թղթապանակը։",
      a: ["Համակարգիչը միացնելու", "Ֆայլերը և այլ թղթապանակները կազմակերպելու", "Ինտերնետը արագացնելու", "Տեքստ տպելու"],
      c: 1,
      e: "Թղթապանակները օգնում են դասավորել և կազմակերպել ֆայլերը։"
    },
    {
      q: "Ո՞ր թղթապանակում են սովորաբար պահպանվում օգտվողի փաստաթղթերը։",
      a: ["Documents", "Recycle Bin", "Control Panel", "Taskbar"],
      c: 0,
      e: "Documents թղթապանակը նախատեսված է փաստաթղթեր պահելու համար։"
    },
    {
      q: "Ո՞ր ստեղների համադրությամբ կարելի է Windows-ում ստեղծել նոր թղթապանակ։",
      a: ["Ctrl + C", "Ctrl + V", "Ctrl + Shift + N", "Alt + F4"],
      c: 2,
      e: "Ctrl + Shift + N համադրությամբ ստեղծվում է նոր թղթապանակ։"
    },
    {
      q: "Ի՞նչ է ցույց տալիս ֆայլի ընդլայնումը։",
      a: ["Ֆայլի գույնը", "Ֆայլի տեսակը կամ ձևաչափը", "Համակարգչի մոդելը", "Օգտվողի անունը"],
      c: 1,
      e: "Ընդլայնումը ցույց է տալիս ֆայլի ձևաչափը, օրինակ՝ .docx կամ .jpg։"
    },
    {
      q: "Ո՞ր ֆայլի ընդլայնումն է սովորաբար օգտագործվում լուսանկարների համար։",
      a: [".docx", ".xlsx", ".jpg", ".pptx"],
      c: 2,
      e: ".jpg-ը պատկերների տարածված ձևաչափ է։"
    },
    {
      q: "Ինչպե՞ս կարելի է տեսնել ֆայլի հատկությունները։",
      a: ["Աջ սեղմել ֆայլի վրա և ընտրել Properties", "Սեղմել Caps Lock", "Բացել զննարկիչը", "Անջատել համակարգիչը"],
      c: 0,
      e: "Properties հրամանը ցույց է տալիս ֆայլի հատկությունները։"
    },
    {
      q: "Ի՞նչ գործողություն է կատարվում Rename հրամանով։",
      a: ["Ֆայլի ջնջում", "Ֆայլի անվանափոխում", "Ֆայլի պատճենում", "Ֆայլի բացում"],
      c: 1,
      e: "Rename հրամանը թույլ է տալիս փոխել ֆայլի կամ թղթապանակի անունը։"
    },
    {
      q: "Ինչպե՞ս կարելի է ֆայլերը դասավորել ըստ փոփոխման ամսաթվի։",
      a: ["Sort by Date modified", "Delete", "Rename", "Paste"],
      c: 0,
      e: "Date modified տարբերակը դասավորում է ֆայլերը ըստ փոփոխման ամսաթվի։"
    },
    {
      q: "Ո՞րն է Copy և Move հրամանների տարբերությունը։",
      a: ["Երկուսն էլ ջնջում են ֆայլը", "Copy-ը պատճենում է, իսկ Move-ը տեղափոխում", "Copy-ը բացում է, Move-ը փակում", "Տարբերություն չկա"],
      c: 1,
      e: "Copy-ը ստեղծում է պատճեն, իսկ Move-ը տեղափոխում է ֆայլը նոր վայր։"
    }
  ],

  topic5: [
    {
      q: "Ի՞նչ նպատակ ունի Word-ում Heading ոճերի կիրառումը։",
      a: ["Միայն տեքստի գույնը փոխելու", "Փաստաթղթի վերնագրերը կառուցվածքային ձևավորելու", "Ֆայլը ջնջելու", "Նկարը տեղադրելու"],
      c: 1,
      e: "Heading ոճերը օգնում են փաստաթղթի վերնագրերը ճիշտ կառուցել։"
    },
    {
      q: "Ինչպե՞ս կարելի է Word-ում ստեղծել բովանդակության ավտոմատ ցանկ։",
      a: ["Օգտագործել References → Table of Contents", "Սեղմել Delete", "Բացել Paint", "Փոխել էջի գույնը"],
      c: 0,
      e: "Table of Contents հրամանը ստեղծում է ավտոմատ բովանդակության ցանկ։"
    },
    {
      q: "Ո՞ր ծրագրի միջոցով է հիմնականում ստեղծվում տեքստային փաստաթուղթ։",
      a: ["Microsoft Word", "Microsoft Paint", "Calculator", "Media Player"],
      c: 0,
      e: "Microsoft Word-ը տեքստային փաստաթղթեր ստեղծելու և խմբագրելու ծրագիր է։"
    },
    {
      q: "Ո՞ր ծրագրում կարելի է ստեղծել սահիկաշար։",
      a: ["Microsoft Excel", "Microsoft PowerPoint", "Notepad", "Calculator"],
      c: 1,
      e: "PowerPoint-ը նախատեսված է ներկայացումներ և սահիկաշարեր ստեղծելու համար։"
    },
    {
      q: "Ի՞նչ է Transition-ը PowerPoint-ում։",
      a: ["Սահիկների միջև անցման էֆեկտ", "Տեքստի ուղղագրական ստուգում", "Ֆայլի պահպանում", "Աղյուսակի հաշվարկ"],
      c: 0,
      e: "Transition-ը սահմանում է սահիկների միջև անցման տեսքը։"
    },
    {
      q: "Ի՞նչ է Animation-ը PowerPoint-ում։",
      a: ["Սահիկի տպում", "Սահիկի տարրերի շարժման կամ հայտնվելու էֆեկտ", "Ֆայլի անվանափոխում", "Աղյուսակի ստեղծում"],
      c: 1,
      e: "Animation-ը կիրառվում է սահիկի առանձին օբյեկտների նկատմամբ։"
    },
    {
      q: "Ի՞նչ է կատարում Excel-ում IF ֆունկցիան։",
      a: ["Ստուգում է պայմանը և վերադարձնում համապատասխան արդյունք", "Միայն նկար է տեղադրում", "Ջնջում է աղյուսակը", "Փակում է ծրագիրը"],
      c: 0,
      e: "IF ֆունկցիան ստուգում է պայմանը և վերադարձնում է արդյունք՝ կախված պայմանի ճշմարիտ կամ կեղծ լինելուց։"
    },
    {
      q: "Ի՞նչ արդյունք կտա =IF(A1>=50,\"Հանձնել է\",\"Չի հանձնել\") բանաձևը, եթե A1 բջջում գրված է 65։",
      a: ["Չի հանձնել", "Հանձնել է", "65", "Սխալ"],
      c: 1,
      e: "65-ը մեծ է 50-ից, հետևաբար պայմանը ճշմարիտ է, և արդյունքը կլինի «Հանձնել է»։"
    },
    {
      q: "Ո՞ր նշանն է օգտագործվում Excel-ում հավասարության պայման ստուգելու համար։",
      a: ["+", "-", "=", "*"],
      c: 2,
      e: "Excel-ում հավասարության ստուգման համար օգտագործվում է = նշանը։"
    }
  ]
};


// ==========================================
// ԱՇԽԱՏԱՆՔԻ ՏՎՅԱԼՆԵՐ
// ==========================================

const topicOrder = ["topic1", "topic2", "topic3", "topic4", "topic5"];

const topicNames = {
  topic1: "Թեմա 1․ Էլեկտրոնային ապահովություն",
  topic2: "Թեմա 2․ Էլեկտրոնային փոստ",
  topic3: "Թեմա 3․ Հեղինակային իրավունք",
  topic4: "Թեմա 4․ Թղթապանակներ և ֆայլեր",
  topic5: "Թեմա 5․ Աշխատում ենք թվային գործիքներով"
};

let student = {
  firstName: "",
  lastName: "",
  className: ""
};

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let currentTopic = "";


// ==========================================
// ԱՇԱԿԵՐՏԻ ՏՎՅԱԼՆԵՐԻ ՍՏՈՒԳՈՒՄ
// ==========================================

function readStudentData() {

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const className = document.getElementById("className").value.trim();

  const error = document.getElementById("formError");
  error.textContent = "";

  if (!firstName || !lastName || !className) {
    error.textContent = "Խնդրում ենք լրացնել բոլոր դաշտերը։";
    return false;
  }

  if (firstName.length < 2 || lastName.length < 2) {
    error.textContent = "Անունը և ազգանունը պետք է պարունակեն առնվազն 2 նիշ։";
    return false;
  }

  student.firstName = firstName;
  student.lastName = lastName;
  student.className = className;

  return true;
}


// ==========================================
// ԳՆԱՀԱՏԱԿԱՆԻ ՀԱՇՎԱՐԿԻ ՖՈՒՆԿՑԻԱ
// Հաշվարկվում է միայն 40 հարցից հետո
// ==========================================

function calculateGrade(correct, total) {

  if (total !== 40) {
    return null;
  }

  const grade = (correct / total) * 10;

  return Math.round(grade);
}


// ==========================================
// ԽԱՂԻ ՍԿՍՈՒՄ
// ==========================================

function startGame() {

  if (!readStudentData()) {
    document.getElementById("formError").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
    return;
  }

  // Բոլոր 5 թեմաների հարցերը միավորվում են մեկ հերթականությամբ
  currentQuestions = [
    ...questions.topic1,
    ...questions.topic2,
    ...questions.topic3,
    ...questions.topic4,
    ...questions.topic5
  ];

  currentIndex = 0;
  score = 0;
  correctAnswers = 0;
  wrongAnswers = 0;

  currentTopic = topicOrder[0];

  document.getElementById("studentStrip").textContent =
    `${student.firstName} ${student.lastName} | Դասարան՝ ${student.className}`;

  document.getElementById("score").textContent = "0";

  showScreen("game");
  showQuestion();
}


// ==========================================
// ԷՋԵՐԻ ՓՈԽՈՒՄ
// ==========================================

function showScreen(screenId) {

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ==========================================
// ԸՆԹԱՑԻԿ ԹԵՄԱՅԻ ՈՐՈՇՈՒՄ
// ==========================================

function getCurrentTopic(index) {

  if (index < 7) return "topic1";
  if (index < 14) return "topic2";
  if (index < 21) return "topic3";
  if (index < 31) return "topic4";

  return "topic5";
}


// ==========================================
// ՀԱՐՑԻ ՑՈՒՑԱԴՐՈՒՄ
// ==========================================

function showQuestion() {

  const questionData = currentQuestions[currentIndex];

  currentTopic = getCurrentTopic(currentIndex);

  document.getElementById("topicName").textContent =
    topicNames[currentTopic];

  document.getElementById("question").textContent =
    questionData.q;

  document.getElementById("questionCount").textContent =
    `Հարց ${currentIndex + 1} / ${currentQuestions.length}`;

  const percent = Math.round(
    (currentIndex / currentQuestions.length) * 100
  );

  document.getElementById("percent").textContent =
    percent + "%";

  document.getElementById("progress").style.width =
    percent + "%";

  document.getElementById("feedback").textContent = "";
  document.getElementById("feedback").className = "feedback";

  const answersBox = document.getElementById("answers");
  answersBox.innerHTML = "";

  questionData.a.forEach((answer, index) => {

    const button = document.createElement("button");

    button.className = "answer";
    button.textContent =
      `${String.fromCharCode(65 + index)}. ${answer}`;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    answersBox.appendChild(button);
  });

  const nextBtn = document.getElementById("nextBtn");

  nextBtn.disabled = true;

  nextBtn.textContent =
    currentIndex === currentQuestions.length - 1
      ? "Ավարտել աշխատանքը ✓"
      : "Հաջորդ հարցը →";
}


// ==========================================
// ՊԱՏԱՍԽԱՆԻ ՍՏՈՒԳՈՒՄ
// ==========================================

function checkAnswer(selectedIndex) {

  const questionData = currentQuestions[currentIndex];

  const answerButtons =
    document.querySelectorAll(".answer");

  const feedback =
    document.getElementById("feedback");

  // Պատասխանելուց հետո այլևս հնարավոր չէ փոխել ընտրությունը
  answerButtons.forEach(button => {
    button.disabled = true;
  });

  if (selectedIndex === questionData.c) {

    score++;
    correctAnswers++;

    answerButtons[selectedIndex].classList.add("correct");

    feedback.textContent =
      "✓ Ճիշտ պատասխան։ " + questionData.e;

    feedback.className = "feedback good";

  } else {

    wrongAnswers++;

    answerButtons[selectedIndex].classList.add("wrong");

    answerButtons[questionData.c].classList.add("correct");

    feedback.textContent =
      "✗ Սխալ պատասխան։ Ճիշտ պատասխանն է՝ " +
      questionData.a[questionData.c] + ". " +
      questionData.e;

    feedback.className = "feedback bad";
  }

  document.getElementById("score").textContent = score;

  document.getElementById("nextBtn").disabled = false;
}


// ==========================================
// ՀԱՋՈՐԴ ՀԱՐՑ
// ==========================================

function nextQuestion() {

  currentIndex++;

  // Եթե բոլոր 40 հարցերին դեռ չի պատասխանել,
  // շարունակում է հաջորդ հարցով։
  if (currentIndex < currentQuestions.length) {

    showQuestion();

  } else {

    // Վերջնական արդյունքը բացվում է միայն 40-րդ հարցից հետո։
    showResults();

  }
}


// ==========================================
// ՎԵՐՋՆԱԿԱՆ ԱՐԴՅՈՒՆՔ ԵՎ ԳՆԱՀԱՏԱԿԱՆ
// ==========================================

function showResults() {

  const total = currentQuestions.length;

  // Անվտանգության լրացուցիչ ստուգում
  if (total !== 40 || currentIndex !== 40) {
    alert("Անհրաժեշտ է պատասխանել բոլոր 40 հարցերին։");
    return;
  }

  const percent = Math.round((correctAnswers / total) * 100);

  // Գնահատականի ֆունկցիան կանչվում է միայն ամբողջական աշխատանքի վերջում
  const finalGrade = calculateGrade(correctAnswers, total);

  document.getElementById("resultStudent").textContent =
    `Անուն, ազգանուն՝ ${student.firstName} ${student.lastName}`;

  document.getElementById("resultClass").textContent =
    `Դասարան՝ ${student.className}`;

  document.getElementById("finalScore").textContent =
    `${score} / 40`;

  document.getElementById("finalPercent").textContent =
    `Ճիշտ պատասխաններ՝ ${percent}%`;

  document.getElementById("finalGrade").textContent =
    `${finalGrade} / 10`;

  document.getElementById("correctCount").textContent =
    correctAnswers;

  document.getElementById("wrongCount").textContent =
    wrongAnswers;

  document.getElementById("totalCount").textContent =
    total;

  document.getElementById("levelBar").style.width =
    percent + "%";

  let title = "";
  let message = "";
  let icon = "";

  if (finalGrade >= 9) {

    title = "Գերազանց արդյունք։";
    message = "Դու շատ լավ ես տիրապետում թվային գիտելիքներին։ Շարունակի՛ր նույն ոգով։";
    icon = "🏆";

  } else if (finalGrade >= 7) {

    title = "Շատ լավ արդյունք։";
    message = "Դու լավ գիտելիքներ ունես։ Շարունակի՛ր կատարելագործվել։";
    icon = "🌟";

  } else if (finalGrade >= 5) {

    title = "Բավարար արդյունք։";
    message = "Դու ունես հիմնական գիտելիքներ, սակայն անհրաժեշտ է կրկնել որոշ թեմաներ։";
    icon = "👍";

  } else {

    title = "Շարունակի՛ր սովորել։";
    message = "Կրկնի՛ր անցած թեմաները և ամրապնդի՛ր գիտելիքներդ։";
    icon = "📚";
  }

  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultMessage").textContent = message;
  document.getElementById("resultIcon").textContent = icon;

  document.getElementById("levelText").textContent =
    `${percent}% — ${finalGrade} միավոր 10-ից`;

  showScreen("result");
}


// ==========================================
// ՎԵՐԱԴԱՐՁ ԳԼԽԱՎՈՐ ԷՋ
// ==========================================

function goHome() {

  showScreen("home");

}
