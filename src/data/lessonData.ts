export type TopicKey = 'temel' | 'aktif_pasif' | 'guvenlik';

export type QuestionType = 'multiple-choice' | 'true-false' | 'classify';

export interface QuizQuestion {
  id: string;
  topic: TopicKey;
  topicLabel: string;
  type: QuestionType;
  typeLabel: string;
  prompt: string;
  scenarioContext?: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface SimulatorAction {
  id: string;
  time: string;
  title: string;
  description: string;
  category: 'aktif' | 'pasif' | 'guvenli';
  categoryLabel: string;
  dataShared: string;
  visibility: string;
  lessonNote: string;
  defaultEnabled: boolean;
}

export interface GoldenRule {
  number: string;
  title: string;
  summary: string;
  example: string;
}

export const TOPIC_LABELS: Record<'all' | TopicKey, string> = {
  all: 'Tüm Konular',
  temel: 'Temel Kavramlar',
  aktif_pasif: 'Aktif ve Pasif İz',
  guvenlik: 'Güvenlik ve Gizlilik',
};

export const SIMULATOR_ACTIONS: SimulatorAction[] = [
  {
    id: 'sim-1',
    time: '08:30',
    title: 'Okul bahçesinden fotoğraf paylaşmak',
    description: 'Sosyal medyada veya sınıf grubunda herkesin görebileceği bir fotoğraf yayımlamak.',
    category: 'aktif',
    categoryLabel: 'Aktif Ayak İzi',
    dataShared: 'Görsel, yüz bilgisi, okul adı ve paylaşım saati',
    visibility: 'Paylaştığın herkes (herkese açıksa tüm internet)',
    lessonNote: 'Bu fotoğrafı kendi isteğinle yüklediğin için aktif dijital ayak izi oluşturur. Başkalarının fotoğrafını paylaşmadan önce mutlaka izin almalısın.',
    defaultEnabled: true,
  },
  {
    id: 'sim-2',
    time: '12:15',
    title: 'Web tarayıcısında arama yapmak',
    description: '"5. sınıf fen bilimleri gezegenler" diye arama motorunda araştırma yapmak.',
    category: 'pasif',
    categoryLabel: 'Pasif Ayak İzi',
    dataShared: 'Arama geçmişi, cihaz türü ve IP adresi',
    visibility: 'Arama motoru ve internet servis sağlayıcısı',
    lessonNote: 'Sen sadece ödev aradığını düşünürsün ama tarayıcı ve web siteleri arka planda hangi konuları aradığını kaydeder. Buna pasif ayak izi denir.',
    defaultEnabled: true,
  },
  {
    id: 'sim-3',
    time: '15:40',
    title: 'Oyun hesabında takma ad kullanmak',
    description: 'Gerçek adını ve soyadını yazmak yerine "MaviKuyruk5" gibi bir takma ad seçmek.',
    category: 'guvenli',
    categoryLabel: 'Güvenli Tercih',
    dataShared: 'Yalnızca takma ad (kişisel kimlik gizli)',
    visibility: 'Diğer oyuncular sadece takma adını görür',
    lessonNote: 'Takma ad kullanmak dijital ayak izini küçültür ve gerçek kimliğini tanımadığın kişilere karşı korur.',
    defaultEnabled: false,
  },
  {
    id: 'sim-4',
    time: '16:20',
    title: 'Videonun altına yorum yazmak',
    description: 'İzlediğin bir eğitim veya oyun videosunun altına düşünceni yazıp göndermek.',
    category: 'aktif',
    categoryLabel: 'Aktif Ayak İzi',
    dataShared: 'Yorum metni, kullanıcı adın ve tarih bilgisi',
    visibility: 'Videoyu izleyen herkes görebilir',
    lessonNote: 'Yorumlar bilerek gönderilen aktif izlerdir. Kibar ve saygılı bir dil kullanmak ileride senin için olumlu bir dijital itibar oluşturur.',
    defaultEnabled: true,
  },
  {
    id: 'sim-5',
    time: '17:05',
    title: 'Bir sitenin çerezlerini (Cookies) kabul etmek',
    description: 'Ziyaret ettiğin alışveriş veya oyun sitesinde çıkan "Tümünü Kabul Et" butonuna basmak.',
    category: 'pasif',
    categoryLabel: 'Pasif Ayak İzi',
    dataShared: 'Tıkladığın sayfalar, sitede kalma süren ve ilgi alanların',
    visibility: 'Web sitesi ve reklam ağları',
    lessonNote: 'Çerezler, sitelerin seni hatırlamasını sağlayan küçük dosyalardır. Arka planda hangi ürünlere baktığını kaydederek pasif iz oluştururlar.',
    defaultEnabled: false,
  },
  {
    id: 'sim-6',
    time: '19:00',
    title: 'Uygulama konum iznini açık bırakmak',
    description: 'Harita kullanmayan bir oyunun bile arka planda konumuna erişmesine izin vermek.',
    category: 'pasif',
    categoryLabel: 'Pasif Ayak İzi',
    dataShared: 'Bulunduğun mahalle, ev veya okul konumu',
    visibility: 'Uygulama geliştiricisi ve bağlı servisler',
    lessonNote: 'İhtiyacı olmayan uygulamalara konum izni vermek, nerede yaşadığını ve hangi saatlerde nerede olduğunu kaydeden büyük bir pasif ayak izi bırakır.',
    defaultEnabled: false,
  },
  {
    id: 'sim-7',
    time: '20:15',
    title: 'Profil gizlilik ayarlarını "Sadece Arkadaşlar" yapmak',
    description: 'Hesap ayarlarından paylaşımlarını yalnızca tanıdığın arkadaşlarının görmesini sağlamak.',
    category: 'guvenli',
    categoryLabel: 'Güvenli Tercih',
    dataShared: 'Paylaşımlar yabancılara kapatılır',
    visibility: 'Yalnızca onayladığın kişiler',
    lessonNote: 'Gizlilik ayarlarını düzenlemek dijital ayak izini tamamen silmese de kontrol altında tutmanı sağlar.',
    defaultEnabled: false,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'temel',
    topicLabel: 'Temel Kavramlar',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    prompt: 'Dijital ayak izi kavramını en doğru şekilde aşağıdakilerden hangisi tanımlar?',
    options: [
      'Bilgisayarımızın klavyesinde oluşan toz ve parmak izleridir.',
      'İnternette gezinirken, paylaşım yaparken veya mesajlaşırken geride bıraktığımız tüm veri ve izlerdir.',
      'Sadece sosyal medya hesabı olan yetişkinlerin bıraktığı fotoğraflardır.',
      'Bilgisayarı kapattığımızda tamamen silinen geçici dosyaların adıdır.',
    ],
    correctIndex: 1,
    hint: 'Kumsalda yürürken bıraktığın ayak izlerini internetteki hareketlerinle karşılaştırarak düşün.',
    explanation: 'Dijital ayak izi; internette arama yaptığımızda, video izlediğimizde, yorum yazdığımızda veya bir siteye girdiğimizde geride bıraktığımız tüm dijital izlerin toplamıdır.',
  },
  {
    id: 'q2',
    topic: 'temel',
    topicLabel: 'Temel Kavramlar',
    type: 'true-false',
    typeLabel: 'Doğru / Yanlış',
    prompt: 'İnternette paylaştığımız bir fotoğrafı daha sonra kendi hesabımızdan silersek, o fotoğrafın internetteki tüm kopyaları her yerden kesin olarak yok olur.',
    options: ['Doğru', 'Yanlış'],
    correctIndex: 1,
    hint: 'Sen silmeden önce başka biri ekran görüntüsü almış veya fotoğrafı kaydetmiş olabilir mi?',
    explanation: 'Yanlıştır. Bir içeriği internette paylaştığımızda başkaları onu kaydedebilir, ekran görüntüsü alabilir veya yeniden paylaşabilir. Bu yüzden paylaşmadan önce mutlaka düşünmeliyiz.',
  },
  {
    id: 'q3',
    topic: 'aktif_pasif',
    topicLabel: 'Aktif ve Pasif İz',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    prompt: 'Aşağıdaki davranışlardan hangisi "Aktif Dijital Ayak İzi"ne örnektir?',
    options: [
      'Bir web sitesinin arka planda IP adresimizi kaydetmesi',
      'İzlediğimiz bir eğitim videosunun altına kendi isteğimizle yorum yazmamız',
      'Ziyaret ettiğimiz sitelerin çerezler aracılığıyla bizi tanıması',
      'Telefonumuzun arka planda konum verimizi kaydetmesi',
    ],
    correctIndex: 1,
    hint: 'Aktif ayak izi, kullanıcının bilerek ve isteyerek yaptığı paylaşımlardır.',
    explanation: 'Yorum yazmak, fotoğraf paylaşmak veya form doldurmak gibi bilerek yaptığımız eylemler "Aktif Dijital Ayak İzi" oluşturur.',
  },
  {
    id: 'q4',
    topic: 'aktif_pasif',
    topicLabel: 'Aktif ve Pasif İz',
    type: 'classify',
    typeLabel: 'Sınıflandırma',
    scenarioContext: 'Efe, sevdiği bir belgesel kanalının web sitesine girdi. Site, Efe fark etmeden hangi sayfada kaç dakika kaldığını ve hangi cihazı kullandığını kaydetti.',
    prompt: 'Efe\'nin bu durumda bıraktığı iz hangi tür dijital ayak izidir?',
    options: ['Aktif Dijital Ayak İzi', 'Pasif Dijital Ayak İzi'],
    correctIndex: 1,
    hint: 'Efe bu bilgilerin kaydedilmesi için bir paylaş butonuna bastı mı, yoksa arka planda mı toplandı?',
    explanation: 'Efe herhangi bir bilgiyi kendi eliyle paylaşmadığı, sistem arka planda otomatik topladığı için bu bir Pasif Dijital Ayak İzi örneğidir.',
  },
  {
    id: 'q5',
    topic: 'aktif_pasif',
    topicLabel: 'Aktif ve Pasif İz',
    type: 'classify',
    typeLabel: 'Sınıflandırma',
    scenarioContext: 'Zeynep, okulun düzenlediği resim yarışmasında yaptığı çalışmanın fotoğrafını okul bloğunda kendi adıyla yayımladı.',
    prompt: 'Zeynep\'in bu davranışı hangi tür dijital ayak izi oluşturur?',
    options: ['Aktif Dijital Ayak İzi', 'Pasif Dijital Ayak İzi'],
    correctIndex: 0,
    hint: 'Zeynep bu fotoğrafı bilerek ve isteyerek mi yükledi?',
    explanation: 'Zeynep fotoğrafı bilerek ve isteyerek yayımladığı için bu durum Aktif Dijital Ayak İzi oluşturur.',
  },
  {
    id: 'q6',
    topic: 'guvenlik',
    topicLabel: 'Güvenlik ve Gizlilik',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    scenarioContext: 'Mert, çevrimiçi bir oyuna kayıt olurken ekranında "Kullanıcı Adı" kutucuğu çıktı.',
    prompt: 'Mert dijital ayak izini korumak için kullanıcı adı olarak hangisini seçmelidir?',
    options: [
      'MertKaya_Ankara_2015',
      'MertKaya5B_AtaturkOO',
      'HizliAtmaca42',
      'Mert_0532_Kaya',
    ],
    correctIndex: 2,
    hint: 'Gerçek adını, okulunu, doğum yılını veya telefon numaranı içermeyen bir takma ad bulmalısın.',
    explanation: '"HizliAtmaca42" gerçek kimliği, şehri, okulu veya doğum yılı hakkında bilgi vermeyen güvenli bir takma addır.',
  },
  {
    id: 'q7',
    topic: 'guvenlik',
    topicLabel: 'Güvenlik ve Gizlilik',
    type: 'true-false',
    typeLabel: 'Doğru / Yanlış',
    prompt: 'Arkadaşımızla çekildiğimiz komik bir fotoğrafı onun iznini almadan internette paylaşmamız sadece bizim dijital ayak izimizi etkiler.',
    options: ['Doğru', 'Yanlış'],
    correctIndex: 1,
    hint: 'Fotoğrafta arkadaşının yüzü de görünüyorsa onun hakkında da veri paylaşılmış olur mu?',
    explanation: 'Yanlıştır. Başka birinin fotoğrafını izinsiz paylaştığımızda hem onun dijital ayak izini büyütürüz hem de gizlilik hakkına saygısızlık etmiş oluruz.',
  },
  {
    id: 'q8',
    topic: 'temel',
    topicLabel: 'Temel Kavramlar',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    prompt: 'İnternette bıraktığımız dijital ayak izleri gelecekte neden önemli olabilir?',
    options: [
      'İnternet hızımızı yavaşlattığı için',
      'Başkalarının hakkımızda nasıl bir izlenim edineceğini (dijital itibarımızı) etkilediği için',
      'Bilgisayarın ekran parlaklığını azalttığı için',
      'Sadece oyun puanlarımızı sildiği için',
    ],
    correctIndex: 1,
    hint: 'Yıllar sonra okulun, öğretmenlerin veya bir kulüp seni araştırdığında karşılarına ne çıkmasını istersin?',
    explanation: 'Dijital ayak izimiz internetteki kimliğimizi ve itibarımızı oluşturur. Yıllar sonra bile paylaşımlarımız ve yorumlarımız görülebilir.',
  },
  {
    id: 'q9',
    topic: 'aktif_pasif',
    topicLabel: 'Aktif ve Pasif İz',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    scenarioContext: 'Bir e-ticaret sitesinde bisiklet kasklarına baktın. Ertesi gün başka bir sitede sürekli kask reklamları görmeye başladın.',
    prompt: 'Bunun temel nedeni aşağıdakilerden hangisidir?',
    options: [
      'Bilgisayarının kamerasından seni izlemeleri',
      'Web sitelerinin çerezler (cookies) ile pasif dijital ayak izini takip etmesi',
      'Öğretmeninin tarayıcı ayarlarını değiştirmesi',
      'Modem kablosunun yer değiştirmesi',
    ],
    correctIndex: 1,
    hint: 'Ziyaret ettiğin sitelerin tarayıcına bıraktığı küçük hatırlama dosyalarını düşün.',
    explanation: 'Web siteleri çerezler (cookies) sayesinde hangi sayfalara baktığını kaydeder. Bu pasif ayak izi verisi ilgi alanına göre reklam gösterilmesini sağlar.',
  },
  {
    id: 'q10',
    topic: 'guvenlik',
    topicLabel: 'Güvenlik ve Gizlilik',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    scenarioContext: 'Yeni indirdiğin bir el feneri veya hesap makinesi uygulaması senden "Konum", "Rehber" ve "Fotoğraflar" izni istiyor.',
    prompt: 'Bu durumda en doğru ve güvenli davranış hangisidir?',
    options: [
      'Hemen tüm izinleri kabul edip uygulamayı kullanmak',
      'Uygulamanın işiyle ilgisi olmayan gereksiz izinleri reddetmek veya uygulamayı silmek',
      'İzinleri sadece gece saatlerinde açmak',
      'Arkadaşının telefonundan giriş yapmak',
    ],
    correctIndex: 1,
    hint: 'Bir hesap makinesinin senin nerede yaşadığına veya rehberindeki kişilere ihtiyacı var mı?',
    explanation: 'Göreviyle ilgisi olmayan izinler isteyen uygulamalar gereksiz yere kişisel veri ve pasif ayak izi toplar. Bu izinleri kesinlikle vermemeliyiz.',
  },
  {
    id: 'q11',
    topic: 'temel',
    topicLabel: 'Temel Kavramlar',
    type: 'true-false',
    typeLabel: 'Doğru / Yanlış',
    prompt: 'Hiç paylaşım yapmadan sadece internet sitelerinde dolaşan bir kişi bile dijital ayak izi bırakır.',
    options: ['Doğru', 'Yanlış'],
    correctIndex: 0,
    hint: 'Pasif dijital ayak izi paylaşım yapmasak da oluşur mu?',
    explanation: 'Doğrudur. Hiçbir fotoğraf veya yorum paylaşmasak bile ziyaret ettiğimiz siteler, arama geçmişimiz ve IP adresimiz pasif dijital ayak izi oluşturur.',
  },
  {
    id: 'q12',
    topic: 'guvenlik',
    topicLabel: 'Güvenlik ve Gizlilik',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    prompt: 'Aşağıdakilerden hangisi olumlu ve güvenli bir dijital ayak izi bırakma yoludur?',
    options: [
      'Herkese açık profillerde ev adresini paylaşmak',
      'Tartışma yaşadığı kişilere kaba yorumlar yazmak',
      'Ürettiği faydalı projeleri paylaşmak ve başkalarına saygılı yorumlar yazmak',
      'Şifresini "123456" yapmak',
    ],
    correctIndex: 2,
    hint: 'Dijital ayak izini sadece küçültmek değil, olumlu içeriklerle güzel göstermek de mümkündür.',
    explanation: 'Yaptığımız güzel projeleri, doğru bilgileri ve nazik yorumları paylaşmak dijital dünyada olumlu bir iz bırakmamızı sağlar.',
  },
  {
    id: 'q13',
    topic: 'aktif_pasif',
    topicLabel: 'Aktif ve Pasif İz',
    type: 'classify',
    typeLabel: 'Sınıflandırma',
    scenarioContext: 'Elif, bir okul etkinliği için açılan çevrimiçi kayıt formuna adını, sınıfını ve katılacağı atölyeyi yazıp "Gönder" düğmesine tıkladı.',
    prompt: 'Elif\'in bu işlemi hangi tür dijital ayak izi oluşturur?',
    options: ['Aktif Dijital Ayak İzi', 'Pasif Dijital Ayak İzi'],
    correctIndex: 0,
    hint: 'Elif bilgileri kendi eliyle yazıp gönderme butonuna bastı.',
    explanation: 'Çevrimiçi formları kendi isteğimizle doldurup gönderdiğimizde aktif dijital ayak izi bırakmış oluruz.',
  },
  {
    id: 'q14',
    topic: 'guvenlik',
    topicLabel: 'Güvenlik ve Gizlilik',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    scenarioContext: 'Kerem, kendi adıyla arama motorunda arama yaptığında eski bir forum sitesinde paylaştığı yanlış bir bilgiyi gördü.',
    prompt: 'Kerem dijital ayak izini yönetmek için öncelikle ne yapmalıdır?',
    options: [
      'Bilgisayarının monitörünü değiştirmelidir',
      'Bir büyüğünden veya öğretmeninden destek alarak o siteye girip paylaşımı düzenlemeli ya da silmelidir',
      'Aynı bilgiyi üç farklı sitede daha paylaşmalıdır',
      'İnternet kablosunu çıkarmalıdır',
    ],
    correctIndex: 1,
    hint: 'Kendimiz hakkında internette neler göründüğünü ara sıra kontrol etmek önemlidir.',
    explanation: 'Belirli aralıklarla kendi adımızı aratarak dijital ayak izimizi kontrol edebilir, istemediğimiz bir içerik varsa bir büyüğümüzün yardımıyla kaldırılmasını isteyebiliriz.',
  },
  {
    id: 'q15',
    topic: 'temel',
    topicLabel: 'Temel Kavramlar',
    type: 'multiple-choice',
    typeLabel: 'Çoktan Seçmeli',
    prompt: 'Bir paylaşım yapmadan önce kendimize sormamız gereken en önemli soru aşağıdakilerden hangisidir?',
    options: [
      'Bu paylaşımı gece mi yoksa gündüz mü yapmalıyım?',
      'Bunu ailem, öğretmenim veya 5 yıl sonraki halim görse mutlu olur muyum?',
      'Bilgisayarımın pili yüzde kaç?',
      'Klavyem kablosuz mu?',
    ],
    correctIndex: 1,
    hint: '"Paylaşmadan Önce Düşün" kuralını hatırla.',
    explanation: 'Paylaşacağımız bir yazıyı veya görseli öğretmenimizin, ailemizin ve gelecekteki kendimizin görmesinden rahatsız olmayacaksak paylaşmak en sağlıklı ölçüdür.',
  },
  {
    id: 'q16',
    topic: 'guvenlik',
    topicLabel: 'Güvenlik ve Gizlilik',
    type: 'true-false',
    typeLabel: 'Doğru / Yanlış',
    prompt: 'Tarayıcıdaki "Gizli Sekme" özelliğini kullanmak, internet servis sağlayıcısının veya ziyaret ettiğimiz sitelerin bizi görmesini %100 engeller.',
    options: ['Doğru', 'Yanlış'],
    correctIndex: 1,
    hint: 'Gizli sekme geçmişi sadece senin bilgisayarında kaydetmez; peki internet ağı ve siteler?',
    explanation: 'Yanlıştır. Gizli sekme yalnızca senin cihazındaki tarama geçmişini ve çerezleri kapatınca siler; internet sağlayıcın ve girdiğin web siteleri bağlantını yine görebilir.',
  },
];

export const GOLDEN_RULES: GoldenRule[] = [
  {
    number: '01',
    title: 'Paylaşmadan Önce Düşün',
    summary: 'İnternete yüklenen bir fotoğraf veya yorum kalıcı olabilir. Göndermeden önce "Ailem veya öğretmenim bunu görse ne düşünür?" diye sor.',
    example: 'Örnek: Kızgın olduğun bir anda arkadaşının arkasından kırıcı yorum yazmaktan vazgeçmek.',
  },
  {
    number: '02',
    title: 'Kişisel Bilgilerini Gizli Tut',
    summary: 'Ev adresini, telefon numaranı, okul adını ve T.C. kimlik numaranı herkese açık alanlarda paylaşma.',
    example: 'Örnek: Oyunlarda gerçek adın yerine "YildizGezgini8" gibi bir takma ad kullanmak.',
  },
  {
    number: '03',
    title: 'Başkalarının Hakkına Saygı Göster',
    summary: 'Arkadaşlarının veya ailenin fotoğraf ve videolarını onların izni olmadan paylaşma.',
    example: 'Örnek: Sınıf etkinliği fotoğrafını yüklemeden önce fotoğraftaki arkadaşlarına sormak.',
  },
  {
    number: '04',
    title: 'Uygulama İzinlerini ve Çerezleri Kontrol Et',
    summary: 'Göreviyle ilgisi olmayan uygulamalara konum, mikrofon veya rehber izni verme.',
    example: 'Örnek: Sadece bulmaca çözen bir oyunda konum iznini kapalı tutmak.',
  },
  {
    number: '05',
    title: 'Olumlu Bir Dijital İz Bırak',
    summary: 'Dijital ayak izini sadece küçültmek değil; faydalı projeler, kibar yorumlar ve doğru bilgilerle güzelleştirmek de senin elinde.',
    example: 'Örnek: Okul projen için hazırladığın sunumu veya doğa fotoğrafını saygılı bir açıklamayla paylaşmak.',
  },
];
