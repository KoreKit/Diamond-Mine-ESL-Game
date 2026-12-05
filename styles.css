const rounds = [

{
    phrases:[
        "What day is it today?",
        "It's Monday.",
        "I have a computer class.",
        "I have art class."
    ]
},

{
    phrases:[
        "It's Tuesday.",
        "I have a cooking class.",
        "I have dance class.",
        "What day is it?"
    ]
},

{
    phrases:[
        "It's Wednesday.",
        "I have soccer.",
        "I have music class.",
        "What day is it today?"
    ]
},

{
    phrases:[
        "It's Thursday.",
        "I have violin class.",
        "I have a field trip.",
        "What day is it?"
    ]
},

{
    phrases:[
        "It's Friday.",
        "It's my birthday.",
        "I have piano class.",
        "What day is it today?"
    ]
}

];

const rewards = [
    {emoji:"💎", points:3},
    {emoji:"🔷", points:2},
    {emoji:"🔹", points:1},
    {emoji:"🐍", points:-1}
];

let score = 0;
let roundIndex = 0;

const grid = document.getElementById("mineGrid");
const phraseBox = document.getElementById("phraseBox");
const scoreDisplay = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");

loadRound();

function shuffle(array){

    let currentIndex = array.length;

    while(currentIndex !== 0){

        let randomIndex =
            Math.floor(Math.random()*currentIndex);

        currentIndex--;

        [
            array[currentIndex],
            array[randomIndex]
        ] =
        [
            array[randomIndex],
            array[currentIndex]
        ];
    }

    return array;
}

function loadRound(){

    nextBtn.classList.add("hidden");

    grid.innerHTML = "";

    const round = rounds[roundIndex];

    const shuffledRewards =
        shuffle([...rewards]);

    round.phrases.forEach((phrase,index)=>{

        const rock =
            document.createElement("div");

        rock.classList.add("rock");

        rock.innerHTML = "🪨";

        rock.addEventListener("click",()=>{

            if(rock.classList.contains("revealed"))
                return;

            phraseBox.innerText = phrase;

            const reward =
                shuffledRewards[index];

            score += reward.points;

            scoreDisplay.innerText = score;

            rock.classList.add("revealed");

            rock.innerHTML =
                `
                <div class="reward">
                    ${reward.emoji}
                </div>
                <div>
                    ${reward.points > 0 ?
                    "+"+reward.points :
                    reward.points}
                </div>
                `;

            disableOtherRocks();

            nextBtn.classList.remove("hidden");
        });

        grid.appendChild(rock);

    });
}

function disableOtherRocks(){

    document
        .querySelectorAll(".rock")
        .forEach(r=>{

            r.style.pointerEvents="none";
        });
}

nextBtn.addEventListener("click",()=>{

    roundIndex++;

    if(roundIndex >= rounds.length){

        grid.innerHTML =
        `
        <h2>
        Game Over!
        </h2>

        <h1>
        Final Score: ${score}
        </h1>
        `;

        phraseBox.innerHTML =
            "Great job mining!";

        nextBtn.style.display = "none";

        return;
    }

    loadRound();
});
