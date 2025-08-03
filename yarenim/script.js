const text = `Sevgili Yaren,

Bazı anlar vardır ya hani... Zaman durur, dünya susar, sadece bir bakış konuşur. 
İşte seninle tanıştığımız o an, benim için öyleydi. Kalbim ilk defa bu kadar net konuşmuştu: "İşte bu o..." demişti.

Sana anlatmak istediğim o kadar çok şey var ki... Ama kelimeler bazen yetersiz kalıyor. 
Çünkü sen sıradan bir his değilsin. Sen içime işleyen bir şarkı, 
unutulmaz bir anı, yarım kalmış bir dua gibisin... Ve ben her gün o duanın kabul olmuş haliyle yaşıyorum.

Gözlerinin içine her baktığımda, tüm karmaşalar susuyor içimde. 
Senin varlığınla hayat daha anlamlı, daha sabırlı, daha huzurlu...
Biliyor musun, bazen sadece sesini duymak yetiyor. Bazen ismini fısıldamak. 
Sadece "Yaren" demek bile kalbimde çiçekler açtırıyor.

Sana yazdığım her kelime, içimin aynası. Çünkü içimde sen varsın. 
Her duygumun içinde sen varsın. Kalbim artık sadece bana ait değil. 
Onun içinde sana ait koca bir şehir kuruldu. Girişinde senin adın yazılı.

Senin gülüşünle uyanmak istiyorum bir sabah. Saçlarını dağıtan rüzgârı kıskanmak istiyorum. 
Seninle susmayı, seninle gülmeyi, seninle yaşlanmayı istiyorum.

Ve en çok da senin yanında kendim olmayı seviyorum.
Yorulduğumda sırtımı yaslayabileceğim yer senin yüreğin olsun istiyorum. 
Çünkü o yürekte ben huzur buluyorum.

Bu mektup, sadece bir kâğıt parçası değil... Bu mektup, sana akan kalbimdir. 
Seninle yaşamak istediğim ömür boyu hikâyemin ilk sayfasıdır.

İçimde hep sakladığım bir cümle var:
“Seni düşündüğümde dünya bile güzel bir yer oluyor.”

Ne olursa olsun, nerede olursak olalım...
Ellerimizi bırakmasın zaman. Gözlerimiz başka yöne dönmesin. Kalplerimiz hep aynı anda atsın...

Seni kelimelerin bittiği yerden seviyorum.

Sonsuz sevgimle,
Yavuz
`;

const animatedText = document.getElementById("animated-text");
const signature = document.getElementById("signature");
const letterImg = document.getElementById("letter-img");
const bgMusic = document.getElementById("bg-music");

let i = 0;
const speed = 25;

function typeWriter() {
  if (i < text.length) {
    animatedText.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  } else {
    // Yazma bittiğinde otomatik scroll başlasın
    scrollLetter();
  }
}

function scrollLetter() {
  let scrollHeight = animatedText.scrollHeight - animatedText.clientHeight;
  let currentScroll = 0;
  let scrollSpeed = 1; // kaydırma hızı

  function scrollStep() {
    if (currentScroll < scrollHeight) {
      currentScroll += scrollSpeed;
      animatedText.scrollTop = currentScroll;
      setTimeout(scrollStep, 30);
    }
  }
  scrollStep();
}

// Başlangıçta mektup görünmesin, resmi tıklayınca açsın
letterImg.addEventListener("click",
