const QUESTIONS = [
  { type:"single", q:"Which type of address can be shared through NAT to enable home network devices to send and receive data over the internet?",
    options:["registered public IP address","private IPv6 address","broadcast MAC address","registered MAC address"], answer:0,
    why:"NAT translates many private addresses to a registered (public) IP address that is routable on the internet. MAC addresses are Layer 2 and never leave the local network, and a broadcast address is not assigned to a device." },
  { type:"single", q:"What will happen if the default gateway address is incorrectly configured on a host?",
    options:["The host cannot communicate with other hosts in the local network.","The switch will not forward packets initiated by the host.","The host will have to use ARP to determine the correct address of the default gateway.","The host cannot communicate with hosts in other networks.","A ping from the host to 127.0.0.1 would not be successful."], answer:3,
    why:"The default gateway is the path off the local network, so a wrong one breaks communication with remote networks only. Local hosts are reached directly by MAC address, the switch still forwards frames, and 127.0.0.1 is the host's own loopback address." },
  { type:"single", q:"A home network is using NAT on the router connecting it to the internet. The PCs on the home network receive private IP addresses through DHCP. When a PC sends a packet to a web server on the internet, what is the source IP address in the packet header when it arrives at the web server?",
    options:["the private IP address assigned to the PC through DHCP","a registered public IP address statically configured on the PC","a registered public IP address assigned to the external router interface","the broadcast IP address of the external network connecting to the ISP"], answer:2,
    why:"NAT replaces the private source address with the public address on the router's external interface before the packet leaves for the internet. Private addresses are not routable on the internet, and the PCs do not hold public addresses." },
  { type:"single", q:"The switches have a default configuration. Host A needs to communicate with host D, but host A does not have the MAC address for the default gateway. Which network devices will receive the ARP request sent by host A?",
    exhibit:"Topology:\nR1 ==== R2\nR1 - Switch - Hosts A, B, C\nR2 - Switch - Host D",
    options:["only host D","only router R1","only hosts A, B, and C","only hosts A, B, C, and D","only hosts B and C","only hosts B, C, and router R1"], answer:5,
    why:"An ARP request is a Layer 2 broadcast, so every device in the same broadcast domain receives it. That is the other hosts on the switch (B and C) and the router interface R1 on that LAN. Host A sent it, and host D is behind R2 in a different network, because routers do not forward broadcasts." },
  { type:"single", q:"What action does the ARP process take when a host needs to build a frame, but the ARP cache does not contain an address mapping?",
    options:["The ARP process sends out an ARP request to the Ethernet broadcast address to discover the IPv4 address of the destination device.","The ARP process sends out an ARP request to the IPv4 broadcast address to discover the MAC address of the destination device.","The ARP process sends out an ARP request to the IPv4 broadcast address to discover the IPv4 address of the destination device.","The ARP process sends out an ARP request to the Ethernet broadcast address to discover the MAC address of the destination device."], answer:3,
    why:"The host already knows the IPv4 address and needs the MAC address. ARP asks for it using a frame sent to the Ethernet broadcast address (FF-FF-FF-FF-FF-FF). ARP works at Layer 2, so it does not use an IPv4 broadcast address, and it never needs to discover an IPv4 address." },
  { type:"single", q:"A host needs to reach another host on a remote network, but the ARP cache has no mapping entries. To what destination address will the host send an ARP request?",
    options:["the unicast IP address of the remote host","the unicast MAC address of the remote host","the subnet broadcast IP address","the broadcast MAC address"], answer:3,
    why:"ARP requests are always sent to the broadcast MAC address (FF-FF-FF-FF-FF-FF) so every device on the local network sees them. A unicast address cannot be used because the host does not yet know the MAC it is looking for. For a remote host, the address being resolved is that of the local default gateway." },
  { type:"single", q:"Consider the IP address configuration shown from PC1. What is a description of the default gateway address?",
    exhibit:"Ethernet adapter Local Area Connection:\n\n  Connection-specific DNS Suffix  . : launchmodem.com\n  IP Address. . . . . . . . . . . . : 192.168.1.95\n  Subnet Mask . . . . . . . . . . . : 255.255.255.0\n  Default Gateway . . . . . . . . . : 192.168.1.254\n\nTopology: PC1 - Switch1 - Router1 - (ISP cloud) - Router2 - Switch2 - PC2",
    options:["It is the IP address of the Router1 interface that connects the company to the Internet.","It is the IP address of the Router1 interface that connects the PC1 LAN to Router1.","It is the IP address of Switch1 that connects PC1 to other devices on the same LAN.","It is the IP address of the ISP network device located in the cloud."], answer:1,
    why:"The default gateway must be on the same subnet as PC1, so it is the LAN-facing interface of Router1. The Internet-facing interface is on a different network, and a Layer 2 switch is not the gateway." },
  { type:"multi", q:"Workstation A sends an IP packet to workstation B. Which two statements describe the encapsulation of the packet as it passes through the network?", hint:"Choose two.",
    exhibit:"Topology:\nWorkstation A - Router - Router - Router - Router - Workstation B",
    options:["The Layer 2 header is stripped from the frame when it is received by each router.","The destination Layer 2 address of the frame does not change as it is forwarded.","The source Layer 3 address is changed when it is received at each router.","The Layer 2 header of the frame is reassembled when it is forwarded by each router.","The Layer 3 header is stripped from the packet when it is received at each router."], answer:[0,3],
    why:"Each router removes the incoming Layer 2 header (de-encapsulation) and builds a new one with new source and destination MAC addresses for the next link. The Layer 3 packet, including the source and destination IP addresses, stays the same from A to B (apart from the TTL), so the destination Layer 2 address does change at every hop." },
  { type:"single", q:"A PC user issues the netstat command without any options. What is displayed as the result of this command?",
    options:["a local routing table","a network connection and usage report","a list of all established active TCP connections","a historical list of successful pings that have been sent"], answer:2,
    why:"Run with no options, netstat lists the active established TCP connections. The routing table needs netstat -r (or route print), and netstat does not keep a ping history." },
  { type:"single", q:"What type of applications are best suited for using UDP?",
    options:["applications that are sensitive to delay","applications that need reliable delivery","applications that require retransmission of lost segments","applications that are sensitive to packet loss"], answer:0,
    why:"UDP has low overhead and no retransmission, which suits delay-sensitive traffic such as voice and video. Reliable delivery and retransmission of lost segments are TCP features." },
  { type:"single", q:"What is a function of the tracert command that differs from the ping command when they are used on a workstation?",
    options:["The tracert command reaches the destination faster.","The tracert command shows the information of routers in the path.","The tracert command sends one ICMP message to each hop in the path.","The tracert command is used to test the connectivity between two devices."], answer:1,
    why:"tracert lists each router (hop) between the source and destination, with response times. It is not faster, it sends several messages per hop, and testing connectivity between two devices is what ping does." },
  { type:"single", q:"Which statement describes the use of the ping command?",
    options:["The ping command tests end-to-end connectivity between two devices.","The ping command can be used to determine the exact location of the problem when troubleshooting reachability issues.","The ping command can be used to test reachability using the physical address of the device.","The ping command shows current Layer 4 sessions."], answer:0,
    why:"ping sends ICMP echo requests to verify that two devices can reach each other. It does not show where along the path a problem is (tracert does), it uses IP addresses rather than MAC addresses, and Layer 4 sessions are shown by netstat." },
  { type:"single", q:"A computer has been assigned an IP address of 169.254.33.16. What command initiates the process of requesting a new IP address?",
    options:["ipconfig /release","net computer","nslookup","tracert"], answer:0,
    why:"An address in the 169.254.x.x range is an automatic private address, meaning the PC could not get one from DHCP. ipconfig /release is the first step in this process, and it is normally followed by ipconfig /renew to request a new address. nslookup, tracert and net computer do not touch DHCP leases." },
  { type:"multi", q:"A company is considering implementing virtualization solutions in a data center. What are three advantages of virtualization the company can expect to benefit from?", hint:"Choose three.",
    options:["improved disaster recovery","faster server provisioning","reduced physical space requirements","less employee training","shorter work week","reduced security requirements"], answer:[0,1,2],
    why:"Virtual machines can be copied and restored quickly (disaster recovery), created in minutes (provisioning), and consolidated onto fewer physical servers (less space). Virtualization does not reduce training or security needs, and it has nothing to do with the length of the work week." },
  { type:"single", q:"Which statement accurately describes a Type 2 hypervisor?",
    options:["It is commonly an open source operating system.","It sits directly on bare metal and provides the ability to virtualize the hardware for multiple virtual machines.","It runs as a software layer on top of a host operating system.","It is the most common type of hypervisor in enterprise data centers."], answer:2,
    why:"A Type 2 (hosted) hypervisor, such as VirtualBox or VMware Workstation, is an application running on a regular operating system. Running directly on bare metal describes a Type 1 hypervisor, which is the type used in enterprise data centers." },
  { type:"single", q:"What is the hexadecimal equivalent for the binary number 10111010?",
    options:["85","BA","A1","D9"], answer:1,
    why:"Split into nibbles: 1011 = 11 = B, and 1010 = 10 = A, so the value is BA (decimal 186)." },
  { type:"single", q:"What is the dotted decimal representation of the IPv4 address which is represented as the binary string 00001010.01100100.00010101.00000001?",
    options:["10.100.21.1","10.10.20.1","100.10.11.1","100.21.10.1"], answer:0,
    why:"Convert each octet: 00001010 = 10, 01100100 = 64 + 32 + 4 = 100, 00010101 = 16 + 4 + 1 = 21, 00000001 = 1. The address is 10.100.21.1." }
];

const $ = id => document.getElementById(id);
const show = id => ["start","quiz","results"].forEach(s => $(s).hidden = s !== id);
let cur = 0, name = "", answers = [];

const fmt = (q, a) => {
  if (a == null || (Array.isArray(a) && !a.length)) return "(no answer)";
  if (q.type === "single") return q.options[a];
  if (q.type === "multi") return a.map(i => q.options[i]).join("; ");
  return q.items.map((t, i) => `${q.choices[a[i]] ?? "(blank)"} -> ${t}`).join("; ");
};
const fmtCorrect = q => q.type === "single" ? q.options[q.answer]
  : q.type === "multi" ? q.answer.map(i => q.options[i]).join("; ")
  : q.items.map((t, i) => `${q.choices[q.answer[i]]} -> ${t}`).join("; ");
const isRight = (q, a) => {
  if (a == null) return false;
  if (q.type === "single") return a === q.answer;
  if (q.type === "multi") return a.length === q.answer.length && q.answer.every(i => a.includes(i));
  return q.answer.every((c, i) => a[i] === c);
};

function render() {
  const q = QUESTIONS[cur], a = answers[cur];
  $("progress").textContent = `Question ${cur + 1} of ${QUESTIONS.length}`;
  $("fill").style.width = `${(cur / QUESTIONS.length) * 100}%`;
  $("qText").textContent = q.q;
  $("hint").textContent = q.hint || (q.type === "match" ? "Pick the utility for each description." : "");
  $("exhibit").hidden = !q.exhibit; $("exhibit").textContent = q.exhibit || "";
  $("ansErr").hidden = true;
  const box = $("answers"); box.innerHTML = "";
  if (q.type === "match") {
    q.items.forEach((t, i) => {
      const row = document.createElement("div"); row.className = "match";
      const sel = document.createElement("select"); sel.setAttribute("aria-label", t);
      sel.innerHTML = `<option value="">Select…</option>` + q.choices.map((c, j) => `<option value="${j}">${c}</option>`).join("");
      if (a && a[i] != null) sel.value = a[i];
      sel.onchange = () => { const arr = answers[cur] || Array(q.items.length).fill(null); arr[i] = sel.value === "" ? null : +sel.value; answers[cur] = arr; };
      const span = document.createElement("span"); span.textContent = t;
      row.append(span, sel); box.append(row);
    });
  } else {
    q.options.forEach((o, i) => {
      const lab = document.createElement("label"); lab.className = "opt";
      const inp = document.createElement("input");
      inp.type = q.type === "multi" ? "checkbox" : "radio"; inp.name = "opt";
      inp.checked = q.type === "multi" ? !!(a && a.includes(i)) : a === i;
      inp.onchange = () => {
        if (q.type === "multi") { const s = new Set(answers[cur] || []); inp.checked ? s.add(i) : s.delete(i); answers[cur] = [...s].sort((x, y) => x - y); }
        else answers[cur] = i;
      };
      const span = document.createElement("span"); span.textContent = o;
      lab.append(inp, span); box.append(lab);
    });
  }
  $("backBtn").disabled = cur === 0;
  $("nextBtn").textContent = cur === QUESTIONS.length - 1 ? "Finish quiz" : "Next";
}

function answered(q, a) {
  if (a == null) return false;
  if (q.type === "multi") return a.length > 0;
  if (q.type === "match") return a.every(x => x != null);
  return true;
}

function next() {
  const q = QUESTIONS[cur];
  if (!answered(q, answers[cur])) {
    $("ansErr").textContent = q.type === "match" ? "Match every description before continuing." : "Choose an answer before continuing.";
    $("ansErr").hidden = false; return;
  }
  if (cur === QUESTIONS.length - 1) return finish();
  cur++; render();
}

function buildReport() {
  const score = QUESTIONS.filter((q, i) => isRight(q, answers[i])).length;
  const lines = [`Name: ${name}`, `Quiz: ${CONFIG.QUIZ_TITLE}`, `Score: ${score}/${QUESTIONS.length} (${Math.round(score / QUESTIONS.length * 100)}%)`, `Submitted: ${new Date().toLocaleString()}`, ""];
  QUESTIONS.forEach((q, i) => {
    const ok = isRight(q, answers[i]);
    lines.push(`Q${i + 1}. ${q.q}`, `Result: ${ok ? "CORRECT" : "INCORRECT"}`, `Student answer: ${fmt(q, answers[i])}`);
    if (!ok) lines.push(`Correct answer: ${fmtCorrect(q)}`);
    lines.push("");
  });
  return { score, text: lines.join("\n") };
}

async function finish() {
  show("results");
  const { score, text } = buildReport();
  $("score").textContent = `${name}, you scored ${score} of ${QUESTIONS.length} (${Math.round(score / QUESTIONS.length * 100)}%)`;
  const rev = $("review"); rev.innerHTML = "";
  QUESTIONS.forEach((q, i) => {
    const ok = isRight(q, answers[i]);
    const d = document.createElement("div"); d.className = "rv " + (ok ? "ok" : "no");
    const h = document.createElement("h3"); h.innerHTML = `<span class="tag">${ok ? "Correct" : "Incorrect"}</span>`;
    h.append(`${i + 1}. ${q.q}`);
    const p1 = document.createElement("p"); p1.textContent = "Your answer: " + fmt(q, answers[i]);
    d.append(h, p1);
    if (!ok) { const p2 = document.createElement("p"); p2.textContent = "Correct answer: " + fmtCorrect(q); d.append(p2); }
    const p3 = document.createElement("p"); p3.textContent = (ok ? "Why this is right: " : "Why: ") + q.why;
    d.append(p3); rev.append(d);
  });
  $("mailLink").href = `mailto:${CONFIG.TEACHER_EMAIL}?subject=${encodeURIComponent(`${CONFIG.QUIZ_TITLE} - ${name} - ${score}/${QUESTIONS.length}`)}&body=${encodeURIComponent(text)}`;
  const st = $("emailStatus");
  if (!CONFIG.WEB3FORMS_KEY || CONFIG.WEB3FORMS_KEY.startsWith("PASTE")) {
    st.textContent = "Automatic emailing is not set up yet. Use the button below to send your results.";
    $("mailFallback").hidden = false; return;
  }
  st.textContent = "Sending your results…";
  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: CONFIG.WEB3FORMS_KEY, subject: `${CONFIG.QUIZ_TITLE} - ${name} - ${score}/${QUESTIONS.length}`, from_name: name, name, score: `${score}/${QUESTIONS.length}`, message: text })
    });
    const j = await r.json();
    if (!j.success) throw new Error(j.message);
    st.textContent = "Your results were emailed to your instructor.";
  } catch (e) {
    st.textContent = "Your results could not be sent automatically. Use the button below to email them.";
    $("mailFallback").hidden = false;
  }
}

$("startBtn").onclick = () => {
  name = $("name").value.trim();
  if (!name) { $("nameErr").hidden = false; $("name").focus(); return; }
  $("nameErr").hidden = true; cur = 0; answers = []; show("quiz"); render();
};
$("name").addEventListener("keydown", e => { if (e.key === "Enter") $("startBtn").click(); });
$("nextBtn").onclick = next;
$("backBtn").onclick = () => { if (cur > 0) { cur--; render(); } };
$("retryBtn").onclick = () => { $("mailFallback").hidden = true; show("start"); };
