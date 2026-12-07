export interface PageMediaConfig {
  sticker: string;
  stickerAlt: string;
  backgroundColor: string;
  /** Optional background image path inside /public, e.g. "/images/backgrounds/cute-bg.jpg" */
  backgroundImage?: string;
}

export const siteConfig = {
  /**
   * =========================================================================
   * 1. HARDCODED PASSCODE (Frontend-only check)
   * Change this to your anniversary date or secret code (e.g. "1402", "2512").
   * The keypad automatically creates as many input boxes as digits here!
   * =========================================================================
   */
  passcode: '0821',

  /** Website browser tab title */
  siteTitle: 'Happy Anniversary',

  /** Typing speed in milliseconds per character (lower = faster) */
  typingSpeed: {
    heading: 55,
    letter: 28,
  },

  /**
   * =========================================================================
   * 2. PAGE STICKERS & BACKGROUNDS
   * Put your own sticker files in:    public/images/stickers/
   * Put your own background files in: public/images/backgrounds/
   * Then update the filenames below!
   * =========================================================================
   */
  pages: {
    passcode: {
      heading: 'Enter a passcode',
      sticker: '/images/stickers/passcode.gif',
      stickerAlt: 'Cute couple sticker',
      leftBackgroundColor: '#f7f5f8',
      rightBackgroundColor: '#e49ab0',
      leftBackgroundImage: '',
    },
    wrongPasscode: {
      heading: 'Na proposal date kuda gururthu leda kothi',
      buttonText: 'TRY AGAIN',
      sticker: '/images/stickers/wrong-passcode.gif',
      stickerAlt: 'Wrong passcode cute sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    success: {
      heading: 'Yeahh u did it',
      buttonText: 'NEXT',
      sticker: '/images/stickers/success.gif',
      stickerAlt: 'Celebration cute sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    special: {
      heading: 'I made something special for u. Do u want to see?',
      yesButtonText: 'YES',
      noButtonText: 'NO',
      sticker: '/images/stickers/special.gif',
      stickerAlt: 'Special surprise sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    whyNo: {
      heading: 'Yes click chey lekapothe ela buggalu pisikesta',
      buttonText: 'GO BACK',
      sticker: '/images/stickers/why-no.gif',
      stickerAlt: 'Cute pouting sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    goodGirl: {
      heading: 'Good girl',
      buttonText: 'NEXT',
      sticker: '/images/stickers/good-girl.gif',
      stickerAlt: 'Happy cute sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    conditions: {
      heading: 'Before moving on I want u to agree on some conditions',
      buttonText: 'PROCEED',
      sticker: '/images/stickers/conditions.gif',
      stickerAlt: 'Conditions cute sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    kiss: {
      heading: 'U have to kiss me like this every single day',
      agreeButtonText: 'AGREE',
      disagreeButtonText: 'DISAGREE',
      sticker: '/images/stickers/kiss.gif',
      stickerAlt: 'Cute kiss sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    hug: {
      heading: 'U should hug me like this',
      agreeButtonText: 'AGREE',
      disagreeButtonText: 'DISAGREE',
      sticker: '/images/stickers/hug.gif',
      stickerAlt: 'Cute hug sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    stay: {
      heading: 'No matter what happens just stay with me',
      agreeButtonText: 'AGREE',
      disagreeButtonText: 'DISAGREE',
      sticker: '/images/stickers/stay.gif',
      stickerAlt: 'Stay with me cute sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    disagree: {
      heading: 'Korikesta kothi agree cheyyyyyy',
      buttonText: 'GO BACK',
      sticker: '/images/stickers/disagree.gif',
      stickerAlt: 'Cute angry pouting sticker',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
    letter: {
      heading: 'MY LETTER FOR U',
      buttonText: 'NEXT',
      backgroundColor: '#e9ccd6',
      /** Add your cute letter background image here, e.g. "/images/backgrounds/letter-bg.jpg" */
      backgroundImage: '/images/backgrounds/letter5.jpg',
      /** Edit each line of your anniversary letter below */
      paragraphs: [
        
        'Hi kanna',
        'Padukunnava, padukov le papa nak telusu because Its such a special moment for us', 
        '5 years kanna i wont say chala thondaraga ayipoyayi ani,Late ga ayyayi, ledu nuv late ga ayyetattu chesav U made me live every moment in these 5 Years. I dont remember there is even a single day where I didnt think of u. E 5 years lo a point lo nak santhosham ga anipinchina na first thought thanaki appudu cheppali ani, badha anipiste thana daggariki appudu veldham ani, a emotion ayina thanaki cheppali, thana daggariki vellali, thana tho undali edhe gola na brain lo.Em mandhu pettavo gani 5 years mundhu eppatiki ah mathhu lone unna and kanna to be frank nak asal e mathhu vadalali ani ledu.Ni mayalone undali nithone undali ni pakkane undali,ninnu jagrathaga chuskovali, ninnu full ga korakali 😁,nitho na e purthi life panchukovali',
        'Ninna night annav kada bhanu It wont workout ani, nak ala anipiyatle papa, manifestation ante telusu kada nen e 5 years lo konni kootla saari manifest chesi unta, and I really dont think ah manifestation vrudhaga poiddi ani',
        'U know one thing nuvvu nen mental ga fix ayipoyam,if there is a future then it is definitely with this person ani. Anduke I guess prathi future thought lo vere vallu appudu raaru',
        'I feel its not easy to choose the same person despite his such kopam teppinche behaviour, but u did, u have been doing it official for 5 years now.',
        'Thank you kanna, thank you very much for choosing me.',
        'I wanna marry u kanna, I wanna get up with u on same bed, I wanna cook with u in the same kitchen, I wanna travel with u in same vehicle every day, I wanna return to the same house with u, I wanna have my dinner with u on the same table and then goo back to sleep in ur arms.I really want it papa',
        'I wanna explore everything but with u on my side supporting me (which u have been doing for last 5 years), I wanna see the world by holding ur hand,I wanna spend every single day in my life beside u.If at all a day comes where someone has to leave, I wont kanna i really dont want to.',
        'I am soo madly and badly in love with u and I promise to never cheat on u and never leave u alone in any Fucking situation.',
        'Anni godavalu raani a sodhi raani I will choose u again and again and again every single time Trust me papa',
        'In the end I just want to tell u one thing',
        'No matter who ever comes to my life, No matter who is a good friend of mine there will only one thing which will be constant and my most precious thing to me Thats u kanna, that will always be u', 
        'And I think I forgot to say something'
      ],
    },
    anniversary: {
      topHeading: 'Happy 5th anniversary kannyaaaa',
      bottomHeading: 'I love you very very much. Muahhhhhhhhhhhhhhhhh 😘😘😘😘😘😘😘😘😘😘😘😘',
      sticker: '/images/stickers/anniversary.gif',
      stickerAlt: 'Happy anniversary couple sticker',
      /** Optional cute corner stickers (leave empty string "" to hide) */
      leftCornerSticker: '/images/stickers/leftCover.jpg',
      rightCornerSticker: '/images/stickers/rightCover.jpg',
      backgroundColor: '#fbf5f7',
      backgroundImage: '/images/backgrounds/background.jpg',
    },
  },
} as const;
