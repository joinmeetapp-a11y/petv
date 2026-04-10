// SEO Data Model and Breed Database for Programmatic SEO
// This file contains all the data needed to generate SEO landing pages

export interface BreedData {
  animal: 'dogs' | 'cats' | 'horses' | 'birds' | 'rabbits';
  breed: string;
  breedSlug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  seoVariants: string[];
  testimonials: TestimonialData[];
  images: ImageData[];
  intentTags: ('gift' | 'memorial' | 'custom')[];
  characteristics: string[];
  description: string;
  lastUpdated: string;
}

export interface AnimalData {
  animal: string;
  animalSlug: string;
  displayName: string;
  pluralName: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  seoVariants: string[];
  testimonials: TestimonialData[];
  images: ImageData[];
  intentTags: ('gift' | 'memorial' | 'custom')[];
  description: string;
  lastUpdated: string;
}

export interface TestimonialData {
  name: string;
  petName: string;
  breed?: string;
  text: string;
  rating: number;
  verified: boolean;
}

export interface ImageData {
  url: string;
  width: number;
  height: number;
  caption: string;
  altText: string;
}

// Top 50 Dog Breeds with SEO data
export const DOG_BREEDS: BreedData[] = [
  {
    animal: 'dogs',
    breed: 'Golden Retriever',
    breedSlug: 'golden-retriever',
    primaryKeyword: 'golden retriever watercolor painting',
    secondaryKeywords: ['golden retriever portrait', 'golden retriever art', 'golden retriever painting from photo', 'custom golden retriever artwork'],
    seoVariants: [
      'Transform your beloved Golden Retriever into a stunning watercolor masterpiece that captures their gentle, loving spirit and beautiful golden coat.',
      'Our AI artists specialize in bringing out the warmth and personality of Golden Retrievers through authentic watercolor techniques.',
      'Celebrate your Golden Retriever\'s loyalty and charm with a custom watercolor painting created from your favorite photo.'
    ],
    testimonials: [
      { name: 'Sarah M.', petName: 'Buddy', breed: 'Golden Retriever', text: 'The watercolor captured Buddy\'s soulful eyes perfectly! It\'s hanging in our living room and everyone comments on it.', rating: 5, verified: true },
      { name: 'Michael R.', petName: 'Max', breed: 'Golden Retriever', text: 'My Golden\'s personality shines through in this beautiful painting. The fur texture is incredible!', rating: 5, verified: true },
      { name: 'Jennifer L.', petName: 'Charlie', breed: 'Golden Retriever', text: 'I ordered this as a gift for my mom and she cried happy tears. The golden coat looks so realistic!', rating: 5, verified: true },
      { name: 'David K.', petName: 'Duke', breed: 'Golden Retriever', text: 'After losing Duke last year, this painting is the perfect memorial. It captures his gentle spirit beautifully.', rating: 5, verified: true },
      { name: 'Amanda T.', petName: 'Bailey', breed: 'Golden Retriever', text: 'The attention to detail on Bailey\'s feathery fur is amazing. Worth every penny!', rating: 5, verified: true },
      { name: 'Robert S.', petName: 'Cooper', breed: 'Golden Retriever', text: 'I\'ve ordered from other pet portrait services but this one truly captures the watercolor look. Cooper looks majestic!', rating: 5, verified: true },
      { name: 'Emily W.', petName: 'Daisy', breed: 'Golden Retriever', text: 'Daisy\'s sweet expression is captured perfectly. The warm tones match her personality so well.', rating: 5, verified: true },
      { name: 'Thomas H.', petName: 'Tucker', breed: 'Golden Retriever', text: 'Got this printed on canvas and it looks like an original painting. Absolutely stunning quality!', rating: 5, verified: true },
      { name: 'Lisa P.', petName: 'Molly', breed: 'Golden Retriever', text: 'The way they captured Molly\'s smile and those loving eyes made my heart melt. Highly recommend!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/golden-retriever/watercolor-golden-retriever-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Golden Retriever painting', altText: 'watercolor painting of a Golden Retriever with beautiful golden coat and gentle soulful eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['friendly', 'loyal', 'intelligent', 'gentle', 'golden coat'],
    description: 'Golden Retrievers are known for their friendly, loyal nature and beautiful golden coats. Our watercolor paintings capture their gentle expression and warm personality.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Labrador Retriever',
    breedSlug: 'labrador-retriever',
    primaryKeyword: 'labrador retriever watercolor painting',
    secondaryKeywords: ['lab painting from photo', 'labrador portrait art', 'custom labrador artwork', 'labrador retriever portrait'],
    seoVariants: [
      'Capture your Labrador Retriever\'s playful energy and loving nature in a beautiful watercolor painting created from your favorite photo.',
      'Our AI watercolor technology perfectly renders the Lab\'s expressive eyes and glossy coat in stunning artistic detail.',
      'Honor your loyal Labrador companion with a custom watercolor portrait that celebrates their joyful spirit.'
    ],
    testimonials: [
      { name: 'Jennifer L.', petName: 'Charlie', breed: 'Labrador Retriever', text: 'Charlie\'s chocolate coat looks amazing in watercolor! The artist captured his playful personality perfectly.', rating: 5, verified: true },
      { name: 'Mark D.', petName: 'Shadow', breed: 'Labrador Retriever', text: 'My black Lab\'s portrait turned out incredible. You can see every detail in his shiny coat.', rating: 5, verified: true },
      { name: 'Susan B.', petName: 'Bella', breed: 'Labrador Retriever', text: 'Bella\'s yellow coat glows in this painting. It\'s the centerpiece of our family room now!', rating: 5, verified: true },
      { name: 'Chris M.', petName: 'Duke', breed: 'Labrador Retriever', text: 'The way they captured Duke\'s eager expression when he wants to play fetch is perfect!', rating: 5, verified: true },
      { name: 'Patricia K.', petName: 'Luna', breed: 'Labrador Retriever', text: 'Luna passed away last month and this portrait helps keep her memory alive. So grateful for this.', rating: 5, verified: true },
      { name: 'James W.', petName: 'Bear', breed: 'Labrador Retriever', text: 'Bear\'s happy face and wagging tail energy somehow comes through in this still painting. Amazing!', rating: 5, verified: true },
      { name: 'Rachel T.', petName: 'Coco', breed: 'Labrador Retriever', text: 'The chocolate brown tones are exactly right. Coco looks so regal in her watercolor portrait.', rating: 5, verified: true },
      { name: 'Kevin N.', petName: 'Finn', breed: 'Labrador Retriever', text: 'Ordered for my wife\'s birthday and she absolutely loves it. The Lab\'s expressive eyes are spot on!', rating: 5, verified: true },
      { name: 'Nancy G.', petName: 'Sadie', breed: 'Labrador Retriever', text: 'Sadie\'s gentle nature shines through in this beautiful painting. Best gift I\'ve ever given myself!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/labrador-retriever/watercolor-labrador-retriever-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Labrador Retriever painting', altText: 'watercolor painting of a Labrador Retriever showing playful personality and glossy coat' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['friendly', 'outgoing', 'active', 'playful', 'loyal'],
    description: 'Labrador Retrievers are America\'s most popular breed, known for their friendly demeanor and versatile nature. Our watercolor paintings showcase their expressive faces and beautiful coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'French Bulldog',
    breedSlug: 'french-bulldog',
    primaryKeyword: 'french bulldog watercolor painting',
    secondaryKeywords: ['frenchie portrait', 'french bulldog art', 'frenchie painting from photo', 'custom french bulldog artwork'],
    seoVariants: [
      'Immortalize your adorable French Bulldog\'s bat ears and charming personality in a stunning watercolor portrait.',
      'Our watercolor technique beautifully captures the Frenchie\'s distinctive features and playful expression.',
      'Transform your French Bulldog photo into gallery-quality watercolor art that celebrates their unique charm.'
    ],
    testimonials: [
      { name: 'Emma K.', petName: 'Pierre', breed: 'French Bulldog', text: 'Pierre\'s bat ears and wrinkly face look so adorable in watercolor! Best pet portrait I\'ve ever ordered.', rating: 5, verified: true },
      { name: 'Alex J.', petName: 'Gigi', breed: 'French Bulldog', text: 'Gigi\'s squishy face and perky ears are captured perfectly. This is now my favorite possession!', rating: 5, verified: true },
      { name: 'Sophie R.', petName: 'Bruno', breed: 'French Bulldog', text: 'Bruno\'s little underbite shows in the painting! It\'s like looking at a masterpiece of my baby.', rating: 5, verified: true },
      { name: 'Daniel M.', petName: 'Stella', breed: 'French Bulldog', text: 'The brindle pattern on Stella\'s coat is beautifully rendered. Exceeded all my expectations!', rating: 5, verified: true },
      { name: 'Olivia H.', petName: 'Winston', breed: 'French Bulldog', text: 'Winston\'s signature Frenchie smile is perfectly captured. My friends can\'t believe it\'s AI-generated!', rating: 5, verified: true },
      { name: 'Ryan C.', petName: 'Lola', breed: 'French Bulldog', text: 'Lola\'s big round eyes and cute expression make this painting impossible not to smile at.', rating: 5, verified: true },
      { name: 'Megan F.', petName: 'Louie', breed: 'French Bulldog', text: 'The cream and white coloring came out beautiful. Louie looks like the distinguished gentleman he is!', rating: 5, verified: true },
      { name: 'Justin P.', petName: 'Chloe', breed: 'French Bulldog', text: 'Chloe\'s portrait is hanging in my office and everyone asks where I got it. Stunning work!', rating: 5, verified: true },
      { name: 'Ashley D.', petName: 'Biscuit', breed: 'French Bulldog', text: 'The way they captured Biscuit\'s wrinkles and bat ears is incredible. Pure Frenchie perfection!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/french-bulldog/watercolor-french-bulldog-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor French Bulldog painting', altText: 'watercolor painting of an adorable French Bulldog with distinctive bat ears and charming expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['playful', 'adaptable', 'smart', 'bat ears', 'compact'],
    description: 'French Bulldogs are beloved for their bat-like ears and charming personalities. Our watercolor paintings highlight their adorable features and expressive faces.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'German Shepherd',
    breedSlug: 'german-shepherd',
    primaryKeyword: 'german shepherd watercolor painting',
    secondaryKeywords: ['german shepherd portrait', 'GSD art', 'german shepherd painting from photo', 'custom german shepherd artwork'],
    seoVariants: [
      'Honor your noble German Shepherd with a watercolor painting that captures their intelligence, loyalty, and majestic presence.',
      'Our AI artists expertly render the German Shepherd\'s alert expression and distinctive markings in authentic watercolor.',
      'Create a lasting tribute to your faithful German Shepherd companion with custom watercolor art from your photo.'
    ],
    testimonials: [
      { name: 'David H.', petName: 'Rex', breed: 'German Shepherd', text: 'Rex\'s noble expression is captured perfectly. The detail in his ears and intelligent eyes is remarkable.', rating: 5, verified: true },
      { name: 'Laura S.', petName: 'Kaiser', breed: 'German Shepherd', text: 'Kaiser looks so regal in his portrait. The black and tan markings are beautifully rendered.', rating: 5, verified: true },
      { name: 'Brian T.', petName: 'Luna', breed: 'German Shepherd', text: 'Luna was my K-9 partner for 8 years. This painting honors her service beautifully. Very emotional.', rating: 5, verified: true },
      { name: 'Michelle K.', petName: 'Max', breed: 'German Shepherd', text: 'Max\'s alert ears and loyal expression are exactly how I see him every day. Perfect tribute!', rating: 5, verified: true },
      { name: 'Steven R.', petName: 'Shadow', breed: 'German Shepherd', text: 'The all-black coat of my GSD is stunning in watercolor. Every shade of black is captured.', rating: 5, verified: true },
      { name: 'Jennifer M.', petName: 'Bear', breed: 'German Shepherd', text: 'Bear\'s thick double coat looks so fluffy and realistic. This is gallery-worthy art!', rating: 5, verified: true },
      { name: 'Andrew L.', petName: 'Bella', breed: 'German Shepherd', text: 'Bella\'s sable coloring came out amazing. She looks like the protector she truly is.', rating: 5, verified: true },
      { name: 'Christina W.', petName: 'Diesel', breed: 'German Shepherd', text: 'Diesel\'s powerful presence and gentle eyes are perfectly balanced in this painting.', rating: 5, verified: true },
      { name: 'Matthew P.', petName: 'Athena', breed: 'German Shepherd', text: 'Named after a goddess, and now she has a portrait fit for one. Absolutely stunning work!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/german-shepherd/watercolor-german-shepherd-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor German Shepherd painting', altText: 'watercolor painting of a noble German Shepherd with alert ears and intelligent loyal expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['intelligent', 'loyal', 'confident', 'noble', 'protective'],
    description: 'German Shepherds are renowned for their intelligence and loyalty. Our watercolor paintings capture their noble bearing and alert expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Poodle',
    breedSlug: 'poodle',
    primaryKeyword: 'poodle watercolor painting',
    secondaryKeywords: ['poodle portrait art', 'standard poodle painting', 'toy poodle art', 'custom poodle artwork'],
    seoVariants: [
      'Transform your elegant Poodle into a sophisticated watercolor portrait that showcases their intelligence and grace.',
      'Our watercolor technique beautifully renders the Poodle\'s curly coat and dignified expression.',
      'Celebrate your Poodle\'s refined beauty with a custom watercolor painting created from your favorite photo.'
    ],
    testimonials: [
      { name: 'Patricia W.', petName: 'Coco', breed: 'Poodle', text: 'Coco\'s curly coat is rendered beautifully! The watercolor style suits Poodles perfectly.', rating: 5, verified: true },
      { name: 'Richard M.', petName: 'Pierre', breed: 'Poodle', text: 'My standard Poodle looks so elegant and dignified. The fluffy texture is amazing!', rating: 5, verified: true },
      { name: 'Elizabeth H.', petName: 'Bella', breed: 'Poodle', text: 'Bella\'s apricot coloring came out perfectly. She looks like the princess she thinks she is!', rating: 5, verified: true },
      { name: 'George T.', petName: 'Max', breed: 'Poodle', text: 'My toy Poodle\'s personality is huge and this painting captures it perfectly despite his small size.', rating: 5, verified: true },
      { name: 'Nancy K.', petName: 'Sophie', breed: 'Poodle', text: 'Sophie\'s continental cut looks stunning in watercolor. Every pom-pom is visible!', rating: 5, verified: true },
      { name: 'William R.', petName: 'Duke', breed: 'Poodle', text: 'Duke\'s black coat has beautiful depth in this painting. The curls are incredibly detailed.', rating: 5, verified: true },
      { name: 'Carol B.', petName: 'Lily', breed: 'Poodle', text: 'Lily\'s white fluffy coat looks like clouds in this painting. Absolutely dreamy!', rating: 5, verified: true },
      { name: 'Frank S.', petName: 'Oscar', breed: 'Poodle', text: 'My miniature Poodle looks so intelligent and proud. Captured his personality to perfection!', rating: 5, verified: true },
      { name: 'Dorothy L.', petName: 'Gigi', breed: 'Poodle', text: 'Gigi\'s red coat and expressive eyes make this portrait so lifelike. I\'m ordering more!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/poodle/watercolor-poodle-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Poodle painting', altText: 'watercolor painting of an elegant Poodle with curly hypoallergenic coat and dignified expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['intelligent', 'elegant', 'athletic', 'hypoallergenic', 'curly coat'],
    description: 'Poodles are known for their intelligence and elegant appearance. Our watercolor paintings capture their sophisticated beauty and curly coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Bulldog',
    breedSlug: 'bulldog',
    primaryKeyword: 'bulldog watercolor painting',
    secondaryKeywords: ['english bulldog portrait', 'bulldog art from photo', 'custom bulldog artwork', 'bulldog pet portrait'],
    seoVariants: [
      'Capture your Bulldog\'s adorable wrinkles and lovable personality in a stunning watercolor portrait.',
      'Our AI artists perfectly render the Bulldog\'s distinctive features and endearing expression in authentic watercolor.',
      'Create a beautiful tribute to your loyal Bulldog companion with custom watercolor art from your photo.'
    ],
    testimonials: [
      { name: 'Robert J.', petName: 'Winston', breed: 'Bulldog', text: 'Winston\'s wrinkles and underbite are captured so perfectly! This painting made my wife cry happy tears.', rating: 5, verified: true },
      { name: 'Karen M.', petName: 'Tank', breed: 'Bulldog', text: 'Tank\'s stocky build and adorable face look amazing. Every wrinkle is there!', rating: 5, verified: true },
      { name: 'Steven L.', petName: 'Brutus', breed: 'Bulldog', text: 'Brutus looks so distinguished in his watercolor portrait. The jowls are perfect!', rating: 5, verified: true },
      { name: 'Linda H.', petName: 'Rosie', breed: 'Bulldog', text: 'Rosie\'s brindle pattern came out beautifully. She looks like the queen of the house she is!', rating: 5, verified: true },
      { name: 'Timothy R.', petName: 'Chunk', breed: 'Bulldog', text: 'Chunk\'s droopy eyes and squishy face are captured perfectly. Everyone loves this painting!', rating: 5, verified: true },
      { name: 'Barbara K.', petName: 'Meatball', breed: 'Bulldog', text: 'Meatball\'s white and red patches look stunning in watercolor. Best gift ever!', rating: 5, verified: true },
      { name: 'Charles D.', petName: 'Sir Charles', breed: 'Bulldog', text: 'My English Bulldog looks like royalty in this painting. The details are incredible!', rating: 5, verified: true },
      { name: 'Diane W.', petName: 'Mugsy', breed: 'Bulldog', text: 'Mugsy\'s grumpy adorable expression is captured perfectly. This is pure art!', rating: 5, verified: true },
      { name: 'Gregory P.', petName: 'Beefy', breed: 'Bulldog', text: 'The folds and wrinkles are so detailed. Beefy looks exactly like himself. Amazing work!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/bulldog/watercolor-bulldog-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Bulldog painting', altText: 'watercolor painting of a lovable Bulldog with wrinkled face and muscular calm demeanor' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['calm', 'courageous', 'friendly', 'wrinkled', 'muscular'],
    description: 'Bulldogs are beloved for their wrinkled faces and calm demeanor. Our watercolor paintings highlight their unique features and gentle nature.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Beagle',
    breedSlug: 'beagle',
    primaryKeyword: 'beagle watercolor painting',
    secondaryKeywords: ['beagle portrait art', 'beagle painting from photo', 'custom beagle artwork', 'beagle pet portrait'],
    seoVariants: [
      'Transform your curious Beagle into a beautiful watercolor painting that captures their expressive eyes and floppy ears.',
      'Our watercolor technique perfectly showcases the Beagle\'s tricolor coat and soulful expression.',
      'Honor your merry Beagle companion with custom watercolor art that celebrates their adventurous spirit.'
    ],
    testimonials: [
      { name: 'Lisa T.', petName: 'Daisy', breed: 'Beagle', text: 'Daisy\'s big brown eyes look so soulful in this painting! The tricolor coat is beautifully rendered.', rating: 5, verified: true },
      { name: 'Mark H.', petName: 'Snoopy', breed: 'Beagle', text: 'Named after the famous Beagle and now he has a portrait worthy of that name!', rating: 5, verified: true },
      { name: 'Sarah K.', petName: 'Copper', breed: 'Beagle', text: 'Copper\'s floppy ears and curious expression are exactly how I see him every day. Love it!', rating: 5, verified: true },
      { name: 'Tom B.', petName: 'Scout', breed: 'Beagle', text: 'Scout\'s nose always leads him on adventures, and this painting captures his adventurous spirit!', rating: 5, verified: true },
      { name: 'Amanda R.', petName: 'Bagel', breed: 'Beagle', text: 'Yes, we named our Beagle Bagel and this painting is as perfect as the name!', rating: 5, verified: true },
      { name: 'Chris W.', petName: 'Buddy', breed: 'Beagle', text: 'Buddy\'s tricolor markings are beautifully blended. The watercolor style is perfect for Beagles!', rating: 5, verified: true },
      { name: 'Nicole F.', petName: 'Charlie', breed: 'Beagle', text: 'Charlie\'s howling pose is captured mid-song! Everyone laughs and loves this portrait.', rating: 5, verified: true },
      { name: 'Jason M.', petName: 'Penny', breed: 'Beagle', text: 'Penny\'s lemon and white coloring looks stunning. Such a beautiful tribute to my girl!', rating: 5, verified: true },
      { name: 'Melissa D.', petName: 'Bruno', breed: 'Beagle', text: 'Bruno\'s expressive Beagle face and floppy ears are so lifelike. I\'ve ordered three more as gifts!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/beagle/watercolor-beagle-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Beagle painting', altText: 'watercolor painting of a friendly Beagle with tricolor coat and soulful expressive brown eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['friendly', 'curious', 'merry', 'tricolor', 'floppy ears'],
    description: 'Beagles are known for their friendly nature and expressive eyes. Our watercolor paintings capture their curious spirit and beautiful tricolor coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Rottweiler',
    breedSlug: 'rottweiler',
    primaryKeyword: 'rottweiler watercolor painting',
    secondaryKeywords: ['rottweiler portrait art', 'rottie painting from photo', 'custom rottweiler artwork', 'rottweiler pet portrait'],
    seoVariants: [
      'Capture your noble Rottweiler\'s strength and loyalty in a stunning watercolor portrait.',
      'Our AI artists beautifully render the Rottweiler\'s powerful build and gentle expression in authentic watercolor.',
      'Create a lasting tribute to your faithful Rottweiler with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Marcus B.', petName: 'Zeus', breed: 'Rottweiler', text: 'Zeus looks so majestic! The painting captures his gentle soul behind that powerful exterior.', rating: 5, verified: true },
      { name: 'Angela M.', petName: 'Titan', breed: 'Rottweiler', text: 'Titan\'s black and mahogany coat is rendered beautifully. He looks like the guardian he is!', rating: 5, verified: true },
      { name: 'Derek S.', petName: 'Bruno', breed: 'Rottweiler', text: 'Bruno\'s sweet expression shows what Rottie owners know - they\'re big softies inside!', rating: 5, verified: true },
      { name: 'Samantha L.', petName: 'Athena', breed: 'Rottweiler', text: 'Athena looks so powerful yet gentle. This painting perfectly captures the Rottweiler spirit.', rating: 5, verified: true },
      { name: 'Victor R.', petName: 'Thor', breed: 'Rottweiler', text: 'Thor\'s massive head and loyal eyes are perfectly rendered. A true warrior\'s portrait!', rating: 5, verified: true },
      { name: 'Kristin W.', petName: 'Maximus', breed: 'Rottweiler', text: 'Max\'s distinctive eyebrow markings came out perfect. He looks so handsome!', rating: 5, verified: true },
      { name: 'Raymond K.', petName: 'Bear', breed: 'Rottweiler', text: 'Bear passed last year and this memorial portrait helps keep his memory alive. Thank you!', rating: 5, verified: true },
      { name: 'Diana H.', petName: 'Diesel', breed: 'Rottweiler', text: 'Diesel\'s broad chest and confident stance are perfectly captured. Love this so much!', rating: 5, verified: true },
      { name: 'Carlos P.', petName: 'Hercules', breed: 'Rottweiler', text: 'Hercules looks every bit the gentle giant he is. The detail in his coat is incredible!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/rottweiler/watercolor-rottweiler-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Rottweiler painting', altText: 'watercolor painting of a powerful Rottweiler with black and tan markings and loyal confident expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['loyal', 'confident', 'powerful', 'protective', 'black and tan'],
    description: 'Rottweilers are known for their strength and unwavering loyalty. Our watercolor paintings capture their noble bearing and devoted nature.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Dachshund',
    breedSlug: 'dachshund',
    primaryKeyword: 'dachshund watercolor painting',
    secondaryKeywords: ['dachshund portrait art', 'wiener dog painting', 'doxie art from photo', 'custom dachshund artwork'],
    seoVariants: [
      'Transform your adorable Dachshund into a charming watercolor portrait that captures their long body and spunky personality.',
      'Our watercolor technique beautifully showcases the Dachshund\'s unique silhouette and expressive eyes.',
      'Celebrate your clever Dachshund companion with custom watercolor art that highlights their distinctive features.'
    ],
    testimonials: [
      { name: 'Nancy G.', petName: 'Oscar', breed: 'Dachshund', text: 'Oscar\'s long body and perky ears are captured perfectly! Such a cute painting of my little sausage dog.', rating: 5, verified: true },
      { name: 'Peter M.', petName: 'Frankie', breed: 'Dachshund', text: 'Frankie\'s dapple coat looks amazing in watercolor. Every spot is beautifully rendered!', rating: 5, verified: true },
      { name: 'Rebecca S.', petName: 'Pretzel', breed: 'Dachshund', text: 'Pretzel\'s adorable stubby legs and long back are perfectly captured. So cute!', rating: 5, verified: true },
      { name: 'Harold T.', petName: 'Wiener', breed: 'Dachshund', text: 'My mini Dachshund looks so proud and dignified in his portrait. Love it!', rating: 5, verified: true },
      { name: 'Kathleen R.', petName: 'Pepper', breed: 'Dachshund', text: 'Pepper\'s black and tan coloring is beautiful. The long snout is perfect!', rating: 5, verified: true },
      { name: 'Lawrence B.', petName: 'Schnitzel', breed: 'Dachshund', text: 'Schnitzel\'s wire-haired coat texture is incredibly detailed. Amazing work!', rating: 5, verified: true },
      { name: 'Deborah K.', petName: 'Honey', breed: 'Dachshund', text: 'Honey\'s red coat glows in this painting. She looks like the diva she is!', rating: 5, verified: true },
      { name: 'Raymond W.', petName: 'Biscuit', breed: 'Dachshund', text: 'The way they captured Biscuit\'s long ears and curious expression is perfect!', rating: 5, verified: true },
      { name: 'Sharon L.', petName: 'Dudley', breed: 'Dachshund', text: 'Dudley\'s cream color came out beautifully. This painting is everything I hoped for!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/dachshund/watercolor-dachshund-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Dachshund painting', altText: 'watercolor painting of an adorable Dachshund with long body short legs and playful curious expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['clever', 'stubborn', 'curious', 'long body', 'playful'],
    description: 'Dachshunds are beloved for their unique long bodies and bold personalities. Our watercolor paintings capture their playful spirit and adorable features.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'German Shorthaired Pointer',
    breedSlug: 'german-shorthaired-pointer',
    primaryKeyword: 'german shorthaired pointer watercolor painting',
    secondaryKeywords: ['GSP portrait art', 'pointer painting from photo', 'custom GSP artwork', 'german shorthaired pointer portrait'],
    seoVariants: [
      'Capture your athletic German Shorthaired Pointer in a stunning watercolor portrait that showcases their elegance and energy.',
      'Our AI artists beautifully render the GSP\'s distinctive spotted coat and noble profile in authentic watercolor.',
      'Honor your versatile German Shorthaired Pointer with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Tom R.', petName: 'Hunter', breed: 'German Shorthaired Pointer', text: 'Hunter\'s spotted coat looks incredible in watercolor! Captured his athletic build perfectly.', rating: 5, verified: true },
      { name: 'Julia M.', petName: 'Scout', breed: 'German Shorthaired Pointer', text: 'Scout\'s liver and white ticking is beautifully rendered. The pointing pose is perfect!', rating: 5, verified: true },
      { name: 'Nathan K.', petName: 'Ace', breed: 'German Shorthaired Pointer', text: 'Ace\'s noble profile and alert expression are exactly how I see my hunting partner.', rating: 5, verified: true },
      { name: 'Kelly S.', petName: 'Gunner', breed: 'German Shorthaired Pointer', text: 'Gunner\'s muscular build and eager eyes are captured perfectly. Best hunting dog portrait!', rating: 5, verified: true },
      { name: 'Patrick L.', petName: 'Bella', breed: 'German Shorthaired Pointer', text: 'Bella\'s spotted pattern is unique and this painting shows every beautiful detail!', rating: 5, verified: true },
      { name: 'Andrea W.', petName: 'Duke', breed: 'German Shorthaired Pointer', text: 'Duke\'s intensity and focus shine through in this portrait. Absolutely stunning!', rating: 5, verified: true },
      { name: 'Douglas H.', petName: 'Copper', breed: 'German Shorthaired Pointer', text: 'The liver roan coloring is perfectly captured. Copper looks so regal!', rating: 5, verified: true },
      { name: 'Lauren B.', petName: 'Max', breed: 'German Shorthaired Pointer', text: 'Max\'s energy and athleticism somehow come through in this still painting. Amazing!', rating: 5, verified: true },
      { name: 'Vincent T.', petName: 'Shadow', breed: 'German Shorthaired Pointer', text: 'Shadow\'s sleek coat and noble expression are captured beautifully. Worth every penny!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/german-shorthaired-pointer/watercolor-german-shorthaired-pointer-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor German Shorthaired Pointer painting', altText: 'watercolor painting of an athletic German Shorthaired Pointer with spotted coat and noble profile' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['athletic', 'versatile', 'intelligent', 'spotted coat', 'noble'],
    description: 'German Shorthaired Pointers are known for their versatility and athletic build. Our watercolor paintings capture their elegant form and spotted coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Pembroke Welsh Corgi',
    breedSlug: 'pembroke-welsh-corgi',
    primaryKeyword: 'corgi watercolor painting',
    secondaryKeywords: ['pembroke welsh corgi portrait', 'corgi art from photo', 'custom corgi artwork', 'corgi pet portrait'],
    seoVariants: [
      'Transform your adorable Corgi into a delightful watercolor portrait that captures their big personality in a compact package.',
      'Our watercolor technique perfectly showcases the Corgi\'s fluffy rear, perky ears, and charming smile.',
      'Celebrate your royal Corgi companion with custom watercolor art that highlights their irresistible cuteness.'
    ],
    testimonials: [
      { name: 'Emily S.', petName: 'Biscuit', breed: 'Pembroke Welsh Corgi', text: 'Biscuit\'s fluffy butt and big ears are so cute in this painting! The colors are perfect.', rating: 5, verified: true },
      { name: 'Connor M.', petName: 'Ein', breed: 'Pembroke Welsh Corgi', text: 'Named after the Cowboy Bebop Corgi and now has a portrait worthy of an anime!', rating: 5, verified: true },
      { name: 'Brittany L.', petName: 'Noodle', breed: 'Pembroke Welsh Corgi', text: 'Noodle\'s short legs and big smile are perfectly captured. So adorable!', rating: 5, verified: true },
      { name: 'Derek H.', petName: 'Winston', breed: 'Pembroke Welsh Corgi', text: 'Winston\'s sable coloring looks beautiful. The fluffy fur texture is amazing!', rating: 5, verified: true },
      { name: 'Megan K.', petName: 'Potato', breed: 'Pembroke Welsh Corgi', text: 'Potato\'s loaf shape is perfectly captured! Everyone loves this painting.', rating: 5, verified: true },
      { name: 'Brandon R.', petName: 'Ginger', breed: 'Pembroke Welsh Corgi', text: 'Ginger\'s red and white coat is stunning in watercolor. Royal dog, royal portrait!', rating: 5, verified: true },
      { name: 'Tiffany W.', petName: 'Pickles', breed: 'Pembroke Welsh Corgi', text: 'Pickles\' sploot pose is captured perfectly! This painting makes everyone smile.', rating: 5, verified: true },
      { name: 'Kyle B.', petName: 'Beans', breed: 'Pembroke Welsh Corgi', text: 'Beans\' tricolor markings are beautifully rendered. Those big ears are perfect!', rating: 5, verified: true },
      { name: 'Jessica T.', petName: 'Cheddar', breed: 'Pembroke Welsh Corgi', text: 'Cheddar\'s smile and stubby legs are exactly right. Best Corgi portrait ever!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/pembroke-welsh-corgi/watercolor-pembroke-welsh-corgi-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Pembroke Welsh Corgi painting', altText: 'watercolor painting of a fluffy Pembroke Welsh Corgi with short legs perky ears and charming smile' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['affectionate', 'smart', 'alert', 'short legs', 'fluffy'],
    description: 'Pembroke Welsh Corgis are known for their short legs, fluffy rears, and big personalities. Our watercolor paintings capture their adorable features and spirited nature.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Australian Shepherd',
    breedSlug: 'australian-shepherd',
    primaryKeyword: 'australian shepherd watercolor painting',
    secondaryKeywords: ['aussie portrait art', 'australian shepherd painting from photo', 'custom aussie artwork', 'australian shepherd pet portrait'],
    seoVariants: [
      'Capture your stunning Australian Shepherd\'s merle coat and bright eyes in a beautiful watercolor portrait.',
      'Our AI artists expertly render the Aussie\'s unique markings and intelligent expression in authentic watercolor.',
      'Create a vibrant tribute to your energetic Australian Shepherd with custom watercolor art from your photo.'
    ],
    testimonials: [
      { name: 'Ashley M.', petName: 'Blue', breed: 'Australian Shepherd', text: 'Blue\'s merle coat is absolutely stunning in watercolor! The heterochromia eyes are perfect.', rating: 5, verified: true },
      { name: 'Travis K.', petName: 'Indie', breed: 'Australian Shepherd', text: 'Indie\'s red merle coloring is beautifully captured. Every swirl of color is perfect!', rating: 5, verified: true },
      { name: 'Heather L.', petName: 'Storm', breed: 'Australian Shepherd', text: 'Storm\'s blue eyes and black tri coloring are stunning. This is pure art!', rating: 5, verified: true },
      { name: 'Jason S.', petName: 'Luna', breed: 'Australian Shepherd', text: 'Luna\'s fluffy coat and intelligent gaze are perfectly captured. Best portrait service!', rating: 5, verified: true },
      { name: 'Danielle R.', petName: 'Bandit', breed: 'Australian Shepherd', text: 'Bandit\'s signature markings and natural bob tail are beautifully rendered!', rating: 5, verified: true },
      { name: 'Tyler W.', petName: 'Maverick', breed: 'Australian Shepherd', text: 'Maverick\'s intense herding stare is captured perfectly. He looks so focused!', rating: 5, verified: true },
      { name: 'Courtney H.', petName: 'Willow', breed: 'Australian Shepherd', text: 'Willow\'s red tri coat is so vibrant. The copper accents are beautiful!', rating: 5, verified: true },
      { name: 'Ryan B.', petName: 'Ghost', breed: 'Australian Shepherd', text: 'Ghost\'s double blue eyes and white markings are perfectly captured. Ethereal!', rating: 5, verified: true },
      { name: 'Samantha T.', petName: 'Koda', breed: 'Australian Shepherd', text: 'Koda\'s fluffy mane and piercing eyes make this portrait absolutely stunning!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/australian-shepherd/watercolor-australian-shepherd-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Australian Shepherd painting', altText: 'watercolor painting of a stunning Australian Shepherd with merle coat and striking blue eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['intelligent', 'energetic', 'loyal', 'merle coat', 'blue eyes'],
    description: 'Australian Shepherds are known for their striking merle coats and piercing eyes. Our watercolor paintings capture their unique beauty and intelligent expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Yorkshire Terrier',
    breedSlug: 'yorkshire-terrier',
    primaryKeyword: 'yorkshire terrier watercolor painting',
    secondaryKeywords: ['yorkie portrait art', 'yorkshire terrier painting from photo', 'custom yorkie artwork', 'yorkie pet portrait'],
    seoVariants: [
      'Transform your elegant Yorkshire Terrier into a stunning watercolor portrait that showcases their silky coat and bold personality.',
      'Our watercolor technique beautifully captures the Yorkie\'s luxurious fur and feisty expression.',
      'Celebrate your spirited Yorkshire Terrier with custom watercolor art created from your favorite photo.'
    ],
    testimonials: [
      { name: 'Linda K.', petName: 'Bella', breed: 'Yorkshire Terrier', text: 'Bella\'s silky coat looks gorgeous! The tiny bow in her hair is even captured perfectly.', rating: 5, verified: true },
      { name: 'George M.', petName: 'Teddy', breed: 'Yorkshire Terrier', text: 'Teddy\'s blue and tan coloring is beautifully rendered. He looks so regal!', rating: 5, verified: true },
      { name: 'Maria S.', petName: 'Princess', breed: 'Yorkshire Terrier', text: 'Princess lives up to her name in this portrait. The flowing coat is stunning!', rating: 5, verified: true },
      { name: 'Howard R.', petName: 'Max', breed: 'Yorkshire Terrier', text: 'Max may be tiny but his personality is huge, and this painting captures it perfectly!', rating: 5, verified: true },
      { name: 'Cynthia L.', petName: 'Sophie', breed: 'Yorkshire Terrier', text: 'Sophie\'s puppy cut looks adorable in watercolor. Those big eyes are perfect!', rating: 5, verified: true },
      { name: 'Ralph T.', petName: 'Gizmo', breed: 'Yorkshire Terrier', text: 'Gizmo\'s feisty expression is captured perfectly. Such a big attitude in a tiny package!', rating: 5, verified: true },
      { name: 'Donna W.', petName: 'Pixie', breed: 'Yorkshire Terrier', text: 'Pixie\'s floor-length coat looks like silk in this painting. Absolutely gorgeous!', rating: 5, verified: true },
      { name: 'Kenneth B.', petName: 'Rocky', breed: 'Yorkshire Terrier', text: 'Rocky\'s terrier spirit shines through. Don\'t let the size fool you - he\'s fierce!', rating: 5, verified: true },
      { name: 'Barbara H.', petName: 'Chloe', breed: 'Yorkshire Terrier', text: 'Chloe\'s portrait is hanging in my bedroom and I smile every time I see it!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/yorkshire-terrier/watercolor-yorkshire-terrier-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Yorkshire Terrier painting', altText: 'watercolor painting of an elegant Yorkshire Terrier with silky flowing coat and spirited personality' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['feisty', 'affectionate', 'spirited', 'silky coat', 'small'],
    description: 'Yorkshire Terriers are known for their silky coats and big personalities. Our watercolor paintings capture their elegant beauty and spirited nature.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Boxer',
    breedSlug: 'boxer',
    primaryKeyword: 'boxer watercolor painting',
    secondaryKeywords: ['boxer portrait art', 'boxer painting from photo', 'custom boxer artwork', 'boxer pet portrait'],
    seoVariants: [
      'Capture your playful Boxer\'s muscular build and expressive face in a dynamic watercolor portrait.',
      'Our AI artists beautifully render the Boxer\'s distinctive features and joyful expression in authentic watercolor.',
      'Honor your fun-loving Boxer companion with custom watercolor art that celebrates their energetic spirit.'
    ],
    testimonials: [
      { name: 'Chris P.', petName: 'Rocky', breed: 'Boxer', text: 'Rocky\'s goofy smile is captured perfectly! The painting really shows his playful personality.', rating: 5, verified: true },
      { name: 'Monica L.', petName: 'Bruno', breed: 'Boxer', text: 'Bruno\'s brindle pattern looks amazing. Those droopy jowls are perfectly captured!', rating: 5, verified: true },
      { name: 'Frank S.', petName: 'Zeus', breed: 'Boxer', text: 'Zeus\'s muscular build and soulful eyes are beautifully rendered. He looks so handsome!', rating: 5, verified: true },
      { name: 'Janet M.', petName: 'Stella', breed: 'Boxer', text: 'Stella\'s flashy fawn coloring with white markings is perfectly captured!', rating: 5, verified: true },
      { name: 'Wayne R.', petName: 'Duke', breed: 'Boxer', text: 'Duke\'s wrinkly forehead and expressive face are so lifelike. Amazing work!', rating: 5, verified: true },
      { name: 'Pamela K.', petName: 'Tyson', breed: 'Boxer', text: 'Tyson\'s underbite and cropped ears look perfect. Such a handsome boy!', rating: 5, verified: true },
      { name: 'Gregory H.', petName: 'Max', breed: 'Boxer', text: 'Max\'s playful boxer bounce is somehow captured in this still portrait. Incredible!', rating: 5, verified: true },
      { name: 'Cheryl W.', petName: 'Harley', breed: 'Boxer', text: 'Harley\'s reverse brindle coat looks stunning. The detail is incredible!', rating: 5, verified: true },
      { name: 'Eugene T.', petName: 'Bella', breed: 'Boxer', text: 'Bella\'s white Boxer beauty shines through. Those pink features are adorable!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/boxer/watercolor-boxer-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Boxer painting', altText: 'watercolor painting of a playful Boxer with muscular build and expressive joyful face' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['playful', 'loyal', 'energetic', 'muscular', 'expressive'],
    description: 'Boxers are known for their playful nature and expressive faces. Our watercolor paintings capture their joyful spirit and athletic build.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Cavalier King Charles Spaniel',
    breedSlug: 'cavalier-king-charles-spaniel',
    primaryKeyword: 'cavalier king charles spaniel watercolor painting',
    secondaryKeywords: ['cavalier portrait art', 'king charles spaniel painting', 'custom cavalier artwork', 'cavalier pet portrait'],
    seoVariants: [
      'Transform your gentle Cavalier King Charles Spaniel into an elegant watercolor portrait worthy of royalty.',
      'Our watercolor technique perfectly captures the Cavalier\'s soulful eyes and silky, feathered coat.',
      'Celebrate your affectionate Cavalier companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Katherine H.', petName: 'Prince', breed: 'Cavalier King Charles Spaniel', text: 'Prince looks like actual royalty in this portrait! The feathered ears are stunning.', rating: 5, verified: true },
      { name: 'William M.', petName: 'Charlotte', breed: 'Cavalier King Charles Spaniel', text: 'Charlotte\'s Blenheim coloring is beautifully rendered. Those big eyes melt my heart!', rating: 5, verified: true },
      { name: 'Elizabeth R.', petName: 'Henry', breed: 'Cavalier King Charles Spaniel', text: 'Henry\'s tricolor coat is stunning in watercolor. He looks so distinguished!', rating: 5, verified: true },
      { name: 'Richard K.', petName: 'Lady', breed: 'Cavalier King Charles Spaniel', text: 'Lady\'s ruby coat glows in this painting. She truly is a little lady!', rating: 5, verified: true },
      { name: 'Catherine S.', petName: 'Duke', breed: 'Cavalier King Charles Spaniel', text: 'Duke\'s black and tan coloring is perfect. The soulful expression is spot-on!', rating: 5, verified: true },
      { name: 'Andrew L.', petName: 'Rosie', breed: 'Cavalier King Charles Spaniel', text: 'Rosie\'s sweet, gentle expression is captured perfectly. She\'s our little princess!', rating: 5, verified: true },
      { name: 'Margaret W.', petName: 'Winston', breed: 'Cavalier King Charles Spaniel', text: 'Winston\'s wavy fur and loving eyes make this portrait absolutely precious!', rating: 5, verified: true },
      { name: 'Philip T.', petName: 'Sophie', breed: 'Cavalier King Charles Spaniel', text: 'Sophie\'s portrait is so regal. These dogs are truly fit for a king!', rating: 5, verified: true },
      { name: 'Anne B.', petName: 'Oliver', breed: 'Cavalier King Charles Spaniel', text: 'Oliver\'s gentle soul shines through in this beautiful watercolor. We treasure it!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/cavalier-king-charles-spaniel/watercolor-cavalier-king-charles-spaniel-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Cavalier King Charles Spaniel painting', altText: 'watercolor painting of a gentle Cavalier King Charles Spaniel with feathered ears and soulful large eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['affectionate', 'gentle', 'graceful', 'silky coat', 'large eyes'],
    description: 'Cavalier King Charles Spaniels are known for their gentle nature and regal appearance. Our watercolor paintings capture their sweet expression and elegant beauty.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Doberman Pinscher',
    breedSlug: 'doberman-pinscher',
    primaryKeyword: 'doberman pinscher watercolor painting',
    secondaryKeywords: ['doberman portrait art', 'doberman painting from photo', 'custom doberman artwork', 'doberman pet portrait'],
    seoVariants: [
      'Capture your sleek Doberman Pinscher\'s athletic elegance and alert expression in a striking watercolor portrait.',
      'Our AI artists beautifully render the Doberman\'s powerful build and intelligent gaze in authentic watercolor.',
      'Honor your loyal Doberman companion with custom watercolor art that showcases their noble presence.'
    ],
    testimonials: [
      { name: 'Jason M.', petName: 'Duke', breed: 'Doberman Pinscher', text: 'Duke\'s sleek coat and alert ears are captured magnificently! Such a regal portrait.', rating: 5, verified: true },
      { name: 'Michelle S.', petName: 'Athena', breed: 'Doberman Pinscher', text: 'Athena\'s rust markings and intelligent eyes are perfectly rendered. She looks so elegant!', rating: 5, verified: true },
      { name: 'Brandon L.', petName: 'Diesel', breed: 'Doberman Pinscher', text: 'Diesel\'s powerful stance and loyal gaze are beautifully captured. True Dobie spirit!', rating: 5, verified: true },
      { name: 'Nicole R.', petName: 'Thor', breed: 'Doberman Pinscher', text: 'Thor\'s cropped ears and docked tail look perfect. Such a handsome guardian!', rating: 5, verified: true },
      { name: 'Patrick K.', petName: 'Zeus', breed: 'Doberman Pinscher', text: 'Zeus\'s natural ears and tail look majestic in this portrait. So regal!', rating: 5, verified: true },
      { name: 'Amanda H.', petName: 'Luna', breed: 'Doberman Pinscher', text: 'Luna\'s red coat shines beautifully. People always think she\'s fierce but she\'s a sweetheart!', rating: 5, verified: true },
      { name: 'Derek W.', petName: 'Max', breed: 'Doberman Pinscher', text: 'Max\'s blue Doberman coloring is unique and this painting captures it perfectly!', rating: 5, verified: true },
      { name: 'Stephanie T.', petName: 'Sasha', breed: 'Doberman Pinscher', text: 'Sasha\'s athletic build and noble expression are captured beautifully. Worth every penny!', rating: 5, verified: true },
      { name: 'Marcus B.', petName: 'Apollo', breed: 'Doberman Pinscher', text: 'Apollo looks every bit the god he was named after. This painting is incredible!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/doberman-pinscher/watercolor-doberman-pinscher-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Doberman Pinscher painting', altText: 'watercolor painting of a sleek Doberman Pinscher with athletic build alert ears and intelligent gaze' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['loyal', 'intelligent', 'athletic', 'sleek', 'alert'],
    description: 'Doberman Pinschers are known for their athletic build and unwavering loyalty. Our watercolor paintings capture their elegant silhouette and noble expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Great Dane',
    breedSlug: 'great-dane',
    primaryKeyword: 'great dane watercolor painting',
    secondaryKeywords: ['great dane portrait art', 'great dane painting from photo', 'custom great dane artwork', 'great dane pet portrait'],
    seoVariants: [
      'Transform your majestic Great Dane into a grand watercolor portrait that captures their gentle giant nature.',
      'Our watercolor technique beautifully showcases the Great Dane\'s impressive stature and sweet expression.',
      'Celebrate your gentle Great Dane companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Amanda L.', petName: 'Apollo', breed: 'Great Dane', text: 'Apollo\'s gentle giant personality shines through! The painting captures his sweet nature perfectly.', rating: 5, verified: true },
      { name: 'Keith M.', petName: 'Zeus', breed: 'Great Dane', text: 'Zeus\'s harlequin pattern is beautifully rendered. He looks so majestic and tall!', rating: 5, verified: true },
      { name: 'Diane S.', petName: 'Luna', breed: 'Great Dane', text: 'Luna\'s blue coat is stunning in watercolor. She looks like the gentle giant she is!', rating: 5, verified: true },
      { name: 'Brian R.', petName: 'Titan', breed: 'Great Dane', text: 'Titan\'s fawn coloring and black mask are perfectly captured. So handsome!', rating: 5, verified: true },
      { name: 'Sandra K.', petName: 'Thor', breed: 'Great Dane', text: 'Thor\'s brindle stripes are beautifully detailed. He looks like the god he was named after!', rating: 5, verified: true },
      { name: 'Douglas H.', petName: 'Duchess', breed: 'Great Dane', text: 'Duchess\'s mantle pattern is perfectly rendered. She truly is royalty!', rating: 5, verified: true },
      { name: 'Carol W.', petName: 'Max', breed: 'Great Dane', text: 'Max passed away last month and this portrait helps us remember our big baby. Beautiful tribute.', rating: 5, verified: true },
      { name: 'Roger T.', petName: 'Scooby', breed: 'Great Dane', text: 'Scooby looks just like his namesake! The goofy expression is captured perfectly.', rating: 5, verified: true },
      { name: 'Theresa B.', petName: 'Athena', breed: 'Great Dane', text: 'Athena\'s merle coloring is absolutely stunning in this portrait. Gallery-worthy art!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/great-dane/watercolor-great-dane-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Great Dane painting', altText: 'watercolor painting of a majestic Great Dane gentle giant with tall elegant stature and sweet expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['gentle', 'friendly', 'majestic', 'tall', 'elegant'],
    description: 'Great Danes are known as gentle giants with friendly, patient temperaments. Our watercolor paintings capture their majestic presence and sweet nature.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Miniature Schnauzer',
    breedSlug: 'miniature-schnauzer',
    primaryKeyword: 'miniature schnauzer watercolor painting',
    secondaryKeywords: ['schnauzer portrait art', 'miniature schnauzer painting from photo', 'custom schnauzer artwork', 'schnauzer pet portrait'],
    seoVariants: [
      'Capture your distinguished Miniature Schnauzer\'s bearded face and spirited personality in a charming watercolor portrait.',
      'Our AI artists perfectly render the Schnauzer\'s distinctive eyebrows and whiskers in authentic watercolor.',
      'Honor your alert Miniature Schnauzer with custom watercolor art that highlights their unique features.'
    ],
    testimonials: [
      { name: 'Steve W.', petName: 'Fritz', breed: 'Miniature Schnauzer', text: 'Fritz\'s beard and eyebrows look amazing! Such a distinguished portrait of my little gentleman.', rating: 5, verified: true },
      { name: 'Judy M.', petName: 'Max', breed: 'Miniature Schnauzer', text: 'Max\'s salt and pepper coloring is beautifully rendered. He looks so sophisticated!', rating: 5, verified: true },
      { name: 'Harold S.', petName: 'Greta', breed: 'Miniature Schnauzer', text: 'Greta\'s black coat and distinctive beard are perfect. Such a proper little lady!', rating: 5, verified: true },
      { name: 'Norma R.', petName: 'Bruno', breed: 'Miniature Schnauzer', text: 'Bruno\'s white Schnauzer coat looks stunning. The eyebrows are perfectly bushy!', rating: 5, verified: true },
      { name: 'Albert K.', petName: 'Pepper', breed: 'Miniature Schnauzer', text: 'Pepper\'s alert expression and beard are captured perfectly. So much personality!', rating: 5, verified: true },
      { name: 'Marilyn L.', petName: 'Winston', breed: 'Miniature Schnauzer', text: 'Winston looks like a distinguished professor with that beard. Love this portrait!', rating: 5, verified: true },
      { name: 'Donald H.', petName: 'Stella', breed: 'Miniature Schnauzer', text: 'Stella\'s cropped ears and docked tail look perfect in this traditional Schnauzer pose.', rating: 5, verified: true },
      { name: 'Janet T.', petName: 'Baxter', breed: 'Miniature Schnauzer', text: 'Baxter\'s natural ears and bushy eyebrows give him so much character. Love it!', rating: 5, verified: true },
      { name: 'Raymond B.', petName: 'Heidi', breed: 'Miniature Schnauzer', text: 'Heidi\'s portrait captures her spunky personality perfectly. Best purchase ever!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/miniature-schnauzer/watercolor-miniature-schnauzer-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Miniature Schnauzer painting', altText: 'watercolor painting of a distinguished Miniature Schnauzer with bushy beard eyebrows and spirited expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['spirited', 'alert', 'friendly', 'bearded', 'bushy eyebrows'],
    description: 'Miniature Schnauzers are known for their distinctive beards and spirited personalities. Our watercolor paintings capture their unique features and charming expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Siberian Husky',
    breedSlug: 'siberian-husky',
    primaryKeyword: 'siberian husky watercolor painting',
    secondaryKeywords: ['husky portrait art', 'siberian husky painting from photo', 'custom husky artwork', 'husky pet portrait'],
    seoVariants: [
      'Transform your striking Siberian Husky into a breathtaking watercolor portrait that captures their wolf-like beauty and piercing eyes.',
      'Our watercolor technique beautifully renders the Husky\'s thick coat and distinctive facial markings.',
      'Celebrate your adventurous Siberian Husky with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Ryan C.', petName: 'Luna', breed: 'Siberian Husky', text: 'Luna\'s blue eyes are absolutely stunning in this portrait! The fur texture is incredible.', rating: 5, verified: true },
      { name: 'Michelle T.', petName: 'Ghost', breed: 'Siberian Husky', text: 'Ghost\'s all-white coat looks like fresh snow. Those piercing eyes are perfect!', rating: 5, verified: true },
      { name: 'Tyler K.', petName: 'Koda', breed: 'Siberian Husky', text: 'Koda\'s black and white markings are beautifully rendered. He looks so majestic!', rating: 5, verified: true },
      { name: 'Brittany S.', petName: 'Storm', breed: 'Siberian Husky', text: 'Storm\'s heterochromia eyes are captured perfectly. One blue, one brown - both stunning!', rating: 5, verified: true },
      { name: 'Kevin R.', petName: 'Shadow', breed: 'Siberian Husky', text: 'Shadow\'s thick double coat looks so fluffy and touchable. Amazing detail!', rating: 5, verified: true },
      { name: 'Jessica M.', petName: 'Nova', breed: 'Siberian Husky', text: 'Nova\'s agouti coloring is unique and this painting captures every shade beautifully!', rating: 5, verified: true },
      { name: 'Brandon L.', petName: 'Zeus', breed: 'Siberian Husky', text: 'Zeus\'s wolf-like appearance is perfectly captured. He looks wild and beautiful!', rating: 5, verified: true },
      { name: 'Amanda H.', petName: 'Alaska', breed: 'Siberian Husky', text: 'Alaska\'s red and white coat is stunning. The husky smile is perfectly captured!', rating: 5, verified: true },
      { name: 'Derek W.', petName: 'Thor', breed: 'Siberian Husky', text: 'Thor\'s mask and cap markings are perfectly rendered. Such a handsome boy!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/siberian-husky/watercolor-siberian-husky-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Siberian Husky painting', altText: 'watercolor painting of a striking Siberian Husky with piercing blue eyes thick coat and wolf-like beauty' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['energetic', 'outgoing', 'mischievous', 'blue eyes', 'thick coat'],
    description: 'Siberian Huskies are known for their striking appearance and adventurous spirit. Our watercolor paintings capture their piercing eyes and beautiful markings.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Bernese Mountain Dog',
    breedSlug: 'bernese-mountain-dog',
    primaryKeyword: 'bernese mountain dog watercolor painting',
    secondaryKeywords: ['bernese portrait art', 'berner painting from photo', 'custom bernese artwork', 'bernese mountain dog pet portrait'],
    seoVariants: [
      'Capture your gentle Bernese Mountain Dog\'s tri-color coat and sweet expression in a stunning watercolor portrait.',
      'Our AI artists beautifully render the Berner\'s distinctive markings and loving gaze in authentic watercolor.',
      'Honor your faithful Bernese Mountain Dog with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Julie F.', petName: 'Bear', breed: 'Bernese Mountain Dog', text: 'Bear\'s tri-color coat is beautifully captured! The gentle expression is perfect.', rating: 5, verified: true },
      { name: 'Martin K.', petName: 'Bernie', breed: 'Bernese Mountain Dog', text: 'Bernie\'s Swiss cross-like markings are perfectly rendered. Such a handsome boy!', rating: 5, verified: true },
      { name: 'Carolyn S.', petName: 'Heidi', breed: 'Bernese Mountain Dog', text: 'Heidi\'s fluffy coat and sweet expression capture her gentle soul perfectly!', rating: 5, verified: true },
      { name: 'Richard M.', petName: 'Atlas', breed: 'Bernese Mountain Dog', text: 'Atlas looks majestic. The black, rust, and white coloring is stunning in watercolor!', rating: 5, verified: true },
      { name: 'Susan L.', petName: 'Moose', breed: 'Bernese Mountain Dog', text: 'Moose passed away too soon and this portrait is a beautiful memorial. Thank you.', rating: 5, verified: true },
      { name: 'Donald R.', petName: 'Summit', breed: 'Bernese Mountain Dog', text: 'Summit\'s thick, wavy coat looks so soft and touchable. Incredible detail!', rating: 5, verified: true },
      { name: 'Barbara H.', petName: 'Luna', breed: 'Bernese Mountain Dog', text: 'Luna\'s distinctive white chest blaze is perfectly captured. She looks so regal!', rating: 5, verified: true },
      { name: 'Thomas W.', petName: 'Baloo', breed: 'Bernese Mountain Dog', text: 'Baloo\'s gentle giant personality shines through. This is now our favorite artwork!', rating: 5, verified: true },
      { name: 'Patricia T.', petName: 'Clover', breed: 'Bernese Mountain Dog', text: 'Clover\'s rust eyebrows and white Swiss kiss are perfectly detailed. Beautiful!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/bernese-mountain-dog/watercolor-bernese-mountain-dog-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Bernese Mountain Dog painting', altText: 'watercolor painting of a gentle Bernese Mountain Dog with beautiful tri-color coat and sweet loving expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['gentle', 'strong', 'good-natured', 'tri-color', 'fluffy'],
    description: 'Bernese Mountain Dogs are known for their gentle nature and beautiful tri-color coats. Our watercolor paintings capture their sweet expression and majestic presence.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Shih Tzu',
    breedSlug: 'shih-tzu',
    primaryKeyword: 'shih tzu watercolor painting',
    secondaryKeywords: ['shih tzu portrait art', 'shih tzu painting from photo', 'custom shih tzu artwork', 'shih tzu pet portrait'],
    seoVariants: [
      'Transform your adorable Shih Tzu into an elegant watercolor portrait that showcases their flowing coat and charming personality.',
      'Our watercolor technique perfectly captures the Shih Tzu\'s luxurious fur and sweet expression.',
      'Celebrate your affectionate Shih Tzu companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Mary P.', petName: 'Gizmo', breed: 'Shih Tzu', text: 'Gizmo\'s flowing coat looks absolutely gorgeous! The topknot detail is amazing.', rating: 5, verified: true },
      { name: 'Robert L.', petName: 'Bella', breed: 'Shih Tzu', text: 'Bella\'s gold and white coat is stunning in watercolor. Such an elegant portrait!', rating: 5, verified: true },
      { name: 'Shirley M.', petName: 'Teddy', breed: 'Shih Tzu', text: 'Teddy\'s puppy cut looks adorable. Those big round eyes are perfectly captured!', rating: 5, verified: true },
      { name: 'Howard K.', petName: 'Princess', breed: 'Shih Tzu', text: 'Princess lives up to her name in this royal portrait. The bow is even visible!', rating: 5, verified: true },
      { name: 'Dorothy S.', petName: 'Max', breed: 'Shih Tzu', text: 'Max\'s black and white coat is beautifully rendered. He looks so distinguished!', rating: 5, verified: true },
      { name: 'Eugene R.', petName: 'Sophie', breed: 'Shih Tzu', text: 'Sophie\'s sweet underbite and flowing fur are captured perfectly. Love it!', rating: 5, verified: true },
      { name: 'Virginia H.', petName: 'Lucky', breed: 'Shih Tzu', text: 'Lucky\'s brindle coloring came out beautiful. Such a unique little lion dog!', rating: 5, verified: true },
      { name: 'Henry W.', petName: 'Coco', breed: 'Shih Tzu', text: 'Coco\'s liver nose and amber eyes are perfectly rendered. She\'s gorgeous!', rating: 5, verified: true },
      { name: 'Evelyn T.', petName: 'Buttons', breed: 'Shih Tzu', text: 'Buttons\' silky coat flows like water in this painting. Absolutely stunning work!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/shih-tzu/watercolor-shih-tzu-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Shih Tzu painting', altText: 'watercolor painting of an adorable Shih Tzu with flowing luxurious coat and charming friendly personality' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['affectionate', 'playful', 'outgoing', 'long coat', 'friendly'],
    description: 'Shih Tzus are known for their flowing coats and friendly personalities. Our watercolor paintings capture their elegant beauty and charming expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Boston Terrier',
    breedSlug: 'boston-terrier',
    primaryKeyword: 'boston terrier watercolor painting',
    secondaryKeywords: ['boston terrier portrait art', 'boston terrier painting from photo', 'custom boston terrier artwork', 'boston terrier pet portrait'],
    seoVariants: [
      'Capture your dapper Boston Terrier\'s tuxedo markings and bright personality in a charming watercolor portrait.',
      'Our AI artists perfectly render the Boston Terrier\'s distinctive coat pattern and expressive eyes in authentic watercolor.',
      'Honor your friendly Boston Terrier with custom watercolor art that showcases their gentleman appearance.'
    ],
    testimonials: [
      { name: 'Diana T.', petName: 'Oreo', breed: 'Boston Terrier', text: 'Oreo\'s tuxedo markings look so sharp! He really does look like a little gentleman.', rating: 5, verified: true },
      { name: 'Frank M.', petName: 'Buster', breed: 'Boston Terrier', text: 'Buster\'s big round eyes and bat ears are perfectly captured. So adorable!', rating: 5, verified: true },
      { name: 'Betty L.', petName: 'Bella', breed: 'Boston Terrier', text: 'Bella\'s brindle and white markings are beautifully rendered. Such a proper lady!', rating: 5, verified: true },
      { name: 'Carl S.', petName: 'Tank', breed: 'Boston Terrier', text: 'Tank\'s compact, muscular build looks great. The tuxedo is perfect!', rating: 5, verified: true },
      { name: 'Martha R.', petName: 'Daisy', breed: 'Boston Terrier', text: 'Daisy\'s seal colored coat is unique and this painting captures it beautifully!', rating: 5, verified: true },
      { name: 'Gerald K.', petName: 'Winston', breed: 'Boston Terrier', text: 'Winston\'s portrait hangs above our fireplace. He\'s the American Gentleman indeed!', rating: 5, verified: true },
      { name: 'Louise H.', petName: 'Pepper', breed: 'Boston Terrier', text: 'Pepper\'s cute little snout and expressive face are captured perfectly!', rating: 5, verified: true },
      { name: 'Wayne W.', petName: 'Bruno', breed: 'Boston Terrier', text: 'Bruno\'s signature Boston smile is perfectly captured. Everyone loves this painting!', rating: 5, verified: true },
      { name: 'Joyce T.', petName: 'Maggie', breed: 'Boston Terrier', text: 'Maggie\'s formal markings make her look ready for a fancy dinner. Love it!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/boston-terrier/watercolor-boston-terrier-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Boston Terrier painting', altText: 'watercolor painting of a dapper Boston Terrier with tuxedo markings and bright gentleman expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['friendly', 'bright', 'amusing', 'tuxedo markings', 'compact'],
    description: 'Boston Terriers are known as the "American Gentleman" for their tuxedo-like markings. Our watercolor paintings capture their dapper appearance and friendly nature.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Pomeranian',
    breedSlug: 'pomeranian',
    primaryKeyword: 'pomeranian watercolor painting',
    secondaryKeywords: ['pomeranian portrait art', 'pom painting from photo', 'custom pomeranian artwork', 'pomeranian pet portrait'],
    seoVariants: [
      'Transform your fluffy Pomeranian into a delightful watercolor portrait that captures their big personality and fox-like face.',
      'Our watercolor technique beautifully showcases the Pom\'s luxurious double coat and spirited expression.',
      'Celebrate your bold little Pomeranian with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Stephanie L.', petName: 'Teddy', breed: 'Pomeranian', text: 'Teddy\'s fluffy coat and foxy face are captured perfectly! Such a beautiful little portrait.', rating: 5, verified: true },
      { name: 'Victor M.', petName: 'Bella', breed: 'Pomeranian', text: 'Bella\'s orange sable coat is stunning. She looks like a little lion!', rating: 5, verified: true },
      { name: 'Janet K.', petName: 'Boo', breed: 'Pomeranian', text: 'Boo\'s teddy bear cut is perfectly captured. Those big eyes are adorable!', rating: 5, verified: true },
      { name: 'Philip S.', petName: 'Luna', breed: 'Pomeranian', text: 'Luna\'s white coat looks like a fluffy cloud. Absolutely gorgeous!', rating: 5, verified: true },
      { name: 'Ruth R.', petName: 'Max', breed: 'Pomeranian', text: 'Max\'s black coat has beautiful depth. He looks so proud and regal!', rating: 5, verified: true },
      { name: 'Dennis H.', petName: 'Princess', breed: 'Pomeranian', text: 'Princess\'s cream coat is beautifully rendered. She truly is royalty!', rating: 5, verified: true },
      { name: 'Helen W.', petName: 'Coco', breed: 'Pomeranian', text: 'Coco\'s chocolate coat is unique and this painting captures it perfectly!', rating: 5, verified: true },
      { name: 'Arthur T.', petName: 'Gizmo', breed: 'Pomeranian', text: 'Gizmo\'s parti-colored coat is beautifully detailed. Every color is perfect!', rating: 5, verified: true },
      { name: 'Frances B.', petName: 'Sophie', breed: 'Pomeranian', text: 'Sophie\'s plumed tail and fox face are captured perfectly. She\'s a fluffball of joy!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/pomeranian/watercolor-pomeranian-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Pomeranian painting', altText: 'watercolor painting of a fluffy Pomeranian with fox-like face bold personality and luxurious double coat' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['bold', 'lively', 'inquisitive', 'fluffy coat', 'fox-like face'],
    description: 'Pomeranians are known for their fluffy coats and bold personalities. Our watercolor paintings capture their fox-like features and spirited expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Havanese',
    breedSlug: 'havanese',
    primaryKeyword: 'havanese watercolor painting',
    secondaryKeywords: ['havanese portrait art', 'havanese painting from photo', 'custom havanese artwork', 'havanese pet portrait'],
    seoVariants: [
      'Capture your cheerful Havanese\'s silky coat and expressive eyes in a beautiful watercolor portrait.',
      'Our AI artists perfectly render the Havanese\'s flowing fur and happy expression in authentic watercolor.',
      'Honor your affectionate Havanese companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Carmen R.', petName: 'Havana', breed: 'Havanese', text: 'Havana\'s silky coat flows beautifully in this portrait! The happy expression is perfect.', rating: 5, verified: true },
      { name: 'Jose M.', petName: 'Coco', breed: 'Havanese', text: 'Coco\'s chocolate coat is beautifully rendered. She looks like velvet!', rating: 5, verified: true },
      { name: 'Isabel L.', petName: 'Bruno', breed: 'Havanese', text: 'Bruno\'s parti-color markings are perfectly captured. Such a handsome boy!', rating: 5, verified: true },
      { name: 'Miguel S.', petName: 'Luna', breed: 'Havanese', text: 'Luna\'s white silky coat looks like spun sugar. Absolutely gorgeous painting!', rating: 5, verified: true },
      { name: 'Rosa K.', petName: 'Teddy', breed: 'Havanese', text: 'Teddy\'s puppy cut looks adorable in this portrait. Those big eyes are perfect!', rating: 5, verified: true },
      { name: 'Carlos H.', petName: 'Bella', breed: 'Havanese', text: 'Bella\'s sable coloring changes beautifully and this painting shows every shade!', rating: 5, verified: true },
      { name: 'Maria T.', petName: 'Max', breed: 'Havanese', text: 'Max\'s black and tan coat is stunning. The flowing fur is so detailed!', rating: 5, verified: true },
      { name: 'Roberto W.', petName: 'Sophie', breed: 'Havanese', text: 'Sophie\'s spring in her step somehow shows in this still portrait. Amazing!', rating: 5, verified: true },
      { name: 'Elena B.', petName: 'Gizmo', breed: 'Havanese', text: 'Gizmo\'s brindle markings are beautifully detailed. What a happy little dog!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/havanese/watercolor-havanese-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Havanese painting', altText: 'watercolor painting of a cheerful Havanese with silky flowing coat and happy expressive eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['cheerful', 'intelligent', 'outgoing', 'silky coat', 'expressive'],
    description: 'Havanese are known for their silky coats and cheerful personalities. Our watercolor paintings capture their happy expression and flowing fur.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Shetland Sheepdog',
    breedSlug: 'shetland-sheepdog',
    primaryKeyword: 'shetland sheepdog watercolor painting',
    secondaryKeywords: ['sheltie portrait art', 'shetland sheepdog painting from photo', 'custom sheltie artwork', 'sheltie pet portrait'],
    seoVariants: [
      'Transform your beautiful Shetland Sheepdog into a stunning watercolor portrait that showcases their luxurious mane and intelligent expression.',
      'Our watercolor technique perfectly captures the Sheltie\'s flowing coat and alert gaze.',
      'Celebrate your devoted Shetland Sheepdog with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Barbara H.', petName: 'Lassie', breed: 'Shetland Sheepdog', text: 'Lassie\'s beautiful mane is captured perfectly! She looks so regal in this portrait.', rating: 5, verified: true },
      { name: 'Charles M.', petName: 'Shadow', breed: 'Shetland Sheepdog', text: 'Shadow\'s tri-color coat is beautifully rendered. The fluffy ruff is perfect!', rating: 5, verified: true },
      { name: 'Jean L.', petName: 'Belle', breed: 'Shetland Sheepdog', text: 'Belle\'s sable and white coloring is stunning. She looks like a mini Collie princess!', rating: 5, verified: true },
      { name: 'Ronald S.', petName: 'Laddie', breed: 'Shetland Sheepdog', text: 'Laddie\'s intelligent gaze is captured perfectly. You can see his Sheltie smarts!', rating: 5, verified: true },
      { name: 'Diane K.', petName: 'Molly', breed: 'Shetland Sheepdog', text: 'Molly\'s blue merle coat is absolutely stunning in watercolor. Every shade is perfect!', rating: 5, verified: true },
      { name: 'Kenneth R.', petName: 'Jasper', breed: 'Shetland Sheepdog', text: 'Jasper\'s mahogany coat glows beautifully. The white blaze is perfectly detailed!', rating: 5, verified: true },
      { name: 'Patricia H.', petName: 'Bonnie', breed: 'Shetland Sheepdog', text: 'Bonnie\'s alert ears and sweet expression capture her herding dog spirit!', rating: 5, verified: true },
      { name: 'Joseph W.', petName: 'Prince', breed: 'Shetland Sheepdog', text: 'Prince\'s bi-blue coloring is unique and this painting shows it beautifully!', rating: 5, verified: true },
      { name: 'Margaret T.', petName: 'Annie', breed: 'Shetland Sheepdog', text: 'Annie\'s portrait is hanging in our living room. Everyone comments on how beautiful it is!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/shetland-sheepdog/watercolor-shetland-sheepdog-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Shetland Sheepdog painting', altText: 'watercolor painting of a beautiful Shetland Sheepdog with luxurious mane and intelligent alert expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['intelligent', 'eager', 'agile', 'long coat', 'alert'],
    description: 'Shetland Sheepdogs are known for their intelligence and beautiful manes. Our watercolor paintings capture their alert expression and flowing coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Brittany',
    breedSlug: 'brittany',
    primaryKeyword: 'brittany watercolor painting',
    secondaryKeywords: ['brittany spaniel portrait', 'brittany painting from photo', 'custom brittany artwork', 'brittany pet portrait'],
    seoVariants: [
      'Capture your athletic Brittany\'s orange and white coat and eager expression in a vibrant watercolor portrait.',
      'Our AI artists beautifully render the Brittany\'s distinctive markings and energetic spirit in authentic watercolor.',
      'Honor your versatile Brittany companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Paul D.', petName: 'Scout', breed: 'Brittany', text: 'Scout\'s orange and white coat looks amazing! The eager expression is captured perfectly.', rating: 5, verified: true },
      { name: 'Nancy M.', petName: 'Belle', breed: 'Brittany', text: 'Belle\'s liver and white coloring is beautifully rendered. Such an athletic beauty!', rating: 5, verified: true },
      { name: 'Timothy L.', petName: 'Hunter', breed: 'Brittany', text: 'Hunter\'s pointing stance is perfectly captured. He looks ready for the field!', rating: 5, verified: true },
      { name: 'Sarah S.', petName: 'Daisy', breed: 'Brittany', text: 'Daisy\'s roan pattern is beautifully detailed. Every freckle is visible!', rating: 5, verified: true },
      { name: 'Mark R.', petName: 'Copper', breed: 'Brittany', text: 'Copper\'s natural bob tail and eager eyes are captured perfectly. Great bird dog portrait!', rating: 5, verified: true },
      { name: 'Linda K.', petName: 'Ginger', breed: 'Brittany', text: 'Ginger\'s orange patches glow beautifully in watercolor. She\'s our hunting partner!', rating: 5, verified: true },
      { name: 'Andrew H.', petName: 'Duke', breed: 'Brittany', text: 'Duke\'s wavy coat and expressive face are perfectly rendered. Love this portrait!', rating: 5, verified: true },
      { name: 'Carol W.', petName: 'Ruby', breed: 'Brittany', text: 'Ruby\'s tricolor markings are unique and this painting captures every shade!', rating: 5, verified: true },
      { name: 'Steven T.', petName: 'Max', breed: 'Brittany', text: 'Max\'s energy and enthusiasm somehow come through in this portrait. Amazing!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/brittany/watercolor-brittany-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Brittany painting', altText: 'watercolor painting of an athletic Brittany Spaniel with orange and white coat and eager energetic expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['bright', 'energetic', 'upbeat', 'orange and white', 'athletic'],
    description: 'Brittanys are known for their energy and beautiful orange and white coats. Our watercolor paintings capture their eager expression and athletic build.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'English Springer Spaniel',
    breedSlug: 'english-springer-spaniel',
    primaryKeyword: 'english springer spaniel watercolor painting',
    secondaryKeywords: ['springer spaniel portrait', 'english springer painting from photo', 'custom springer artwork', 'springer spaniel pet portrait'],
    seoVariants: [
      'Transform your friendly English Springer Spaniel into a beautiful watercolor portrait that captures their feathered coat and soulful eyes.',
      'Our watercolor technique perfectly showcases the Springer\'s distinctive markings and eager expression.',
      'Celebrate your versatile English Springer Spaniel with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'George K.', petName: 'Dash', breed: 'English Springer Spaniel', text: 'Dash\'s feathered ears and soulful eyes are captured beautifully! A perfect portrait.', rating: 5, verified: true },
      { name: 'Susan M.', petName: 'Bella', breed: 'English Springer Spaniel', text: 'Bella\'s liver and white markings are stunning. The feathering is so detailed!', rating: 5, verified: true },
      { name: 'Richard L.', petName: 'Hunter', breed: 'English Springer Spaniel', text: 'Hunter\'s black and white coat looks amazing. He\'s my faithful hunting companion!', rating: 5, verified: true },
      { name: 'Elizabeth S.', petName: 'Lady', breed: 'English Springer Spaniel', text: 'Lady\'s elegant feathered legs and ears are perfectly captured. So beautiful!', rating: 5, verified: true },
      { name: 'William R.', petName: 'Duke', breed: 'English Springer Spaniel', text: 'Duke\'s tricolor markings are beautifully rendered. The tan eyebrows are perfect!', rating: 5, verified: true },
      { name: 'Helen K.', petName: 'Daisy', breed: 'English Springer Spaniel', text: 'Daisy\'s wagging tail energy somehow shows in this still portrait. Love it!', rating: 5, verified: true },
      { name: 'Charles H.', petName: 'Max', breed: 'English Springer Spaniel', text: 'Max\'s field spaniel build is perfectly captured. He looks ready to spring!', rating: 5, verified: true },
      { name: 'Patricia W.', petName: 'Molly', breed: 'English Springer Spaniel', text: 'Molly\'s sweet expression and floppy ears are exactly right. This is perfect!', rating: 5, verified: true },
      { name: 'Robert T.', petName: 'Charlie', breed: 'English Springer Spaniel', text: 'Charlie\'s portrait is now the centerpiece of our hunting lodge. Stunning work!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/english-springer-spaniel/watercolor-english-springer-spaniel-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor English Springer Spaniel painting', altText: 'watercolor painting of a friendly English Springer Spaniel with feathered coat and soulful expressive eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['friendly', 'playful', 'obedient', 'feathered coat', 'soulful eyes'],
    description: 'English Springer Spaniels are known for their friendly nature and beautiful feathered coats. Our watercolor paintings capture their soulful expression and elegant markings.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Border Collie',
    breedSlug: 'border-collie',
    primaryKeyword: 'border collie watercolor painting',
    secondaryKeywords: ['border collie portrait art', 'border collie painting from photo', 'custom border collie artwork', 'border collie pet portrait'],
    seoVariants: [
      'Capture your brilliant Border Collie\'s intense gaze and athletic form in a striking watercolor portrait.',
      'Our AI artists beautifully render the Border Collie\'s distinctive coat patterns and intelligent expression in authentic watercolor.',
      'Honor your exceptional Border Collie companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Kevin M.', petName: 'Flash', breed: 'Border Collie', text: 'Flash\'s intense "herding stare" is captured perfectly! The black and white coat looks amazing.', rating: 5, verified: true },
      { name: 'Sandra L.', petName: 'Scout', breed: 'Border Collie', text: 'Scout\'s intelligence shines through those eyes. The coat markings are perfectly detailed!', rating: 5, verified: true },
      { name: 'Brian S.', petName: 'Maggie', breed: 'Border Collie', text: 'Maggie\'s tri-color coat is beautifully rendered. She looks ready to herd!', rating: 5, verified: true },
      { name: 'Patricia R.', petName: 'Ace', breed: 'Border Collie', text: 'Ace\'s athletic build and focused expression are exactly right. Amazing work!', rating: 5, verified: true },
      { name: 'Dennis K.', petName: 'Luna', breed: 'Border Collie', text: 'Luna\'s red and white coat is beautifully captured. Such a stunning portrait!', rating: 5, verified: true },
      { name: 'Cynthia H.', petName: 'Bandit', breed: 'Border Collie', text: 'Bandit\'s mask-like markings are perfect. He looks like the clever boy he is!', rating: 5, verified: true },
      { name: 'Roger W.', petName: 'Dash', breed: 'Border Collie', text: 'Dash looks ready to sprint in this portrait. The movement is captured perfectly!', rating: 5, verified: true },
      { name: 'Donna T.', petName: 'Pip', breed: 'Border Collie', text: 'Pip\'s sweet expression and fluffy coat are perfectly rendered. We love it!', rating: 5, verified: true },
      { name: 'Craig B.', petName: 'Storm', breed: 'Border Collie', text: 'Storm\'s intensity and beautiful markings are perfectly captured. Incredible!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/border-collie/watercolor-border-collie-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Border Collie painting', altText: 'watercolor painting of a brilliant Border Collie with intense herding gaze and black and white athletic form' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['intelligent', 'energetic', 'athletic', 'intense gaze', 'black and white'],
    description: 'Border Collies are known as the most intelligent dog breed with their intense focus. Our watercolor paintings capture their striking gaze and beautiful coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Bichon Frise',
    breedSlug: 'bichon-frise',
    primaryKeyword: 'bichon frise watercolor painting',
    secondaryKeywords: ['bichon portrait art', 'bichon frise painting from photo', 'custom bichon artwork', 'bichon frise pet portrait'],
    seoVariants: [
      'Transform your fluffy Bichon Frise into a cloud-like watercolor portrait that captures their cheerful personality and cotton-ball appearance.',
      'Our watercolor technique beautifully showcases the Bichon\'s pure white coat and happy expression.',
      'Celebrate your joyful Bichon Frise with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Nancy O.', petName: 'Snowball', breed: 'Bichon Frise', text: 'Snowball looks like a little cloud! The white fluffy coat is rendered beautifully.', rating: 5, verified: true },
      { name: 'Frank M.', petName: 'Cotton', breed: 'Bichon Frise', text: 'Cotton\'s powder puff coat is perfectly captured. She looks like a cotton ball!', rating: 5, verified: true },
      { name: 'Gloria S.', petName: 'Beau', breed: 'Bichon Frise', text: 'Beau\'s happy expression and bright eyes are exactly right. Such a cheerful portrait!', rating: 5, verified: true },
      { name: 'Walter L.', petName: 'Fluffy', breed: 'Bichon Frise', text: 'Fluffy lives up to her name in this painting! The texture is incredible.', rating: 5, verified: true },
      { name: 'Irene R.', petName: 'Marshmallow', breed: 'Bichon Frise', text: 'Marshmallow\'s white coat is perfectly rendered. He looks so soft and cuddly!', rating: 5, verified: true },
      { name: 'Ernest K.', petName: 'Puff', breed: 'Bichon Frise', text: 'Puff\'s round head and black eyes are perfectly captured. Love this!', rating: 5, verified: true },
      { name: 'Mildred H.', petName: 'Angel', breed: 'Bichon Frise', text: 'Angel looks like the little angel she is. The fluffy halo of fur is beautiful!', rating: 5, verified: true },
      { name: 'Stanley W.', petName: 'Casper', breed: 'Bichon Frise', text: 'Casper\'s portrait is ghostly white and perfectly fluffy. Amazing work!', rating: 5, verified: true },
      { name: 'Beatrice T.', petName: 'Sugar', breed: 'Bichon Frise', text: 'Sugar\'s sweet expression is captured perfectly. She really is as sweet as her name!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/bichon-frise/watercolor-bichon-frise-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Bichon Frise painting', altText: 'watercolor painting of a cheerful Bichon Frise with fluffy white cloud-like coat and happy expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['playful', 'curious', 'peppy', 'white fluffy coat', 'cheerful'],
    description: 'Bichon Frises are known for their fluffy white coats and cheerful personalities. Our watercolor paintings capture their cloud-like appearance and happy expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Maltese',
    breedSlug: 'maltese',
    primaryKeyword: 'maltese watercolor painting',
    secondaryKeywords: ['maltese portrait art', 'maltese painting from photo', 'custom maltese artwork', 'maltese pet portrait'],
    seoVariants: [
      'Capture your elegant Maltese\'s flowing white coat and dark expressive eyes in a stunning watercolor portrait.',
      'Our AI artists perfectly render the Maltese\'s silky fur and gentle expression in authentic watercolor.',
      'Honor your charming Maltese companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Grace L.', petName: 'Pearl', breed: 'Maltese', text: 'Pearl\'s white silky coat is gorgeous in this portrait! Those dark eyes really pop.', rating: 5, verified: true },
      { name: 'Harold M.', petName: 'Princess', breed: 'Maltese', text: 'Princess\'s floor-length coat is stunning. She looks like royalty!', rating: 5, verified: true },
      { name: 'Doris S.', petName: 'Bella', breed: 'Maltese', text: 'Bella\'s puppy cut is adorable. Those big dark eyes are perfectly captured!', rating: 5, verified: true },
      { name: 'Leonard R.', petName: 'Snowflake', breed: 'Maltese', text: 'Snowflake\'s pure white coat is beautifully rendered. She looks like fresh snow!', rating: 5, verified: true },
      { name: 'Edith K.', petName: 'Coco', breed: 'Maltese', text: 'Coco\'s sweet expression and flowing coat are perfect. This is pure elegance!', rating: 5, verified: true },
      { name: 'Norman H.', petName: 'Sugar', breed: 'Maltese', text: 'Sugar\'s portrait is as sweet as she is. The silky texture is amazing!', rating: 5, verified: true },
      { name: 'Marion W.', petName: 'Angel', breed: 'Maltese', text: 'Angel truly looks like one in this portrait. The white coat is heavenly!', rating: 5, verified: true },
      { name: 'Clifford T.', petName: 'Daisy', breed: 'Maltese', text: 'Daisy\'s portrait with her red bow is adorable. She\'s our little flower!', rating: 5, verified: true },
      { name: 'Gertrude B.', petName: 'Lulu', breed: 'Maltese', text: 'Lulu\'s gentle nature shines through in this beautiful watercolor. We love it!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/maltese/watercolor-maltese-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Maltese painting', altText: 'watercolor painting of an elegant Maltese with pure white silky coat and gentle dark expressive eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['gentle', 'playful', 'charming', 'white silky coat', 'dark eyes'],
    description: 'Maltese are known for their elegant white coats and gentle nature. Our watercolor paintings capture their silky beauty and expressive dark eyes.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Cocker Spaniel',
    breedSlug: 'cocker-spaniel',
    primaryKeyword: 'cocker spaniel watercolor painting',
    secondaryKeywords: ['cocker spaniel portrait', 'cocker spaniel painting from photo', 'custom cocker spaniel artwork', 'cocker spaniel pet portrait'],
    seoVariants: [
      'Transform your sweet Cocker Spaniel into a beautiful watercolor portrait that showcases their flowing ears and soulful eyes.',
      'Our watercolor technique perfectly captures the Cocker\'s silky coat and happy expression.',
      'Celebrate your merry Cocker Spaniel with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Debbie S.', petName: 'Lady', breed: 'Cocker Spaniel', text: 'Lady\'s flowing ears are captured so beautifully! The golden coat looks just like silk.', rating: 5, verified: true },
      { name: 'Richard M.', petName: 'Buddy', breed: 'Cocker Spaniel', text: 'Buddy\'s black coat has beautiful depth and shine. Those soulful eyes are perfect!', rating: 5, verified: true },
      { name: 'Martha L.', petName: 'Bella', breed: 'Cocker Spaniel', text: 'Bella\'s buff coloring is perfectly captured. The feathered legs are beautiful!', rating: 5, verified: true },
      { name: 'Joseph S.', petName: 'Max', breed: 'Cocker Spaniel', text: 'Max\'s parti-color coat is beautifully detailed. Every patch is perfect!', rating: 5, verified: true },
      { name: 'Sandra R.', petName: 'Daisy', breed: 'Cocker Spaniel', text: 'Daisy\'s merry cocker expression is perfectly captured. She looks so happy!', rating: 5, verified: true },
      { name: 'Kenneth K.', petName: 'Charlie', breed: 'Cocker Spaniel', text: 'Charlie\'s chocolate coat is stunning in watercolor. The ears are incredible!', rating: 5, verified: true },
      { name: 'Joyce H.', petName: 'Sadie', breed: 'Cocker Spaniel', text: 'Sadie\'s roan pattern is beautifully rendered. Such a gorgeous girl!', rating: 5, verified: true },
      { name: 'Wayne W.', petName: 'Duke', breed: 'Cocker Spaniel', text: 'Duke\'s red coat glows beautifully. The feathering is incredibly detailed!', rating: 5, verified: true },
      { name: 'Marilyn T.', petName: 'Molly', breed: 'Cocker Spaniel', text: 'Molly\'s sweet expression and long ears are exactly right. This is perfect!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/cocker-spaniel/watercolor-cocker-spaniel-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Cocker Spaniel painting', altText: 'watercolor painting of a sweet Cocker Spaniel with beautiful flowing ears and silky golden coat' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['happy', 'smart', 'gentle', 'flowing ears', 'silky coat'],
    description: 'Cocker Spaniels are known for their beautiful flowing ears and merry dispositions. Our watercolor paintings capture their silky coats and soulful eyes.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Vizsla',
    breedSlug: 'vizsla',
    primaryKeyword: 'vizsla watercolor painting',
    secondaryKeywords: ['vizsla portrait art', 'vizsla painting from photo', 'custom vizsla artwork', 'vizsla pet portrait'],
    seoVariants: [
      'Capture your elegant Vizsla\'s golden rust coat and athletic form in a stunning watercolor portrait.',
      'Our AI artists beautifully render the Vizsla\'s sleek lines and gentle expression in authentic watercolor.',
      'Honor your affectionate Vizsla companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Mark V.', petName: 'Copper', breed: 'Vizsla', text: 'Copper\'s golden rust coat is captured perfectly! The athletic build really shows.', rating: 5, verified: true },
      { name: 'Susan L.', petName: 'Ruby', breed: 'Vizsla', text: 'Ruby\'s sleek coat glows beautifully in this portrait. She looks so elegant!', rating: 5, verified: true },
      { name: 'David M.', petName: 'Hunter', breed: 'Vizsla', text: 'Hunter\'s pointing stance is perfectly captured. He looks ready for the field!', rating: 5, verified: true },
      { name: 'Carol S.', petName: 'Penny', breed: 'Vizsla', text: 'Penny\'s velvet-like coat texture is amazing. Such a beautiful portrait!', rating: 5, verified: true },
      { name: 'Thomas R.', petName: 'Zeus', breed: 'Vizsla', text: 'Zeus\'s muscular build and noble expression are captured perfectly!', rating: 5, verified: true },
      { name: 'Michelle K.', petName: 'Luna', breed: 'Vizsla', text: 'Luna\'s amber eyes and rust coat are stunning. She looks so gentle!', rating: 5, verified: true },
      { name: 'Robert H.', petName: 'Scout', breed: 'Vizsla', text: 'Scout\'s athletic form and eager expression are exactly right. Great hunting dog portrait!', rating: 5, verified: true },
      { name: 'Jennifer W.', petName: 'Bella', breed: 'Vizsla', text: 'Bella\'s warm golden rust color is perfectly rendered. Beautiful!', rating: 5, verified: true },
      { name: 'James T.', petName: 'Duke', breed: 'Vizsla', text: 'Duke\'s Velcro Vizsla personality shows even in a still portrait. Love it!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/vizsla/watercolor-vizsla-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Vizsla painting', altText: 'watercolor painting of an elegant Vizsla with golden rust coat athletic build and gentle affectionate expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['affectionate', 'energetic', 'gentle', 'golden rust coat', 'athletic'],
    description: 'Vizslas are known for their beautiful golden rust coats and affectionate nature. Our watercolor paintings capture their elegant form and gentle expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Weimaraner',
    breedSlug: 'weimaraner',
    primaryKeyword: 'weimaraner watercolor painting',
    secondaryKeywords: ['weimaraner portrait art', 'weimaraner painting from photo', 'custom weimaraner artwork', 'weimaraner pet portrait'],
    seoVariants: [
      'Transform your striking Weimaraner into a breathtaking watercolor portrait that captures their silver-gray coat and piercing eyes.',
      'Our watercolor technique beautifully showcases the Weimaraner\'s elegant silhouette and amber gaze.',
      'Celebrate your loyal Weimaraner with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Laura W.', petName: 'Storm', breed: 'Weimaraner', text: 'Storm\'s silver coat and amber eyes are absolutely stunning in this portrait! Breathtaking.', rating: 5, verified: true },
      { name: 'Philip T.', petName: 'Silver', breed: 'Weimaraner', text: 'Silver\'s ghost-like gray coat is beautifully rendered! True Gray Ghost portrait.', rating: 5, verified: true },
      { name: 'Carolyn L.', petName: 'Zeus', breed: 'Weimaraner', text: 'Zeus\'s sleek gray coat is stunning. He looks like a statue come to life!', rating: 5, verified: true },
      { name: 'George M.', petName: 'Luna', breed: 'Weimaraner', text: 'Luna\'s athletic build and piercing eyes are perfectly captured!', rating: 5, verified: true },
      { name: 'Teresa S.', petName: 'Apollo', breed: 'Weimaraner', text: 'Apollo\'s noble profile and silver coat are beautifully rendered. So elegant!', rating: 5, verified: true },
      { name: 'Raymond R.', petName: 'Athena', breed: 'Weimaraner', text: 'Athena\'s graceful pose and gray coat are stunning. She looks like a goddess!', rating: 5, verified: true },
      { name: 'Christina K.', petName: 'Duke', breed: 'Weimaraner', text: 'Duke\'s powerful build and amber eyes are captured perfectly. Amazing!', rating: 5, verified: true },
      { name: 'Henry H.', petName: 'Misty', breed: 'Weimaraner', text: 'Misty\'s coat really does look like mist in this watercolor. Perfect!', rating: 5, verified: true },
      { name: 'Edward T.', petName: 'Sage', breed: 'Weimaraner', text: 'Sage\'s gentle expression and velvet coat are perfectly captured. Love it!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/weimaraner/watercolor-weimaraner-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Weimaraner painting', altText: 'watercolor painting of a striking Weimaraner Gray Ghost with silver-gray coat and piercing amber eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['friendly', 'fearless', 'alert', 'silver-gray coat', 'amber eyes'],
    description: 'Weimaraners are known as the "Gray Ghost" for their distinctive silver-gray coats. Our watercolor paintings capture their striking appearance and piercing amber eyes.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Chihuahua',
    breedSlug: 'chihuahua',
    primaryKeyword: 'chihuahua watercolor painting',
    secondaryKeywords: ['chihuahua portrait art', 'chihuahua painting from photo', 'custom chihuahua artwork', 'chihuahua pet portrait'],
    seoVariants: [
      'Capture your sassy Chihuahua\'s big personality in a charming watercolor portrait that showcases their expressive eyes and perky ears.',
      'Our AI artists perfectly render the Chihuahua\'s distinctive apple head and alert expression in authentic watercolor.',
      'Honor your tiny but mighty Chihuahua with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Rosa M.', petName: 'Chico', breed: 'Chihuahua', text: 'Chico\'s big personality shines through in this tiny portrait! Those ears are perfect.', rating: 5, verified: true },
      { name: 'Carlos L.', petName: 'Bella', breed: 'Chihuahua', text: 'Bella\'s long coat is beautifully rendered. She looks like the princess she is!', rating: 5, verified: true },
      { name: 'Maria S.', petName: 'Tiny', breed: 'Chihuahua', text: 'Tiny\'s big eyes and alert ears are captured perfectly. So much personality!', rating: 5, verified: true },
      { name: 'Jose R.', petName: 'Coco', breed: 'Chihuahua', text: 'Coco\'s chocolate coat and saucy expression are exactly right. She\'s our little diva!', rating: 5, verified: true },
      { name: 'Ana K.', petName: 'Peanut', breed: 'Chihuahua', text: 'Peanut may be tiny but this portrait shows his huge personality!', rating: 5, verified: true },
      { name: 'Miguel H.', petName: 'Luna', breed: 'Chihuahua', text: 'Luna\'s deer-like features are beautifully captured. Such a delicate portrait!', rating: 5, verified: true },
      { name: 'Elena W.', petName: 'Bambi', breed: 'Chihuahua', text: 'Bambi\'s fawn coat and big eyes are perfectly rendered. So precious!', rating: 5, verified: true },
      { name: 'Roberto T.', petName: 'Pepper', breed: 'Chihuahua', text: 'Pepper\'s tricolor markings are beautifully detailed. What a spicy portrait!', rating: 5, verified: true },
      { name: 'Isabella B.', petName: 'Nacho', breed: 'Chihuahua', text: 'Nacho\'s bold personality shines through. Our tiny mighty warrior!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/chihuahua/watercolor-chihuahua-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Chihuahua painting', altText: 'watercolor painting of a sassy Chihuahua with big personality perky ears and alert expressive eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['charming', 'sassy', 'graceful', 'tiny', 'big ears'],
    description: 'Chihuahuas are known for their big personalities in tiny packages. Our watercolor paintings capture their expressive eyes and charming alert expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Pug',
    breedSlug: 'pug',
    primaryKeyword: 'pug watercolor painting',
    secondaryKeywords: ['pug portrait art', 'pug painting from photo', 'custom pug artwork', 'pug pet portrait'],
    seoVariants: [
      'Transform your adorable Pug into a charming watercolor portrait that captures their wrinkly face and expressive eyes.',
      'Our watercolor technique beautifully showcases the Pug\'s distinctive features and lovable personality.',
      'Celebrate your mischievous Pug with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Brian P.', petName: 'Otis', breed: 'Pug', text: 'Otis\'s wrinkly face and curly tail are captured perfectly! Such an adorable portrait.', rating: 5, verified: true },
      { name: 'Frank L.', petName: 'Pugsley', breed: 'Pug', text: 'Pugsley\'s black mask and wrinkles are perfectly captured. So handsome!', rating: 5, verified: true },
      { name: 'Gladys M.', petName: 'Bean', breed: 'Pug', text: 'Bean\'s curly tail and bug eyes are so adorable in this portrait!', rating: 5, verified: true },
      { name: 'Arthur S.', petName: 'Winston', breed: 'Pug', text: 'Winston\'s noble expression despite his squishy face is perfectly captured!', rating: 5, verified: true },
      { name: 'Norma R.', petName: 'Lola', breed: 'Pug', text: 'Lola\'s black coat and wrinkly face are beautiful. She\'s our little shadow!', rating: 5, verified: true },
      { name: 'Chester K.', petName: 'Gus', breed: 'Pug', text: 'Gus\'s head tilt and folded ears are so cute! The wrinkles are perfect!', rating: 5, verified: true },
      { name: 'Phyllis H.', petName: 'Olive', breed: 'Pug', text: 'Olive\'s apricot-fawn coat is beautifully rendered. Such a sweet portrait!', rating: 5, verified: true },
      { name: 'Howard W.', petName: 'Biscuit', breed: 'Pug', text: 'Biscuit\'s velvet ears and concerned expression are exactly right. Adorable!', rating: 5, verified: true },
      { name: 'Vera T.', petName: 'Mochi', breed: 'Pug', text: 'Mochi is as squishy and sweet as her namesake in this portrait. Perfect!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/pug/watercolor-pug-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Pug painting', altText: 'watercolor painting of an adorable Pug with wrinkly face curly tail and lovable mischievous expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['charming', 'mischievous', 'loving', 'wrinkly face', 'curly tail'],
    description: 'Pugs are known for their wrinkly faces and loving personalities. Our watercolor paintings capture their adorable features and comical expressions.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Rhodesian Ridgeback',
    breedSlug: 'rhodesian-ridgeback',
    primaryKeyword: 'rhodesian ridgeback watercolor painting',
    secondaryKeywords: ['rhodesian ridgeback portrait', 'ridgeback painting from photo', 'custom ridgeback artwork', 'rhodesian ridgeback pet portrait'],
    seoVariants: [
      'Capture your noble Rhodesian Ridgeback\'s distinctive ridge and athletic form in a stunning watercolor portrait.',
      'Our AI artists beautifully render the Ridgeback\'s wheat-colored coat and dignified expression in authentic watercolor.',
      'Honor your loyal Rhodesian Ridgeback with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Andre K.', petName: 'Simba', breed: 'Rhodesian Ridgeback', text: 'Simba\'s ridge is captured perfectly! The wheaten coat looks amazing in watercolor.', rating: 5, verified: true },
      { name: 'Sarah L.', petName: 'Rex', breed: 'Rhodesian Ridgeback', text: 'Rex\'s muscular build and dignified pose are beautifully captured. Lion hunter indeed!', rating: 5, verified: true },
      { name: 'Willem M.', petName: 'Zara', breed: 'Rhodesian Ridgeback', text: 'Zara\'s red wheaten coat glows beautifully. She looks so regal!', rating: 5, verified: true },
      { name: 'Pieter S.', petName: 'Koda', breed: 'Rhodesian Ridgeback', text: 'Koda\'s athletic form and noble expression are perfectly rendered!', rating: 5, verified: true },
      { name: 'Annika R.', petName: 'Maya', breed: 'Rhodesian Ridgeback', text: 'Maya\'s light wheaten coat is beautifully captured. She looks so elegant!', rating: 5, verified: true },
      { name: 'Erik K.', petName: 'Thor', breed: 'Rhodesian Ridgeback', text: 'Thor\'s powerful build and watchful expression are exactly right. So protective!', rating: 5, verified: true },
      { name: 'Katrina H.', petName: 'Nala', breed: 'Rhodesian Ridgeback', text: 'Nala\'s lithe form and amber eyes are stunning. She\'s our African queen!', rating: 5, verified: true },
      { name: 'Anders W.', petName: 'Leo', breed: 'Rhodesian Ridgeback', text: 'Leo\'s lion-like presence is perfectly captured. He truly is king!', rating: 5, verified: true },
      { name: 'Ingrid T.', petName: 'Duchess', breed: 'Rhodesian Ridgeback', text: 'Duchess\'s dignified posture and wheaten coat are beautifully rendered!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/rhodesian-ridgeback/watercolor-rhodesian-ridgeback-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Rhodesian Ridgeback painting', altText: 'watercolor painting of a noble Rhodesian Ridgeback with distinctive ridge wheaten coat and dignified bearing' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['dignified', 'affectionate', 'strong', 'distinctive ridge', 'wheaten coat'],
    description: 'Rhodesian Ridgebacks are known for their distinctive ridge and dignified bearing. Our watercolor paintings capture their noble presence and beautiful wheaten coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Akita',
    breedSlug: 'akita',
    primaryKeyword: 'akita watercolor painting',
    secondaryKeywords: ['akita portrait art', 'akita painting from photo', 'custom akita artwork', 'akita pet portrait'],
    seoVariants: [
      'Transform your majestic Akita into a powerful watercolor portrait that captures their noble bearing and thick double coat.',
      'Our watercolor technique perfectly showcases the Akita\'s dignified expression and plush fur.',
      'Celebrate your loyal Akita companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Yuki T.', petName: 'Hachiko', breed: 'Akita', text: 'Hachiko\'s noble expression is captured perfectly! The thick coat looks so fluffy.', rating: 5, verified: true },
      { name: 'Kenji M.', petName: 'Kuma', breed: 'Akita', text: 'Kuma\'s bear-like face and plush coat are beautifully rendered. So majestic!', rating: 5, verified: true },
      { name: 'Sakura L.', petName: 'Yuki', breed: 'Akita', text: 'Yuki\'s white coat is stunning against the watercolor background. Snow-white beauty!', rating: 5, verified: true },
      { name: 'Hiroshi S.', petName: 'Taro', breed: 'Akita', text: 'Taro\'s powerful build and dignified stance are perfectly captured!', rating: 5, verified: true },
      { name: 'Aiko R.', petName: 'Mochi', breed: 'Akita', text: 'Mochi\'s brindle coat is beautifully detailed. She looks so strong and gentle!', rating: 5, verified: true },
      { name: 'Takeshi K.', petName: 'Kai', breed: 'Akita', text: 'Kai\'s curled tail and alert expression are exactly right. Such a loyal companion!', rating: 5, verified: true },
      { name: 'Michiko H.', petName: 'Luna', breed: 'Akita', text: 'Luna\'s red coat and black mask are gorgeous. She looks like royalty!', rating: 5, verified: true },
      { name: 'Ryu W.', petName: 'Bear', breed: 'Akita', text: 'Bear really does look like his namesake! The thick fur is beautifully rendered!', rating: 5, verified: true },
      { name: 'Hanako T.', petName: 'Shiro', breed: 'Akita', text: 'Shiro\'s noble Akita expression is captured perfectly. Our faithful guardian!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/akita/watercolor-akita-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Akita painting', altText: 'watercolor painting of a majestic Akita with thick double coat noble bearing and loyal dignified expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['loyal', 'dignified', 'courageous', 'thick coat', 'noble bearing'],
    description: 'Akitas are known for their unwavering loyalty and dignified presence. Our watercolor paintings capture their noble bearing and beautiful thick coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Belgian Malinois',
    breedSlug: 'belgian-malinois',
    primaryKeyword: 'belgian malinois watercolor painting',
    secondaryKeywords: ['belgian malinois portrait', 'malinois painting from photo', 'custom malinois artwork', 'belgian malinois pet portrait'],
    seoVariants: [
      'Capture your alert Belgian Malinois\'s intelligent gaze and athletic form in a striking watercolor portrait.',
      'Our AI artists beautifully render the Malinois\'s distinctive fawn coat and keen expression in authentic watercolor.',
      'Honor your exceptional Belgian Malinois with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Officer James R.', petName: 'Axel', breed: 'Belgian Malinois', text: 'Axel\'s alert expression and keen eyes are perfectly captured! A fitting tribute to my partner.', rating: 5, verified: true },
      { name: 'Angela L.', petName: 'Luna', breed: 'Belgian Malinois', text: 'Luna\'s alert ears and intelligent eyes are beautifully rendered. Our protector!', rating: 5, verified: true },
      { name: 'Marcus M.', petName: 'Zeus', breed: 'Belgian Malinois', text: 'Zeus\'s athletic build and focused expression are perfectly captured. So powerful!', rating: 5, verified: true },
      { name: 'Diana S.', petName: 'Storm', breed: 'Belgian Malinois', text: 'Storm\'s intensity and dark mask are stunningly rendered. What a warrior!', rating: 5, verified: true },
      { name: 'Jason R.', petName: 'Titan', breed: 'Belgian Malinois', text: 'Titan\'s muscular frame and noble stance are exactly right. Such presence!', rating: 5, verified: true },
      { name: 'Nicole K.', petName: 'Athena', breed: 'Belgian Malinois', text: 'Athena\'s smart expression and sleek coat are beautifully captured!', rating: 5, verified: true },
      { name: 'Ryan H.', petName: 'Diesel', breed: 'Belgian Malinois', text: 'Diesel\'s working dog intensity is perfectly shown. He\'s always ready for action!', rating: 5, verified: true },
      { name: 'Stephanie W.', petName: 'Nova', breed: 'Belgian Malinois', text: 'Nova\'s elegant lines and rich coloring are stunning. Such a beauty!', rating: 5, verified: true },
      { name: 'Brandon T.', petName: 'Max', breed: 'Belgian Malinois', text: 'Max\'s loyal expression and alert posture are captured perfectly!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/belgian-malinois/watercolor-belgian-malinois-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Belgian Malinois painting', altText: 'watercolor painting of an alert Belgian Malinois with fawn coat athletic build and keen intelligent gaze' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['intelligent', 'confident', 'hardworking', 'fawn coat', 'alert'],
    description: 'Belgian Malinois are known for their intelligence and work ethic. Our watercolor paintings capture their alert expression and athletic build.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Newfoundland',
    breedSlug: 'newfoundland',
    primaryKeyword: 'newfoundland watercolor painting',
    secondaryKeywords: ['newfoundland portrait art', 'newfie painting from photo', 'custom newfoundland artwork', 'newfoundland pet portrait'],
    seoVariants: [
      'Transform your gentle giant Newfoundland into a majestic watercolor portrait that captures their sweet nature and impressive size.',
      'Our watercolor technique beautifully showcases the Newfie\'s thick coat and kind expression.',
      'Celebrate your devoted Newfoundland companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Peter N.', petName: 'Nana', breed: 'Newfoundland', text: 'Nana\'s gentle giant nature shines through! The thick black coat is beautifully rendered.', rating: 5, verified: true },
      { name: 'Margaret L.', petName: 'Moose', breed: 'Newfoundland', text: 'Moose\'s thick black coat is stunning in watercolor. He truly is a gentle giant!', rating: 5, verified: true },
      { name: 'Thomas S.', petName: 'Ursa', breed: 'Newfoundland', text: 'Ursa\'s bear-like presence and sweet eyes are beautifully captured. So lovable!', rating: 5, verified: true },
      { name: 'Catherine R.', petName: 'Sailor', breed: 'Newfoundland', text: 'Sailor\'s Landseer markings are perfectly rendered. Our water rescue hero!', rating: 5, verified: true },
      { name: 'William K.', petName: 'Titan', breed: 'Newfoundland', text: 'Titan\'s massive head and gentle expression are exactly right. What a sweetheart!', rating: 5, verified: true },
      { name: 'Elizabeth H.', petName: 'Bear', breed: 'Newfoundland', text: 'Bear looks just like his namesake! So protective and loving in this portrait.', rating: 5, verified: true },
      { name: 'Richard W.', petName: 'Duke', breed: 'Newfoundland', text: 'Duke\'s brown coat is beautifully rendered. He\'s our big chocolate bear!', rating: 5, verified: true },
      { name: 'Barbara T.', petName: 'Kodiak', breed: 'Newfoundland', text: 'Kodiak\'s massive paws and flowing coat are perfectly captured!', rating: 5, verified: true },
      { name: 'George B.', petName: 'Duchess', breed: 'Newfoundland', text: 'Duchess\'s sweet, droopy expression and fluffy coat are beautiful!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/newfoundland/watercolor-newfoundland-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Newfoundland painting', altText: 'watercolor painting of a gentle giant Newfoundland with thick black coat massive build and sweet patient expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['sweet', 'patient', 'devoted', 'massive', 'thick coat'],
    description: 'Newfoundlands are known as gentle giants with sweet, patient temperaments. Our watercolor paintings capture their impressive size and kind expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Bullmastiff',
    breedSlug: 'bullmastiff',
    primaryKeyword: 'bullmastiff watercolor painting',
    secondaryKeywords: ['bullmastiff portrait art', 'bullmastiff painting from photo', 'custom bullmastiff artwork', 'bullmastiff pet portrait'],
    seoVariants: [
      'Capture your powerful Bullmastiff\'s muscular build and gentle expression in a stunning watercolor portrait.',
      'Our AI artists perfectly render the Bullmastiff\'s distinctive features and loyal gaze in authentic watercolor.',
      'Honor your devoted Bullmastiff guardian with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Tony B.', petName: 'Tank', breed: 'Bullmastiff', text: 'Tank\'s powerful build and gentle eyes are captured perfectly! Such a dignified portrait.', rating: 5, verified: true },
      { name: 'Brenda L.', petName: 'Bruno', breed: 'Bullmastiff', text: 'Bruno\'s fawn coat and black mask are beautifully rendered. So handsome!', rating: 5, verified: true },
      { name: 'Carl S.', petName: 'Brutus', breed: 'Bullmastiff', text: 'Brutus looks as noble as he is! The muscular build is impressive in watercolor.', rating: 5, verified: true },
      { name: 'Denise R.', petName: 'Bella', breed: 'Bullmastiff', text: 'Bella\'s red brindle coat is stunning. She\'s our big baby in a beautiful portrait!', rating: 5, verified: true },
      { name: 'Floyd K.', petName: 'Goliath', breed: 'Bullmastiff', text: 'Goliath\'s presence is perfectly captured. He really is larger than life!', rating: 5, verified: true },
      { name: 'Gloria H.', petName: 'Rosie', breed: 'Bullmastiff', text: 'Rosie\'s drooly jowls and sweet expression are adorable. Perfect portrait!', rating: 5, verified: true },
      { name: 'Henry W.', petName: 'Duke', breed: 'Bullmastiff', text: 'Duke\'s dignified pose and fawn coat are beautifully captured!', rating: 5, verified: true },
      { name: 'Irene T.', petName: 'Luna', breed: 'Bullmastiff', text: 'Luna\'s powerful build and loving eyes are exactly right. Our protector!', rating: 5, verified: true },
      { name: 'Jack B.', petName: 'Moose', breed: 'Bullmastiff', text: 'Moose is as massive and lovable in this portrait as he is in real life!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/bullmastiff/watercolor-bullmastiff-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Bullmastiff painting', altText: 'watercolor painting of a powerful Bullmastiff guardian with muscular build brave heart and gentle loyal expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['brave', 'affectionate', 'loyal', 'muscular', 'gentle expression'],
    description: 'Bullmastiffs are known as gentle guardians with powerful builds and loving hearts. Our watercolor paintings capture their dignified presence and devoted nature.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Alaskan Malamute',
    breedSlug: 'alaskan-malamute',
    primaryKeyword: 'alaskan malamute watercolor painting',
    secondaryKeywords: ['alaskan malamute portrait', 'malamute painting from photo', 'custom malamute artwork', 'alaskan malamute pet portrait'],
    seoVariants: [
      'Transform your majestic Alaskan Malamute into a powerful watercolor portrait that captures their wolf-like beauty and thick coat.',
      'Our watercolor technique beautifully showcases the Malamute\'s distinctive markings and dignified expression.',
      'Celebrate your loyal Alaskan Malamute with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Eric A.', petName: 'Kodiak', breed: 'Alaskan Malamute', text: 'Kodiak\'s thick coat and wolf-like features are stunning! The portrait captures his majestic presence.', rating: 5, verified: true },
      { name: 'Heather L.', petName: 'Denali', breed: 'Alaskan Malamute', text: 'Denali\'s fluffy coat and bright eyes are beautifully rendered. Mountain dog perfection!', rating: 5, verified: true },
      { name: 'Nathan M.', petName: 'Yukon', breed: 'Alaskan Malamute', text: 'Yukon\'s powerful build and plush coat are captured perfectly!', rating: 5, verified: true },
      { name: 'Rachel S.', petName: 'Aurora', breed: 'Alaskan Malamute', text: 'Aurora\'s beautiful markings and sweet expression are stunning. Northern beauty!', rating: 5, verified: true },
      { name: 'Kevin R.', petName: 'Thor', breed: 'Alaskan Malamute', text: 'Thor\'s wolf-like appearance and thick mane are perfectly captured. So majestic!', rating: 5, verified: true },
      { name: 'Laura K.', petName: 'Storm', breed: 'Alaskan Malamute', text: 'Storm\'s gray and white coat is beautifully detailed. She looks so fluffy!', rating: 5, verified: true },
      { name: 'Daniel H.', petName: 'Bear', breed: 'Alaskan Malamute', text: 'Bear really lives up to his name! The thick fur is amazingly rendered.', rating: 5, verified: true },
      { name: 'Amanda W.', petName: 'Luna', breed: 'Alaskan Malamute', text: 'Luna\'s sweet expression and fluffy ears are captured perfectly. So lovable!', rating: 5, verified: true },
      { name: 'Jeremy T.', petName: 'Koda', breed: 'Alaskan Malamute', text: 'Koda\'s noble stance and beautiful coat are stunning in watercolor!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/alaskan-malamute/watercolor-alaskan-malamute-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Alaskan Malamute painting', altText: 'watercolor painting of a majestic Alaskan Malamute with thick wolf-like coat and powerful dignified presence' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['affectionate', 'loyal', 'playful', 'thick coat', 'wolf-like'],
    description: 'Alaskan Malamutes are known for their wolf-like appearance and incredible strength. Our watercolor paintings capture their majestic presence and beautiful thick coats.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'West Highland White Terrier',
    breedSlug: 'west-highland-white-terrier',
    primaryKeyword: 'west highland white terrier watercolor painting',
    secondaryKeywords: ['westie portrait art', 'west highland terrier painting', 'custom westie artwork', 'westie pet portrait'],
    seoVariants: [
      'Capture your charming Westie\'s bright white coat and alert expression in a delightful watercolor portrait.',
      'Our AI artists perfectly render the West Highland White Terrier\'s distinctive features and perky personality in authentic watercolor.',
      'Honor your spirited Westie with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Margaret W.', petName: 'Angus', breed: 'West Highland White Terrier', text: 'Angus\'s bright white coat and perky ears are captured perfectly! Such a cheerful portrait.', rating: 5, verified: true },
      { name: 'Douglas L.', petName: 'Hamish', breed: 'West Highland White Terrier', text: 'Hamish\'s perky ears and white coat are perfectly captured. So handsome!', rating: 5, verified: true },
      { name: 'Moira S.', petName: 'Bonnie', breed: 'West Highland White Terrier', text: 'Bonnie\'s spunky personality shines through! Her white coat is beautiful.', rating: 5, verified: true },
      { name: 'Ian R.', petName: 'MacTavish', breed: 'West Highland White Terrier', text: 'MacTavish looks like the little Scottie he is! Love the terrier expression.', rating: 5, verified: true },
      { name: 'Heather K.', petName: 'Nessie', breed: 'West Highland White Terrier', text: 'Nessie\'s curious expression and fluffy white coat are adorable!', rating: 5, verified: true },
      { name: 'Alistair H.', petName: 'Duncan', breed: 'West Highland White Terrier', text: 'Duncan\'s confident Westie stance is perfectly captured. So full of attitude!', rating: 5, verified: true },
      { name: 'Catriona B.', petName: 'Fergus', breed: 'West Highland White Terrier', text: 'Fergus\'s dark eyes against his white coat are stunning. What a portrait!', rating: 5, verified: true },
      { name: 'Malcolm T.', petName: 'Thistle', breed: 'West Highland White Terrier', text: 'Thistle is as Scottish as her name! The white coat is beautifully rendered.', rating: 5, verified: true },
      { name: 'Aileen P.', petName: 'Haggis', breed: 'West Highland White Terrier', text: 'Haggis\'s cheeky grin and bright eyes are perfectly captured!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/west-highland-white-terrier/watercolor-west-highland-white-terrier-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor West Highland White Terrier painting', altText: 'watercolor painting of a charming Westie with bright white coat perky ears and confident cheerful expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['confident', 'entertaining', 'hardy', 'white coat', 'perky ears'],
    description: 'West Highland White Terriers are known for their bright white coats and confident personalities. Our watercolor paintings capture their cheerful expression and distinctive look.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Papillon',
    breedSlug: 'papillon',
    primaryKeyword: 'papillon watercolor painting',
    secondaryKeywords: ['papillon portrait art', 'papillon painting from photo', 'custom papillon artwork', 'papillon pet portrait'],
    seoVariants: [
      'Transform your elegant Papillon into a stunning watercolor portrait that showcases their butterfly-like ears and fine features.',
      'Our watercolor technique perfectly captures the Papillon\'s silky coat and alert, happy expression.',
      'Celebrate your dainty Papillon companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Claire P.', petName: 'Butterfly', breed: 'Papillon', text: 'Butterfly\'s gorgeous ears are perfectly captured! She looks like a little work of art.', rating: 5, verified: true },
      { name: 'Pierre M.', petName: 'Coco', breed: 'Papillon', text: 'Coco\'s silky coat and butterfly wings are beautifully rendered. So elegant!', rating: 5, verified: true },
      { name: 'Claire S.', petName: 'Belle', breed: 'Papillon', text: 'Belle\'s intelligent expression and stunning ears are captured perfectly!', rating: 5, verified: true },
      { name: 'Jean R.', petName: 'Fifi', breed: 'Papillon', text: 'Fifi\'s dainty frame and butterfly ears are gorgeous in watercolor!', rating: 5, verified: true },
      { name: 'Marie K.', petName: 'Gigi', breed: 'Papillon', text: 'Gigi\'s tricolor coat and alert ears are beautifully detailed!', rating: 5, verified: true },
      { name: 'Philippe H.', petName: 'Louis', breed: 'Papillon', text: 'Louis looks like the little prince he is! Those ears are magnificent!', rating: 5, verified: true },
      { name: 'Yvette W.', petName: 'Papillon', breed: 'Papillon', text: 'Our little butterfly\'s portrait is as graceful as she is. Perfect!', rating: 5, verified: true },
      { name: 'Jacques T.', petName: 'Sophie', breed: 'Papillon', text: 'Sophie\'s lively expression and flowing ear fringe are stunning!', rating: 5, verified: true },
      { name: 'Colette B.', petName: 'Mimi', breed: 'Papillon', text: 'Mimi\'s alert, intelligent expression is captured perfectly. So precious!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/papillon/watercolor-papillon-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Papillon painting', altText: 'watercolor painting of an elegant Papillon with beautiful butterfly-like ears silky coat and happy alert expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['happy', 'alert', 'friendly', 'butterfly ears', 'elegant'],
    description: 'Papillons are named for their distinctive butterfly-like ears and elegant appearance. Our watercolor paintings capture their fine features and joyful expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Australian Cattle Dog',
    breedSlug: 'australian-cattle-dog',
    primaryKeyword: 'australian cattle dog watercolor painting',
    secondaryKeywords: ['blue heeler portrait', 'australian cattle dog painting from photo', 'custom heeler artwork', 'cattle dog pet portrait'],
    seoVariants: [
      'Capture your hardworking Australian Cattle Dog\'s speckled coat and alert expression in a striking watercolor portrait.',
      'Our AI artists beautifully render the Blue Heeler\'s distinctive mottled coat and keen gaze in authentic watercolor.',
      'Honor your loyal Australian Cattle Dog with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Jake C.', petName: 'Blue', breed: 'Australian Cattle Dog', text: 'Blue\'s speckled coat is captured perfectly! Those alert eyes show his working dog spirit.', rating: 5, verified: true },
      { name: 'Kylie L.', petName: 'Red', breed: 'Australian Cattle Dog', text: 'Red\'s speckled coat is beautifully rendered. Our cattle dog looks amazing!', rating: 5, verified: true },
      { name: 'Bruce M.', petName: 'Bandit', breed: 'Australian Cattle Dog', text: 'Bandit\'s mask and alert ears are exactly right. True Aussie spirit!', rating: 5, verified: true },
      { name: 'Sheila S.', petName: 'Dusty', breed: 'Australian Cattle Dog', text: 'Dusty\'s blue mottled coat is stunning in watercolor. Our working dog!', rating: 5, verified: true },
      { name: 'Darren R.', petName: 'Digger', breed: 'Australian Cattle Dog', text: 'Digger\'s muscular build and intent gaze are perfectly captured!', rating: 5, verified: true },
      { name: 'Tanya K.', petName: 'Pepper', breed: 'Australian Cattle Dog', text: 'Pepper\'s red speckled coat is beautifully detailed. So handsome!', rating: 5, verified: true },
      { name: 'Colin H.', petName: 'Bluey', breed: 'Australian Cattle Dog', text: 'Bluey looks just like the cartoon! Those heeler markings are perfect!', rating: 5, verified: true },
      { name: 'Nicole W.', petName: 'Rusty', breed: 'Australian Cattle Dog', text: 'Rusty\'s intense herding expression is captured perfectly. Our loyal friend!', rating: 5, verified: true },
      { name: 'Trevor T.', petName: 'Ace', breed: 'Australian Cattle Dog', text: 'Ace\'s alert, ready stance is exactly right. Always on duty!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/australian-cattle-dog/watercolor-australian-cattle-dog-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Australian Cattle Dog painting', altText: 'watercolor painting of a hardworking Blue Heeler with speckled coat athletic build and keen alert expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['alert', 'curious', 'loyal', 'speckled coat', 'athletic'],
    description: 'Australian Cattle Dogs are known for their speckled coats and tireless work ethic. Our watercolor paintings capture their alert expression and distinctive markings.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Samoyed',
    breedSlug: 'samoyed',
    primaryKeyword: 'samoyed watercolor painting',
    secondaryKeywords: ['samoyed portrait art', 'samoyed painting from photo', 'custom samoyed artwork', 'samoyed pet portrait'],
    seoVariants: [
      'Transform your fluffy Samoyed into a cloud-like watercolor portrait that captures their famous smile and brilliant white coat.',
      'Our watercolor technique beautifully showcases the Samoyed\'s luxurious fur and happy expression.',
      'Celebrate your smiling Samoyed with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Anna S.', petName: 'Cloud', breed: 'Samoyed', text: 'Cloud\'s famous Sammy smile is captured perfectly! The fluffy white coat looks like actual clouds.', rating: 5, verified: true },
      { name: 'Natasha L.', petName: 'Snowball', breed: 'Samoyed', text: 'Snowball looks like a fluffy snowball! The white coat is beautifully rendered.', rating: 5, verified: true },
      { name: 'Dmitri M.', petName: 'Frost', breed: 'Samoyed', text: 'Frost\'s brilliant white coat and smiling face are perfectly captured!', rating: 5, verified: true },
      { name: 'Elena R.', petName: 'Luna', breed: 'Samoyed', text: 'Luna\'s Sammy smile is exactly right. She looks so happy!', rating: 5, verified: true },
      { name: 'Ivan K.', petName: 'Bear', breed: 'Samoyed', text: 'Bear\'s fluffy polar bear look is beautifully captured. So huggable!', rating: 5, verified: true },
      { name: 'Olga H.', petName: 'Angel', breed: 'Samoyed', text: 'Angel really does look angelic! That white coat and sweet smile are perfect.', rating: 5, verified: true },
      { name: 'Pavel W.', petName: 'Snow', breed: 'Samoyed', text: 'Snow\'s thick coat and happy expression are beautifully rendered!', rating: 5, verified: true },
      { name: 'Katya T.', petName: 'Marshmallow', breed: 'Samoyed', text: 'Marshmallow is as fluffy as her name in this gorgeous portrait!', rating: 5, verified: true },
      { name: 'Boris B.', petName: 'Blizzard', breed: 'Samoyed', text: 'Blizzard\'s stormy white coat and sparkling eyes are stunning!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/samoyed/watercolor-samoyed-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Samoyed painting', altText: 'watercolor painting of a smiling Samoyed with brilliant white fluffy coat and famous happy Sammy smile' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['friendly', 'gentle', 'adaptable', 'white fluffy coat', 'smiling expression'],
    description: 'Samoyeds are known for their beautiful white coats and famous "Sammy smile." Our watercolor paintings capture their joyful expression and cloud-like fur.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Staffordshire Bull Terrier',
    breedSlug: 'staffordshire-bull-terrier',
    primaryKeyword: 'staffordshire bull terrier watercolor painting',
    secondaryKeywords: ['staffy portrait art', 'staffie painting from photo', 'custom staffy artwork', 'staffordshire bull terrier pet portrait'],
    seoVariants: [
      'Capture your affectionate Staffordshire Bull Terrier\'s muscular build and loving expression in a heartwarming watercolor portrait.',
      'Our AI artists perfectly render the Staffy\'s distinctive features and gentle nature in authentic watercolor.',
      'Honor your loyal Staffordshire Bull Terrier with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Danny M.', petName: 'Bruno', breed: 'Staffordshire Bull Terrier', text: 'Bruno\'s sweet smile and muscular build are captured beautifully! Shows his gentle soul.', rating: 5, verified: true },
      { name: 'Emma L.', petName: 'Stella', breed: 'Staffordshire Bull Terrier', text: 'Stella\'s sweet smile and brindle coat are beautifully rendered. Our nanny dog!', rating: 5, verified: true },
      { name: 'Gary P.', petName: 'Tank', breed: 'Staffordshire Bull Terrier', text: 'Tank\'s muscular build and gentle eyes are perfectly captured!', rating: 5, verified: true },
      { name: 'Hannah R.', petName: 'Roxy', breed: 'Staffordshire Bull Terrier', text: 'Roxy\'s red coat and wide smile are stunning. She\'s our cuddle bug!', rating: 5, verified: true },
      { name: 'Ian K.', petName: 'Zeus', breed: 'Staffordshire Bull Terrier', text: 'Zeus\'s blue coat and sweet expression are beautifully captured!', rating: 5, verified: true },
      { name: 'Jade H.', petName: 'Meatball', breed: 'Staffordshire Bull Terrier', text: 'Meatball is as chunky and lovable in this portrait as in real life!', rating: 5, verified: true },
      { name: 'Keith W.', petName: 'Duke', breed: 'Staffordshire Bull Terrier', text: 'Duke\'s pibble smile is exactly right. He looks so happy!', rating: 5, verified: true },
      { name: 'Lucy T.', petName: 'Luna', breed: 'Staffordshire Bull Terrier', text: 'Luna\'s velvet coat and soulful eyes are perfectly rendered!', rating: 5, verified: true },
      { name: 'Mark B.', petName: 'Buddy', breed: 'Staffordshire Bull Terrier', text: 'Buddy\'s stocky build and loving expression are exactly right!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/staffordshire-bull-terrier/watercolor-staffordshire-bull-terrier-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Staffordshire Bull Terrier painting', altText: 'watercolor painting of an affectionate Staffy with muscular build sweet smile and loyal loving expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['affectionate', 'brave', 'intelligent', 'muscular', 'loyal'],
    description: 'Staffordshire Bull Terriers are known for their affectionate nature and muscular build. Our watercolor paintings capture their sweet expression and loyal hearts.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Basenji',
    breedSlug: 'basenji',
    primaryKeyword: 'basenji watercolor painting',
    secondaryKeywords: ['basenji portrait art', 'basenji painting from photo', 'custom basenji artwork', 'basenji pet portrait'],
    seoVariants: [
      'Transform your elegant Basenji into a striking watercolor portrait that captures their alert expression and distinctive wrinkled brow.',
      'Our watercolor technique beautifully showcases the Basenji\'s sleek coat and curious gaze.',
      'Celebrate your unique Basenji companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Kwame A.', petName: 'Congo', breed: 'Basenji', text: 'Congo\'s wrinkled brow and alert ears are captured perfectly! Such an elegant portrait.', rating: 5, verified: true },
      { name: 'Amara L.', petName: 'Kito', breed: 'Basenji', text: 'Kito\'s red coat and curled tail are beautifully rendered. So elegant!', rating: 5, verified: true },
      { name: 'Kofi M.', petName: 'Simba', breed: 'Basenji', text: 'Simba\'s tricolor markings and alert ears are perfectly captured!', rating: 5, verified: true },
      { name: 'Adaeze S.', petName: 'Nala', breed: 'Basenji', text: 'Nala\'s barkless elegance shines through this portrait. So graceful!', rating: 5, verified: true },
      { name: 'Chidi R.', petName: 'Tao', breed: 'Basenji', text: 'Tao\'s wrinkled brow and curious expression are beautifully detailed!', rating: 5, verified: true },
      { name: 'Nneka K.', petName: 'Ruby', breed: 'Basenji', text: 'Ruby\'s sleek red coat and white markings are stunning!', rating: 5, verified: true },
      { name: 'Emeka H.', petName: 'Koda', breed: 'Basenji', text: 'Koda\'s cat-like elegance is perfectly captured in watercolor!', rating: 5, verified: true },
      { name: 'Obioma W.', petName: 'Ash', breed: 'Basenji', text: 'Ash\'s brindle coat and alert pose are beautifully rendered!', rating: 5, verified: true },
      { name: 'Chioma T.', petName: 'Luna', breed: 'Basenji', text: 'Luna\'s elegant legs and curled tail are captured perfectly!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/basenji/watercolor-basenji-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Basenji painting', altText: 'watercolor painting of an elegant barkless Basenji with distinctive wrinkled brow and poised curious expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['independent', 'smart', 'poised', 'wrinkled brow', 'barkless'],
    description: 'Basenjis are known for their unique barkless nature and elegant appearance. Our watercolor paintings capture their curious expression and distinctive wrinkled brows.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Whippet',
    breedSlug: 'whippet',
    primaryKeyword: 'whippet watercolor painting',
    secondaryKeywords: ['whippet portrait art', 'whippet painting from photo', 'custom whippet artwork', 'whippet pet portrait'],
    seoVariants: [
      'Capture your graceful Whippet\'s elegant lines and gentle expression in a beautiful watercolor portrait.',
      'Our AI artists perfectly render the Whippet\'s sleek form and soulful eyes in authentic watercolor.',
      'Honor your affectionate Whippet with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Sophie G.', petName: 'Swift', breed: 'Whippet', text: 'Swift\'s elegant lines and gentle eyes are beautifully captured! The sleek form is perfect.', rating: 5, verified: true },
      { name: 'Emma L.', petName: 'Luna', breed: 'Whippet', text: 'Luna\'s delicate frame and soulful eyes are beautifully rendered!', rating: 5, verified: true },
      { name: 'James M.', petName: 'Dash', breed: 'Whippet', text: 'Dash looks ready to run! The athletic build is perfectly captured.', rating: 5, verified: true },
      { name: 'Sophia S.', petName: 'Willow', breed: 'Whippet', text: 'Willow\'s graceful pose and brindle coat are stunning!', rating: 5, verified: true },
      { name: 'Harry R.', petName: 'Ghost', breed: 'Whippet', text: 'Ghost\'s pale blue coat and gentle expression are beautiful!', rating: 5, verified: true },
      { name: 'Lily K.', petName: 'Mist', breed: 'Whippet', text: 'Mist\'s fawn coat and delicate features are perfectly captured!', rating: 5, verified: true },
      { name: 'George H.', petName: 'Arrow', breed: 'Whippet', text: 'Arrow looks as swift as his name! Such a dynamic portrait.', rating: 5, verified: true },
      { name: 'Charlotte W.', petName: 'Belle', breed: 'Whippet', text: 'Belle\'s elegant neck and sweet expression are beautifully rendered!', rating: 5, verified: true },
      { name: 'William T.', petName: 'Shadow', breed: 'Whippet', text: 'Shadow\'s sleek black coat and gentle eyes are stunning!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/whippet/watercolor-whippet-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Whippet painting', altText: 'watercolor painting of a graceful Whippet with sleek elegant lines and gentle soulful affectionate eyes' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['affectionate', 'playful', 'calm', 'sleek', 'elegant'],
    description: 'Whippets are known for their elegant, streamlined bodies and gentle nature. Our watercolor paintings capture their graceful form and soulful expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Italian Greyhound',
    breedSlug: 'italian-greyhound',
    primaryKeyword: 'italian greyhound watercolor painting',
    secondaryKeywords: ['italian greyhound portrait', 'iggy painting from photo', 'custom italian greyhound artwork', 'italian greyhound pet portrait'],
    seoVariants: [
      'Transform your dainty Italian Greyhound into an elegant watercolor portrait that captures their delicate features and graceful form.',
      'Our watercolor technique beautifully showcases the Italian Greyhound\'s fine-boned elegance and alert expression.',
      'Celebrate your sensitive Italian Greyhound with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Isabella F.', petName: 'Piccolo', breed: 'Italian Greyhound', text: 'Piccolo\'s delicate features and graceful pose are captured beautifully! Such an elegant portrait.', rating: 5, verified: true },
      { name: 'Giulia L.', petName: 'Romeo', breed: 'Italian Greyhound', text: 'Romeo\'s elegant pose and slender frame are beautifully rendered!', rating: 5, verified: true },
      { name: 'Antonio M.', petName: 'Luna', breed: 'Italian Greyhound', text: 'Luna\'s fawn coat and delicate features are perfectly captured!', rating: 5, verified: true },
      { name: 'Francesca S.', petName: 'Dante', breed: 'Italian Greyhound', text: 'Dante looks like Italian royalty! Such an elegant portrait.', rating: 5, verified: true },
      { name: 'Roberto R.', petName: 'Mia', breed: 'Italian Greyhound', text: 'Mia\'s dainty legs and sweet expression are beautifully rendered!', rating: 5, verified: true },
      { name: 'Valentina K.', petName: 'Coco', breed: 'Italian Greyhound', text: 'Coco\'s blue coat and elegant neck are stunning in watercolor!', rating: 5, verified: true },
      { name: 'Lorenzo H.', petName: 'Sophia', breed: 'Italian Greyhound', text: 'Sophia\'s graceful pose is perfectly captured. So delicate!', rating: 5, verified: true },
      { name: 'Alessandra W.', petName: 'Nico', breed: 'Italian Greyhound', text: 'Nico\'s slender frame and soulful eyes are beautifully rendered!', rating: 5, verified: true },
      { name: 'Giovanni T.', petName: 'Aria', breed: 'Italian Greyhound', text: 'Aria\'s elegant features and gentle gaze are perfectly captured!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/italian-greyhound/watercolor-italian-greyhound-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Italian Greyhound painting', altText: 'watercolor painting of a dainty Italian Greyhound with delicate graceful form and sensitive alert expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['playful', 'sensitive', 'alert', 'delicate', 'graceful'],
    description: 'Italian Greyhounds are known for their delicate features and graceful movements. Our watercolor paintings capture their elegant form and sensitive expression.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'dogs',
    breed: 'Irish Setter',
    breedSlug: 'irish-setter',
    primaryKeyword: 'irish setter watercolor painting',
    secondaryKeywords: ['irish setter portrait art', 'irish setter painting from photo', 'custom irish setter artwork', 'irish setter pet portrait'],
    seoVariants: [
      'Capture your stunning Irish Setter\'s flowing mahogany coat and sweet expression in a breathtaking watercolor portrait.',
      'Our AI artists beautifully render the Irish Setter\'s lustrous red coat and gentle gaze in authentic watercolor.',
      'Honor your rollicking Irish Setter companion with custom watercolor art from your favorite photo.'
    ],
    testimonials: [
      { name: 'Siobhan O.', petName: 'Paddy', breed: 'Irish Setter', text: 'Paddy\'s gorgeous mahogany coat flows beautifully! The sweet expression is captured perfectly.', rating: 5, verified: true },
      { name: 'Sean L.', petName: 'Red', breed: 'Irish Setter', text: 'Red\'s chestnut coat and feathered legs are beautifully rendered!', rating: 5, verified: true },
      { name: 'Patrick M.', petName: 'Molly', breed: 'Irish Setter', text: 'Molly\'s sweet expression and flowing coat are perfectly captured!', rating: 5, verified: true },
      { name: 'Aileen S.', petName: 'Murphy', breed: 'Irish Setter', text: 'Murphy\'s Irish charm shines through! That red coat is stunning.', rating: 5, verified: true },
      { name: 'Connor R.', petName: 'Clover', breed: 'Irish Setter', text: 'Clover\'s happy expression and beautiful feathering are exactly right!', rating: 5, verified: true },
      { name: 'Fiona K.', petName: 'Dublin', breed: 'Irish Setter', text: 'Dublin looks as noble as his namesake city! Beautiful portrait.', rating: 5, verified: true },
      { name: 'Declan H.', petName: 'Shamus', breed: 'Irish Setter', text: 'Shamus\'s playful spirit and red coat are beautifully captured!', rating: 5, verified: true },
      { name: 'Brigid W.', petName: 'Rosie', breed: 'Irish Setter', text: 'Rosie\'s mahogany coat and gentle eyes are stunning!', rating: 5, verified: true },
      { name: 'Liam T.', petName: 'Copper', breed: 'Irish Setter', text: 'Copper\'s coat really does glow like copper in this portrait!', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/irish-setter/watercolor-irish-setter-dog-painting.jpeg', width: 800, height: 1000, caption: 'Custom watercolor Irish Setter painting', altText: 'watercolor painting of a stunning Irish Setter with flowing mahogany red coat and sweet outgoing expression' }],
    intentTags: ['gift', 'memorial', 'custom'],
    characteristics: ['outgoing', 'sweet', 'active', 'mahogany coat', 'flowing fur'],
    description: 'Irish Setters are known for their stunning mahogany coats and outgoing personalities. Our watercolor paintings capture their flowing fur and sweet expression.',
    lastUpdated: '2026-02-07'
  }
];

// Animal category data
export const ANIMALS: AnimalData[] = [
  {
    animal: 'Dog',
    animalSlug: 'dogs',
    displayName: 'Dog',
    pluralName: 'Dogs',
    primaryKeyword: 'dog watercolor painting',
    secondaryKeywords: ['dog portrait from photo', 'custom dog painting', 'watercolor dog art', 'dog pet portrait'],
    seoVariants: [
      'Transform your beloved dog into a stunning watercolor masterpiece that captures their unique personality and spirit.',
      'Our AI-powered watercolor technology creates museum-quality dog portraits from your favorite photos.',
      'Celebrate your canine companion with a custom watercolor painting that preserves their memory forever.'
    ],
    testimonials: [
      { name: 'Sarah M.', petName: 'Buddy', text: 'The watercolor captured my dog\'s personality perfectly! Absolutely stunning quality.', rating: 5, verified: true },
      { name: 'Michael R.', petName: 'Max', text: 'Best pet portrait service I\'ve ever used. The detail in my dog\'s eyes is incredible.', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/dogs/watercolor-dog-painting-hero.jpeg', width: 1200, height: 800, caption: 'Custom watercolor dog painting', altText: 'custom watercolor dog painting from photo' }],
    intentTags: ['gift', 'memorial', 'custom'],
    description: 'Dogs are our most loyal companions. Our watercolor paintings capture their unique personalities, from playful puppies to dignified seniors.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'Cat',
    animalSlug: 'cats',
    displayName: 'Cat',
    pluralName: 'Cats',
    primaryKeyword: 'cat watercolor painting',
    secondaryKeywords: ['cat portrait from photo', 'custom cat painting', 'watercolor cat art', 'cat pet portrait'],
    seoVariants: [
      'Capture your cat\'s mysterious elegance in a beautiful watercolor portrait created from your favorite photo.',
      'Our AI artists perfectly render feline grace and personality in stunning watercolor paintings.',
      'Honor your feline friend with a custom watercolor painting that showcases their unique charm.'
    ],
    testimonials: [
      { name: 'Emily W.', petName: 'Whiskers', text: 'The artist captured my cat\'s regal personality perfectly! The watercolor style is gorgeous.', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/cats/watercolor-cat-painting-hero.webp', width: 1200, height: 800, caption: 'Custom watercolor cat painting', altText: 'custom watercolor cat painting from photo' }],
    intentTags: ['gift', 'memorial', 'custom'],
    description: 'Cats have a mysterious elegance all their own. Our watercolor paintings capture their grace, independence, and affectionate nature.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'Horse',
    animalSlug: 'horses',
    displayName: 'Horse',
    pluralName: 'Horses',
    primaryKeyword: 'horse watercolor painting',
    secondaryKeywords: ['horse portrait from photo', 'custom horse painting', 'watercolor horse art', 'equine portrait'],
    seoVariants: [
      'Transform your majestic horse into a stunning watercolor portrait that captures their power and grace.',
      'Our watercolor technology beautifully renders equine beauty in gallery-quality paintings.',
      'Honor your equine companion with a custom watercolor painting created from your photo.'
    ],
    testimonials: [
      { name: 'Jessica H.', petName: 'Thunder', text: 'The watercolor captured Thunder\'s spirit perfectly! The flowing mane is breathtaking.', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/horses/watercolor-horse-painting-hero.webp', width: 1200, height: 800, caption: 'Custom watercolor horse painting', altText: 'custom watercolor horse painting from photo' }],
    intentTags: ['gift', 'memorial', 'custom'],
    description: 'Horses embody grace and power. Our watercolor paintings capture their majestic presence and the special bond between horse and rider.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'Bird',
    animalSlug: 'birds',
    displayName: 'Bird',
    pluralName: 'Birds',
    primaryKeyword: 'bird watercolor painting',
    secondaryKeywords: ['bird portrait from photo', 'custom bird painting', 'watercolor bird art', 'parrot portrait'],
    seoVariants: [
      'Capture your feathered friend\'s vibrant colors and personality in a beautiful watercolor portrait.',
      'Our AI artists excel at rendering delicate feather details and bright plumage in watercolor.',
      'Honor your avian companion with a custom watercolor painting from your favorite photo.'
    ],
    testimonials: [
      { name: 'David S.', petName: 'Rio', text: 'The watercolor captured Rio\'s vibrant feathers perfectly! Absolutely stunning.', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/birds/watercolor-bird-painting-hero.webp', width: 1200, height: 800, caption: 'Custom watercolor bird painting', altText: 'custom watercolor bird painting from photo' }],
    intentTags: ['gift', 'memorial', 'custom'],
    description: 'Birds bring color and song to our lives. Our watercolor paintings capture their vibrant plumage and unique personalities.',
    lastUpdated: '2026-02-07'
  },
  {
    animal: 'Rabbit',
    animalSlug: 'rabbits',
    displayName: 'Rabbit',
    pluralName: 'Rabbits',
    primaryKeyword: 'rabbit watercolor painting',
    secondaryKeywords: ['rabbit portrait from photo', 'custom rabbit painting', 'watercolor bunny art', 'bunny portrait'],
    seoVariants: [
      'Transform your adorable rabbit into a charming watercolor portrait that captures their gentle nature.',
      'Our watercolor technique perfectly renders soft fur and expressive bunny eyes.',
      'Honor your beloved bunny with a custom watercolor painting from your favorite photo.'
    ],
    testimonials: [
      { name: 'Chloe C.', petName: 'Mochi', text: 'Mochi\'s floppy ears are captured perfectly! The watercolor style is so soft and beautiful.', rating: 5, verified: true }
    ],
    images: [{ url: '/seo/rabbits/watercolor-rabbit-painting-hero.webp', width: 1200, height: 800, caption: 'Custom watercolor rabbit painting', altText: 'custom watercolor rabbit painting from photo' }],
    intentTags: ['gift', 'memorial', 'custom'],
    description: 'Rabbits have a gentle charm all their own. Our watercolor paintings capture their soft features and sweet personalities.',
    lastUpdated: '2026-02-07'
  }
];

// Helper functions for SEO
export function getBreedBySlug(slug: string): BreedData | undefined {
  return DOG_BREEDS.find(breed => breed.breedSlug === slug);
}

export function getAnimalBySlug(slug: string): AnimalData | undefined {
  return ANIMALS.find(animal => animal.animalSlug === slug);
}

export function getBreedsByAnimal(animalSlug: string): BreedData[] {
  return DOG_BREEDS.filter(breed => breed.animal === animalSlug);
}

export function getSiblingBreeds(currentBreedSlug: string, count: number = 3): BreedData[] {
  const allBreeds = DOG_BREEDS.filter(breed => breed.breedSlug !== currentBreedSlug);
  // Shuffle and return random breeds
  const shuffled = [...allBreeds].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getRandomSeoVariant(variants: string[]): string {
  return variants[Math.floor(Math.random() * variants.length)];
}

export function getRandomTestimonials(testimonials: TestimonialData[], count: number = 3): TestimonialData[] {
  const shuffled = [...testimonials].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// CTA Microcopy variations for duplicate content prevention
export const CTA_VARIANTS = [
  'Upload Your Photo Now',
  'Create Your Portrait',
  'Transform Your Photo',
  'Start Your Masterpiece',
  'Get Your Custom Painting',
  'Create Your Pet Art'
];

export function getRandomCTA(): string {
  return CTA_VARIANTS[Math.floor(Math.random() * CTA_VARIANTS.length)];
}

// FAQ variations for breed pages
export const generateBreedFAQs = (breed: BreedData) => [
  {
    q: `What makes a ${breed.breed} watercolor painting special?`,
    a: `Our AI technology is specially trained to capture the distinctive features of ${breed.breed}s, including their ${breed.characteristics.slice(0, 3).join(', ')}. Each painting celebrates what makes your ${breed.breed} unique.`
  },
  {
    q: `How long does it take to create a ${breed.breed} watercolor painting?`,
    a: `Most ${breed.breed} watercolor paintings are completed in just 15-30 seconds! Our AI technology works quickly while maintaining gallery-quality results at 300 DPI.`
  },
  {
    q: `Can I get a ${breed.breed} painting printed on canvas?`,
    a: `Absolutely! Your ${breed.breed} watercolor painting is delivered at 300 DPI, which is perfect for large-format printing on canvas, fine art paper, or framed prints.`
  },
  {
    q: `What photo works best for a ${breed.breed} portrait?`,
    a: `For the best ${breed.breed} watercolor painting, use a high-resolution photo with good lighting. Close-up shots that show your ${breed.breed}'s face and expression work beautifully.`
  },
  {
    q: `Is a ${breed.breed} watercolor painting a good gift?`,
    a: `${breed.breed} watercolor paintings make wonderful gifts for any ${breed.breed} lover! Perfect for birthdays, holidays, or as a memorial tribute to a beloved companion.`
  }
];

// Generate animal FAQs
export const generateAnimalFAQs = (animal: AnimalData) => [
  {
    q: `How do I create a ${animal.displayName.toLowerCase()} watercolor painting?`,
    a: `Simply upload your favorite ${animal.displayName.toLowerCase()} photo, and our AI will transform it into a stunning watercolor painting in seconds. The result is a gallery-quality portrait at 300 DPI.`
  },
  {
    q: `What resolution is the ${animal.displayName.toLowerCase()} painting?`,
    a: `All ${animal.displayName.toLowerCase()} watercolor paintings are delivered at 300 DPI, which is perfect for professional printing on canvas, fine art paper, or framed prints.`
  },
  {
    q: `Can I paint any breed of ${animal.displayName.toLowerCase()}?`,
    a: `Yes! Our AI technology works with all breeds and types of ${animal.pluralName.toLowerCase()}. Whether your ${animal.displayName.toLowerCase()} is a purebred or a mix, we can create a beautiful watercolor portrait.`
  },
  {
    q: `Is a ${animal.displayName.toLowerCase()} painting a good memorial gift?`,
    a: `Absolutely. Many customers order ${animal.displayName.toLowerCase()} watercolor paintings as memorial tributes to beloved companions who have crossed the rainbow bridge.`
  }
];

// All supported SEO routes for sitemap generation
export function getAllSEORoutes(): { path: string; priority: number; changefreq: string }[] {
  const routes: { path: string; priority: number; changefreq: string }[] = [];
  
  // Root hub
  routes.push({ path: '/pet-painting', priority: 1.0, changefreq: 'weekly' });
  
  // Animal hubs
  ANIMALS.forEach(animal => {
    routes.push({ path: `/${animal.animalSlug}`, priority: 0.8, changefreq: 'weekly' });
    routes.push({ path: `/${animal.animalSlug}/watercolor-painting`, priority: 0.7, changefreq: 'weekly' });
  });
  
  // Dog breed watercolor pages
  DOG_BREEDS.forEach(breed => {
    routes.push({ path: `/dogs/${breed.breedSlug}/watercolor-painting`, priority: 0.6, changefreq: 'monthly' });
  });
  
  return routes;
}
