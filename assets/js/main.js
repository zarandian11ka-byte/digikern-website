(function () {
  "use strict";

  // Georgian translations. English text lives in the HTML itself.
  var KA = {
    "nav.solutions": "გადაწყვეტილებები",
    "nav.products": "პროდუქცია",
    "nav.shop": "მაღაზია",
    "nav.about": "ჩვენ შესახებ",
    "nav.contact": "კონტაქტი",
    "cta.quote": "ფასის მოთხოვნა",
    "hero.eyebrow": "IPC2U-ის ოფიციალური პარტნიორი საქართველოში",
    "hero.title": "სამრეწველო კომპიუტერები, ავტომატიზაცია და IoT საქართველოში",
    "hero.text": "ვარჩევთ და ვაწვდით 24/7 რეჟიმის სამრეწველო კომპიუტერებს, ქსელურ მოწყობილობებს, მართვის კონტროლერებსა (PLC) და IoT სისტემებს ენერგეტიკის, ტრანსპორტის, ნავთობისა და გაზის და წარმოებისთვის.",
    "hero.btn2": "ჩვენი გადაწყვეტილებები",
    "hero.stat1": "ოფიციალური ბრენდი",
    "hero.stat2": "დარგობრივი მიმართულება",
    "hero.stat3": "შერჩევიდან სერვისამდე",
    "ind.eyebrow": "დარგები",
    "ind.title": "გადაწყვეტილებები თქვენი დარგისთვის",
    "ind.text": "ვაპროექტებთ და ვაწვდით საიმედო სამრეწველო აპარატურასა და ავტომატიზაციის სისტემებს რთული გარემოსთვის.",
    "ind.energy": "ენერგეტიკა",
    "ind.energy.d": "ქვესადგურების ავტომატიზაცია, ენერგომონიტორინგი და დისპეტჩერული კავშირი.",
    "ind.oil": "ნავთობი და გაზი",
    "ind.oil.d": "დაცული კომპიუტერები და მილსადენებისა და საწარმოების დისტანციური მონიტორინგი.",
    "ind.transport": "ტრანსპორტი",
    "ind.transport.d": "ბორტკომპიუტერები და ქსელური სისტემები რკინიგზის, გზებისა და ლოჯისტიკისთვის.",
    "ind.city": "ჭკვიანი ქალაქი",
    "ind.city.d": "IoT სენსორები, ვიდეოსისტემები და ქალაქის დაკავშირებული ინფრასტრუქტურა.",
    "ind.machine": "დანადგარების მართვა",
    "ind.machine.d": "მართვის კონტროლერები (PLC), ოპერატორის პანელები (HMI) და საწარმოო ხაზების მართვის სისტემები.",
    "ind.iot": "IoT და ინდუსტრია 4.0",
    "ind.iot.d": "გარე ქსელური კარიბჭეები (Edge Gateway) და მონაცემთა შეგროვება სენსორებიდან ღრუბლამდე.",
    "ind.medical": "მედიცინა",
    "ind.medical.d": "სერტიფიცირებული სამედიცინო კომპიუტერები და სენსორული პანელური კომპიუტერები.",
    "ind.video": "გამოსახულებისა და ვიდეოს დამუშავება",
    "ind.video.d": "ხელოვნური ინტელექტისა და მანქანური ხედვის სისტემები ხარისხის კონტროლისა და უსაფრთხოებისთვის.",
    "uc.eyebrow": "საპროექტო სცენარები",
    "uc.title": "როგორ მუშაობს პრაქტიკაში",
    "uc.text": "ტიპური ამოცანები, რომლებსაც ვწყვეტთ — მოთხოვნიდან მომუშავე სისტემამდე.",
    "uc.label": "საპროექტო სცენარი",
    "uc.task": "ამოცანა",
    "uc.solution": "გადაწყვეტა",
    "uc.result": "შედეგი",
    "uc.1.sector": "ენერგეტიკა",
    "uc.1.title": "ქვესადგურისა და ენერგოობიექტის დისტანციური მონიტორინგი",
    "uc.1.task": "სტაბილური მონაცემთა შეგროვება და კავშირი რთულ ტემპერატურულ და ელექტრომაგნიტურ გარემოში.",
    "uc.1.solution": "უქულერო (Fanless) სამრეწველო კომპიუტერი და სამრეწველო Ethernet/Serial კარიბჭეები.",
    "uc.1.result": "უწყვეტი 24/7 მუშაობა მოძრავი ნაწილების გარეშე და დისტანციური დიაგნოსტიკა.",
    "uc.2.sector": "დანადგარების მართვა / ინდუსტრია 4.0",
    "uc.2.title": "საწარმოო ხაზის კონტროლი და მონაცემთა შეგროვება",
    "uc.2.task": "დანადგარების მართვის ვიზუალიზაცია და სენსორების მონაცემების გაერთიანება ცენტრალურ სისტემაში.",
    "uc.2.solution": "სამრეწველო პანელური კომპიუტერი (HMI), I/O მოდულები და გარე ქსელური კარიბჭე (Edge Gateway).",
    "uc.2.result": "ოპერატორის სწრაფი რეაგირება შეფერხებებზე და პროცესების გამჭვირვალე აღრიცხვა.",
    "uc.3.sector": "ტრანსპორტი / დაცული აპარატურა",
    "uc.3.title": "სატრანსპორტო და საველე ტელემეტრია",
    "uc.3.task": "მონაცემთა დამუშავება და კავშირი ვიბრაციის, მტვრისა და ცვალებადი ამინდის პირობებში.",
    "uc.3.solution": "დაცული ბორტკომპიუტერი ან სამრეწველო როუტერი და დაცული საველე ტერმინალი.",
    "uc.3.result": "საიმედო კომუნიკაცია მოძრაობაში და მონაცემთა დაკარგვის რისკის შემცირება.",
    "prod.eyebrow": "პროდუქცია",
    "prod.title": "სამრეწველო აპარატურა წამყვანი ბრენდებისგან",
    "prod.text": "IPC2U-თან პარტნიორობით ვაწვდით სამრეწველო კომპიუტერებისა და ავტომატიზაციის აპარატურის სრულ ასორტიმენტს.",
    "prod.catalog": "კატალოგი",
    "prod.ipc": "სამრეწველო კომპიუტერები",
    "prod.ipc.d": "უქულერო (Fanless), Box და Rackmount კომპიუტერები 24/7 მუშაობისთვის.",
    "prod.ipc.fit": "შევარჩევთ ტემპერატურის, პორტებისა და მონტაჟის მიხედვით.",
    "prod.panel": "სენსორული პანელური კომპიუტერები და ეკრანები",
    "prod.panel.d": "სენსორული პანელური კომპიუტერები და ოპერატორის პანელები (HMI) დანადგარებისა და კიოსკებისთვის.",
    "prod.panel.fit": "შევარჩევთ ზომის, დაცვის კლასის (IP) და სენსორის ტიპის მიხედვით.",
    "prod.comm": "სამრეწველო კავშირი",
    "prod.comm.d": "Ethernet კომუტატორები, სერიული სერვერები, როუტერები და კარიბჭეები.",
    "prod.comm.fit": "შევარჩევთ პროტოკოლების, პორტებისა და გარემო პირობების მიხედვით.",
    "prod.auto": "ინდუსტრიული ავტომატიზაცია",
    "prod.auto.d": "მართვის კონტროლერები (PLC), I/O მოდულები და მონაცემთა შეგროვება.",
    "prod.auto.fit": "შევარჩევთ სიგნალის ტიპის, არხების რაოდენობისა და პროტოკოლის მიხედვით.",
    "prod.emb": "ჩაშენებული სისტემები",
    "prod.emb.d": "კომპაქტური ჩაშენებული და გარე (Edge) კომპიუტერები.",
    "prod.emb.fit": "შევარჩევთ პროცესორის, ზომისა და კვების მიხედვით.",
    "prod.board": "ჩაშენებული დაფები",
    "prod.board.d": "ერთდაფიანი კომპიუტერები და სამრეწველო დედადაფები.",
    "prod.board.fit": "შევარჩევთ ფორმ-ფაქტორის, პროცესორისა და სასიცოცხლო ციკლის მიხედვით.",
    "prod.rugged": "დაცული მობილური კომპიუტერები",
    "prod.rugged.d": "დაცული ლეპტოპები და პლანშეტები საველე სამუშაოებისთვის.",
    "prod.rugged.fit": "შევარჩევთ დაცვის კლასის (IP), ეკრანისა და კავშირის მიხედვით.",
    "prod.comp": "სამრეწველო კომპონენტები",
    "prod.comp.d": "სამრეწველო ფლეშ-მეხსიერება, მეხსიერება და პერიფერია.",
    "prod.comp.fit": "შევარჩევთ მოცულობის, ტემპერატურული დიაპაზონისა და გამძლეობის მიხედვით.",
    "prod.server": "სერვერები და დიდი მონაცემები",
    "prod.server.d": "Supermicro სერვერები და შენახვის სისტემები მონაცემთა ცენტრებისთვის.",
    "prod.server.fit": "შევარჩევთ დატვირთვის, მეხსიერებისა და შენახვის მოცულობის მიხედვით.",
    "help.text": "ვერ არჩევთ ზუსტ მოდელს? გამოგვიგზავნეთ ტექნიკური მოთხოვნა — შევარჩევთ თავსებად კონფიგურაციას და მოგაწვდით ფასს.",
    "help.btn": "შერჩევის მოთხოვნა",
    "srv.eyebrow": "სერვისები",
    "srv.title": "იდეიდან მომუშავე სისტემამდე",
    "srv.1": "კონსულტაცია",
    "srv.1.d": "ვაანალიზებთ თქვენს ამოცანას და გირჩევთ შესაფერის აპარატურასა და არქიტექტურას.",
    "srv.2": "ინდივიდუალური გადაწყვეტილებები",
    "srv.2.d": "თქვენს პროცესსა და გარემოზე მორგებული ავტომატიზაციის სისტემები.",
    "srv.3": "პროექტის მართვა",
    "srv.3.d": "მიწოდება, ინტეგრაცია და ექსპლუატაციაში გაშვება ერთი პასუხისმგებელი პარტნიორით.",
    "srv.4": "გრძელვადიანი მხარდაჭერა",
    "srv.4.d": "გარანტია, სათადარიგო ნაწილები და სერვისი პროექტის მთელი სიცოცხლის განმავლობაში.",
    "about.eyebrow": "Digikern-ის შესახებ",
    "about.title": "თქვენი პარტნიორი სამრეწველო ტექნოლოგიებში საქართველოში",
    "about.text": "შპს Digikern მდებარეობს თბილისში და არის IPC2U-ის — სამრეწველო კომპიუტერების ერთ-ერთი წამყვანი ევროპული მომწოდებლის — ოფიციალური პარტნიორი. ვთანამშრომლობთ სახელმწიფო უწყებებთან, ტრანსპორტის, ენერგეტიკის, საინჟინრო და სამედიცინო კომპანიებთან, ასევე სისტემურ ინტეგრატორებთან და საწარმოო ინჟინრებთან.",
    "about.l1": "11-ზე მეტი გლობალური ბრენდის ოფიციალური პარტნიორი.",
    "about.l2": "ადგილობრივი გუნდი, ადგილობრივი მხარდაჭერა, სწრაფი რეაგირება.",
    "about.l3": "ევროპული ხარისხის სტანდარტები და სერტიფიცირებული პროდუქცია.",
    "part.eyebrow": "პარტნიორები",
    "part.title": "ოფიციალური პარტნიორები და სერტიფიცირებული ბრენდები",
    "part.ipc": "IPC2U პარტნიორი →",
    "cta.title": "გაქვთ პროექტი?",
    "cta.text": "მოგვიყევით თქვენი ამოცანის შესახებ — შემოგთავაზებთ სწორ გადაწყვეტილებას და გამოგიგზავნით ფასს.",
    "contact.eyebrow": "კონტაქტი",
    "contact.title": "მოდით, ვისაუბროთ თქვენს პროექტზე",
    "contact.text": "დაგვირეკეთ, მოგვწერეთ ან შეავსეთ ფორმა.",
    "contact.phone": "ტელეფონი",
    "contact.email": "ელფოსტა",
    "contact.address": "მისამართი",
    "contact.addr": "თორნიკე ერისთავის ქ., თბილისი, საქართველო",
    "form.namecomp": "სახელი და კომპანია",
    "form.namecomp.ph": "გიორგი ბერიძე, შპს კომპანია",
    "form.contact": "ელფოსტა ან ტელეფონი",
    "form.contact.ph": "name@company.ge ან +995 5XX XXX XXX",
    "form.topic": "მოთხოვნის ტიპი",
    "form.t1": "ფასის მოთხოვნა",
    "form.t2": "ტექნიკური კონსულტაცია",
    "form.t4": "სხვა",
    "form.msg": "ამოცანა / მოწყობილობა",
    "form.msg.ph": "მიუთითეთ სასურველი მოწყობილობა ან ამოცანა (მაგ., Fanless PC, 2x Ethernet, სავარაუდო რაოდენობა)",
    "form.send": "მოთხოვნის გაგზავნა",
    "form.note": "ვპასუხობთ 1 სამუშაო დღის განმავლობაში",
    "form.err": "შეავსეთ სახელი, ელფოსტა ან ტელეფონი და ამოცანის აღწერა.",
    "form.category": "კატეგორია",
    "footer.text": "ინდუსტრიული ავტომატიზაციისა და IoT გადაწყვეტილებები საქართველოში. IPC2U-ის ოფიციალური პარტნიორი.",
    "footer.company": "კომპანია",
    "footer.offer": "შეთავაზება",
    "footer.city": "თბილისი, საქართველო",
    "footer.top": "ზემოთ ↑",
    "shop.eyebrow": "მაღაზია",
    "shop.title": "3D პრინტერები და 3D სკანერები",
    "shop.text": "პროფესიონალური ადიტიური წარმოების აპარატურა. ფასისა და ხელმისაწვდომობისთვის გამოგვიგზავნეთ მოთხოვნა.",
    "shop.d.w27": "ორმაგი ექსტრუზიის 3D პრინტერი, 420 × 300 × 400 მმ საბეჭდი არე.",
    "shop.d.w50": "ორმაგი ექსტრუზიის 3D პრინტერი, 420 × 500 × 400 მმ საბეჭდი არე.",
    "shop.d.bundle": "პრინტერი Smart Cabinet-ით მასალების შესანახად და მართვისთვის.",
    "shop.d.d25": "ორმაგი დამოუკიდებელი ექსტრუზიის სამაგიდო 3D პრინტერი.",
    "shop.d.scan": "სამაგიდო 3D სკანერი ზუსტი ციფრული მოდელებისთვის.",
    "shop.d.um": "საიმედო 3D პრინტერი ქსელური მართვით განათლებისა და ოფისისთვის."
  };

  // English strings that are not written in the HTML.
  var EN_EXTRA = {
    "form.err": "Enter your name, an email or phone number, and a description of your task.",
    "form.category": "Category",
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
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (!(k in EN)) EN[k] = el.getAttribute("placeholder");
      var v = t(k);
      if (v) el.setAttribute("placeholder", v);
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

  // Product cards and the help banner prefill the contact form on the same page
  function prefill(topic, text) {
    var f = document.getElementById("quoteForm");
    if (!f) return;
    if (topic) f.topic.value = topic;
    if (text && !f.message.value.trim()) f.message.value = text;
  }
  document.querySelectorAll("[data-cat]").forEach(function (b) {
    b.addEventListener("click", function () {
      prefill("quote", t("form.category") + ": " + t(b.getAttribute("data-cat")) + "\n");
    });
  });
  document.querySelectorAll("[data-topic]").forEach(function (b) {
    b.addEventListener("click", function () { prefill(b.getAttribute("data-topic")); });
  });

  // Contact form: opens the visitor's email app with the message filled in.
  // Later this can post to a form service (e.g. Formspree) instead.
  var form = document.getElementById("quoteForm");
  if (form) {
    try {
      var p = sessionStorage.getItem("dk-quote");
      if (p) { prefill("quote", t("cta.quote") + ": " + p + "\n"); sessionStorage.removeItem("dk-quote"); }
    } catch (e) {}
    var err = document.getElementById("formError");
    form.addEventListener("input", function () { err.textContent = ""; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var c = f.contact.value.trim();
      var okContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || c.replace(/[^0-9]/g, "").length >= 7;
      if (!f.name.value.trim() || !okContact || !f.message.value.trim()) { err.textContent = t("form.err"); return; }
      var topic = f.topic.options[f.topic.selectedIndex].text;
      var body = "Name / company: " + f.name.value + "\nContact: " + c + "\nRequest type: " + topic + "\n\n" + f.message.value;
      window.location.href = "mailto:sales@digikern.com?subject=" + encodeURIComponent("[Website] " + topic) + "&body=" + encodeURIComponent(body);
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
