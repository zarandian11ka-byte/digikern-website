(function () {
  "use strict";

  // Texts in both languages. The HTML itself is written in Georgian (default);
  // edit a text here AND, for Georgian, in the HTML so they stay identical.
  var I18N = {
    ka: {
      "cert.eyebrow": "სერტიფიკატები",
      "cert.title": "ოფიციალური პარტნიორობის სერტიფიკატები",
      "cert.text": "Digikern-ის ავტორიზაცია მწარმოებლებისგან. დააჭირეთ სერტიფიკატს სრული დოკუმენტის სანახავად.",
      "cert.view": "ნახვა (PDF) ↗",
      "cert.viewimg": "ნახვა ↗",
      "hero.imgalt": "თბილისი",
      "hero.flag": "საქართველოს დროშა",
      "nav.news": "სიახლეები",
      "news.back": "← ყველა სიახლე",
      "news.cta": "გაინტერესებთ ეს გადაწყვეტა? დაგვიკავშირდით და შევარჩევთ თქვენთვის შესაფერის აპარატურას.",
      "news.eyebrow": "სიახლეები",
      "news.title": "Digikern-ის სიახლეები",
      "news.text": "პროექტები, ახალი პროდუქცია და სასარგებლო რჩევები სამრეწველო ტექნოლოგიებზე.",
      "news.all": "ყველა",
      "news.read": "წაიკითხეთ →",
      "news.empty": "სიახლეები მალე დაემატება.",
      "feed.eyebrow": "სიახლეები",
      "feed.title": "სიახლეები და სტატიები",
      "feed.own": "Digikern-ის სიახლეები",
      "feed.allown": "ყველა სიახლე →",
      "feed.ipcnews": "IPC2U — სიახლეები",
      "feed.ipcarticles": "IPC2U — სტატიები და მიმოხილვები",
      "feed.allipc": "ყველა ipc2u.com-ზე ↗",
      "feed.note": "IPC2U-ის მასალები ორიგინალ ენაზეა (ინგლისურად) და ავტომატურად ახლდება ყოველდღე.",
      "tag.Knowledge Base": "ცოდნის ბაზა",
      "tag.Product Reviews": "პროდუქტის მიმოხილვა",
      "meta.news.title": "სიახლეები | Digikern",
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
      "ind.iot.d": "გარე ქსელური კარიბჭეები და მონაცემთა შეგროვება სენსორებიდან ღრუბლამდე.",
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
      "uc.1.solution": "უქულერო სამრეწველო კომპიუტერი და სამრეწველო ეთერნეტისა და სერიული კავშირის კარიბჭეები.",
      "uc.1.result": "უწყვეტი 24/7 მუშაობა მოძრავი ნაწილების გარეშე და დისტანციური დიაგნოსტიკა.",
      "uc.2.sector": "დანადგარების მართვა / ინდუსტრია 4.0",
      "uc.2.title": "საწარმოო ხაზის კონტროლი და მონაცემთა შეგროვება",
      "uc.2.task": "დანადგარების მართვის ვიზუალიზაცია და სენსორების მონაცემების გაერთიანება ცენტრალურ სისტემაში.",
      "uc.2.solution": "სამრეწველო პანელური კომპიუტერი (HMI), შეტანა-გამოტანის მოდულები და გარე ქსელური კარიბჭე.",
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
      "prod.ipc.d": "უქულერო, ბლოკური და კარადაში სამონტაჟო კომპიუტერები 24/7 მუშაობისთვის.",
      "prod.ipc.fit": "შევარჩევთ ტემპერატურის, პორტებისა და მონტაჟის მიხედვით.",
      "prod.panel": "სენსორული პანელური კომპიუტერები და ეკრანები",
      "prod.panel.d": "სენსორული პანელური კომპიუტერები და ოპერატორის პანელები (HMI) დანადგარებისა და კიოსკებისთვის.",
      "prod.panel.fit": "შევარჩევთ ზომის, დაცვის კლასის (IP) და სენსორის ტიპის მიხედვით.",
      "prod.comm": "სამრეწველო კავშირი",
      "prod.comm.d": "ეთერნეტ-კომუტატორები, სერიული სერვერები, როუტერები და კარიბჭეები.",
      "prod.comm.fit": "შევარჩევთ პროტოკოლების, პორტებისა და გარემო პირობების მიხედვით.",
      "prod.auto": "ინდუსტრიული ავტომატიზაცია",
      "prod.auto.d": "მართვის კონტროლერები (PLC), შეტანა-გამოტანის მოდულები და მონაცემთა შეგროვება.",
      "prod.auto.fit": "შევარჩევთ სიგნალის ტიპის, არხების რაოდენობისა და პროტოკოლის მიხედვით.",
      "prod.emb": "ჩაშენებული სისტემები",
      "prod.emb.d": "კომპაქტური ჩაშენებული კომპიუტერები და ადგილზე მონაცემთა დამუშავების მოწყობილობები.",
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
      "prod.server.d": "Supermicro-ს სერვერები და მონაცემთა შენახვის სისტემები მონაცემთა ცენტრებისთვის.",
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
      "part.ipc": "IPC2U-ის პარტნიორი →",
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
      "form.namecomp.ph": "გიორგი ბერიძე, შპს „კომპანია“",
      "form.contact": "ელფოსტა ან ტელეფონი",
      "form.contact.ph": "name@company.ge ან +995 5XX XXX XXX",
      "form.topic": "მოთხოვნის ტიპი",
      "form.t1": "ფასის მოთხოვნა",
      "form.t2": "ტექნიკური კონსულტაცია",
      "form.t4": "სხვა",
      "form.msg": "ამოცანა / მოწყობილობა",
      "form.msg.ph": "მიუთითეთ სასურველი მოწყობილობა ან ამოცანა (მაგ., უქულერო კომპიუტერი, 2 ეთერნეტ-პორტი, სავარაუდო რაოდენობა)",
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
      "shop.d.bundle": "პრინტერი ჭკვიანი კარადით მასალების შესანახად და სამართავად.",
      "shop.d.d25": "ორმაგი დამოუკიდებელი ექსტრუზიის სამაგიდო 3D პრინტერი.",
      "shop.d.scan": "სამაგიდო 3D სკანერი ზუსტი ციფრული მოდელებისთვის.",
      "shop.d.um": "საიმედო 3D პრინტერი ქსელური მართვით განათლებისა და ოფისისთვის.",
      "footer.copy": "შპს Digikern",
      "meta.home.title": "Digikern — სამრეწველო კომპიუტერები, ავტომატიზაცია და IoT საქართველოში",
      "meta.home.desc": "Digikern — IPC2U-ის ოფიციალური პარტნიორი საქართველოში: სამრეწველო კომპიუტერები, ქსელური აპარატურა, ავტომატიზაცია და IoT ენერგეტიკის, ტრანსპორტის, ნავთობისა და გაზის, ჭკვიანი ქალაქისა და მედიცინისთვის.",
      "meta.shop.title": "მაღაზია — 3D პრინტერები და სკანერები | Digikern",
      "map.title": "რუკა"
  },
    en: {
      "cert.eyebrow": "Certificates",
      "cert.title": "Official partnership certificates",
      "cert.text": "Digikern's authorizations from manufacturers. Click a certificate to view the full document.",
      "cert.view": "View (PDF) ↗",
      "cert.viewimg": "View ↗",
      "hero.imgalt": "Tbilisi",
      "hero.flag": "Flag of Georgia",
      "nav.news": "News",
      "news.back": "← All news",
      "news.cta": "Interested in this solution? Contact us and we'll select the right hardware for you.",
      "news.eyebrow": "News",
      "news.title": "Digikern news",
      "news.text": "Projects, new products and practical tips on industrial technology.",
      "news.all": "All",
      "news.read": "Read more →",
      "news.empty": "News coming soon.",
      "feed.eyebrow": "News",
      "feed.title": "News and articles",
      "feed.own": "Digikern news",
      "feed.allown": "All news →",
      "feed.ipcnews": "IPC2U — News",
      "feed.ipcarticles": "IPC2U — Articles and reviews",
      "feed.allipc": "All on ipc2u.com ↗",
      "feed.note": "IPC2U materials are in their original language (English) and update automatically every day.",
      "tag.Knowledge Base": "Knowledge Base",
      "tag.Product Reviews": "Product Reviews",
      "meta.news.title": "News | Digikern",
      "nav.solutions": "Solutions",
      "nav.products": "Products",
      "nav.shop": "Shop",
      "nav.about": "About us",
      "nav.contact": "Contact",
      "cta.quote": "Request a quote",
      "hero.eyebrow": "Authorized IPC2U partner in Georgia",
      "hero.title": "Industrial automation and IoT solutions in Georgia",
      "hero.text": "From consulting to commissioning — industrial PCs, networking, control systems and IoT hardware for energy, transport, oil and gas and industry.",
      "hero.btn2": "Our solutions",
      "hero.stat1": "Official brand partners",
      "hero.stat2": "Industries served",
      "hero.stat3": "From selection to support",
      "ind.eyebrow": "Industries",
      "ind.title": "Solutions for your sector",
      "ind.text": "We design and deliver reliable hardware and automation systems for demanding environments.",
      "ind.energy": "Energy",
      "ind.energy.d": "Substation automation, power monitoring and grid communication.",
      "ind.oil": "Oil and gas",
      "ind.oil.d": "Rugged computers and remote monitoring for pipelines and plants.",
      "ind.transport": "Transport",
      "ind.transport.d": "Onboard computing and networking for rail, road and logistics.",
      "ind.city": "Smart city",
      "ind.city.d": "IoT sensors, video systems and connected city infrastructure.",
      "ind.machine": "Machine control",
      "ind.machine.d": "PLC controllers, HMI panels and control systems for production lines.",
      "ind.iot": "IoT and Industry 4.0",
      "ind.iot.d": "Edge gateways and data collection from sensors to the cloud.",
      "ind.medical": "Medical",
      "ind.medical.d": "Certified medical-grade computers and touch panel PCs.",
      "ind.video": "Image and video processing",
      "ind.video.d": "AI and machine vision systems for quality control and security.",
      "uc.eyebrow": "Project scenarios",
      "uc.title": "How it works in practice",
      "uc.text": "Typical tasks we solve — from the requirement to a working system.",
      "uc.label": "Project scenario",
      "uc.1.sector": "Energy",
      "uc.1.title": "Remote monitoring of substations and energy facilities",
      "uc.task": "Task",
      "uc.1.task": "Reliable data collection and communication in harsh temperature and electromagnetic conditions.",
      "uc.solution": "Solution",
      "uc.1.solution": "Fanless industrial PC with industrial Ethernet and serial gateways.",
      "uc.result": "Result",
      "uc.1.result": "Continuous 24/7 operation with no moving parts and remote diagnostics.",
      "uc.2.sector": "Machine control / Industry 4.0",
      "uc.2.title": "Production line control and data collection",
      "uc.2.task": "Visualize machine control and bring sensor data into a central system.",
      "uc.2.solution": "Industrial panel PC (HMI), I/O modules and an edge gateway.",
      "uc.2.result": "Faster operator response to downtime and transparent process records.",
      "uc.3.sector": "Transport / Rugged",
      "uc.3.title": "Transport and field telemetry",
      "uc.3.task": "Process data and stay connected under vibration, dust and changing weather.",
      "uc.3.solution": "Rugged onboard computer or industrial router and a rugged field terminal.",
      "uc.3.result": "Reliable communication on the move and lower risk of data loss.",
      "prod.eyebrow": "Products",
      "prod.title": "Industrial hardware from leading brands",
      "prod.text": "Through our partnership with IPC2U we supply the full range of industrial computing and automation equipment.",
      "prod.ipc": "Industrial PCs",
      "prod.ipc.d": "Fanless, box and rackmount computers for 24/7 operation.",
      "prod.ipc.fit": "Selected by temperature range, ports and mounting.",
      "prod.catalog": "Catalog",
      "prod.panel": "Touch panel PCs and displays",
      "prod.panel.d": "Touch panel computers and HMI for machines and kiosks.",
      "prod.panel.fit": "Selected by size, protection class (IP) and touch type.",
      "prod.comm": "Industrial communication",
      "prod.comm.d": "Ethernet switches, serial servers, routers and gateways.",
      "prod.comm.fit": "Selected by protocols, ports and environmental conditions.",
      "prod.auto": "Industrial automation",
      "prod.auto.d": "PLC controllers, I/O modules and data acquisition.",
      "prod.auto.fit": "Selected by signal type, channel count and protocol.",
      "prod.emb": "Embedded systems",
      "prod.emb.d": "Compact embedded and edge computers.",
      "prod.emb.fit": "Selected by processor, size and power supply.",
      "prod.board": "Embedded boards",
      "prod.board.d": "Single board computers and industrial motherboards.",
      "prod.board.fit": "Selected by form factor, processor and product lifecycle.",
      "prod.rugged": "Rugged mobile computers",
      "prod.rugged.d": "Rugged laptops and tablets for field work.",
      "prod.rugged.fit": "Selected by protection class (IP), display and connectivity.",
      "prod.comp": "Industrial components",
      "prod.comp.d": "Industrial flash, memory and peripherals.",
      "prod.comp.fit": "Selected by capacity, temperature range and endurance.",
      "prod.server": "Servers and big data",
      "prod.server.d": "Supermicro servers and storage for data centers.",
      "prod.server.fit": "Selected by workload, memory and storage capacity.",
      "help.text": "Not sure which model fits? Send us your technical requirements — we'll select a compatible configuration and send you a price.",
      "help.btn": "Request selection help",
      "srv.eyebrow": "Services",
      "srv.title": "From idea to working system",
      "srv.1": "Consulting",
      "srv.1.d": "We analyze your task and recommend the right hardware and architecture.",
      "srv.2": "Custom solutions",
      "srv.2.d": "Tailored automation systems built for your process and environment.",
      "srv.3": "Project management",
      "srv.3.d": "Supply, integration and commissioning with one responsible partner.",
      "srv.4": "Long-term support",
      "srv.4.d": "Warranty, spare parts and service for the full life of your project.",
      "about.eyebrow": "About Digikern",
      "about.title": "Your partner for industrial technology in Georgia",
      "about.text": "Digikern LLC is based in Tbilisi and is an authorized partner of IPC2U, one of Europe's leading suppliers of industrial computers. We work with public agencies, transport, energy, engineering and medical companies, as well as system integrators and production engineers.",
      "about.l1": "Official partner of 11+ global brands.",
      "about.l2": "Local team, local support, fast response.",
      "about.l3": "European quality standards and certified products.",
      "part.eyebrow": "Partners",
      "part.title": "Official partners and certified brands",
      "part.ipc": "IPC2U partner →",
      "cta.title": "Have a project in mind?",
      "cta.text": "Tell us about your task — we'll suggest the right solution and send a quote.",
      "contact.eyebrow": "Contact",
      "contact.title": "Let's talk about your project",
      "contact.text": "Call us, write to us, or fill in the form.",
      "contact.phone": "Phone",
      "contact.email": "Email",
      "contact.address": "Address",
      "contact.addr": "Tornike Eristavi St, Tbilisi, Georgia",
      "form.namecomp": "Name and company",
      "form.contact": "Email or phone",
      "form.topic": "Request type",
      "form.t1": "Request a quote",
      "form.t2": "Technical consultation",
      "form.t4": "Other",
      "form.msg": "Task / device",
      "form.send": "Send inquiry",
      "form.note": "We reply within 1 business day",
      "footer.text": "Industrial automation and IoT solutions in Georgia. Authorized IPC2U partner.",
      "footer.company": "Company",
      "footer.offer": "Offer",
      "footer.city": "Tbilisi, Georgia",
      "footer.top": "Back to top ↑",
      "form.namecomp.ph": "John Smith, Company LLC",
      "form.contact.ph": "name@company.com or +995 5XX XXX XXX",
      "form.msg.ph": "Describe the device or task you need (e.g. fanless PC, 2x Ethernet, approximate quantity)",
      "shop.eyebrow": "Shop",
      "shop.title": "3D printers and 3D scanners",
      "shop.text": "Professional additive manufacturing equipment. Request a quote for price and availability.",
      "shop.d.w27": "Dual extrusion 3D printer with a 420 × 300 × 400 mm build volume.",
      "shop.d.bundle": "Printer with Smart Cabinet for material storage and handling.",
      "shop.d.w50": "Dual extrusion 3D printer with a 420 × 500 × 400 mm build volume.",
      "shop.d.d25": "Desktop 3D printer with independent dual extrusion.",
      "shop.d.scan": "Desktop 3D scanner for accurate digital models.",
      "shop.d.um": "Reliable networked 3D printer for education and office.",
      "form.err": "Enter your name, an email or phone number, and a description of your task.",
      "form.category": "Category",
      "footer.copy": "Digikern LLC",
      "meta.home.title": "Digikern — Industrial Automation and IoT Solutions in Georgia",
      "meta.home.desc": "Digikern is an authorized IPC2U partner in Georgia: industrial PCs, networking, automation and IoT solutions for energy, transport, oil and gas, smart cities and medical.",
      "meta.shop.title": "Shop — 3D printers and scanners | Digikern",
      "map.title": "Map"
  }
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var lang = "ka";
  try { lang = localStorage.getItem("dk-lang") || "ka"; } catch (e) {}
  if (!I18N[lang]) lang = "ka";

  function t(k) { return I18N[lang][k] || I18N.ka[k] || ""; }

  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    nodes.forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v && el.innerHTML !== v) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-ph"));
      if (v) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-alt"));
      if (v) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-aria"));
      if (v) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-title"));
      if (v) el.setAttribute("title", v);
    });
    var page = document.body.getAttribute("data-page") || "home";
    if (t("meta." + page + ".title")) document.title = t("meta." + page + ".title");
    var md = document.querySelector('meta[name="description"]');
    if (md && t("meta." + page + ".desc")) md.setAttribute("content", t("meta." + page + ".desc"));
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === l);
    });
    try { localStorage.setItem("dk-lang", l); } catch (e) {}
    renderDynamic();
  }

  // ---- Dates, news and IPC2U feeds ----
  var MONTHS = {
    ka: ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი", "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  };
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
    if (!m) return "";
    return parseInt(m[3], 10) + " " + MONTHS[lang][parseInt(m[2], 10) - 1] + " " + m[1];
  }
  var feedData = { own: null, ipc: null };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function card(it, external) {
    var a = el("a", "card feed-card");
    a.href = it.url;
    if (external) { a.target = "_blank"; a.rel = "noopener"; }
    var im = el("div", "card__img");
    if (it.image) { var img = el("img"); img.src = it.image; img.alt = ""; img.loading = "lazy"; im.appendChild(img); }
    a.appendChild(im);
    var b = el("div", "card__body");
    var meta = el("div", "news-card__meta");
    meta.appendChild(el("span", null, fmtDate(it.date)));
    var tag = it.topic || (it.tag ? (t("tag." + it.tag) || it.tag) : "");
    if (tag) meta.appendChild(el("span", "badge", tag));
    b.appendChild(meta);
    b.appendChild(el("h3", null, it.title));
    if (it.excerpt) b.appendChild(el("p", null, it.excerpt));
    a.appendChild(b);
    return a;
  }
  function fill(id, items, max, external) {
    var box = document.getElementById(id);
    if (!box || !items || !items.length) return;
    var list = box.querySelector(".feed__list");
    list.innerHTML = "";
    items.slice(0, max).forEach(function (it) { list.appendChild(card(it, external)); });
    box.hidden = false;
  }
  function renderDynamic() {
    document.querySelectorAll("[data-date]").forEach(function (e) {
      var f = fmtDate(e.getAttribute("data-date"));
      if (f) e.textContent = f;
    });
    if (feedData.own) fill("ownNews", feedData.own, 3, false);
    if (feedData.ipc) {
      fill("ipcNews", feedData.ipc.news, 4, true);
      fill("ipcArticles", feedData.ipc.articles, 4, true);
      var note = document.getElementById("ipcNote");
      if (note) note.hidden = false;
    }
  }
  if (document.getElementById("ipcNews")) {
    fetch("news.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.length) { feedData.own = d; renderDynamic(); } }).catch(function () {});
    fetch("data/ipc2u.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d) { feedData.ipc = d; renderDynamic(); } }).catch(function () {});
  }

  // News page topic filter
  var filters = document.getElementById("newsFilters");
  if (filters) {
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("[data-topic-filter]");
      if (!b) return;
      var topic = b.getAttribute("data-topic-filter");
      filters.querySelectorAll(".filter").forEach(function (x) { x.classList.toggle("on", x === b); });
      document.querySelectorAll("#newsList [data-topic]").forEach(function (c) {
        c.hidden = topic && c.getAttribute("data-topic") !== topic;
      });
    });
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
