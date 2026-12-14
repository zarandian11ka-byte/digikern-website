(function () {
  "use strict";

  // Georgian translations. English text lives in the HTML itself.
  var KA = {
    "nav.solutions": "გადაწყვეტილებები",
    "nav.products": "პროდუქცია",
    "nav.shop": "მაღაზია",
    "nav.about": "ჩვენ შესახებ",
    "nav.contact": "კონტაქტი",
    "cta.quote": "მოითხოვეთ ფასი",
    "hero.eyebrow": "IPC2U-ს ოფიციალური პარტნიორი საქართველოში",
    "hero.title": "ინდუსტრიული ავტომატიზაციისა და IoT გადაწყვეტილებები",
    "hero.text": "კონსულტაციიდან პროექტის დასრულებამდე — ინდუსტრიული კომპიუტერები, ქსელური აღჭურვილობა, მართვის სისტემები და IoT მოწყობილობები ენერგეტიკის, ტრანსპორტის, ნავთობისა და გაზის და მრეწველობისთვის.",
    "hero.btn2": "ჩვენი გადაწყვეტილებები",
    "hero.stat1": "ოფიციალური ბრენდ-პარტნიორი",
    "hero.stat2": "ინდუსტრია",
    "hero.stat3": "კონსულტაციიდან მხარდაჭერამდე",
    "ind.eyebrow": "ინდუსტრიები",
    "ind.title": "გადაწყვეტილებები თქვენი სფეროსთვის",
    "ind.text": "ვაპროექტებთ და ვაწვდით საიმედო აღჭურვილობასა და ავტომატიზაციის სისტემებს რთული გარემოსთვის.",
    "ind.energy": "ენერგეტიკა",
    "ind.energy.d": "ქვესადგურების ავტომატიზაცია, ენერგიის მონიტორინგი და ქსელური კომუნიკაცია.",
    "ind.oil": "ნავთობი და გაზი",
    "ind.oil.d": "მედეგი კომპიუტერები და დისტანციური მონიტორინგი მილსადენებისა და ქარხნებისთვის.",
    "ind.transport": "ტრანსპორტი",
    "ind.transport.d": "ბორტ-კომპიუტერები და ქსელები სარკინიგზო, საავტომობილო და ლოჯისტიკური ტრანსპორტისთვის.",
    "ind.city": "ჭკვიანი ქალაქი",
    "ind.city.d": "IoT სენსორები, ვიდეო და დაკავშირებული ინფრასტრუქტურა ქალაქებისთვის.",
    "ind.machine": "დანადგარების მართვა",
    "ind.machine.d": "PLC, HMI და მართვის სისტემები საწარმოო ხაზებისთვის.",
    "ind.iot": "IoT და ინდუსტრია 4.0",
    "ind.iot.d": "Edge კარიბჭეები და მონაცემთა შეგროვება სენსორებიდან ღრუბლამდე.",
    "ind.medical": "მედიცინა",
    "ind.medical.d": "სერტიფიცირებული სამედიცინო კომპიუტერები და პანელური კომპიუტერები.",
    "ind.video": "გამოსახულებისა და ვიდეოს დამუშავება",
    "ind.video.d": "AI და მანქანური ხედვის სისტემები კონტროლისა და უსაფრთხოებისთვის.",
    "prod.eyebrow": "პროდუქცია",
    "prod.title": "ინდუსტრიული აღჭურვილობა წამყვანი ბრენდებისგან",
    "prod.text": "IPC2U-სთან პარტნიორობით ვაწვდით ინდუსტრიული კომპიუტერებისა და ავტომატიზაციის აღჭურვილობის სრულ ასორტიმენტს.",
    "prod.view": "კატალოგის ნახვა →",
    "prod.ipc": "ინდუსტრიული კომპიუტერები",
    "prod.ipc.d": "უვენტილატორო, ბლოკური და სტოიკური კომპიუტერები 24/7 მუშაობისთვის.",
    "prod.panel": "პანელური კომპიუტერები და ეკრანები",
    "prod.panel.d": "სენსორული პანელური კომპიუტერები და HMI დანადგარებისა და კიოსკებისთვის.",
    "prod.comm": "ინდუსტრიული კომუნიკაცია",
    "prod.comm.d": "Ethernet კომუტატორები, სერიული სერვერები, მარშრუტიზატორები და კარიბჭეები.",
    "prod.auto": "ინდუსტრიული ავტომატიზაცია",
    "prod.auto.d": "PLC, I/O მოდულები, კონტროლერები და მონაცემთა შეგროვება.",
    "prod.emb": "ჩაშენებული სისტემები",
    "prod.emb.d": "კომპაქტური ჩაშენებული და edge კომპიუტერები.",
    "prod.board": "ჩაშენებული დაფები",
    "prod.board.d": "ერთდაფიანი კომპიუტერები და ინდუსტრიული დედაპლატები.",
    "prod.rugged": "მედეგი მობილური კომპიუტერები",
    "prod.rugged.d": "მედეგი ლეპტოპები და პლანშეტები საველე სამუშაოებისთვის.",
    "prod.comp": "ინდუსტრიული კომპონენტები",
    "prod.comp.d": "ინდუსტრიული ფლეშ-მეხსიერება, მეხსიერება და პერიფერია.",
    "prod.server": "სერვერები და დიდი მონაცემები",
    "prod.server.d": "Supermicro სერვერები და შენახვის სისტემები მონაცემთა ცენტრებისთვის.",
    "srv.eyebrow": "სერვისები",
    "srv.title": "იდეიდან მომუშავე სისტემამდე",
    "srv.1": "კონსულტაცია",
    "srv.1.d": "ვაანალიზებთ თქვენს ამოცანას და გირჩევთ შესაფერის აღჭურვილობასა და არქიტექტურას.",
    "srv.2": "ინდივიდუალური გადაწყვეტილებები",
    "srv.2.d": "თქვენს პროცესსა და გარემოზე მორგებული ავტომატიზაციის სისტემები.",
    "srv.3": "პროექტის მართვა",
    "srv.3.d": "მიწოდება, ინტეგრაცია და ექსპლუატაციაში გაშვება ერთი პასუხისმგებელი პარტნიორით.",
    "srv.4": "გრძელვადიანი მხარდაჭერა",
    "srv.4.d": "გარანტია, სათადარიგო ნაწილები და სერვისი პროექტის მთელი სიცოცხლის განმავლობაში.",
    "about.eyebrow": "Digikern-ის შესახებ",
    "about.title": "თქვენი პარტნიორი ინდუსტრიულ ტექნოლოგიებში საქართველოში",
    "about.text": "შპს Digikern მდებარეობს თბილისში და არის IPC2U-ს — ინდუსტრიული კომპიუტერების ერთ-ერთი წამყვანი ევროპული მომწოდებლის — ოფიციალური პარტნიორი. ვთანამშრომლობთ სახელმწიფო უწყებებთან, ტრანსპორტის, ენერგეტიკის, საინჟინრო და სამედიცინო კომპანიებთან, ასევე სისტემურ ინტეგრატორებთან და საწარმოო ინჟინრებთან.",
    "about.l1": "11-ზე მეტი გლობალური ინდუსტრიული ბრენდის ოფიციალური პარტნიორი",
    "about.l2": "ადგილობრივი გუნდი, ადგილობრივი მხარდაჭერა, სწრაფი რეაგირება",
    "about.l3": "ევროპული ხარისხის სტანდარტები და სერტიფიცირებული პროდუქცია",
    "part.eyebrow": "პარტნიორები",
    "part.title": "ოფიციალური პარტნიორები და სერტიფიცირებული ბრენდები",
    "part.ipc": "IPC2U პარტნიორი →",
    "cta.title": "გაქვთ პროექტი?",
    "cta.text": "მოგვიყევით თქვენი ამოცანის შესახებ — შემოგთავაზებთ სწორ გადაწყვეტილებას და გამოგიგზავნით ფასს.",
    "contact.eyebrow": "კონტაქტი",
    "contact.title": "მოდით, ვისაუბროთ თქვენს პროექტზე",
    "contact.text": "დაგვირეკეთ, მოგვწერეთ ან შეავსეთ ფორმა და ერთი სამუშაო დღის განმავლობაში გიპასუხებთ.",
    "contact.phone": "ტელეფონი",
    "contact.email": "ელ-ფოსტა",
    "contact.address": "მისამართი",
    "contact.addr": "თორნიკე ერისთავის ქ., თბილისი, საქართველო",
    "form.name": "სახელი",
    "form.company": "კომპანია",
    "form.email": "ელ-ფოსტა",
    "form.phone": "ტელეფონი",
    "form.topic": "თემა",
    "form.t1": "ფასის მოთხოვნა",
    "form.t2": "ტექნიკური კონსულტაცია",
    "form.t3": "პროექტის შესახებ",
    "form.t4": "სხვა",
    "form.msg": "შეტყობინება",
    "form.send": "გაგზავნა",
    "form.err": "შეავსეთ სახელი, სწორი ელ-ფოსტა და შეტყობინება.",
    "footer.text": "ინდუსტრიული ავტომატიზაციისა და IoT გადაწყვეტილებები საქართველოში. IPC2U-ს ოფიციალური პარტნიორი.",
    "footer.company": "კომპანია",
    "footer.offer": "შეთავაზება",
    "footer.city": "თბილისი, საქართველო",
    "footer.top": "ზემოთ ↑",
    "shop.eyebrow": "მაღაზია",
    "shop.title": "3D პრინტერები და 3D სკანერები",
    "shop.text": "პროფესიონალური ადიტიური წარმოების აღჭურვილობა. ფასისა და ხელმისაწვდომობისთვის მოითხოვეთ შეთავაზება.",
    "shop.d.w27": "ორმაგი ექსტრუზიის 3D პრინტერი, 420 × 300 × 400 მმ საბეჭდი არე.",
    "shop.d.w50": "ორმაგი ექსტრუზიის 3D პრინტერი, 420 × 500 × 400 მმ საბეჭდი არე.",
    "shop.d.bundle": "პრინტერი Smart Cabinet-ით მასალების შესანახად და მართვისთვის.",
    "shop.d.d25": "ორმაგი დამოუკიდებელი ექსტრუზიის სამაგიდო 3D პრინტერი.",
    "shop.d.scan": "სამაგიდო 3D სკანერი ზუსტი ციფრული მოდელებისთვის.",
    "shop.d.um": "საიმედო 3D პრინტერი ქსელური მართვით განათლებისა და ოფისისთვის."
  };

  // English strings that are not written in the HTML.
  var EN_EXTRA = {
    "form.err": "Enter your name, a valid email and a message.",
    "shop.d.w27": "Dual extrusion 3D printer with a 420 × 300 × 400 mm build volume.",
    "shop.d.w50": "Dual extrusion 3D printer with a 420 × 500 × 400 mm build volume.",
    "shop.d.bundle": "Printer with Smart Cabinet for material storage and handling.",
    "shop.d.d25": "Desktop 3D printer with independent dual extrusion.",
    "shop.d.scan": "Desktop 3D scanner for accurate digital models.",
    "shop.d.um": "Reliable networked 3D printer for education and office."
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var EN = {};
  nodes.forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (!(k in EN) && el.innerHTML.trim()) EN[k] = el.innerHTML;
  });
  Object.keys(EN_EXTRA).forEach(function (k) { if (!(k in EN)) EN[k] = EN_EXTRA[k]; });

  var lang = "ka";
  try { lang = localStorage.getItem("dk-lang") || "ka"; } catch (e) {}

  function t(k) { return (lang === "ka" ? KA[k] : EN[k]) || EN[k] || ""; }

  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    nodes.forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === l);
    });
    try { localStorage.setItem("dk-lang", l); } catch (e) {}
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });
  apply(lang);

  // Mobile menu
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  // Shop "request a quote" buttons prefill the contact form
  document.querySelectorAll("[data-quote]").forEach(function (b) {
    b.addEventListener("click", function () {
      try { sessionStorage.setItem("dk-quote", b.getAttribute("data-quote")); } catch (e) {}
    });
  });

  // Contact form: opens the visitor's email app with the message filled in.
  // Later this can post to a form service (e.g. Formspree) instead.
  var form = document.getElementById("quoteForm");
  if (form) {
    try {
      var p = sessionStorage.getItem("dk-quote");
      if (p) { form.message.value = (lang === "ka" ? "ფასის მოთხოვნა: " : "Quote request: ") + p + "\n\n"; sessionStorage.removeItem("dk-quote"); }
    } catch (e) {}
    var err = document.getElementById("formError");
    form.addEventListener("input", function () { err.textContent = ""; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim());
      if (!f.name.value.trim() || !okEmail || !f.message.value.trim()) { err.textContent = t("form.err"); return; }
      var body = "Name: " + f.name.value + "\nCompany: " + f.company.value + "\nEmail: " + f.email.value + "\nPhone: " + f.phone.value + "\n\n" + f.message.value;
      window.location.href = "mailto:sales@digikern.com?subject=" + encodeURIComponent("[Website] " + f.topic.value) + "&body=" + encodeURIComponent(body);
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
