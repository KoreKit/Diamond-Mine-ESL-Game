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
        "I have a dance class.",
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
}
];

const rewards = [
    {emoji:"💎",points:3},
    {emoji:"🔷",points:2},
    {emoji:"🔹",points:1},
    {emoji:"🐍",points:-1}
];

let score = 0;
let roundIndex = 0;

const grid = document.getElementById("mineGrid");
const phraseBox = document.getElementById("phraseBox");
const scoreDisplay = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");

function shuffle(array){
    return array.sort(()=>Math.random()-0.5);
}

function loadRound(){

    nextBtn.classList.add("hidden");
    grid.innerHTML="";

    const round = rounds[roundIndex];
    const shuffledRewards = shuffle([...rewards]);

    round.phrases.forEach((phrase,index)=>{

        const rock = document.createElement("div");
        rock.classList.add("rock");
        rock.innerHTML="🪨";

        rock.addEventListener("click",()=>{

            if(rock.classList.contains("revealed")) return;

            phraseBox.textContent = phrase;

            const reward = shuffledRewards[index];

            score += reward.points;
            scoreDisplay.textContent = score;

            rock.classList.add("revealed");

            rock.innerHTML = `
                <div class="reward">${reward.emoji}</div>
                <div>${reward.points > 0 ? "+" + reward.points : reward.points}</div>
            `;

            document.querySelectorAll(".rock").forEach(r=>{
                r.style.pointerEvents="none";
            });

            nextBtn.classList.remove("hidden");
        });

        grid.appendChild(rock);
    });
}

nextBtn.addEventListener("click",()=>{

    roundIndex++;

    if(roundIndex >= rounds.length){

        grid.innerHTML = `
            <h2>Game Over!</h2>
            <h1>Final Score: ${score}</h1>
        `;

        phraseBox.textContent = "Great job mining!";
        nextBtn.style.display = "none";

        return;
    }

    loadRound();
});

loadRound();
