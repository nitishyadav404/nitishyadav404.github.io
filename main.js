// ----- BOOT SCREEN LOGIC (ASCII + BOOT LINES) -----

const bootText = document.getElementById("boot-text");
const bootScreen = document.getElementById("boot-screen");
const gui = document.getElementById("gui");

/* PHASE 1 — ASCII (FAST) */
const asciiArt = `
              %%%%%%%%%%%                     $$\\             $$\\       $$\\                     
           %%%%%%%%%%%%%%%%%%%%               $$ |            $$ |      \\__|                    
        %%%%%%%%%%%%%%%%%%%%%%%%%%        $$$$$$$ | $$$$$$\\   $$$$$$$\\  $$\\  $$$$$$\\  $$$$$$$\\  
      %%%%%%%%%             %%%%%%%%      $$  __$$ |$$  __$$\\ $$  __$$\\ $$ | \\____$$\\ $$  __$$\\ 
    %%%%%%%%                  %%%%%%%     $$ /  $$ |$$$$$$$$ |$$ |  $$ |$$ | $$$$$$$ |$$ |  $$ |
   %%%%%%                       %%%%%%    $$ |  $$ |$$   ____|$$ |  $$ |$$ |$$  __$$ |$$ |  $$ |
  %%%%%                          %%%%%    \\$$$$$$$ |\\$$$$$$$\\ $$$$$$$  |$$ |\\$$$$$$$ |$$ |  $$ |
 %%%%              %%%%%%%       %%%%%%    \\_______| \\_______|\\_______/ \\__| \\_______|\\__|  \\__|
 %%%%            %%               %%%%                                                                
%%%%           %%%          %     %%%%                                                                
%%%%           %%           %     %%%%                                                                
%%%           %%                  %%%                                                                 
%%%           %%%          %%     %%%                                                                 
%%%           %%%                %%%                                                                  
%%%%          %%%%%            %%%%                                                                   
%%%%           %%%%%%       %%%%                                                                      
 %%%              %%%%%%%%%%%%                                                                        
 %%%%%                 %%%                                                                            
  %%%%%                                                                                               
   %%%%                                                                                               
    %%%%                                                                                               
      %%%%                                                                                             
       %%%%                                                                                            
         %%%%%                                                                                         
           %%%%%                                                                                       
              %%%%% % %                                                                                 




Debian GNU/Linux
0S: Debian GNU/Linux v7.1.14 (Wheezy) x86_64
Host: Google Compute Engine
Kernel: 4.19.0-6-cloud-amd64
Uptime: 1 day, 5 hours, 41 mins
Packages: 431 (dpkg), 3 (snap)
Shell: bash 5.0.3
CPU: Intel Xeon (1) @ 2.300GHz
Memory: 310MiB / 3696MiB
`;


/* PHASE 2 — BOOT LINES */
const bootLines = [
  "SYSTEM.EXE",
  "",

  "Initializing system...",
  "Loading kernel modules...",
  "Mounting filesystem...",
  "Establishing secure shell...",
  "Checking memory...",
  "All systems nominal.",
  "",
  "Boot complete."
];

let charIndex = 0;
let lineIndex = 0;



/* TYPE BOOT LINES */
function typeBootLines() {
  if (lineIndex >= bootLines.length) {
    setTimeout(() => {
  // fade out boot screen
  bootScreen.classList.add("fade-out");

  // show GUI and fade it in
  setTimeout(() => {
    bootScreen.style.display = "none";
    gui.hidden = false;
    gui.classList.add("show");
  }, 450);
}, 200);

    return;
  }

  let i = 0;
  const line = bootLines[lineIndex];

  function typeLine() {
    if (i < line.length) {
      bootText.textContent += line.charAt(i);
      i++;
      setTimeout(typeLine, 15);
    } else {
      bootText.textContent += "\n";
      lineIndex++;
      setTimeout(typeBootLines, 60);
    }
  }

  typeLine();
}

/* START */
// ----- START BOOT (ASCII POP, THEN TYPE LINES) -----

function startBoot() {
  // PHASE 1 — POP ASCII INSTANTLY
  bootText.textContent = asciiArt + "\n\n";

  // PHASE 2 — START TYPED BOOT LINES
  setTimeout(typeBootLines, 200);
}

startBoot();



// ----- GUI CONTENT LOGIC -----

const content = document.getElementById("content");
const buttons = document.querySelectorAll(".sidebar button");

const sections = {
  about: `
    <h1>About Me</h1>
    <p>
      Hi, I'm Nitish Yadav.<br><br>
      I am a backend-focused developer interested in security,
      networking, and building real-world systems.
    </p>
  `,

  projects: `
    <h1>Projects</h1>
    <p>
      • DDoS Monitoring System (FastAPI)<br>
      • Network Traffic Analysis Tools<br>
      • Security Automation Scripts
    </p>
  `,

  resume: `
    <h1>Resume</h1>
    <p>
      <a href="resume.pdf" target="_blank" style="color:#00ff9c;">
        Download Resume
      </a>
    </p>
  `,

  contact: `
    <h1>Contact</h1>
    <p>
      Email: formalitiesonly22@gmail.com<br>
      GitHub: github.com/nitishyadav6504
    </p>
  `
};

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const section = button.dataset.section;
    content.innerHTML = sections[section];
  });
});
