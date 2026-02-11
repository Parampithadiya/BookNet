
import theMidnightLibrary from '/src/assets/the_midnight_library.jpg';
import atomicHabits from '/src/assets/atomic_habits.jpg';
import theSilentPatient from '/src/assets/the_silent_patient.webp';
import itEndsWithUs from '/src/assets/it_ends_with_us.webp';
import projectHailMary from '/src/assets/project_hail_mary.jpeg';
import educated from '/src/assets/educated.webp';
import theSevenHusbands from '/src/assets/The-Seven-Husband-Of-Evelyn-Hugo.jpg';
import sapiens from '/src/assets/sapiens.jpg';
import whereTheCrawdads from '/src/assets/where-the-crawdads-sing.webp';
import thinkingFastSlow from '/src/assets/thinking_fast_slow.webp' ;
import theThursdayMurder from '/src/assets/the_thursday_murder_club.webp' ;
import dune from '/src/assets/dune.jpg';

export const categories = [
  "Fiction",
  "Non-Fiction",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Biography"
];

export const booksOnSale = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    image: theMidnightLibrary,
    salePrice: 299,
    originalPrice: 499,
    category: "Fiction",
    description : "Nora Seed stands at the crossroads between life and death and discovers a magical library where every book holds \
    a different version of her life. From unrealized dreams to alternate futures, \
    she journeys through these stories to uncover what truly matters.\
    Through heartbreak, joy, and self-reflection, Nora learns that perfection is an illusion.\
    This deeply emotional novel explores the power of choice, regret, and the beauty of living in the present."
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    image: atomicHabits,
    salePrice: 399,
    originalPrice: 599,
    category: "Non-Fiction",
    description : "This transformative guide isn’t just about breaking bad habits — \
    it's about building the foundation for lasting success. James Clear uses real-world stories and proven psychology \
    to explain how tiny, consistent actions shape our destiny. Readers follow practical steps to design their environment, shift their mindset, and unlock their potential.\
     It’s not a typical self-help book; it’s a roadmap to becoming the best version of yourself."
  },
  {
    id: 3,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    image: theSilentPatient,
    salePrice: 349,
    originalPrice: 549,
    category: "Mystery",
    description : "A gripping psychological thriller about a \
    woman who stops speaking after a shocking act of violence and the therapist determined to uncover her secret."
  },
  {
    id: 4,
    title: "It Ends with Us",
    author: "Colleen Hoover",
    image: itEndsWithUs,
    salePrice: 279,
    originalPrice: 479,
    category: "Romance",
    description : "Lily Bloom’s life changes when she meets Ryle, a charming and ambitious neurosurgeon. \
    Their romance is intense, but soon shadows from Lily’s past and present collide, forcing her to confront painful truths. \
    Intertwined with her childhood memories, Lily must make an impossible choice between love and breaking a \
    cycle of abuse. This powerful, emotional story explores resilience, healing, and the strength to choose yourself."
  }
];

export const newArrivals = [
  {
    id: 5,
    title: "Project Hail Mary",
    author: "Andy Weir",
    image: projectHailMary,
    price: 599,
    category: "Sci-Fi",
    description : "Ryland Grace wakes up alone on a spaceship with no memory of who he is or why he’s there. \
    As fragments of his past return, he realizes he’s humanity’s last hope against an extinction-level threat. \
    Along the way, he forms an unlikely bond with an alien ally, blending humor, science, and heart. \
    This gripping sci-fi adventure is both an edge-of-your-seat survival story and a celebration of ingenuity and friendship."
  },
  {
    id: 6,
    title: "Educated",
    author: "Tara Westover",
    image: educated,
    price: 499,
    category: "Biography",
    description : "Born to survivalist parents in rural Idaho, Tara Westover grows up isolated from the modern world. \
    She’s denied formal education, yet driven by curiosity and determination, she teaches herself enough to enter college. \
    Her journey takes her from a harsh, controlling childhood to earning a PhD at University of Cambridge. \
    This memoir is an inspiring and raw story of self-invention, the power of knowledge, and breaking free from the past."
  },
  {
    id: 7,
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    image: theSevenHusbands,
    price: 449,
    category: "Fiction",
    description : "When reclusive Hollywood legend Evelyn Hugo chooses an unknown journalist to tell her life story, \
    she reveals shocking secrets behind her seven marriages. \
    From rising stardom in the 1950s to scandal and forbidden love, Evelyn’s tale is glamorous, raw, and deeply human. \
    As the journalist learns the truth, their lives become intertwined in unexpected ways. \
    This novel blends love, ambition, and the cost of fame into an unforgettable story."
  },
  {
    id: 8,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    image: sapiens,
    price: 699,
    category: "Non-Fiction",
    description : "Travel through 70,000 years of human history — from hunter-gatherers to modern societies. \
    Harari explores how cognitive revolutions, shared myths, and technology shaped civilization as we know it. \
    With brilliant storytelling, he explains how humans became the dominant species on Earth. \
    This isn’t just history — it’s a mirror showing where we came from, where we are, and where we might be heading."
  }
];

export const bestsellers = [
  {
    id: 9,
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    image: whereTheCrawdads,
    price: 549,
    category: "Fiction",
    description : "Kya Clark, the “Marsh Girl,” grows up alone in the wild marshlands of North Carolina, shunned by society. \
    hen a local man is found dead, whispers turn into accusations, and Kya becomes the prime suspect. \
    The novel beautifully weaves mystery with a coming-of-age story and a deep love for nature. \
    It’s a haunting and lyrical tale about survival, loneliness, and the human need to belong."
  },
  {
    id: 10,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    image: thinkingFastSlow,
    price: 649,
    category: "Non-Fiction",
    description : "This groundbreaking book takes readers inside the human mind, \
    revealing the two systems that drive our thoughts — the fast, instinctive System 1 and the slow, logical System 2. \
    Through real examples and decades of research, Kahneman exposes how biases shape our decisions every day. \
    It’s both a psychology lesson and a powerful toolkit for better thinking. \
    Perfect for anyone who wants to understand how we make choices."
  },
  {
    id: 11,
    title: "The Thursday Murder Club",
    author: "Richard Osman",
    image: theThursdayMurder,
    price: 499,
    category: "Mystery",
    description : "In a quiet retirement village, four elderly friends meet weekly to solve cold cases for fun. \
    But when a real murder happens nearby, they find themselves in the middle of a thrilling investigation. \
    With wit, charm, and clever twists, the group uncovers secrets even the police missed. \
    This cozy mystery blends humor, suspense, and heartwarming friendships."
  },
  {
    id: 12,
    title: "Dune",
    author: "Frank Herbert",
    image: dune,
    price: 599,
    category: "Sci-Fi",
    description : "In a quiet retirement village, four elderly friends meet weekly to solve cold cases for fun. \
    But when a real murder happens nearby, they find themselves in the middle of a thrilling investigation. \
    With wit, charm, and clever twists, the group uncovers secrets even the police missed. \
    This cozy mystery blends humor, suspense, and heartwarming friendships."
  }
];

export const combos = [
  {
    id: 101,
    title: "Mystery Bundle",
    description: "Get 3 bestselling mystery novels at 40% off!",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&h=400&fit=crop",
    price: 999,
    books: [1, 3, 11],
    description : "Get any 3 most popular books at 40% off!"
  }
];
