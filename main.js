import aboutSection from "./sections/about.js";
import projectsSection from "./sections/projects.js";
import resumeSection from "./sections/resume.js";
import contactSection from "./sections/contact.js";

const desktop = document.getElementById("desktop");

let topZ = 10;

// ----- WINDOW CREATION LOGIC -----
function createWindow(title, contentHTML, x, y) {
  const win = document.createElement("div");
  win.className = "wm-window";

  const winWidth = 420;
  const winHeight = 300;

  const centerX = Math.max(
    (window.innerWidth - winWidth) / 2,
    20
  );
  const centerY = Math.max(
    (window.innerHeight - winHeight) / 2,
    20
  );

  win.style.left = (x ?? centerX) + "px";
  win.style.top = (y ?? centerY) + "px";

  win.innerHTML = `
    <div class="window-header">
      <div class="window-buttons">
        <span class="btn close"></span>
        <span class="btn min"></span>
        <span class="btn max"></span>
      </div>
      <div class="window-title">${title}</div>
    </div>
    <div class="window-content">
      ${contentHTML}
    </div>
  `;

  desktop.appendChild(win);
  return win;
}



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

// END OF INTRO
bootScreen.style.display = "none";
gui.style.display = "block";
document.getElementById("dock").style.display = "flex";



// ----- GUI CONTENT LOGIC -----

const content = document.getElementById("content");
const buttons = document.querySelectorAll(".sidebar button");

const sections = {
  about: aboutSection,
  projects: projectsSection,
  resume: resumeSection,
  contact: contactSection,
};

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const section = button.dataset.section;
    content.innerHTML = sections[section];
  });
});

createWindow(
  "Home",
  `
    <div class="home">
      <h1>hi! I'm Nitish</h1>
      <p class="subtitle">software engineer</p>

      <div class="launcher">
        <button data-app="about">👤<span>About</span></button>
        <button data-app="work">💼<span>Work</span></button>
        <button data-app="resume">📄<span>Resume</span></button>
        <button data-app="faq">❓<span>FAQ</span></button>
        <button data-app="contact">✉️<span>Contact</span></button>
      </div>
    </div>
  `
);

