const defaultBlogs = [
  {
    id: 1,
    title:"AI vs Traditional Software: The Future of Tech Development",
    description: `Artificial Intelligence is rapidly reshaping the entire landscape of traditional software development. In the past, applications were built strictly on predefined logic — if-else conditions, manual optimization, and repetitive coding tasks. They could only perform what developers explicitly told them to do.
                  But AI-driven systems work differently. They can learn from historical data, recognize patterns, improve performance automatically, and even make decisions without human help. Machine Learning models are now capable of detecting bugs before code is deployed, suggesting optimized solutions, and generating complete code blocks from a simple text prompt.
                  This shift has already started to change engineering workflows. Developers are moving from writing every line of code to training models, validating datasets, and integrating automation tools. The demand for skills like Python, data engineering, neural networks, and prompt design is on the rise.
                  However, this progress comes with challenges—ethical concerns, job shifts, data privacy issues, and dependency on AI decision-making. Teams will have to focus on transparency, model fairness, and building systems that remain safe and unbiased.
                  The future of development is no longer about writing static software. It’s about building intelligent systems that grow, adapt, and evolve over time — software that learns like humans.`,
    category: "Tech",
    author: "Aman Rajput",
    publishDate: "2025-12-12",
    status: "Published",
    image: "https://assets.aboutamazon.com/dims4/default/aad143f/2147483647/strip/true/crop/4093x2304+7+0/resize/2480x1396!/format/webp/quality/90/?url=https%3A%2F%2Famazon-blogs-brightspot.s3.amazonaws.com%2F36%2F59%2Feba4adcc4f88a972b5639ed1dde0%2Fadobestock-712831308.jpeg",
    permanent: true
  },
  {
    id: 2,
    title: "5G and Edge Computing: Powering the Next Era of Connectivity",
    description:`5G technology is not just about faster internet on smartphones — it’s a major shift that will completely redefine how digital systems operate. Traditional networks send most data to centralized cloud servers, which increases latency. With 5G paired alongside edge computing, data can now be processed much closer to the device — reducing delays, increasing performance, and enabling real-time responses.
                This advancement is crucial for a new generation of applications: self-driving cars, smart factories, remote surgery, VR/AR experiences, and large-scale IoT deployment. A robotic arm in a manufacturing plant can now respond instantly, and autonomous vehicles can make critical decisions without waiting for cloud approval.
                The combination of 5G bandwidth and edge processing gives businesses more security and more control over their data, preventing unnecessary transfer to centralized servers. But this shift means telecom companies, developers, and cybersecurity teams need to rethink infrastructure.
                As adoption grows, there will be challenges — network cost, skill shortages, rural coverage gaps, and the risk of new cyber-attacks. Still, the benefits outweigh the concerns. The future will rely on a digital environment where millions of devices communicate instantly and intelligently. With 5G + Edge computing, that future is no longer theoretical — it's already beginning.`,
    category: "Tech",
    author: "Pankaj",
    publishDate: "2025-11-10",
    status: "Published",
    image: "https://media.istockphoto.com/id/1169517502/photo/modern-city-with-smart-5g.webp?s=2048x2048&w=is&k=20&c=_ZGJIkeuwHGVQtMiXIg8SKVvwx04cqEn0uWRl_uhtvA=",
    permanent: true
  },
  {
    id: 3,
    title: "Bali Travel Guide 2025: Beaches, Culture, Food & Budget Tips",
    description: `Bali has become one of the most loved travel destinations in the world — not only for its beaches, but for its culture, food, nature, and affordable lifestyle. Whether you're a solo traveler, a honeymoon couple, or someone looking for spiritual retreats, Bali has something unique to offer.
                The island is filled with golden beaches, coral reefs, beach clubs, waterfalls, rice terraces, temples, and active volcanoes. Travelers can spend their mornings surfing in Kuta, afternoons exploring Ubud’s rainforest, and evenings enjoying sunset dinners in Seminyak.
                Bali is also well-known for its cultural traditions — dance performances, temple festivals, Balinese architecture, and local art markets. Food is another highlight: from cheap street-style Nasi Goreng to high-end seafood restaurants, Bali fits every budget.
                One of the main reasons Bali is popular among backpackers is affordability. You can find comfortable hostels, rent scooters cheaply, get a relaxing spa massage, and still stay under a friendly budget. Digital nomads also love Bali for its strong café culture and high-speed internet.
                Of course, travelers should be mindful of weather seasons, crowd peaks, and respectful behavior at sacred places. But overall, Bali remains a perfect mix of nature, culture, and relaxation — a place where every traveler leaves with unforgettable memories.`,
    category: "Travel",
    author: "Anjali",
    publishDate: "2025-2-11",
    status: "Published",
    image: "https://static.vecteezy.com/system/resources/thumbnails/008/063/100/small/rear-view-portrait-of-young-man-traveler-with-backpack-standing-on-a-mountain-with-arms-spread-open-travel-life-style-and-adventure-concept-free-photo.jpg",
      permanent: true
  },
  {
    id: 4,
    title: "Simple Foods That Improve Energy, Gut Health & Immunity",
    description: `Clean eating has become one of the biggest health trends in 2025 — not because of strict dieting, but because people want more energy, better gut health, and stronger immunity. Instead of counting calories, clean eating focuses on consuming whole, natural foods with minimal processing.
                  Vegetables, seasonal fruits, whole grains, nuts, seeds, and lean protein form the foundation of this lifestyle. These foods provide essential fiber, vitamins, antioxidants, and healthy fats that support digestion and control inflammation. A fiber-rich diet helps maintain gut bacteria, which is directly linked to mood, metabolism, and immune function.
                  Ultra-processed foods, however, are known to spike blood sugar, disrupt hormones, and weaken immunity over time. Replacing sugary snacks with nuts, replacing sodas with infused water, and cooking at home can significantly increase daily energy levels.
                  Protein sources like lentils, eggs, chicken, tofu, fish, and beans help build muscle and support weight management. Meanwhile, healthy fats from olive oil, avocados, and almonds improve brain function and reduce long-term disease risk.
                  Clean eating isn’t about perfection — it’s about small achievable habits:
                  eating colorful vegetables daily
                  staying hydrated
                  avoiding late-night junk food
                  reducing packaged snacks
                  improving sleep quality
                  By combining a nutrient-dense diet with regular walks or workouts, people not only lose weight — they feel more mentally sharp and emotionally balanced. Clean eating is turning from a short-term “diet” into a long-term lifestyle that empowers overall well-being.`,
    category: "Food",
    author: "Harpal singh",
    publishDate: "2025-10-12",
    status: "Published",
    image: "https://media.istockphoto.com/id/1457433817/photo/group-of-healthy-food-for-flexitarian-diet.jpg?s=612x612&w=0&k=20&c=v48RE0ZNWpMZOlSp13KdF1yFDmidorO2pZTu2Idmd3M=",
      permanent: true
  },
  {
    id: 5,
    title: "Why Strength Training Should Be Part of Everyone’s Routine — Not Just Bodybuilders",
    description: `Strength training is no longer just for athletes or people who want big muscles — it has become a fundamental part of overall fitness and long-term health. In 2025, trainers and doctors agree that resistance workouts help improve metabolism, bone density, mobility, joint strength, and mental well-being.
                When you lift weights or use resistance bands, your muscles break down and rebuild stronger. This improves daily functional movements — from lifting groceries to climbing stairs. As muscle mass increases, the body naturally burns more calories at rest, making weight management easier.
                One of the biggest benefits is improved bone health. After age 30, bones naturally weaken, especially in women. Weight training triggers bone growth and reduces the risk of osteoporosis. It also strengthens tendons and ligaments, lowering injury risk.
                Contrary to old myths, strength training does not make everyone bulky. Instead, it helps create a lean and toned body. People can begin with simple bodyweight movements like squats, push-ups, lunges, planks, and gradually add dumbbells or kettlebells.
                Strength workouts also support mental health. Training increases endorphins, reduces stress hormones, improves sleep quality, and boosts self-confidence. Many studies show that people who lift even twice a week feel more energized and motivated.
                Whether you’re a beginner, teenager, or a 60-year-old adult — strength training can be adapted to every fitness level. Consistency matters more than intensity. Start slowly, maintain proper form, and track progress. The goal is not perfection — it’s long-term health, strength, and independence.`,
    category: "Fitness",
    author: "Rajiv Dixit",
    publishDate: "2025-10-12",
    status: "Published",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eW9nYXxlbnwwfHwwfHx8MA%3D%3D",
      permanent: true
  },
  {
    id: 6,
    title: "Skills That Matter More Than Degrees",
    description: `Career development is changing faster than ever before. In 2025, companies are shifting away from traditional hiring models that focused mainly on degrees and years of experience. Instead, organizations are prioritizing practical skills, adaptability, problem-solving, and digital fluency.
                The rise of remote work, global collaboration, and automation has created a workforce where people must learn continuously. Skills like communication, time management, emotional intelligence, and critical thinking have become as valuable as technical expertise. Employers want individuals who can analyze problems, take initiative, and deliver results—regardless of their academic background.
                Technical skills are also evolving. Fields like data analytics, cloud computing, cybersecurity, UX design, and AI-assisted tools are expanding rapidly. Rather than learning one fixed software, professionals need to stay flexible and upgrade according to changing tools. Platforms like LinkedIn Learning, Coursera, and YouTube tutorials make self-learning accessible for everyone.
                Soft skills, however, remain a major differentiator. The ability to lead teams, negotiate, collaborate, and think creatively often determines career growth more than hard skills alone. Employees who combine both—technical capability and strong communication—end up gaining leadership roles faster.
                Career success no longer follows one predictable path. People now switch industries, work freelance, build side hustles, and monetize digital skills. The idea of a “safe job” has been replaced by constant learning, networking, and personal branding.
                The most successful professionals in the coming decade will not be the ones with the highest degrees—but those who stay curious, stay adaptable, and never stop improving themselves.`,
    category: "Career",
    author: "Bhaskar",
    publishDate: "2025-12-10",
    status: "Published",
    image: "https://thumbs.dreamstime.com/b/businessman-climbing-career-ladder-success-businessman-climbing-career-ladder-success-104912053.jpg",
      permanent: true
  },
 
];

export default defaultBlogs;
