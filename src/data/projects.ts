import type { MediaItem, Project } from "@/types";

/**
 * Your projects. Add a project by copying one object and changing its values;
 * it gets a card on the home page and its own page at /projects/<slug>.
 *
 * MEDIA
 * Put files in public/media/ and list them in `media`. The first item is shown
 * first. Leave `src` empty to keep a labelled placeholder slot.
 */

/** Placeholder media set, mixing portrait and landscape slots. */
const placeholderMedia = (): MediaItem[] => [
  { type: "image", src: "", label: "Poster", orientation: "portrait" },
  { type: "video", src: "", label: "Demo video", orientation: "landscape" },
  { type: "image", src: "", label: "Screenshot 1", orientation: "landscape" },
  { type: "image", src: "", label: "Screenshot 2", orientation: "portrait" },
  { type: "image", src: "", label: "Screenshot 3", orientation: "landscape" },
  { type: "image", src: "", label: "Screenshot 4", orientation: "portrait" },
];

/** Placeholder long-form content, shared by the sample projects. */
const placeholderDetails = (): Omit<
  Project,
  | "slug"
  | "title"
  | "category"
  | "year"
  | "summary"
  | "tags"
  | "cover"
  | "stack"
> => ({
  brief:
    "[Three or four sentences: the problem, who it is for, and what the app does. Keep this short; the full story goes below.]",
  facts: [
    { label: "Role", value: "[Your role]" },
    { label: "Timeline", value: "[Mon YYYY - Mon YYYY]" },
    { label: "Team", value: "[Solo / team of N]" },
    { label: "Status", value: "[Live / in progress]" },
  ],
  links: [
    { label: "Live demo", href: "https://example.com" },
    {
      label: "Source code",
      href: "https://github.com/your-username/your-repo",
    },
  ],
  media: placeholderMedia(),
  overview: [
    "[Describe the problem this project solves and why you chose to build it.]",
    "[Explain your approach: how you planned it, the main design decisions, and how the pieces fit together.]",
  ],
  features: [
    { title: "[Feature 1]", text: "[What it does for the user.]" },
    { title: "[Feature 2]", text: "[What it does for the user.]" },
    { title: "[Feature 3]", text: "[What it does for the user.]" },
  ],
  challenges: [
    {
      title: "The hard part",
      text: "[A specific problem you hit and how you solved it.]",
    },
    {
      title: "What I would do next",
      text: "[What you learned and what you would improve.]",
    },
  ],
  results: [
    "[What came out of it: users, grades, performance numbers, awards or feedback. Only include what you can back up.]",
  ],
});

export const projects: Project[] = [
  {
    slug: "evenite",
    title: "Evenite: Centralized Event Platform",
    category: "Web",
    year: "2026",
    summary: "A centralized event platform designed for universities.",
    tags: [
      "Vue",
      "Vite",
      "TypeScript",
      "NestJS",
      "Docker",
      "Vercel",
      "AWS(EC2)",
    ],
    cover: "/media/projects/evenite/evenite_cover.png",
    stack: [
      {
        group: "Frontend",
        items: ["Vue", "Vite", "TypeScript", "Tailwind CSS"],
      },
      {
        group: "Backend",
        items: ["NestJs", "TypeScript", "Prisma", "PostgreSQL", "Jest", "SocketIO"],
      },
      {
        group: "Tools and hosting",
        items: ["Git", "Docker", "Vercel", "AWS(EC2)", "Supabase", "Resend"],
      },
    ],
    brief:
      "Centralized Event Platform for universities, where students and organizers \
      can connect and manage events efficiently, with the ability to discover, register, chat, check-in, and view analytics.",
    facts: [
      { label: "Role", value: "Backend, DevOps, Testing" },
      { label: "Timeline", value: "April 2026 - October 2026" },
      { label: "Team", value: "Team of 2 students" },
      { label: "Status", value: "Completed" },
    ],
    links: [
      {
        label: "Source code (Frontend)",
        href: "https://github.com/minthantko17/evenite-frontend",
      },
      {
        label: "Source code (Backend)",
        href: "https://github.com/minthantko17/evenite-backend",
      },
    ],
    media: [
      { type: "video", src: "https://youtu.be/mI2I1S5KP7Y", label: "Promo video", orientation: "landscape" },
      { type: "video", src: "https://youtu.be/NnOtlndm64c", label: "Presentation", orientation: "landscape" },
      { type: "image", src: "/media/projects/evenite/evenite_ss1.png", label: "Home", alt: "Home page with event search and recommended events", orientation: "portrait" },
      // { type: "image", src: "/media/projects/evenite/evenite_ss5.png", label: "Event details", alt: "Event details page with description and agenda", orientation: "portrait" },
      { type: "image", src: "/media/projects/evenite/evenite_ss2.png", label: "Create an event", alt: "Choosing how to create an event: from a prompt, from an image or manually", orientation: "portrait" },
      // { type: "image", src: "/media/projects/evenite/evenite_ss4.png", label: "Event form", alt: "Event creation form with banner upload and basic information", orientation: "portrait" },
      // { type: "image", src: "/media/projects/evenite/evenite_ss6.png", label: "Registration form", alt: "Registration form with auto-filled profile fields", orientation: "portrait" },
      { type: "image", src: "/media/projects/evenite/evenite_ss7.png", label: "Digital ticket", alt: "Digital ticket with a QR code for check-in", orientation: "portrait" },
      { type: "image", src: "/media/projects/evenite/evenite_ss9.png", label: "My tickets", alt: "List of the user's tickets", orientation: "portrait" },
      { type: "image", src: "/media/projects/evenite/evenite_ss3.png", label: "Discussion room", alt: "Event discussion room with announcements and chat", orientation: "portrait" },
      // { type: "image", src: "/media/projects/evenite/evenite_ss8.png", label: "Manage events", alt: "Organizer's event list with status filters", orientation: "portrait" },
      { type: "image", src: "/media/projects/evenite/evenite_ss11.png", label: "Scan ticket", alt: "Scanning a participant's ticket QR code to check in", orientation: "portrait" },
      { type: "image", src: "/media/projects/evenite/evenite_ss12.png", label: "Attendance", alt: "Check-in list with attendance progress", orientation: "portrait" },
      { type: "image", src: "/media/projects/evenite/evenite_ss13.png", label: "Analytics", alt: "Event analytics with registrations, attendance and timeline", orientation: "portrait" },
      // { type: "image", src: "/media/projects/evenite/evenite_ss10.png", label: "Organizer profile", alt: "Organizer profile page", orientation: "portrait" },
    ],
    overview: [
      "Joining a university event usually means juggling scattered tools: finding it on Facebook or in a chat, registering through a Google Form, signing in by hand at the door, creating a LINE group for event communication, and doing any analytics separately afterwards. Most event apps also target the general public, not a university community. Evenite brings all of this into one platform built for universities, where organizers can create events, collect registrations, check people in, chat with participants and see analytics in one place.",
      "The project followed the full software development life cycle, from requirements and documentation through design, implementation and testing to deployment. The frontend is built with Vue, Vite and TypeScript, and the NestJS backend uses Prisma with PostgreSQL, Socket.IO for real-time chat, and AI API calls for event creation. I worked on the backend, DevOps and testing, and deployed it with Docker on AWS EC2 and Vercel. The live deployment has since been taken down.",
    ],
    features: [
      {
        title: "AI-assisted Event Creation",
        text: "Enables event organizers to generate structured, bilingual event details \
        from a text prompt or image. \
        It also support manual event creation along with translation capabilities.",
      },
      {
        title: "Customizable Form Builder",
        text: "Allows organizers to build custom registration and feedback forms for their events \
        with flexible field types (Text, Number, Date, Choices, Checkboxes, etc.).\
        Also support 'Auto-fill' fields linked to user profile data.",
      },
      {
        title: "Discussion Rooms (Chat Rooms)",
        text: "Provides dedicated chat rooms for each event, enabling real-time discussions \
        and interactions among organizer and registered participants.",
      },
      {
        title: "Integrated Event Registration and Digital Ticketing",
        text: "Provides a seamless event registration process by reducing manual steps \
        and generates digital tickets for attendees.",
      },
      {
        title: "Attendance Analytics",
        text: "Real-time attendance tracking and analytics for event organizers, \
        including registration and check-in timelines, summaries of form responses",
      },
    ],
    challenges: [
      {
        title: "Full SDLC and documentation",
        text: "Following the whole life cycle meant writing the requirements, design and test documentation as well as the code, and keeping all of it consistent as the project changed. It was a lot of work beyond programming, and it taught me how much planning and written records shape the final result.",
      },
      {
        title: "Verification emails that never arrived",
        text: "Registration sends a confirmation email. At first it contained a direct verify link, but university email systems blocked emails with links: they arrived slowly at first and later not at all, even though the email service reported them as sent. I fixed it by removing the embedded link and sending a verification code that users type in manually.",
      },
      {
        title: "What I would do next",
        text: "Implement Notification feature for real-time updates to users.",
      },
    ],
    results: [
      "Experienced a full SDLC, from documentation and requirements to testing and deployment. Learned NestJS, and learned how to use AI through API calls in a real feature.",
    ],
  },

  {
    slug: "food-search",
    title: "Food Recipe Search & Recommendation System",
    category: "Web",
    year: "2026",
    summary: "Searching, recommending and bookmarking food recipes.",
    tags: [
      "Information Retrieval",
      "BM25",
      "LDA",
      "Vue",
      "TypeScript",
      "Python",
      "Flask",
    ],
    cover: "/media/projects/food_recommeandation_search/home.png",
    stack: [
      {
        group: "Frontend",
        items: ["Vue", "Vite", "TypeScript", "Pinia", "Tailwind CSS"],
      },
      {
        group: "Backend",
        items: ["Python", "Flask", "SQLite", "JWT", "pytest"],
      },
      {
        group: "Information retrieval",
        items: ["BM25", "TF-IDF", "LDA (scikit-learn)", "NLTK", "pandas"],
      },
      { group: "Tools", items: ["Git", "GitHub"] },
    ],
    brief:
      "Information Retrieval focused application for searching, recommending and bookmarking food recipes from a 522k recipe dataset.",
    facts: [
      { label: "Role", value: "Fullstack" },
      { label: "Timeline", value: "Mar 2026" },
      { label: "Team", value: "Solo" },
      { label: "Status", value: "Completed" },
    ],
    links: [
      {
        label: "Source code (Frontend)",
        href: "https://github.com/minthantko17/ir_food_recommendation_and_search_frontend",
      },
      {
        label: "Source code (Backend)",
        href: "https://github.com/minthantko17/ir_food_recommendation_and_search_backend",
      },
    ],
    media: [
      { type: "image", src: "/media/projects/food_recommeandation_search/home.png", label: "Home", alt: "Home page with recipe search and recommendations", orientation: "landscape" },
      { type: "image", src: "/media/projects/food_recommeandation_search/search.png", label: "Search", alt: "Recipe search results", orientation: "landscape" },
      { type: "image", src: "/media/projects/food_recommeandation_search/food-recipe.png", label: "Recipe", alt: "Recipe detail page", orientation: "landscape" },
      { type: "image", src: "/media/projects/food_recommeandation_search/bookmarks.png", label: "Bookmarks", alt: "Bookmarked recipes organised in folders", orientation: "landscape" },
    ],
    overview: [
      "Recipe sites are easy to browse but hard to search well: a single typo or an unfamiliar dish name often returns nothing useful. I built this project to explore how classic Information Retrieval techniques can make searching a large recipe collection (522k recipes) fast and forgiving, and how bookmarks can drive personalised suggestions.",
      "The backend is a Flask API. Recipes are cleaned and indexed offline with a BM25 ranking model, and a spell checker built from the dataset's own vocabulary corrects queries before they are stemmed and searched. For recommendations, an LDA topic model (50 topics) turns each recipe into a topic vector, so the system can suggest recipes similar to the ones a user has bookmarked. User accounts, bookmarks and folders are stored in SQLite and protected with JWT authentication. The Vue 3 frontend, built with TypeScript, Pinia and Tailwind CSS, handles search, bookmarking, folders and recommendations.",
    ],
    features: [
      {
        title: "Search",
        text: "Ranked recipe search over a 522k recipe dataset using a BM25 index, with spell checking for misspelled queries.",
      },
      {
        title: "Recommendation",
        text: "Recommends recipes based on a user's bookmarks, using LDA topic vectors to find recipes with similar topics. It also suggests recipes for each folder, and shows highly rated recipes to users with no bookmarks yet.",
      },
      {
        title: "Bookmarking",
        text: "Registered users can bookmark recipes with a rating and organize them into folders.",
      },
      {
        title: "User Accounts",
        text: "Register and log in with hashed passwords (bcrypt) and JWT-based authentication.",
      },
    ],
    challenges: [
      {
        title: "Misspelled words",
        text: "Users often mistype ingredients and dish names (for example \"chiken\" instead of \"chicken\"), and BM25 only matches exact terms, so a typo could return nothing useful. I built a spell checker from the recipe dataset's own vocabulary, using word frequencies to pick the most likely correction among candidates within edit distance 1, then 2. It runs on the raw words before stemming, because stemmed words are not real words. The search then runs on the corrected query automatically.",
      },
      {
        title: "Words the dictionary does not know",
        text: "Auto-correction creates a new problem: a valid word that is not in the vocabulary, such as a dish name like \"sushi\", looks like a typo and can be \"corrected\" into an unrelated word. To handle both cases, search offers two modes. By default it corrects the query and shows a banner with the correction. A \"Search instead for\" link then re-runs the original query with correction skipped (an exact search), so users always have a way back to what they actually typed.",
      },
    ],
  },
  {
    slug: "redhair",
    title: "Redhair: Community based Anti-Fake News",
    category: "Web",
    year: "2025",
    summary:
      "News website where users can post news and vote on its authenticity.",
    tags: [
      "Vue",
      "TypeScript",
      "Java",
      "Spring Boot",
      "MySQL",
      "Docker",
      "AWS(EC2)",
    ],
    cover: "/media/projects/anti_fake_news/home_page.png",
    stack: [
      {
        group: "Frontend",
        items: ["Vue", "Vite", "TypeScript", "Tailwind CSS"],
      },
      {
        group: "Backend",
        items: [
          "Java",
          "Spring Boot",
          "Spring Security",
          "Spring Data JPA",
          "MySQL",
          "JWT",
        ],
      },
      {
        group: "Tools and hosting",
        items: [
          "Git",
          "GitHub",
          "GitHub Actions",
          "Docker",
          "AWS(EC2)",
          "Vercel",
          "Supabase",
        ],
      },
    ],
    brief:
      "A community-driven news website where users post news, comment, and vote on whether each article is fake or not fake, to help reduce the spread of misinformation.",
    facts: [
      { label: "Role", value: "Backend (security, user management, file storage), DevOps" },
      { label: "Timeline", value: "Aug 2025 - Nov 2025" },
      { label: "Team", value: "Team of 3" },
      { label: "Status", value: "Completed" },
    ],
    links: [
      {
        label: "Source code (frontend)",
        href: "https://github.com/minthantko17/project-01-the-anti-fake-news-system-red-hair",
      },
      {
        label: "Source code (backend)",
        href: "https://github.com/minthantko17/community-anti-fake-news-backend",
      },
    ],
    media: [
      {
        type: "image",
        src: "/media/projects/anti_fake_news/home_page.png",
        label: "Home page",
        alt: "Red Hair home page listing news with their fake or not fake status",
        orientation: "landscape",
      },
      {
        type: "video",
        src: "https://youtu.be/h7oBaJi2CB4",
        label: "Demo video",
        orientation: "landscape",
      },
    ],
    overview: [
      "Misinformation spreads quickly because it is hard to tell whether a story can be trusted. Red Hair is a course project (Component-Based Software Development) that lets a community judge news together: readers vote on whether an article is fake or not fake and discuss it in comments, and each article's credibility status updates from the votes.",
      "The system is split into a Vue 3 and TypeScript frontend and a Spring Boot REST API. The backend uses Spring Security with JWT (including token refresh) for role-based access, Spring Data JPA with MySQL for storage, and MapStruct for mapping entities to DTOs. I worked on the backend and DevOps: the API is packaged as a Docker image and deployed with Docker Compose on AWS EC2 through a GitHub Actions workflow, and the frontend was also deployed on Vercel. The live deployments have since been taken down to avoid hosting costs.",
    ],
    features: [
      {
        title: "News Posting and Voting",
        text: "Members post news stories, and readers weigh in with a fake or not-fake vote attached to a comment. A story is marked fake when fake votes outnumber not-fake votes, and not fake otherwise, including a tie. News can be searched, filtered and paginated.",
      },
      {
        title: "Comments with Evidence",
        text: "Registered users comment on any story and can attach images as supporting evidence, uploaded to Supabase Storage.",
      },
      {
        title: "Role-based Access",
        text: "Readers, members and admins each get different permissions. Admins can change user roles.",
      },
      {
        title: "Moderation with Soft Delete",
        text: "Admins can soft-delete and restore news and comments. Public users and admins see different views, and a deleted comment's vote is removed from the count until it is restored.",
      },
      {
        title: "User Profiles and Authentication",
        text: "Registration and login use JWT access and refresh tokens, and users can edit their own profile.",
      },
    ],
    challenges: [
      {
        title: "Role-based access",
        text: "Visitors, readers, members and admins need different permissions, and only admins can see soft-deleted news and comments. Setting this up in Spring Security on top of JWT authentication took some effort.",
      },
      {
        title: "Querying without hand-written SQL",
        text: "The backend uses Spring Data JPA, so there were no manual SQL queries to write. Features like filtering news by status, searching by title, content or reporter, and paginating results had to be expressed through the repository layer instead. Learning to build these queries along with paginations was the main challenge on the backend.",
      },
    ],
    results: [
      "Gained hands-on experience with well-structured development on both the frontend and the backend, using appropriate tech stacks for each.",
    ],
  },
  {
    slug: "bookstore",
    title: "Bookstore Web Application",
    category: "Web",
    year: "2025",
    summary:
      "An online bookstore with a customer storefront and an admin back office.",
    tags: ["Node.js", "Express", "EJS", "MySQL", "Docker", "Figma"],
    cover: "/media/projects/bookstore/home1.png",
    stack: [
      { group: "Design", items: ["Figma"] },
      { group: "Frontend", items: ["EJS", "CSS", "Bootstrap"] },
      {
        group: "Backend",
        items: [
          "Node.js",
          "Express",
          "MySQL",
          "Multer",
        ],
      },
      { group: "Tools and hosting", items: ["Docker", "AWS(EC2)", "Git", "GitHub"] },
    ],
    brief:
      "An online bookstore where customers browse and buy books, and admins manage the catalogue, categories and discounts from a back office.",
    facts: [
      { label: "Role", value: "UI, Frontend (Homepage, Product-Detail Page, Cart Page)" },
      { label: "Timeline", value: "Jan 2025 - Mar 2025" },
      { label: "Team", value: "Team of 4" },
      { label: "Status", value: "Completed" },
    ],
    links: [
      {
        label: "Source code",
        href: "https://github.com/minthantko17/ninja-turtle-bookstore",
      },
      {
        label: "Demo video",
        href: "https://www.youtube.com/watch?v=C2mFNdNEbUM",
      },
    ],
    media: [
      { type: "video", src: "https://www.youtube.com/watch?v=C2mFNdNEbUM", label: "Demo video", orientation: "landscape" },
      { type: "image", src: "/media/projects/bookstore/home1.png", label: "Home page 1", alt: "Bookstore home page", orientation: "landscape" },
      { type: "image", src: "/media/projects/bookstore/home2.png", label: "Home page 2", alt: "Bookstore home page, lower section", orientation: "landscape" },
      { type: "image", src: "/media/projects/bookstore/category.png", label: "Category", alt: "Books browsed by category", orientation: "landscape" },
      { type: "image", src: "/media/projects/bookstore/book_detail.png", label: "Book detail", alt: "Book detail page with editions and prices", orientation: "landscape" },
      { type: "image", src: "/media/projects/bookstore/cart.png", label: "Shopping cart", alt: "Shopping cart", orientation: "landscape" },
      { type: "image", src: "/media/projects/bookstore/checkout.png", label: "Checkout", alt: "Checkout page", orientation: "landscape" },
      { type: "image", src: "/media/projects/bookstore/admin_dashboard1.png", label: "Admin dashboard 1", alt: "Admin back office for managing books", orientation: "landscape" },
      { type: "image", src: "/media/projects/bookstore/admin_dashboard2.png", label: "Admin dashboard 2", alt: "Admin back office for categories and discounts", orientation: "landscape" },
    ],
    overview: [
      "A bookstore needs two sides: a storefront where customers find and buy books, and a back office where staff keep the catalogue up to date. This school team project (a team of four) builds both as one web application, with books available in softcover and hardcover and in new and used condition, plus discounts on selected titles.",
      "The server is built with Node.js and Express, renders pages with EJS templates, and stores data in MySQL. Customer and admin logins use sessions stored in MySQL with bcrypt-hashed passwords, and Multer handles book cover uploads. The whole app, including the database, runs with Docker Compose. I designed the interface in Figma and built the homepage, product detail page and cart page. Checkout is a demonstration: no payment is processed and no order is recorded.",
    ],
    features: [
      {
        title: "Browsing and Search",
        text: "A home page and catalogue that can be browsed by category, searched, and sorted by name, price or publication date.",
      },
      {
        title: "Book Details",
        text: "Detail pages show softcover and hardcover editions with new and used prices, and discounted prices on selected books.",
      },
      {
        title: "Cart and Checkout",
        text: "A shopping cart with quantity control and item selection, and a checkout page, including a direct buy-now for a single book.",
      },
      {
        title: "Accounts",
        text: "Sign up, log in with email or username, edit your profile and change your password.",
      },
      {
        title: "Admin Back Office",
        text: "Admins create, edit and delete books with cover image upload, manage categories and discounts, and delete in bulk.",
      },
    ],
    challenges: [
      {
        title: "My first full team workflow",
        text: "This was the first time I went through the whole workflow with a team, from design to writing code to deployment. The hard part was working together: splitting the pages among four people, keeping the design and code consistent, and combining everyone's work into one application that could be run and deployed.",
      },
    ],
    results: [
      "Delivered a working bookstore web application with a customer storefront and an admin back office, plus a demo video and a project report. Learned how a team takes a project from design through code to deployment.",
    ],
  },
  {
    slug: "asteroid-game",
    title: "Asteroid Game",
    category: "Desktop Application",
    year: "2024",
    summary: "A JavaFX Asteroids Arcade shooter game with two playable ships.",
    tags: ["Java", "JavaFX", "Maven", "JUnit", "Mockito"],
    cover: "/media/projects/asteroid_game/red_ship.png",
    stack: [
      { group: "Language and UI", items: ["Java 22", "JavaFX"] },
      { group: "Build and testing", items: ["Maven", "JUnit 5", "Mockito"] },
      { group: "Tools", items: ["Git", "GitHub", "Log4j2"] },
    ],
    brief:
      "A JavaFX Asteroids Arcade shooter where you pilot a ship, blast asteroids and enemy ships, dodge a boss, and rack up score.",
    facts: [
      { label: "Role", value: "Full Stack" },
      { label: "Timeline", value: "Oct 2024" },
      { label: "Team", value: "Solo" },
      { label: "Status", value: "Completed" },
    ],
    links: [
      {
        label: "Source code",
        href: "https://github.com/minthantko17/asteroid_game",
      },
    ],
    media: [
      { type: "video", src: "https://youtu.be/Y-QtBWGk9DI", label: "Promo video", orientation: "landscape" },
      { type: "video", src: "https://youtu.be/-m2tAZKJDnE", label: "Gameplay demo", orientation: "landscape" },
      { type: "image", src: "/media/projects/asteroid_game/asteroids_how_to_play.png", label: "How to play", alt: "How to play and controls screen", orientation: "landscape" },
      { type: "image", src: "/media/projects/asteroid_game/ship_selection.png", label: "Ship selection", alt: "Choosing between the red and blue ship", orientation: "landscape" },
      { type: "image", src: "/media/projects/asteroid_game/red_ship.png", label: "Red ship", alt: "Red ship with the radial burst ability", orientation: "landscape" },
      { type: "image", src: "/media/projects/asteroid_game/blue_ship.jpg", label: "Blue ship", alt: "Blue ship with the time freeze ability", orientation: "landscape" },
      { type: "image", src: "/media/projects/asteroid_game/boss_fight.jpg", label: "Boss fight", alt: "Fighting the boss", orientation: "landscape" },
      { type: "image", src: "/media/projects/asteroid_game/victory.jpg", label: "Victory", alt: "Victory screen", orientation: "landscape" },
    ],
    overview: [
      "A desktop arcade shooter inspired by the classic Asteroids Game. The player flies a ship with the keyboard, aims with the mouse, and fights through waves of asteroids, enemy ships and a boss while building up a score.",
      "The game is written in Java with JavaFX and organised into controllers (game loop and input handling), views (menu, ship selection, gameplay and game-over screens), models (player ships, enemies, asteroids, boss and bullets) and utilities (sprite animation and key-state helpers). It is built with Maven, uses Log4j2 for logging, and has JUnit 5 and Mockito tests.",
    ],
    features: [
      {
        title: "Two Playable Ships",
        text: "A red ship whose Splitshot special ability fires three bursts of bullets in every direction, and a blue ship whose Slowdown special ability slows enemies, asteroids and lasers for 3 seconds. Specials are powered by Special Energy, which kills charge up.",
      },
      {
        title: "Varied Enemies",
        text: "Large asteroids that break into smaller, faster ones, Chaser ships that hunt the player, Gunships that patrol and fire lasers at the player's position, and a boss that fires a fan of lasers and takes 50 hits to defeat.",
      },
      {
        title: "Full Game Flow",
        text: "Main menu, how-to-play guide, ship selection, gameplay and game-over screens, with score tracking and three spare lives.",
      },
    ],
    challenges: [
      {
        title: "Making the animation",
        text: "Animation is a different kind of task from normal coding: everything is driven by frames, so movement, shooting, sprite changes and effects all have to be worked out frame by frame instead of as a sequence of function calls. Getting the sprite animation and timing to look right took a lot of trial and error.",
      },
      {
        title: "Timing and threads with JavaFX",
        text: "JavaFX updates the UI on a single application thread, so the game runs from an AnimationTimer loop, with Timelines for timed events such as special-ability durations and flashes. Learning how that threading model works was hard, including bugs like ConcurrentModificationException when asteroids split while the game was looping over them. I fixed it by collecting new objects first and adding them afterwards.",
      },
    ],
    results: [
      "Learned how a game is built frame by frame: a game loop, timed events and sprite animation. Working with JavaFX's threading model and timing helped me deliver a smooth-running game.",
    ],
  },
  {
    slug: "image-edge-cropping",
    title: "Image Edge Detection and Cropping App",
    category: "Desktop Application",
    year: "2024",
    summary:
      "A JavaFX desktop app that crops images and detects their edges in batches.",
    tags: ["Java", "JavaFX", "Image Processing", "Maven"],
    cover: "/media/projects/image_edge_detection_cropping/edge_detect_anya.png",
    stack: [
      { group: "Language and UI", items: ["Java", "JavaFX"] },
      {
        group: "Concurrency",
        items: ["ExecutorService", "JavaFX Task", "CountDownLatch"],
      },
      { group: "Tools", items: ["Maven", "Git", "GitHub"] },
    ],
    brief:
      "A JavaFX desktop app that detects edges in a batch of images using algorithms such as Canny, Sobel and Laplacian, and also crops images, with a progress bar for each image, processed concurrently.",
    facts: [
      { label: "Role", value: "Team Lead and Developer" },
      { label: "Timeline", value: "Sep 2024 - Oct 2024" },
      { label: "Team", value: "Team of 2" },
      { label: "Status", value: "Completed" },
    ],
    links: [
      {
        label: "Source code",
        href: "https://github.com/minthantko17/image-edge-detection-and-cropping",
      },
    ],
    media: [
      { type: "image", src: "/media/projects/image_edge_detection_cropping/edge_detect_anya.png", label: "Sobel edge detection", alt: "Sobel edge detection on an anime character, with an adjustable threshold slider and a batch progress list", orientation: "landscape" },
      { type: "image", src: "/media/projects/image_edge_detection_cropping/edge_detect_ichigo.png", label: "Sobel, higher threshold", alt: "Sobel edge detection with a different threshold value", orientation: "landscape" },
      { type: "image", src: "/media/projects/image_edge_detection_cropping/edge_detect_shinchan.png", label: "Laplacian edge detection", alt: "Laplacian edge detection with a 3x3 or 5x5 kernel choice", orientation: "landscape" },
      { type: "image", src: "/media/projects/image_edge_detection_cropping/crop_bleach.png", label: "Image cropping", alt: "Cropping a selected area with aspect ratio presets", orientation: "landscape" },
    ],
    overview: [
      "Edge detection turns a photo into an outline of its shapes, but running it on one image at a time is slow when you have a whole set of them. This desktop app takes a batch of images, applies an edge detection algorithm (with an adjustable threshold for Sobel), previews the result, and saves the output to a chosen folder. It also includes a batch cropping tool.",
      "The Canny, Sobel and Laplacian detectors are based on open-source code by Jason Altschuler, which I adjusted to fit this app and tuned to get cleaner results. Each image is processed as its own JavaFX Task on a fixed thread pool of up to five threads, so the interface stays responsive and every image shows its own progress bar. A CountDownLatch tells the app when all tasks have finished.",
    ],
    features: [
      {
        title: "Edge Detection",
        text: "Detect edges with Canny, Sobel and Laplacian algorithms. Canny offers several output styles (strong and weak edges, plain, or edges in the original colours), Sobel has an adjustable threshold slider, and Laplacian a choice of 3×3 or 5×5 kernel. Results are previewed before saving.",
      },
      {
        title: "Batch Image Cropping",
        text: "Load several images, drag a crop rectangle on a preview (free or locked to 1:1, 3:2, 2:3, 16:9 or 9:16), and crop them together.",
      },
    ],
    challenges: [
      {
        title: "Understanding and tuning the algorithms",
        text: "The edge detection algorithms came from existing open-source code, so I first had to understand how each one works (for example, the gradients, kernels and thresholds behind Canny and Sobel). Then I modified them and adjusted their values, such as thresholds, over many trials to get better edge results.",
      },
      {
        title: "Concurrent processing",
        text: "Processing many images at once meant running each as a task on a thread pool, reporting progress back to the interface without blocking it, and knowing when every task had finished.",
      },
    ],
    results: [
      "Learned how concurrent processing works in practice, using a thread pool, tasks and progress reporting to process many images at once.",
    ],
  },
  // {
  //   slug: "bree-mobile",
  //   title: "Bree: Mobile Store Management",
  //   category: "Web",
  //   year: "2024",
  //   summary:
  //     "A database-focused web app for managing a mobile phone store's data.",
  //   tags: ["PHP", "MySQL", "Database Design", "CRUD", "XAMPP"],
  //   cover: "",
  //   stack: [
  //     { group: "Web app", items: ["PHP", "HTML"] },
  //     { group: "Database", items: ["MySQL", "SQL", "phpMyAdmin"] },
  //     { group: "Tools", items: ["XAMPP", "Git", "GitHub"] },
  //   ],
  //   ...placeholderDetails(),
  //   brief:
  //     "A database-focused web app for a mobile phone store. Staff can create, read, update and delete records across more than twenty linked tables, check customer orders, and track shipments.",
  //   facts: [
  //     { label: "Role", value: "Lead developer (database and PHP)" },
  //     { label: "Timeline", value: "Nov 2024" },
  //     { label: "Team", value: "School group project, team of 2" },
  //     { label: "Status", value: "Completed" },
  //   ],
  //   links: [
  //     {
  //       label: "Source code",
  //       href: "https://github.com/minthantko17/breeMobile_databaseCRUD",
  //     },
  //   ],
  //   overview: [
  //     "A mobile phone store keeps track of a lot of connected information: branches, employees, suppliers, phones and accessories, customers, warranties, promotions, orders and shipments. This school project focuses on the database behind that. The aim was to design the schema well and build a simple web interface on top of it for managing the data.",
  //     "The database is a MySQL schema of more than twenty tables joined by foreign keys, including a product hierarchy where phones and accessories (covers, chargers and headsets) extend a shared products table. The PHP interface reads each table's columns and keys directly from the database, so one set of create, read, update and delete pages works for every table. It runs locally on XAMPP, and sample data files are included to populate the tables.",
  //   ],
  //   features: [
  //     {
  //       title: "CRUD for Every Table",
  //       text: "Create, read, update and delete records in any table from a single interface, with empty fields stored as NULL.",
  //     },
  //     {
  //       title: "Dynamic Table Handling",
  //       text: "The app discovers tables, columns and primary keys from the database itself, so the same code serves all of the tables.",
  //     },
  //     {
  //       title: "Order Lookup",
  //       text: "Look up orders by order ID or customer ID. The result joins customers, products, quantities and branches into one view.",
  //     },
  //     {
  //       title: "Shipment Tracking",
  //       text: "Find a shipment by its tracking number and see its status, date, method and cost.",
  //     },
  //     {
  //       title: "Automatic Totals",
  //       text: "Order line totals and order totals are recalculated from product prices and quantities whenever records change.",
  //     },
  //   ],
  //   challenges: [
  //     {
  //       title: "Keeping it simple on purpose",
  //       text: "This was a straightforward CRUD project, so the challenge was more about structure than difficulty. I wanted the database design to be clean, and to avoid writing a separate page for each of the tables. Reading table information from the database let one set of pages cover them all.",
  //     },
  //     {
  //       title: "Linked data",
  //       text: "With so many tables connected by foreign keys, changing one record can affect others. I learned to keep related data consistent, for example by recalculating order totals automatically instead of trusting typed-in values.",
  //     },
  //   ],
  //   results: [
  //     "Learned the basics of CRUD along with a database-first way of building an application: designing tables and relationships first, then building the interface on top of them.",
  //   ],
  // },
];

/** Filter labels for the home page, derived from the data. */
export const projectCategories = [
  "All",
  ...new Set(projects.map((p) => p.category)),
];
