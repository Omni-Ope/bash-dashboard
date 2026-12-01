const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.defineLayout({ name: "CLASS_WIDE", width: 13.333, height: 7.5 });
pres.layout = "CLASS_WIDE";
pres.author = "Estefan Ramos, Pedro Gonzales";
pres.title = "System Health Dashboard";
pres.subject = "Fedora and Ubuntu Server bash dashboard";

const C = {
  bg: "0A0A0A",
  ink: "ECE8E1",
  muted: "A8A49B",
  dim: "6B6760",
  faint: "2A2A28",
  card: "141414",
  ok: "C5DD97",
  warn: "E6C07B",
  crit: "E08A78",
};

const FONT = "Arial";
const MONO = "Consolas";

function addHeader(slide, label) {
  slide.addText("BASH DASHBOARD", {
    x: 0.5, y: 0.26, w: 4.8, h: 0.28,
    fontFace: FONT, fontSize: 12, color: C.ink, margin: 0, valign: "middle",
  });
  slide.addText(label, {
    x: 6.2, y: 0.26, w: 6.63, h: 0.28,
    fontFace: FONT, fontSize: 12, color: C.muted, margin: 0, align: "right", valign: "middle",
  });
}

function addFooter(slide, page) {
  slide.addText("SYSTEM HEALTH", {
    x: 0.5, y: 7.12, w: 4.2, h: 0.22,
    fontFace: FONT, fontSize: 11, color: C.dim, margin: 0,
  });
  slide.addText(page, {
    x: 9.2, y: 7.12, w: 3.63, h: 0.22,
    fontFace: FONT, fontSize: 11, color: C.dim, margin: 0, align: "right",
  });
}

function addCard(slide, x, y, w, h) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: C.card },
    line: { color: C.faint, width: 1 },
  });
}

// Slide 1 — Title
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addHeader(s, "COURSE PROJECT");
  addFooter(s, "01  /  07");

  s.addText("LINUX ADMINISTRATION", {
    x: 0.5, y: 1.85, w: 12.3, h: 0.3,
    fontFace: FONT, fontSize: 13, color: C.muted, margin: 0,
  });
  s.addText("System Health Dashboard", {
    x: 0.5, y: 2.2, w: 12.3, h: 0.85,
    fontFace: FONT, fontSize: 44, color: C.ink, margin: 0,
  });
  s.addText("One readable view of a Fedora or Ubuntu server.", {
    x: 0.5, y: 3.15, w: 12.0, h: 0.4,
    fontFace: FONT, fontSize: 20, color: C.muted, italic: true, margin: 0,
  });

  const meta = [
    ["GROUP", "Estefan Ramos\nPedro Gonzales"],
    ["DATE", "November 24, 2026"],
    ["TIME", "8–10 minutes, then questions"],
  ];
  meta.forEach((item, i) => {
    const x = 0.5 + i * 4.15;
    s.addText(item[0], {
      x, y: 4.35, w: 3.8, h: 0.26,
      fontFace: FONT, fontSize: 12, color: C.dim, margin: 0,
    });
    s.addText(item[1], {
      x, y: 4.64, w: 3.9, h: 0.72,
      fontFace: FONT, fontSize: 16, color: C.ink, margin: 0,
    });
  });

  s.addText("Backend help   ·   Grok", {
    x: 0.5, y: 5.72, w: 12.3, h: 0.32,
    fontFace: FONT, fontSize: 16, color: C.ink, margin: 0,
  });

  s.addText("System info   ·   CPU and memory   ·   Disk   ·   Processes   ·   Network   ·   Services   ·   Logins   ·   Journal errors", {
    x: 0.5, y: 6.35, w: 12.3, h: 0.4,
    fontFace: FONT, fontSize: 14, color: C.muted, margin: 0,
  });

  s.addNotes("Estefan Ramos. About 60 seconds. Read the Say lines. If Pedro is not presenting, say you will cover his Ubuntu slides as well, then read his notes on slides 4, 5, and 6.\n\nSay: I'm Estefan Ramos, and this is Pedro Gonzales. The objective is simple. A person should be able to look at one screen and know whether a computer is healthy. Healthy means it is on, it is not overloaded, it still has room to store files, the important background programs are running, and nothing serious has just failed.\n\nThe computer is a Linux server. A server is a machine that stays on and does a job, such as sharing files or accepting a remote connection. Fedora and Ubuntu are two brands of that kind of computer. The class asked us to make the same checkup work on both.\n\nThink of a car dashboard. Speed, fuel, and warning lights are in one place. You should not have to open the hood to know the car is okay. This script is that dashboard for the server.\n\nPoint at the backend line. Say: Grok helped on the backend. That is the script, these slides, and the packet. Grok is not presenting, and Grok is not a third member of the group.\n\nSay: I will show Fedora. I own the parts that describe the machine itself. Pedro will show Ubuntu. He owns the parts that describe what the machine is doing right now. The talk is about eight to ten minutes, and then we will take questions.");
}

// Slide 2 — Goals and design
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addHeader(s, "GOALS AND DESIGN");
  addFooter(s, "02  /  07");

  s.addText("Goals and design", {
    x: 0.5, y: 0.64, w: 12.3, h: 0.42,
    fontFace: FONT, fontSize: 32, color: C.ink, margin: 0,
  });

  addCard(s, 0.5, 1.22, 6.0, 3.55);
  addCard(s, 6.83, 1.22, 6.0, 3.55);

  s.addText("The problem", {
    x: 0.78, y: 1.4, w: 5.45, h: 0.36,
    fontFace: FONT, fontSize: 18, color: C.ink, margin: 0,
  });
  s.addText("Checking a server means uptime, free, df, ps, ip, systemctl, and journalctl. The dashboard puts those readings on one screen so the health of the host is visible in a single pass.", {
    x: 0.78, y: 1.86, w: 5.45, h: 1.45,
    fontFace: FONT, fontSize: 15, color: C.muted, margin: 0,
  });
  s.addText("The sections are the course topics: processes, filesystems, networking, services, users, and logs.", {
    x: 0.78, y: 3.4, w: 5.45, h: 1.1,
    fontFace: FONT, fontSize: 15, color: C.ink, margin: 0,
  });

  s.addText("How it is built", {
    x: 7.11, y: 1.4, w: 5.45, h: 0.36,
    fontFace: FONT, fontSize: 18, color: C.ink, margin: 0,
  });
  s.addText([
    { text: "One script, dashboard.sh, with one function per section", options: { bullet: true, breakLine: true } },
    { text: "A missing command prints a message and the run continues", options: { bullet: true, breakLine: true } },
    { text: "--watch clears and redraws every 5 seconds", options: { bullet: true, breakLine: true } },
    { text: "--log appends a plain-text snapshot", options: { bullet: true, breakLine: true } },
    { text: "dashboard.conf sets the color thresholds", options: { bullet: true } },
  ], {
    x: 7.11, y: 1.86, w: 5.45, h: 2.6,
    fontFace: FONT, fontSize: 15, color: C.muted, margin: 0, paraSpaceAfter: 8, valign: "top",
  });

  const chips = ["System info", "CPU and memory", "Disk", "Processes", "Network", "Services", "Logins", "Journal errors"];
  chips.forEach((label, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 0.5 + col * 3.123;
    const y = 5.12 + row * 0.72;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 2.96, h: 0.58,
      fill: { color: C.card },
      line: { color: C.faint, width: 1 },
    });
    s.addText(label, {
      x, y, w: 2.96, h: 0.58,
      fontFace: FONT, fontSize: 14, color: C.ink, align: "center", valign: "middle", margin: 0,
    });
  });

  s.addNotes("Estefan Ramos. About two minutes.\n\nSay: The objective is one checkup, in the same order every time, on both class computers. The problem is that a manual checkup is a pile of separate commands. One says how long the computer has been on. One says how busy it is. One says whether the disk is full. One says who is signed in. One says whether a background program crashed. A busy person can run five of them and miss the sixth.\n\nPoint at the left card. Say: Those words are the old commands. You do not need to memorize them. Each one answers only one question. Our script asks all of the questions and prints the answers together.\n\nPoint at the right card. Say: There is one file, dashboard.sh. Each section is its own piece, so a problem in one section does not erase the others. If a tool is missing, that section says unavailable and the rest still prints. A live mode redraws the screen every five seconds. Another option saves a plain copy of the report. A small settings file decides when a number turns yellow or red. We chose those limits.\n\nPoint along the eight boxes. Say: System info is the computer's name, what kind of system it is, how long it has been on, and the time. CPU and memory is how busy the processor is and how much workspace is free. The processor is the part that does the work. Memory is short-term workspace. Disk is long-term storage, and the report shows how full it is. Processes are the programs using the most processor or memory. Network is the computer's address and how many connections are open. Services are the background helpers that should stay running. Logins are who is signed in. Journal errors are the last few serious notes from the computer's own diary.\n\nI present the parts that describe the machine. Pedro presents the parts that describe activity.");
}

// Slide 3 — Fedora
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addHeader(s, "FEDORA");
  addFooter(s, "03  /  07");

  s.addText("Fedora live demo", {
    x: 0.5, y: 0.66, w: 12.3, h: 0.46,
    fontFace: FONT, fontSize: 32, color: C.ink, margin: 0,
  });

  addCard(s, 0.5, 1.28, 6.0, 4.05);
  addCard(s, 6.83, 1.28, 6.0, 4.05);

  s.addText("On the Fedora virtual machine", {
    x: 0.78, y: 1.5, w: 5.45, h: 0.34,
    fontFace: FONT, fontSize: 16, color: C.ink, margin: 0,
  });
  s.addText("chmod +x dashboard.sh\n./dashboard.sh\n./dashboard.sh --watch", {
    x: 0.78, y: 2.0, w: 5.45, h: 1.25,
    fontFace: MONO, fontSize: 15, color: C.ok, margin: 0,
  });
  s.addText("The operating-system line should say Fedora Linux. Watch mode redraws that report every 5 seconds. Press Ctrl+C to stop.", {
    x: 0.78, y: 3.4, w: 5.45, h: 1.5,
    fontFace: FONT, fontSize: 15, color: C.muted, margin: 0,
  });

  s.addText("What to read on the report", {
    x: 7.11, y: 1.5, w: 5.45, h: 0.34,
    fontFace: FONT, fontSize: 16, color: C.ink, margin: 0,
  });
  s.addText("CPU usage", {
    x: 7.11, y: 2.05, w: 5.45, h: 0.3,
    fontFace: FONT, fontSize: 16, color: C.ok, margin: 0,
  });
  s.addText("Two samples of /proc/stat, a quarter of a second apart. No extra package. Green, yellow, and red come from dashboard.conf.", {
    x: 7.11, y: 2.4, w: 5.45, h: 0.95,
    fontFace: FONT, fontSize: 15, color: C.muted, margin: 0,
  });
  s.addText("Services", {
    x: 7.11, y: 3.45, w: 5.45, h: 0.3,
    fontFace: FONT, fontSize: 16, color: C.ok, margin: 0,
  });
  s.addText("Fedora names are sshd, crond, and firewalld. Green is running. Red means that helper failed. Yellow means stopped or not installed.", {
    x: 7.11, y: 3.8, w: 5.45, h: 1.15,
    fontFace: FONT, fontSize: 15, color: C.muted, margin: 0,
  });

  s.addText("A bar at 100% on the installer disc is not the hard drive. On this Fedora machine the hard drive is about 10% and marked OK.", {
    x: 0.5, y: 5.58, w: 12.3, h: 1.15,
    fontFace: FONT, fontSize: 16, color: C.ink, margin: 0,
  });

  s.addNotes("Estefan Ramos. About two minutes, including the switch to the virtual machine.\n\nSay: This slide is the same report on a real Fedora computer. The practice machine is a virtual machine, a Fedora computer running inside this one.\n\nSwitch to the Fedora virtual machine. Run ./dashboard.sh. If you have time, run ./dashboard.sh --watch and leave it up.\n\nSay: Read the top like a chart. The operating-system line should say Fedora Linux. Under that is the computer's name, how long it has been on, and the date. If the name looks wrong, this is the wrong machine.\n\nPoint at the processor bar. Say: This bar is a gauge. Short means the processor is mostly waiting. Long means it is busy. Green is comfortable. Yellow means look closer. Red means overloaded. We take two readings a quarter of a second apart. We do not install another program to do that.\n\nPoint at memory. Say: Memory is short-term workspace: total, used, and free, plus swap. Swap is extra workspace on the disk, used when memory runs out.\n\nPoint at disk. Say: Each storage area shows how full it is. A disk that is almost full can stop a computer even when the processor looks fine. If you see a red 100 percent bar, check the name. On this machine that bar is the installer disc, not the hard drive. The hard drive is about 10 percent and marked OK.\n\nPoint at Services. Say: On Fedora I look for three helpers. sshd is remote login. crond is the alarm clock for scheduled tasks. firewalld is the firewall. Green means running. Red means it failed. Yellow means it is off, or it is not installed.\n\nIf the projector cannot show the virtual machine, use the Fedora screenshot. Do not say that the screenshot still needs to be taken. It is already in the packet.\n\nIf asked: the thresholds are CPU 70 and 90, memory 75 and 90, swap 40 and 75, disk 80 and 90. Those numbers live in dashboard.conf.");
}

// Slide 4 — Ubuntu
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addHeader(s, "UBUNTU SERVER");
  addFooter(s, "04  /  07");

  s.addText("Ubuntu Server live demo", {
    x: 0.5, y: 0.66, w: 12.3, h: 0.42,
    fontFace: FONT, fontSize: 32, color: C.ink, margin: 0,
  });
  s.addText("Same script. The service unit names are what change.", {
    x: 0.5, y: 1.14, w: 12.3, h: 0.32,
    fontFace: FONT, fontSize: 16, color: C.muted, margin: 0,
  });

  const head = (text) => ({
    text,
    options: { fill: { color: "1D1D1B" }, color: C.ink, bold: true, align: "left", valign: "middle" },
  });
  const cell = (text) => ({
    text,
    options: { fill: { color: C.card }, color: C.ink, align: "left", valign: "middle" },
  });
  s.addTable([
    [head("Check"), head("Fedora"), head("Ubuntu Server")],
    [cell("SSH"), cell("sshd.service"), cell("ssh.service")],
    [cell("Scheduler"), cell("crond.service"), cell("cron.service")],
    [cell("Firewall"), cell("firewalld.service"), cell("ufw or nftables")],
    [cell("CPU percent"), cell("/proc/stat"), cell("/proc/stat")],
    [cell("Disk"), cell("df -h"), cell("df -h")],
    [cell("Errors"), cell("journalctl -p err"), cell("journalctl -p err")],
  ], {
    x: 0.5, y: 1.58, w: 12.33, h: 3.55,
    colW: [2.6, 4.86, 4.87],
    border: [
      { pt: 0.5, color: C.faint },
      { pt: 0.5, color: C.faint },
      { pt: 0.5, color: C.faint },
      { pt: 0.5, color: C.faint },
    ],
    fontFace: FONT,
    fontSize: 14,
    color: C.ink,
    valign: "middle",
  });

  s.addText("Green is running. Red means failed. Yellow means stopped or not installed, and the rest of the report still prints. This server is named linuxrocks. The operating-system line says Ubuntu 26.10, and there is no desktop.", {
    x: 0.5, y: 5.4, w: 12.33, h: 1.35,
    fontFace: FONT, fontSize: 16, color: C.ink, margin: 0,
  });

  s.addNotes("Pedro Gonzales. About two minutes. If Pedro is not here, Estefan reads this.\n\nSay: This is the same script on the other class computer, Ubuntu Server. We did not write a second program. The script notices which computer it is on and asks for the local names.\n\nPoint at the table. Say: Three rows stay the same. The processor percentage, the disk space, and the error list use the same method on both computers. Three rows change, because the brands give those jobs different names.\n\nRemote login is sshd on Fedora and ssh on Ubuntu. The scheduler, the alarm clock for repeated tasks, is crond on Fedora and cron on Ubuntu. The firewall is firewalld on Fedora. On Ubuntu it is ufw, and sometimes nftables. The script tries the local name first, then the other name, and it prints the one that is installed.\n\nSay: Green is running. Red means failed. Yellow means the helper is installed but turned off, or it is not installed. The other sections still print either way.\n\nSwitch to the Ubuntu Server virtual machine if you can, and run ./dashboard.sh.\n\nSay: The operating-system line says Ubuntu 26.10. This release uses that name for the server. It does not print the word Server. You know it is the server because the hostname is linuxrocks, the screen is text only, and there is no desktop.\n\nPoint at disk if a red 100 percent bar is visible. Say: That bar is a small snap disk, not the hard drive. The hard drive, the root disk, is about 33 percent and marked OK.\n\nPoint at logins if the last command is missing. Say: The command that lists the last three logins is not installed on this server. That section says unavailable, and the report continues. That is the rule we built for a missing command.\n\nIf asked why a missing firewall still shows a status: the script then checks systemd-journald, the system diary, so that part of the page is not three blank lines.");
}

// Slide 5 — Code
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addHeader(s, "CODE");
  addFooter(s, "05  /  07");

  s.addText("Code highlights", {
    x: 0.5, y: 0.66, w: 12.3, h: 0.42,
    fontFace: FONT, fontSize: 32, color: C.ink, margin: 0,
  });

  addCard(s, 0.5, 1.2, 6.0, 5.55);
  addCard(s, 6.83, 1.2, 6.0, 5.55);

  s.addText("Which unit name to ask for", {
    x: 0.72, y: 1.38, w: 5.65, h: 0.32,
    fontFace: FONT, fontSize: 15, color: C.ink, margin: 0,
  });
  s.addText(
    'case "$(os_id)" in\n' +
    "  ubuntu|debian|linuxmint|pop)\n" +
    '    check_service "SSH" ssh sshd\n' +
    '    check_service "Cron" cron crond\n' +
    '    check_service "Firewall" ufw firewalld nftables\n' +
    "    ;;\n" +
    "  *)\n" +
    '    check_service "SSH" sshd ssh\n' +
    '    check_service "Cron" crond cron\n' +
    '    check_service "Firewall" firewalld ufw nftables\n' +
    "    ;;\nesac",
    {
      x: 0.72, y: 1.78, w: 5.65, h: 3.35,
      fontFace: MONO, fontSize: 11, color: C.ok, margin: 0,
    }
  );
  s.addText("Shortened from show_services. os_id reads /etc/os-release. The first name systemctl can load is the one that prints. A missing name is counted, and the run continues.", {
    x: 0.72, y: 5.2, w: 5.65, h: 1.3,
    fontFace: FONT, fontSize: 14, color: C.muted, margin: 0,
  });

  s.addText("Redraw every 5 seconds", {
    x: 7.05, y: 1.38, w: 5.55, h: 0.32,
    fontFace: FONT, fontSize: 15, color: C.ink, margin: 0,
  });
  s.addText(
    "while true; do\n" +
    "  if [[ -t 1 ]] && have_cmd clear; then\n" +
    "    clear\n" +
    "  else\n" +
    "    printf '\\033[H\\033[2J'\n" +
    "  fi\n" +
    "  emit\n" +
    "  sleep 5\ndone",
    {
      x: 7.05, y: 1.78, w: 5.55, h: 2.7,
      fontFace: MONO, fontSize: 14, color: C.ok, margin: 0,
    }
  );
  s.addText("Shortened from watch_loop. It clears, draws, then waits 5 seconds. If clear is missing, it sends an ANSI clear. Ctrl+C stops it. The loop stays inside the script so --log still saves each pass.", {
    x: 7.05, y: 4.6, w: 5.55, h: 1.85,
    fontFace: FONT, fontSize: 14, color: C.muted, margin: 0,
  });

  s.addNotes("Pedro Gonzales. About 90 seconds. If Pedro is not here, Estefan reads this.\n\nSay: These are two decisions, not the whole program. You do not need to read the code line by line. Both boxes are shortened from the script.\n\nPoint at the left box. Say: This is how the script picks the helper names. It reads a small file the operating system already has. That file says Ubuntu or Fedora. On Ubuntu it asks for ssh, cron, and ufw first. On Fedora it asks for sshd, crond, and firewalld first. The first name that exists is the one that prints. A missing name is counted, and the report continues. That is how one script works on both brands.\n\nPoint at the right box. Say: This is the live refresh. Every five seconds the script clears the screen and draws the report again. Ctrl+C stops it. We built that loop ourselves. There is a separate program called watch that can repeat a command. Using it here would have started a second copy of our script and skipped the saved copy. Keeping the loop inside the script means each pass can still be saved with --log.\n\nIf asked how the processor percentage is calculated, Estefan answers. Say: We read the processor's own counters twice, a quarter of a second apart. The difference is the percent busy. Time spent waiting on the disk counts as idle, so a machine that is only waiting on storage is not called busy.");
}

// Slide 6 — Challenges
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addHeader(s, "CHALLENGES");
  addFooter(s, "06  /  07");

  s.addText("Challenges and what we learned", {
    x: 0.5, y: 0.64, w: 12.3, h: 0.42,
    fontFace: FONT, fontSize: 32, color: C.ink, margin: 0,
  });

  const cards = [
    [C.ok, "Service names differ", "Fedora uses sshd, crond, and firewalld. Ubuntu uses ssh, cron, and ufw. The script tries the local name first."],
    [C.warn, "CPU percent, no extra package", "Two reads of /proc/stat, a quarter of a second apart. Waiting on disk counts as idle. The bar uses dashboard.conf."],
    [C.crit, "A missing tool must not stop the page", "That section prints [unavailable]. The rest of the report still prints. The settings file is read as data. It is not run as a program."],
  ];
  cards.forEach((card, i) => {
    const x = 0.5 + i * 4.2;
    addCard(s, x, 1.18, 3.95, 2.55);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.18, w: 0.08, h: 2.55,
      fill: { color: card[0] },
      line: { color: card[0], width: 0 },
    });
    s.addText(card[1], {
      x: x + 0.26, y: 1.3, w: 3.5, h: 0.62,
      fontFace: FONT, fontSize: 15, color: C.ink, margin: 0,
    });
    s.addText(card[2], {
      x: x + 0.26, y: 1.96, w: 3.5, h: 1.6,
      fontFace: FONT, fontSize: 13, color: C.muted, margin: 0,
    });
  });

  addCard(s, 0.5, 3.98, 6.0, 2.78);
  addCard(s, 6.83, 3.98, 6.0, 2.78);
  s.addText("Who presents", {
    x: 0.74, y: 4.12, w: 5.5, h: 0.3,
    fontFace: FONT, fontSize: 15, color: C.ink, margin: 0,
  });
  s.addText("Estefan Ramos — Fedora, system, CPU, memory, disk — slides 2 and 3\nPedro Gonzales — Ubuntu, services, processes, network, logins, logs — slides 4, 5, and 6\nGrok — backend help on the script, the slides, and the packet. Not a presenter.", {
    x: 0.74, y: 4.48, w: 5.5, h: 2.05,
    fontFace: FONT, fontSize: 14, color: C.muted, margin: 0,
  });
  s.addText("What we would do differently", {
    x: 7.07, y: 4.12, w: 5.5, h: 0.3,
    fontFace: FONT, fontSize: 15, color: C.ink, margin: 0,
  });
  s.addText("Confirm the hostname before a screenshot, so a desktop install is not turned in as the server.\nInstall the login-history command on Ubuntu so the last three logins are not marked unavailable.\nRecord the git history after both names are authors.", {
    x: 7.07, y: 4.48, w: 5.5, h: 2.05,
    fontFace: FONT, fontSize: 14, color: C.muted, margin: 0,
  });

  s.addNotes("Pedro Gonzales. About 90 seconds. If Pedro is not here, Estefan reads this.\n\nSay: One reliable report was harder than a list of commands. Three things got in the way.\n\nPoint at the first card. Say: The same job has a different name on each Linux. If we had written only the Fedora names, Ubuntu would say those helpers were missing even when they were running. So the script tries the local name first.\n\nPoint at the middle card. Say: We needed a processor percentage without installing an extra package. Two samples, a quarter of a second apart. Time spent waiting on the disk counts as idle. The color limits live in the settings file.\n\nPoint at the third card. Say: A missing tool must not stop the page. That section says unavailable, and the next section starts. The settings file is a list of numbers. The script reads those numbers. It does not run the file as a program.\n\nPoint at Who presents. Say: Estefan presents the machine itself, on Fedora: the name, the processor, the memory, the disks, and slides 2 and 3. I present activity, on Ubuntu: the busiest programs, the network, who is logged in, the error notes, the refresh, and slides 4, 5, and this slide. If Estefan is reading this because Pedro is absent, swap those two sentences. Grok helped on the backend, the script, these slides, and the packet. Grok is not presenting and is not a git author.\n\nPoint at What we would do differently. Say: Next time we would check the hostname before taking the picture, so a desktop install is not submitted as the server. We would install the login-history command on Ubuntu so those three lines appear. And we would take the git picture only after both names are authors.\n\nIf asked about the git picture in the packet: the author lines currently say Estefan Ramos. Pedro Gonzales is invited and has not committed yet. Do not say Grok wrote the commits.");
}

// Slide 7 — Close
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  addHeader(s, "CLOSE");
  addFooter(s, "07  /  07");

  s.addText("Questions", {
    x: 0.5, y: 0.7, w: 12.3, h: 0.7,
    fontFace: FONT, fontSize: 44, color: C.ink, margin: 0,
  });
  s.addText("Eight sections, both course VMs, and the run continues when a command is missing.", {
    x: 0.5, y: 1.5, w: 12.3, h: 0.4,
    fontFace: FONT, fontSize: 16, color: C.muted, margin: 0,
  });

  const feats = [
    [C.ok, "8 sections"],
    [C.ok, "--watch"],
    [C.ok, "--log"],
    [C.ok, "Thresholds"],
    [C.ok, "Fedora"],
    [C.ok, "Ubuntu Server"],
  ];
  feats.forEach((feat, i) => {
    const x = 0.5 + (i % 3) * 4.2;
    const y = 2.15 + Math.floor(i / 3) * 0.85;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.12, h: 0.55,
      fill: { color: feat[0] },
      line: { color: feat[0], width: 0 },
    });
    s.addText(feat[1], {
      x: x + 0.3, y, w: 3.5, h: 0.55,
      fontFace: FONT, fontSize: 20, color: C.ink, margin: 0, valign: "middle",
    });
  });

  s.addText("Files:  dashboard.sh    dashboard.conf    README.md    this deck\nRepo:  https://github.com/Omni-Ope/bash-dashboard", {
    x: 0.5, y: 4.15, w: 12.3, h: 0.75,
    fontFace: FONT, fontSize: 16, color: C.muted, margin: 0,
  });
  s.addText("Estefan Ramos — Fedora, processor, memory, and disks\nPedro Gonzales — Ubuntu, processes, network, logins, and the refresh", {
    x: 0.5, y: 5.15, w: 12.3, h: 0.85,
    fontFace: FONT, fontSize: 16, color: C.ink, margin: 0,
  });

  s.addNotes("Estefan or Pedro. About 40 seconds, then stop talking.\n\nSay: One more time, the objective is one screen that answers whether this computer is healthy, on both class systems. We met it with eight sections, the same script on Fedora and on Ubuntu, colors for okay, warning, and critical, a live refresh every five seconds, and a saved copy of the report. If one command is missing, the rest of the report still appears.\n\nPoint at the link. Say: The work is at this address. The files are the script, the settings, the written instructions, and this deck.\n\nPoint at the two names. Say: Questions about Fedora, the processor, memory, and disks come to me. Questions about Ubuntu, the programs, the network, who is logged in, and the five-second refresh come to Pedro.\n\nStop. Leave two to three minutes. Do not add that the screenshots still need to be taken.\n\nIf asked who answers for Grok: Grok helped build the materials and is not taking questions. Estefan or Pedro answers.");
}

pres.writeFile({ fileName: "C:/Users/eramo/Documents/bash-dashboard/Bash-Dashboard-Presentation.pptx" })
  .then(() => console.log("wrote pptx"))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
