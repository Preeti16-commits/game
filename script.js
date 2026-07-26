let i = 1;
let scoreforplayer1 = 0;
let scoreforplayer2 = 0;
let currectplayer = 0;
let int1 = "";
let int2 = "";
let outer = document.getElementsByClassName("outer")[0]
let click = new Audio("./click.mpeg");
let backgroundmusic = new Audio("./mortals.mp3");
let head = document.createElement("h1")
let para = document.createElement("p")
let btn = document.createElement("button")
let btn2 = document.createElement("button")
let forinput = document.getElementById("forinput");
let start = document.getElementsByClassName("start")[0];
let category = "";
let difficulty = "";
let selectedlistitem = "";
let questions = [];
let allquestions = [];
let countquestion = 0;
let usedcategories = [];
backgroundmusic.play();
backgroundmusic.volume = 0.1;
backgroundmusic.loop = true;
    
document.addEventListener("click", function(){         
    backgroundmusic.play();
    backgroundmusic.volume = 0.1;
    backgroundmusic.loop = true;
})

function getcurrentplayer() {
    if (countquestion % 2 == 0){
        return 1
    }else{
        return 2
    }
}

function getpoints(difficulty){
    if (difficulty === "easy"){
        return 10;
    }else if (difficulty === "medium"){
        return 15;
    } else if (difficulty === "hard"){
        return 20;
    }else{
        return 0;
    }
}

function optionsdisable(options){
    options.forEach(element =>{
        element.style.pointerEvents = "none"
    })
}

function get(){
    outer.style.padding = "5%";
    outer.style.height = "60%";
    outer.style.display = "block"; 
    outer.style.boxShadow = "0px 0px 20px rgba(255, 0, 0, 0.3)";
    outer.innerHTML= "";
    head.innerHTML = `Round ${i}`;
    let forhead = document.createElement("div");
    forhead.style = "width: 30%;text-align:left"
    forhead.append(head, para)
    para.innerHTML = `Pick a category for this round:`
    outer.appendChild(forhead)
    let forlist = document.createElement("div");
    let list = document.createElement("ul");
    btn2.className = "start"


    let data = ["Arts & Literature", "Film & TV", "Food & Drink", "General Knowledge", "Geography", "History", "Music", "Science", "Society & Culture", "Sport & Leisure"];
    data.forEach(element => {
        let li = document.createElement("li")
        li.innerHTML = element;
        li.className = "forli"
        list.appendChild(li);
        list.style = "margin: auto; padding: 10px;"
        forlist.style = "margin:auto; border-radius: 30px; width: 30vw; height: 70vh; position: absolute; top: 10%;  bottom: 0;left: 0;right: 0;"
        forlist.appendChild(list);

        if (usedcategories.includes(element)){
            li.style = "opacity : 0.3; cursor: not-allowed"
        }else{
            li.addEventListener("mouseenter", function(){
                li.style = "width: 100%; padding:10px; cursor: pointer;transform: scale(1.4); text-shadow: 0px 0px 1px; color: white"
            })
            li.addEventListener("mouseout", function(){
                li.style = "width: 100%; padding:10px; cursor: pointer;"
            })
            
            li.addEventListener("click", function(){
                btn2.style = "box-shadow: 0px 0px 20px rgba(255, 0, 0, 0.9); text-shadow:0px 0px 4px rgba(255, 0, 0, 0.9) "
                click.play()
                selectedlistitem = li.innerText.toLowerCase().replaceAll("&", "and").replaceAll(" ", "_");
                category = li.innerText;
                
                let allItems = document.querySelectorAll("li");
                allItems.forEach(element => {
                    element.classList.remove("selectedlist");
                });
                li.classList.add("selectedlist");
            })
            btn2.style = "box-shadow: 0px 0px 10px rgba(255, 0, 0, 0.9); text-shadow: none"
        }

    });

    list.style = "text-align: center; margin: 0px; list-style: none; padding: 0"
    outer.appendChild(forlist);
    btn2.innerHTML = "start round";
    outer.appendChild(btn2);
    


    btn2.onclick = function () {
        if(selectedlistitem ==""){
            list.classList.add("glowingsection")
        }else{
            list.classList.remove("animation")
            usedcategories.push(category)
            click.play();
            nextfn();
        }
    }
}

async function nextfn(){
    btn.disabled = true;
    countquestion = 0;
    questions = [];
    allquestions = [];
    let btnfornextround = document.createElement("button");
    let btnforendgame = document.createElement("button");

    outer.innerHTML = "<span class = 'loading' >In this moment, there is no luck… only what you know and what you dare to face. Every second you hesitate, the weak version of you fights to survive. . .</span>";
    let c = 1;
    let forouter = document.createElement("div");
    forouter.id = "forouter"

    try{
        let easy = await fetch(`https://the-trivia-api.com/v2/questions?categories=${selectedlistitem}&difficulties=easy&limit=2`)
        .then(res=>{
            return res.json()
        })
        let medium = await fetch(`https://the-trivia-api.com/v2/questions?categories=${selectedlistitem}&difficulties=medium&limit=2`)
        .then(res=>{
            return res.json()
        })
        let hard = await fetch(`https://the-trivia-api.com/v2/questions?categories=${selectedlistitem}&difficulties=hard&limit=2`)
        .then(res=>{
            return res.json() 
        })

        allquestions = [...easy, ...medium, ...hard];
        allquestions.forEach(element => {
            questions.push({
                text: element.question.text,
                difficulty: element.difficulty,
                correctanswer: element.correctAnswer,
                optionsinlist: [...element.incorrectAnswers, element.correctAnswer].sort()
            })
        });
        console.log(allquestions)

    } catch(err){
        outer.innerHTML ="check your internet connection...";
    }
    
    while (c<=3){
        outer.innerHTML = "";
        let forpands = document.createElement("div");
        let parap = document.createElement("p");
        let list2 = document.createElement("ul")
        let li1 = document.createElement("li");
        let li2 = document.createElement("li");
        let li3 = document.createElement("li");
        let li4 = document.createElement("li");
        let options = [li1, li2, li3, li4]
        options.forEach(element => {
            element.style = " border: 1px solid red ;padding:15px; text-align: center; margin: 12px; border-radius: 30px";
        });
        parap.style = "padding: 10px;";
        parap.className = "forplayerandscore";
        forpands.className = "forplayerandscore";
        difficulty = questions[countquestion].difficulty
        list2.style.margin = "auto";
        list2.style.listStyle = "none";
        list2.style.padding = "0";


        if(c===2){
            forpands.style = "height: 100%; width: 50vw; border: 2px solid red; border-radius: 10px; text-align: center";
            let round = document.createElement("h2");

            let n = 0
            round.innerHTML = `Round: ${i}`;
            parap.innerHTML = `questionㅤ: <span class="font">${questions[countquestion].text}</span>`;
            
            options.forEach((element, i) => {
                element.addEventListener("mouseenter", function(){
                    element.style.transition = "transform 0.6s"
                    element.style.transform = "scale(1.04)"
                })
                element.addEventListener("mouseout", function(){
                    element.style.transform = "none"
                })
                element.className = "font";
                element.innerHTML = `${questions[countquestion].optionsinlist[i]}`;
                element.onclick = function() {
                    optionsdisable(options);
                    btn.disabled = false;

                    let userChoice = questions[countquestion].optionsinlist[i];
                    let actualCorrect = questions[countquestion].correctanswer;
                    let currectplayer = getcurrentplayer();
                    let points = getpoints(difficulty)

                    if(userChoice === actualCorrect) {
                        element.style.color = "green";

                        if (currectplayer === 1){
                            scoreforplayer1 += points
                        } else{
                            scoreforplayer2 += points
                        }
                    } else {
                        element.style.color = "gray";
                        options.forEach(opt => {
                            if(opt.innerHTML.trim().includes(actualCorrect.trim())) {
                                opt.style.color = "green";
                            }
                        });
                    }
                };
                n+=1
            });


            btn.onclick = function(){
                let classlistforpara = document.querySelectorAll(".classlistforpara");
                options.forEach(element =>{
                    element.style.pointerEvents = "auto" 
                })
                btn.disabled = true;
                click.play();
                countquestion+=1;
                let s = 0

                if (getcurrentplayer() == 1){
                    classlistforpara[0].classList.add("activeplayer");
                    classlistforpara[1].style.opacity = "0.2";
                    classlistforpara[0].style.opacity = "1";
                    classlistforpara[1].classList.remove("activeplayer");
                }else{
                    classlistforpara[1].classList.add("activeplayer");
                    classlistforpara[0].style.opacity = "0.2";
                    classlistforpara[1].style.opacity = "1"
                    classlistforpara[0].classList.remove("activeplayer");
                }

                if(countquestion < questions.length){
                    difficulty = questions[countquestion].difficulty
                    parap.innerHTML = `questionㅤ: <span class="font">${questions[countquestion].text}</span>`;

                    options.forEach((element, s) => {
                        element.innerHTML = `${questions[countquestion].optionsinlist[s]}`;
                        element.style.color = "red";
                        s+=1
                    });
                    classlistforpara[0].innerHTML = `<span class="highlight">Player 1ㅤ:ㅤ</span> ${int1} <br><br><br><span class="highlight">Scoreㅤ:ㅤ</span> ${scoreforplayer1} <br><br><br><span class="highlight">Categoryㅤ:ㅤ</span> ${category} <br><br><br><span class="highlight">Difficultyㅤ:ㅤ</span> ${difficulty}`;
                    classlistforpara[1].innerHTML = `<span class="highlight">Player 2ㅤ:ㅤ</span> ${int2} <br><br><br><span class="highlight"> Scoreㅤ:ㅤ</span> ${scoreforplayer2} <br><br><br> <span class="highlight"> Categoryㅤ:ㅤ</span> ${category} <br><br><br> <span class="highlight">Difficultyㅤ:ㅤ</span> ${difficulty}`;
                }else{
                    outer.innerHTML = "";
                    forouter.innerHTML = "";
                    btnfornextround.innerHTML = "Next Round"
                    btnforendgame.innerHTML = "End Game";
                    forouter.appendChild(btnfornextround)
                    forouter.appendChild(btnforendgame);
                    outer.appendChild(forouter)
                    forouter.style = "border: none; height:15%; "
                    btnfornextround.addEventListener("click", function(){
                        if(usedcategories.length>= 10){
                            btnfornextround.disabled = true;
                        }else{
                            click.play();
                            selectedlistitem = ""
                            outer.innerHTML = ""
                            countquestion = 0
                            i+=1
                            get()
                        }
                        
                    })
                    btnforendgame.addEventListener("click", function(){
                        click.play()
                        outer.innerHTML = "";

                        let result = "";
                        if(scoreforplayer1>scoreforplayer2){
                            result = `${int1} Wins!`;
                        }else if(scoreforplayer2> scoreforplayer1){
                            result = `${int2} Wins!`;
                        }else{
                            result = "It is a Draw!"
                        }
                        let end = document.createElement("div")
                        end.classList.add("end")
                        end.innerHTML = `
                            <p>
                            <span style="font-size: 2rem;"> ${int1}</span><br><br> <span style="font-size: 1.5rem; color:white;">${scoreforplayer1}</span>
                            </p>

                            <p>
                            <span style="font-size: 2rem;">${int2}</span><br><br> <span style="font-size: 1.5rem; color:white;">${scoreforplayer2}</span>
                            </p>

                            <h2 style="margin-top: 100px; font-size: 3rem">${result}</h2>
                        `;
                        outer.appendChild(end)
                    })
                }
            }
    

            round.style = "text-align: center; padding:10px; margin:0"
            forpands.appendChild(round);
            list2.append(li1, li2, li3, li4)
            forpands.append(parap, list2);
            parap.style = "width: 90%; height:10%; margin:auto; border-radius: 0px; padding: 9px"
            forouter.appendChild(forpands);
            
        }else{
            forouter.appendChild(parap);
            forpands.style.textAlign = "center"
            parap.classList.add("classlistforpara")
            if (c === 1) {
                parap.classList.add("activeplayer");
                parap.innerHTML = `<span class="highlight">Player 1ㅤ:ㅤ</span> ${int1} <br><br><br><span class="highlight">Scoreㅤ:ㅤ</span> ${scoreforplayer1} <br><br><br><span class="highlight">Categoryㅤ:ㅤ</span> ${category} <br><br><br><span class="highlight">Difficultyㅤ:ㅤ</span> ${difficulty}`;
            } else {
                parap.style.opacity = "0.2";
                parap.innerHTML = `<span class="highlight">Player 2ㅤ:ㅤ</span> ${int2} <br><br><br><span class="highlight"> Scoreㅤ:ㅤ</span> ${scoreforplayer2} <br><br><br> <span class="highlight"> Categoryㅤ:ㅤ</span> ${category} <br><br><br> <span class="highlight">Difficultyㅤ:ㅤ</span> ${difficulty}`;         
            }
        }
        c+=1
    }
    
    outer.appendChild(forouter)
    outer.appendChild(btn)
    btn.innerHTML = "next »";
    btn.className = "start";
    btn.style = "margin:9px 15px"
    outer.style = "padding:0; height: 81vh; border: 1px solid red; box-shadow: 0px 0px 20px rgba(255, 0, 0, 0.7);"  
    btnforendgame.className = "start";
    btnfornextround.className = "start";
}


start.addEventListener("click", function(){
    int1 = document.getElementById("in1").value.trim();
    int2 = document.getElementById("in2").value.trim();
    click.play();
    if(int1=="" || int2==""){
        alert('please enter your name')
    }else if(int1===int2){
        alert('enter a different name')
    }else{
        get();
    }
})