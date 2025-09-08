const mathQuestions =
    [
        { id: 1, title: "5 ضربدر 5 چه عددی است؟", mainAnswer: "25", answer1: "20", answer2: "30", answer3: "25", answer4: "15" },
        { id: 2, title: "عدد 2 به توان 10 چند است؟", mainAnswer: "100", answer1: "20", answer2: "200", answer3: "10", answer4: "100" },
        { id: 3, title: "عدد 109 به اضافه 109 چند میشود؟", mainAnswer: "218", answer1: "220", answer2: "320", answer3: "118", answer4: "218" },
        { id: 4, title: "عدد 8 ضربدر 2 چقدر میشود؟", mainAnswer: "16", answer1: "20", answer2: "46", answer3: "16", answer4: "24" },
        { id: 5, title: "عدد 20 تقسیم بر 10 چند میشود؟", mainAnswer: "2", answer1: "20", answer2: "2", answer3: "10", answer4: "15" },
    ]

const languageQuestions =
    [
        { id: 1, title: "کدام یک از موارد معنی درس خواندن میدهد؟", mainAnswer: "study", answer1: "booking", answer2: "serving", answer3: "read", answer4: "study" },
        { id: 2, title: "در انگلیسی کدام معنی ماشین میدهد؟", mainAnswer: "car", answer1: "cat", answer2: "byke", answer3: "car", answer4: "drive" },
        { id: 3, title: "من میروم در انگلیسی کدام یک از موارد میشود؟", mainAnswer: "i will go", answer1: "go", answer2: "went", answer3: "i will go", answer4: "i will went" },
        { id: 4, title: "املای صحیح عدد 8 را انتخاب کنید.", mainAnswer: "eight", answer1: "eight", answer2: "aight", answer3: "eaight", answer4: "eighte" },
        { id: 5, title: "معنی (are you go to school?) چیست؟", mainAnswer: "آیا تو به مدرسه میروی؟", answer1: "آیا تو رفتی به مدرسه؟", answer2: "آیا تو به مدرسه میروی؟", answer3: "آیا تو در مدرسه ای؟", answer4: "آیا تو به مدرسه میروی فردا؟" },
    ]

const techQuestions =
    [
        { id: 1, title: "شرکت اپل برای کدام کشور است ؟", mainAnswer: "آمریکا", answer1: "آمریکا", answer2: "ژاپن", answer3: "چین", answer4: "آلمان" },
        { id: 2, title: "شرکت سامسونگ برای کدام کشور است ؟", mainAnswer: "ژاپن", answer1: "آمریکا", answer2: "ژاپن", answer3: "چین", answer4: "آلمان" },
        { id: 3, title: "لوگو بنز مثل کدام گزینه است ؟", mainAnswer: "ستاره", answer1: "گاو وحشی", answer2: "مثل B انگلیسی", answer3: "نیزه سه شاخه", answer4: "ستاره" },
        { id: 4, title: "لوگو مازراتی مثل کدام گزینه است ؟", mainAnswer: "نیزه سه شاخه", answer1: "گاو وحشی", answer2: "مثل B انگلیسی", answer3: "نیزه سه شاخه", answer4: "ستاره" },
        { id: 5, title: "کامپیوتر ساخت کدام کشور است ؟", mainAnswer: "آلمان", answer1: "آمریکا", answer2: "ژاپن", answer3: "چین", answer4: "آلمان" },
    ]

const mathCatBtn = document.querySelector(".math-cat");
const nextQusetBtn = document.querySelector(".next-quset");
const languageCatBtn = document.querySelector(".language-cat");
const techCatBtn = document.querySelector(".tech-cat");
const restartGameBtn = document.querySelector(".restart-game");
const resultBtn = document.querySelector(".result__btn");

const container = document.querySelector(".container");
const selectCateguryBox = document.querySelector(".select-categury");
const categuryTitle = document.querySelector(".categury");
const questCounter = document.querySelector(".quest-counter");
const questTitle = document.querySelector(".quest-title");
const endBox = document.querySelector(".end-box");
const endScore = document.querySelector(".end__score");
const entTitle = document.querySelector(".ent__title");
const importantBox = document.querySelector(".important-box");

const resultBox = document.querySelector(".result-box");
const resultTitle = document.querySelector(".result__title");
const resultTitleQuest = document.querySelector(".result__title-quest");
const resultAnswerQuest = document.querySelector(".result__answer-quest");
const resultAnswerUser = document.querySelector(".result__answer-user");
const resultImg = document.querySelector(".result__img");

const answer1 = document.querySelector(".answer-1");
const answer2 = document.querySelector(".answer-2");
const answer3 = document.querySelector(".answer-3");
const answer4 = document.querySelector(".answer-4");

let questionIndex = 0;
let userChoose = "";
let userScore = 0;
let answerBoxInner = "بدون پاسخ";

const showResultModal = () => {
    resultBox.classList.remove("display-none");
    container.classList.add("blur");
    resultAnswerUser.innerHTML = "";
    if (userChoose === "languageQuestions") {
        resultTitleQuest.innerHTML = `سوال : ${languageQuestions[questionIndex].title}`;
        resultAnswerQuest.innerHTML = `<b>پاسخ درست</b> : ${languageQuestions[questionIndex].mainAnswer}`;
        resultAnswerUser.innerHTML = `<b>پاسخ شما</b> : ${answerBoxInner}`;
        if (answerBoxInner === languageQuestions[questionIndex].mainAnswer) {
            resultTitle.innerHTML = "پاسخ شما درست بود.";
            resultImg.setAttribute("src", "images/large_71569afa-034b-4f46-b6d5-2f8bb53fc104.webp");
        } else {
            resultTitle.innerHTML = "پاسخ شما نادرست بود.";
            resultImg.setAttribute("src", "images/nody-دانلود-براش-تیک-برای-فتوشاپ-1635574231.png");
        }
    } else if (userChoose === "mathQuestions") {
        resultTitleQuest.innerHTML = `سوال : ${mathQuestions[questionIndex].title}`;
        resultAnswerQuest.innerHTML = `<b>پاسخ درست</b> : ${mathQuestions[questionIndex].mainAnswer}`;
        resultAnswerUser.innerHTML = `<b>پاسخ شما</b> : ${answerBoxInner}`;
        if (answerBoxInner === mathQuestions[questionIndex].mainAnswer) {
            resultTitle.innerHTML = "پاسخ شما درست بود.";
            resultImg.setAttribute("src", "images/large_71569afa-034b-4f46-b6d5-2f8bb53fc104.webp");
        } else {
            resultTitle.innerHTML = "پاسخ شما نادرست بود.";
            resultImg.setAttribute("src", "images/nody-دانلود-براش-تیک-برای-فتوشاپ-1635574231.png");
        }
    } else if (userChoose === "techQuestions") {
        resultTitleQuest.innerHTML = `سوال : ${techQuestions[questionIndex].title}`;
        resultAnswerQuest.innerHTML = `<b>پاسخ درست</b> : ${techQuestions[questionIndex].mainAnswer}`;
        resultAnswerUser.innerHTML = `<b>پاسخ شما</b> : ${answerBoxInner}`;
        if (answerBoxInner === techQuestions[questionIndex].mainAnswer) {
            resultTitle.innerHTML = "پاسخ شما درست بود.";
            resultImg.setAttribute("src", "images/large_71569afa-034b-4f46-b6d5-2f8bb53fc104.webp");
        } else {
            resultTitle.innerHTML = "پاسخ شما نادرست بود.";
            resultImg.setAttribute("src", "images/nody-دانلود-براش-تیک-برای-فتوشاپ-1635574231.png");
        }
    }
}
const nextQuestionHandller = () => {
    if (userChoose === "languageQuestions") {
        if (answerBoxInner === languageQuestions[questionIndex].mainAnswer) {
            userScore += 1;
            questionIndex++;
            answerBoxInner = "بدون پاسح";
            languageQuestionsHandller();
        } else {
            questionIndex++;
            answerBoxInner = "بدون پاسح";
            languageQuestionsHandller();
        }
    } else if (userChoose === "mathQuestions") {
        if (answerBoxInner === mathQuestions[questionIndex].mainAnswer) {
            userScore += 1;
            questionIndex++;
            answerBoxInner = "بدون پاسح";
            mathQuestionsHandller();
        } else {
            questionIndex++;
            answerBoxInner = "بدون پاسح";
            mathQuestionsHandller();
        }
    } else if (userChoose === "techQuestions") {
        if (answerBoxInner === techQuestions[questionIndex].mainAnswer) {
            userScore += 1;
            questionIndex++;
            answerBoxInner = "بدون پاسح";
            techQuestionsHandller();
        } else {
            questionIndex++;
            answerBoxInner = "بدون پاسح";
            techQuestionsHandller();
        }
    }
    resultBox.classList.add("display-none");
    answer1.classList.remove("answer-clicked");
    answer2.classList.remove("answer-clicked");
    answer3.classList.remove("answer-clicked");
    answer4.classList.remove("answer-clicked");
}
const mathQuestionsHandller = () => {
    userChoose = "mathQuestions";
    categuryTitle.innerHTML = "ریاضی";
    if (questionIndex >= 5) {
        openScoreModal();
    } else {
        closeSelectModal();
        questCounter.innerHTML = `${questionIndex + 1} از 5`
        questTitle.innerHTML = mathQuestions[questionIndex].title;
        answer1.innerHTML = mathQuestions[questionIndex].answer1;
        answer2.innerHTML = mathQuestions[questionIndex].answer2;
        answer3.innerHTML = mathQuestions[questionIndex].answer3;
        answer4.innerHTML = mathQuestions[questionIndex].answer4;
    }
    importantBox.classList.add("display-none");
}
const languageQuestionsHandller = () => {
    userChoose = "languageQuestions";
    categuryTitle.innerHTML = "زبان";
    if (questionIndex >= 5) {
        openScoreModal();
    } else {
        closeSelectModal();
        questCounter.innerHTML = `${questionIndex + 1} از 5`
        questTitle.innerHTML = languageQuestions[questionIndex].title;
        answer1.innerHTML = languageQuestions[questionIndex].answer1;
        answer2.innerHTML = languageQuestions[questionIndex].answer2;
        answer3.innerHTML = languageQuestions[questionIndex].answer3;
        answer4.innerHTML = languageQuestions[questionIndex].answer4;
    }
    importantBox.classList.add("display-none");
}
const techQuestionsHandller = () => {
    userChoose = "techQuestions";
    categuryTitle.innerHTML = "تکنولوژی";
    if (questionIndex >= 5) {
        openScoreModal();
    } else {
        closeSelectModal();
        questCounter.innerHTML = `${questionIndex + 1} از 5`
        questTitle.innerHTML = techQuestions[questionIndex].title;
        answer1.innerHTML = techQuestions[questionIndex].answer1;
        answer2.innerHTML = techQuestions[questionIndex].answer2;
        answer3.innerHTML = techQuestions[questionIndex].answer3;
        answer4.innerHTML = techQuestions[questionIndex].answer4;
    }
    importantBox.classList.add("display-none");
}
const selectHandller1 = (event) => {
    answerBoxInnerClear(event);
    answer1.classList.toggle("answer-clicked");
    answer2.classList.remove("answer-clicked");
    answer3.classList.remove("answer-clicked");
    answer4.classList.remove("answer-clicked");
}
const selectHandller2 = (event) => {
    answerBoxInnerClear(event);
    answer2.classList.toggle("answer-clicked");
    answer1.classList.remove("answer-clicked");
    answer3.classList.remove("answer-clicked");
    answer4.classList.remove("answer-clicked");
}
const selectHandller3 = (event) => {
    answerBoxInnerClear(event);
    answer3.classList.toggle("answer-clicked");
    answer1.classList.remove("answer-clicked");
    answer2.classList.remove("answer-clicked");
    answer4.classList.remove("answer-clicked");
}
const selectHandller4 = (event) => {
    answerBoxInnerClear(event);
    answer4.classList.toggle("answer-clicked");
    answer1.classList.remove("answer-clicked");
    answer3.classList.remove("answer-clicked");
    answer2.classList.remove("answer-clicked");
}
const answerBoxInnerClear = (event) => {
    answerBoxInner = 0;
    answerBoxInner = event.target.innerHTML;
}
const openScoreModal = () => {
    endBox.classList.remove("display-none");
    container.classList.add("blur");
    if (userScore === 5) {
        restartGameBtn.classList.add("perfect-bg");
        endScore.classList.add("perfect-color");
        entTitle.classList.add("perfect-color");
        entTitle.innerHTML = "عالی بود";
        endBox.style.border = "4px solid green";
        endScore.innerHTML = `امتیاز کل : ${userScore} از 5`;
    } else if (userScore === 4) {
        restartGameBtn.classList.add("good-bg");
        endScore.classList.add("good-color");
        entTitle.classList.add("good-color");
        entTitle.innerHTML = "خوب بود";
        endBox.style.border = "4px solid rgb(56, 230, 56)";
        endScore.innerHTML = `امتیاز کل : ${userScore} از 5`;
    } else if (userScore === 3) {
        restartGameBtn.classList.add("avrage-bg");
        endScore.classList.add("avrage-color");
        entTitle.classList.add("avrage-color");
        endBox.style.border = "4px solid rgb(48, 84, 158)";
        endScore.innerHTML = `امتیاز کل : ${userScore} از 5`;
        entTitle.innerHTML = "بد نبود";
    } else if (userScore < 3) {
        restartGameBtn.classList.add("bad-bg");
        endScore.classList.add("bad-color");
        entTitle.classList.add("bad-color");
        entTitle.innerHTML = "خیلی بد بود";
        endBox.style.border = "4px solid red";
        endScore.innerHTML = `امتیاز کل : ${userScore} از 5`;
    }
}

const closeSelectModal = () => {
    container.classList.remove("blur");
    selectCateguryBox.classList.add("display-none");
}
const restartGameHandller = () => {
    location.reload();
}

answer1.addEventListener("click", selectHandller1);
answer2.addEventListener("click", selectHandller2);
answer3.addEventListener("click", selectHandller3);
answer4.addEventListener("click", selectHandller4);

nextQusetBtn.addEventListener("click", showResultModal);
restartGameBtn.addEventListener("click", restartGameHandller);
resultBtn.addEventListener("click", nextQuestionHandller);

techCatBtn.addEventListener("click", techQuestionsHandller);
languageCatBtn.addEventListener("click", languageQuestionsHandller);
mathCatBtn.addEventListener("click", mathQuestionsHandller);