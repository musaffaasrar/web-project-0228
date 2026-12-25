(() => {
  const val = id => document.getElementById(id)?.value.trim() || "";
  const add = (key, item) => {
    let list = [];
    try { list = JSON.parse(localStorage.getItem(key)) || []; } catch {}
    list.push({ id: Date.now(), ...item });
    localStorage.setItem(key, JSON.stringify(list));
  };
  const hook = (formId, read, ok, key) => {
    const f = document.getElementById(formId);
    if (!f) return;
    // capture: form reset hone se pehle values parh lo
    window.addEventListener("submit", e => {
      if (e.target !== f) return;
      const data = read();
      setTimeout(() => { if (ok()) add(key, data); });
    }, true);
  };
  hook("regForm", () => ({
    name: val("fullname"), email: val("email").toLowerCase(), date: val("date"), time: val("time"),
    service: val("service"), product: val("product"), qty: val("qty"), notes: val("notes"), status: "Pending"
  }), () => document.getElementById("successMsg").innerText !== "", "bb_bookings");
  hook("contactForm", () => ({
    name: val("name"), email: val("email"), phone: val("phone"), service: val("service"), message: val("message")
  }), () => document.getElementById("successMsg").style.display === "block", "bb_messages");
})();