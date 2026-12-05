/* ============================================================
   ENGLISH BOARD-PATTERN PAPER BANK
   English (১ম/২য় পত্র) বোর্ড পরীক্ষায় কোনো MCQ বা সৃজনশীল (ক/খ/গ)
   পার্ট থাকে না — একটাই পূর্ণাঙ্গ লিখিত প্রশ্নপত্র হয়, পূর্ণমান ১০০।
   তাই English-এর মডেল টেস্ট / পূর্ণাঙ্গ টেস্ট / প্র্যাকটিস পেপার এখানকার
   আসল বোর্ড-কাঠামোর আইটেম দিয়ে সাজানো হয়:
   English 1st: Part A Reading Test (60) + Part B Writing Test (40)
   English 2nd: Part A Grammar (60) + Part B Composition (40)
   প্রতিটি আইটেম: h = প্রশ্নের নির্দেশনা (English), b = মূল অংশ
   (passage/table/তালিকা), a = মডেল উত্তর (English)।
   ============================================================ */
const ENGPAPER_DATA = {

/* ---------------- SSC English 1st Paper ---------------- */
"ssc:english1": {
  packs: [
    {
      qa: {
        h: "Read the passage carefully and answer the questions that follow. Write the answers in your own words.",
        b: `Trees are very useful to us. They give us oxygen, shade and fruits. They prevent soil erosion and bring rain. They give us timber for making furniture and building houses. Birds and animals live in trees and get shelter there. But people cut down trees carelessly for fuel and land, which harms the environment seriously. If this continues, our country will turn into a desert one day. So we should plant more trees and protect them for our own survival.

Questions:
(1) What do trees give us?
(2) How do the roots of trees help the soil?
(3) Why do birds and animals depend on trees?
(4) Why do people cut down trees?
(5) What should we do to save our environment? Explain.`,
        a: `(1) Trees give us oxygen, shade and different kinds of fruits. They also give us timber for making furniture and building houses.
(2) The roots of trees hold the soil firmly. In this way they prevent soil erosion, especially during the rainy season.
(3) Birds and animals depend on trees because they live in trees and get shelter there. Many of them also get their food from trees.
(4) People cut down trees mainly for fuel and for land to live on and cultivate.
(5) To save our environment, we should plant more and more trees and protect them. We must also stop cutting down trees carelessly. If we plant trees on every piece of empty land, the balance of nature will be saved and we shall survive.`
      },
      gap: {
        h: "Fill in the blanks with suitable words from the box below. You may need to change the forms of some words. You can use one word more than once.",
        b: `Box: give · bring · prevent · live · cut · harm · plant · protect · make · balance

Trees are our best friends. They (1) —— us oxygen to breathe and keep the air fresh. They (2) —— rain and make the land fertile. Their roots (3) —— soil erosion during the rainy season. Many birds (4) —— in trees and build their nests there. But careless people (5) —— down trees for fuel and land. This (6) —— the environment seriously. So we should (7) —— more and more trees every year. We must also (8) —— the young trees until they grow up. People (9) —— furniture from the timber of trees. In this way, trees keep the (10) —— of nature.`,
        a: `(1) give  (2) bring  (3) prevent  (4) live  (5) cut  (6) harms  (7) plant  (8) protect  (9) make  (10) balance`
      },
      table: {
        h: "Complete the following table with information from the passage in question no. 1.",
        b: `Who/What | Work/Function | Purpose/Result
Trees | give us | (1) ——
The roots of trees | prevent | (2) ——
Birds and animals | get (3) —— | in trees
Careless people | cut down trees for | (4) —— and land
We | should (5) —— more trees | to save the environment`,
        a: `(1) oxygen  (2) soil erosion  (3) shelter  (4) fuel  (5) plant`
      },
      summary: {
        h: "Write a summary of the following passage in your own words.",
        b: `Honey bees live in colonies. A colony has one queen, many workers and a few drones. The workers collect nectar from flowers, build the hive and feed the young. The queen only lays eggs. Bees are very hardworking and disciplined. They are important because they help in pollination, and without pollination many crops and fruit trees would not bear fruit. Bees also give us honey and wax, which are very valuable for us.`,
        a: `Summary: Honey bees live in colonies with a queen, workers and drones. The workers collect nectar, build the hive and feed the young, while the queen lays eggs. Bees are important because they help in pollination and give us honey and wax.`
      },
      matching: {
        h: "Match the parts of sentences given in column A, B and C to make five complete sentences.",
        b: `Column A
(1) Trees
(2) The roots of trees
(3) Birds and animals
(4) Careless people
(5) We

Column B
(i) cut down
(ii) give us
(iii) prevent
(iv) live in
(v) should plant

Column C
(a) trees and get shelter there.
(b) more trees every year.
(c) oxygen, shade and fruits.
(d) soil erosion.
(e) trees for fuel and land.`,
        a: `(1) + (ii) + (c): Trees give us oxygen, shade and fruits.
(2) + (iii) + (d): The roots of trees prevent soil erosion.
(3) + (iv) + (a): Birds and animals live in trees and get shelter there.
(4) + (i) + (e): Careless people cut down trees for fuel and land.
(5) + (v) + (b): We should plant more trees every year.`
      },
      flow: {
        h: "Read the following text and make a flow chart showing the benefits we get from trees. (One has been done for you.)",
        b: `Trees benefit us in many ways. First of all, they supply us with oxygen and purify the air we breathe. They give us cool shade in the hot summer. They bring rain and keep the weather cool. Their roots prevent soil erosion and save our land. Finally, they give shelter to birds and animals and keep the balance of nature.

1. Supplying oxygen → 2. —— → 3. —— → 4. —— → 5. ——`,
        a: `1. Supplying oxygen → 2. Giving us cool shade → 3. Bringing rain and keeping the weather cool → 4. Preventing soil erosion → 5. Giving shelter to birds and animals`
      }
    },
    {
      qa: {
        h: "Read the passage carefully and answer the questions that follow. Write the answers in your own words.",
        b: `The mobile phone is one of the greatest inventions of modern science. It is a small device, but it can do many things. With a mobile phone we can talk to people in any part of the world within a few seconds. We can also send messages, take photos, listen to music and use the internet. Students can use it for learning, and businessmen can run their work easily with it. But it has some bad sides too. Using a mobile phone for a long time harms our eyes and health. Some students waste their valuable time playing games on it. So we should use the mobile phone wisely and only when it is necessary.

Questions:
(1) What is the mobile phone?
(2) What can we do with a mobile phone?
(3) How does a mobile phone help students and businessmen?
(4) What are the bad sides of using a mobile phone for a long time?
(5) How should we use a mobile phone? Explain.`,
        a: `(1) The mobile phone is one of the greatest inventions of modern science. It is a small but very useful device.
(2) With a mobile phone we can talk to people in any part of the world within a few seconds. We can also send messages, take photos, listen to music and use the internet.
(3) Students can use the mobile phone for learning, and businessmen can run their work easily with it.
(4) Using a mobile phone for a long time harms our eyes and health. Besides, many students waste their valuable time playing games on it.
(5) We should use the mobile phone wisely and only when it is necessary. We should use it for learning and useful work, not for wasting time in games and useless chatting.`
      },
      gap: {
        h: "Fill in the blanks with suitable words from the box below. You may need to change the forms of some words. You can use one word more than once.",
        b: `Box: give · widen · remove · make · build · inspire · enrich · choose · form · guide

Reading books is a noble habit. Books (1) —— us knowledge, information and pleasure. They (2) —— our minds and (3) —— our sorrow and loneliness. A good book can (4) —— our free time enjoyable and fruitful. Books (5) —— our character and (6) —— us to noble deeds. They (7) —— our thoughts and feelings. So we should (8) —— books carefully and (9) —— the habit of reading from our childhood. Really, books (10) —— us at every step of life.`,
        a: `(1) give  (2) widen  (3) remove  (4) make  (5) build  (6) inspire  (7) enrich  (8) choose  (9) form  (10) guide`
      },
      table: {
        h: "Complete the following table with information from the passage in question no. 1.",
        b: `Device/Person | Function | Result/Time
Mobile phone | connects people within | (1) ——
Students | use it for | (2) ——
Businessmen | run their | (3) —— easily
Long use of mobile phone | harms our | (4) —— and health
We | should use it | (5) ——`,
        a: `(1) a few seconds  (2) learning  (3) work  (4) eyes  (5) wisely`
      },
      summary: {
        h: "Write a summary of the following passage in your own words.",
        b: `A rainy day is a day when it rains all day long. The sky remains covered with dark clouds. Sometimes there is thunder and lightning. The roads become muddy and slippery, so people cannot go out easily. Poor people suffer much because they cannot go to work. But a rainy day brings joy to children. They float paper boats in the rainwater. Nature looks fresh and green after the rain.`,
        a: `Summary: A rainy day is marked by continuous rain, dark clouds and muddy, slippery roads. Normal life is disturbed and the poor suffer most. Yet children enjoy floating paper boats, and nature looks fresh and green after the rain.`
      },
      matching: {
        h: "Match the parts of sentences given in column A, B and C to make five complete sentences.",
        b: `Column A
(1) The mobile phone
(2) We
(3) Students
(4) Long use of mobile phone
(5) We should use the mobile phone

Column B
(i) use it for
(ii) can talk to people
(iii) harms
(iv) wisely
(v) is

Column C
(a) our eyes and health.
(b) in any part of the world.
(c) a great invention of science.
(d) and only when necessary.
(e) learning purposes.`,
        a: `(1) + (v) + (c): The mobile phone is a great invention of science.
(2) + (ii) + (b): We can talk to people in any part of the world.
(3) + (i) + (e): Students use it for learning purposes.
(4) + (iii) + (a): Long use of mobile phone harms our eyes and health.
(5) + (iv) + (d): We should use the mobile phone wisely and only when necessary.`
      },
      flow: {
        h: "Read the following text and make a flow chart showing the steps of planting a tree. (One has been done for you.)",
        b: `Planting a tree is easy if we follow some steps. First, we dig a hole in a suitable place. Then we put some manure and water into the hole. Next, we place the sapling straight in the middle of the hole. After that, we fill the hole with soil and press it gently. Finally, we water the plant and fence it for protection.

1. Digging a hole → 2. —— → 3. —— → 4. —— → 5. ——`,
        a: `1. Digging a hole → 2. Putting manure and water into the hole → 3. Placing the sapling straight in the hole → 4. Filling the hole with soil → 5. Watering and fencing the plant`
      }
    }
  ],
  rearrange: [
    {
      h: "Rearrange the following sentences to make a coherent order and rewrite them in the correct order.",
      b: `[1] The woodcutter refused to take it, saying it was not his.
[2] At last she brought his own iron axe and he took it gladly.
[3] Once there lived an honest woodcutter in a village beside a river.
[4] Then she brought a silver axe, but he refused it too.
[5] One day, while he was cutting wood near the river, his axe slipped and fell into the water.
[6] The goddess became very pleased with his honesty and gave him all the three axes.
[7] Hearing his cry, the goddess of the river appeared before him.
[8] He earned his living by cutting wood and selling it.
[9] The poor man became very sad and began to weep.
[10] She dived into the river and brought a golden axe.`,
      a: `Correct order: [3] → [8] → [5] → [9] → [7] → [10] → [1] → [4] → [2] → [6]

Once there lived an honest woodcutter in a village beside a river. He earned his living by cutting wood and selling it. One day, while he was cutting wood near the river, his axe slipped and fell into the water. The poor man became very sad and began to weep. Hearing his cry, the goddess of the river appeared before him. She dived into the river and brought a golden axe. The woodcutter refused to take it, saying it was not his. Then she brought a silver axe, but he refused it too. At last she brought his own iron axe and he took it gladly. The goddess became very pleased with his honesty and gave him all the three axes.`
    },
    {
      h: "Rearrange the following sentences to make a coherent order and rewrite them in the correct order.",
      b: `[1] The clever crow picked up the pebbles one by one.
[2] At last it found a pitcher with a little water at the bottom.
[3] Where there is a will, there is a way.
[4] A crow was very thirsty on a hot summer day.
[5] Slowly the water rose up to the brim.
[6] The crow tried to drink, but its beak could not reach the water.
[7] It flew here and there in search of water.
[8] The crow drank the water and flew away happily.
[9] It looked around and saw some pebbles nearby.
[10] It dropped them into the pitcher one by one.`,
      a: `Correct order: [4] → [7] → [2] → [6] → [9] → [1] → [10] → [5] → [8] → [3]

A crow was very thirsty on a hot summer day. It flew here and there in search of water. At last it found a pitcher with a little water at the bottom. The crow tried to drink, but its beak could not reach the water. It looked around and saw some pebbles nearby. The clever crow picked up the pebbles one by one. It dropped them into the pitcher one by one. Slowly the water rose up to the brim. The crow drank the water and flew away happily. Where there is a will, there is a way.`
    }
  ],
  writing: {
    paragraph: [
      {
        h: "Write a paragraph on 'Tree Plantation'.",
        a: `Tree Plantation

Tree plantation means planting trees in a planned way. Trees are our best friends. They give us oxygen, shade, fruits and timber. They bring rain, prevent soil erosion and keep the air fresh. But we are cutting down trees day by day, and so our environment is losing its balance. Floods, droughts and global warming are increasing. To save ourselves, we should plant more and more trees. Every person should plant at least one tree every year. Empty lands, roadsides, river banks and school premises are suitable places for plantation. Only planting is not enough; we must also take care of the young trees. Tree plantation is essential for a green and healthy world.`
      },
      {
        h: "Write a paragraph on 'A School Library'.",
        a: `A School Library

A school library is a room where many kinds of books are kept for the students. It is a storehouse of knowledge. There are textbooks, reference books, story books, novels, magazines and newspapers in our school library. Students go there in their free periods and read books to widen their knowledge. A librarian looks after the library and helps the students find books. Students can also borrow books for a fixed time. A school library plays a great role in building the reading habit of students. It helps them learn many things beyond their textbooks. So every school should have a rich library, and every student should use it regularly.`
      }
    ],
    story: [
      {
        h: "Complete the following story with a suitable title. Give a moral at the end.",
        b: `Robert Bruce was the king of Scotland. Once he was defeated by the English in a battle. He lost his kingdom and hid himself in a cave. He was very sad and had almost given up hope. One day he noticed a spider in the cave...`,
        a: `Title: Robert Bruce and the Spider (Perseverance Brings Success)

Robert Bruce was the king of Scotland. Once he was defeated by the English in a battle. He lost his kingdom and hid himself in a cave. He was very sad and had almost given up hope. One day he noticed a spider in the cave. The spider was trying to reach the roof by its web. It tried six times but failed every time. Still it did not give up. At the seventh attempt it succeeded. Bruce learnt a great lesson from the spider. He gathered his soldiers and fought the English again. This time he won the battle and got back his kingdom.

Moral: Failure is the pillar of success. / Try again and again until you succeed.`
      },
      {
        h: "Complete the following story with a suitable title. Give a moral at the end.",
        b: `Once a lion was sleeping in a forest. A little mouse began to run up and down upon him. This soon woke the lion, who placed his huge paw upon the mouse and opened his big jaws to swallow him. The mouse cried out...`,
        a: `Title: The Lion and the Mouse (A Friend in Need)

Once a lion was sleeping in a forest. A little mouse began to run up and down upon him. This soon woke the lion, who placed his huge paw upon the mouse and opened his big jaws to swallow him. The mouse cried out, "Pardon me, king! Forgive me this time. I shall never forget it. Who knows, I may be able to do you a good turn one of these days." The lion was so tickled at the idea of the mouse being able to help him that he lifted up his paw and let him go. Some days later, the lion was caught in a hunter's net. The mouse heard his roar, ran to the net and cut the ropes with its teeth. The lion became free. The little mouse said, "You laughed at me once, but now you see that even a small mouse can help a lion."

Moral: A friend in need is a friend indeed. / Even the small can help the great.`
      }
    ],
    graph: [
      {
        h: "The following bar chart shows the number of students of a school from 2020 to 2024. Describe the chart in your own words.",
        b: `Year:      2020 | 2021 | 2022 | 2023 | 2024
Students:  820  | 860  | 905  | 940  | 990`,
        a: `The bar chart shows the number of students of a school from 2020 to 2024. It is clear from the chart that the number of students increased steadily every year. In 2020, the number of students was 820. In 2021, it rose to 860. Then in 2022, it increased to 905. In 2023, the number stood at 940. Finally, in 2024, it reached 990, which is the highest in these five years. In five years, the total increase was 170 students. So, the chart shows that the school is becoming more popular day by day and the number of its students is growing regularly.`
      },
      {
        h: "The following chart shows the sources of drinking water used by the families of a village. Describe the chart in your own words.",
        b: `Source of water:  Tube well | Pond | River | Tap water
Families using:   45%       | 20%  | 10%   | 25%`,
        a: `The chart shows the sources of drinking water used by the families of a village. According to the chart, most of the families use tube well water. About 45% of the families collect drinking water from tube wells. Tap water stands in the second position; 25% of the families use it. On the other hand, 20% of the families still depend on pond water, which is not always safe. The lowest number of families, only 10%, use river water. So, the chart shows that tube well is the main source of drinking water in the village, but a good number of families still use unsafe pond and river water.`
      }
    ],
    letter: [
      {
        h: "Write a letter to your friend describing your school.",
        a: `12 March 2026
Uttara, Dhaka

Dear Rahim,
I received your letter yesterday. You wanted to know about my school. Now I am writing about it.

The name of my school is Uttara High School. It is a big school with a three-storeyed building and a large playground. There are about 1,200 students and 40 teachers in our school. All the teachers are kind and helpful. We have a rich library and a science laboratory. Our school starts at 10 a.m. and breaks up at 4 p.m. I love my school very much and I am proud of it.

No more today. Convey my regards to your parents.

Your loving friend,
Karim`
      },
      {
        h: "Write a letter to your younger brother advising him to take care of his health.",
        a: `10 April 2026
Uttara, Dhaka

Dear Sumon,
I am glad to know that you are well. But mother wrote that you do not take care of your health. Now I am writing to advise you about it.

Health is wealth. To keep healthy, you should follow some simple rules. Get up early in the morning and take some exercise. Eat fresh and balanced food in time. Do not eat too much fast food. Play in the open field in the afternoon and go to bed early. Remember, a sound mind lives in a sound body. Without good health, you cannot study well.

I hope you will follow my advice. Take care of yourself.

Your elder brother,
Shakib`
      }
    ]
  }
},

/* ---------------- HSC English 1st Paper ---------------- */
"hsc:english1": {
  packs: [
    {
      qa: {
        h: "Read the passage carefully and answer the questions that follow. Write the answers in your own words.",
        b: `Brojen Das was a famous swimmer of Bangladesh. He was born in 1927 in Dhaka. In 1958, he crossed the English Channel and became the first Asian to achieve this glory. The English Channel, about 34 kilometres wide, is known for its cold water and strong currents. Brojen Das crossed it after long and hard practice. He did not cross it only once; he crossed the Channel several times and set a world record. His success brought great honour for the country. It proved that with strong determination, patience and regular practice, even the most difficult goal can be reached. Brojen Das will remain a source of inspiration for the young generation of Bangladesh.

Questions:
(1) Who was Brojen Das?
(2) What was his great achievement in 1958?
(3) Why is crossing the English Channel so difficult?
(4) What did his success prove?
(5) Why will Brojen Das remain a source of inspiration for the young generation? Explain.`,
        a: `(1) Brojen Das was a famous swimmer of Bangladesh. He was born in 1927 in Dhaka.
(2) In 1958, Brojen Das crossed the English Channel. He was the first Asian to achieve this glory.
(3) Crossing the English Channel is very difficult because the Channel is about 34 kilometres wide and is known for its cold water and strong currents.
(4) His success proved that with strong determination, patience and regular practice, even the most difficult goal can be reached.
(5) Brojen Das will remain a source of inspiration for the young generation because he showed that a Bangladeshi can win world glory through hard work and determination. His life teaches the youth never to give up their dream, however difficult it may seem.`
      },
      gap: {
        h: "Fill in the blanks with suitable words from the box below. You may need to change the forms of some words. You can use one word more than once.",
        b: `Box: enlighten · remove · develop · make · attain · lead · ensure · build · free · help

Education is the backbone of a nation. It (1) —— a man and (2) —— the darkness of ignorance from his mind. Education (3) —— our hidden qualities and (4) —— us skilled and confident. No nation can (5) —— prosperity without education. It (6) —— a country towards development and progress. So the government should (7) —— education for all. Only then can we (8) —— a happy and prosperous nation. Education (9) —— our mind from superstition and narrowness. It also (10) —— us to become good and responsible citizens.`,
        a: `(1) enlightens  (2) removes  (3) develops  (4) makes  (5) attain  (6) leads  (7) ensure  (8) build  (9) frees  (10) helps`
      },
      table: {
        h: "Complete the following table with information from the passage in question no. 1.",
        b: `Person | Achievement/Quality | Year/Result
Brojen Das | crossed | (1) —— in 1958
He | was the first | (2) —— to cross the Channel
He | crossed the Channel | (3) —— times
His success | proved the value of | (4) —— and hard practice
He | will remain | a source of (5) ——`,
        a: `(1) the English Channel  (2) Asian  (3) several  (4) determination  (5) inspiration`
      },
      summary: {
        h: "Write a summary of the following passage in your own words.",
        b: `Eco-tourism is a form of travel that respects nature and local culture. Unlike mass tourism, it does not harm the environment. Eco-tourists visit natural places, watch wildlife and learn about local life. This kind of tourism creates jobs for local people and helps them protect forests and animals. In Bangladesh, the Sundarbans and Saint Martin's Island are suitable places for eco-tourism. If it is managed properly, eco-tourism can protect nature and benefit people at the same time.`,
        a: `Summary: Eco-tourism is travelling that respects nature and local culture without harming the environment. It creates jobs for local people and encourages them to protect forests and wildlife. Places like the Sundarbans are suitable for it, and proper management can make it benefit both nature and people.`
      },
      matching: {
        h: "Match the parts of sentences given in column A, B and C to make five complete sentences.",
        b: `Column A
(1) Education
(2) An educated man
(3) No nation
(4) The government
(5) We

Column B
(i) can prosper
(ii) should spread
(iii) removes
(iv) can judge
(v) should ensure

Column C
(a) education for all.
(b) the darkness of ignorance.
(c) right from wrong.
(d) without education.
(e) education among all people.`,
        a: `(1) + (iii) + (b): Education removes the darkness of ignorance.
(2) + (iv) + (c): An educated man can judge right from wrong.
(3) + (i) + (d): No nation can prosper without education.
(4) + (v) + (a): The government should ensure education for all.
(5) + (ii) + (e): We should spread education among all people.`
      },
      flow: {
        h: "Read the following text and make a flow chart showing how Brojen Das prepared himself for crossing the English Channel. (One has been done for you.)",
        b: `Brojen Das prepared himself step by step for the great challenge. At first, he practised swimming regularly in ponds and rivers. Then he trained his body to bear cold water for a long time. After that, he took part in many swimming competitions at home and abroad. Next, he went to England and studied the nature of the Channel water and its currents. Finally, in 1958, he crossed the English Channel successfully and won glory for his country.

1. Practising swimming regularly → 2. —— → 3. —— → 4. —— → 5. ——`,
        a: `1. Practising swimming regularly → 2. Training the body to bear cold water → 3. Taking part in swimming competitions at home and abroad → 4. Studying the nature of the Channel in England → 5. Crossing the English Channel successfully in 1958`
      }
    },
    {
      qa: {
        h: "Read the passage carefully and answer the questions that follow. Write the answers in your own words.",
        b: `Nelson Mandela was one of the greatest leaders of the world. He was born in 1918 in South Africa. At that time, the black people of South Africa had no rights under the apartheid system. Mandela spent his whole life fighting against this unjust system. For this, he was sent to prison and spent 27 years of his life behind bars. But he never gave up his dream of a free and equal South Africa. At last, he was released in 1990. In 1994, he became the first black President of South Africa. He forgave his enemies and worked for peace and unity. Mandela died in 2013, but his ideals of freedom, equality and forgiveness will inspire people forever.

Questions:
(1) Who was Nelson Mandela?
(2) What was the condition of the black people of South Africa in his time?
(3) Why did Mandela spend 27 years in prison?
(4) What did he do after becoming the President?
(5) Why will Mandela be remembered forever? Explain.`,
        a: `(1) Nelson Mandela was one of the greatest leaders of the world. He was born in 1918 in South Africa and later became the first black President of the country.
(2) In his time, the black people of South Africa had no rights under the apartheid system. They were treated unjustly in their own land.
(3) Mandela spent 27 years in prison because he fought against the unjust apartheid system and demanded freedom and equality for the black people.
(4) After becoming the President in 1994, he forgave his enemies and worked for peace and unity in the country.
(5) Mandela will be remembered forever because he sacrificed the best years of his life for freedom and equality, yet he forgave his enemies. His ideals of freedom, equality and forgiveness will inspire people of all generations.`
      },
      gap: {
        h: "Fill in the blanks with suitable words from the box below. You may need to change the forms of some words. You can use one word more than once.",
        b: `Box: differ · show · make · earn · learn · include · help · depend · respect · follow

Good manners (1) —— from country to country and culture to culture. But everywhere we should (2) —— respect to others. Manners (3) —— our personality attractive and pleasant. A well-mannered person (4) —— the love and honour of all. We (5) —— good manners first from our family and then from our teachers. Politeness, modesty and honesty (6) —— the main parts of good manners. Good manners (7) —— a man to succeed in life. They largely (8) —— on our education and environment. We should (9) —— our elders and teachers. So we should (10) —— good manners in our daily life from our early years.`,
        a: `(1) differ  (2) show  (3) make  (4) earns  (5) learn  (6) include  (7) help  (8) depend  (9) respect  (10) follow`
      },
      table: {
        h: "Complete the following table with information from the passage in question no. 1.",
        b: `Person | Event | Year/Place
Nelson Mandela | was born in | (1) ——
He | fought against | (2) ——
He | spent in prison | (3) ——
He | was released in | (4) ——
He | became the first black President in | (5) ——`,
        a: `(1) 1918, South Africa  (2) the apartheid system  (3) 27 years  (4) 1990  (5) 1994`
      },
      summary: {
        h: "Write a summary of the following passage in your own words.",
        b: `Adolescence is the period between childhood and adulthood. During this time, teenagers go through many physical and mental changes. They want freedom and often become emotional. Sometimes they face problems like peer pressure, anxiety and confusion. They may also make wrong decisions in the company of bad friends. With proper guidance and love from parents and teachers, adolescents can pass this critical period successfully and grow into responsible adults.`,
        a: `Summary: Adolescence is the transitional period between childhood and adulthood, marked by many physical and mental changes. Teenagers of this age often face peer pressure, anxiety and confusion. With proper guidance and love from parents and teachers, they can cross this period successfully and become responsible adults.`
      },
      matching: {
        h: "Match the parts of sentences given in column A, B and C to make five complete sentences.",
        b: `Column A
(1) Nelson Mandela
(2) The black people
(3) Mandela
(4) He
(5) His ideals

Column B
(i) spent
(ii) had
(iii) was
(iv) forgave
(v) will inspire

Column C
(a) 27 years in prison.
(b) no rights under apartheid.
(c) a great leader of the world.
(d) his enemies after victory.
(e) people forever.`,
        a: `(1) + (iii) + (c): Nelson Mandela was a great leader of the world.
(2) + (ii) + (b): The black people had no rights under apartheid.
(3) + (i) + (a): Mandela spent 27 years in prison.
(4) + (iv) + (d): He forgave his enemies after victory.
(5) + (v) + (e): His ideals will inspire people forever.`
      },
      flow: {
        h: "Read the following text and make a flow chart showing the main events of Nelson Mandela's life. (One has been done for you.)",
        b: `Mandela's life was a long struggle for freedom. He was born in 1918 in South Africa. In his youth, he got involved in politics and led movements against the apartheid system. He was arrested in 1962 for his struggle. He spent 27 years in prison, but he never lost hope. After his release in 1990, he led his country to freedom and became its President in 1994.

1. Born in 1918 → 2. —— → 3. —— → 4. —— → 5. ——`,
        a: `1. Born in 1918 → 2. Leading the anti-apartheid movement → 3. Arrested in 1962 → 4. Spending 27 years in prison → 5. Released in 1990 and became President in 1994`
      }
    }
  ],
  rearrange: [
    {
      h: "Rearrange the following sentences to make a coherent order and rewrite them in the correct order.",
      b: `[1] This time they broke the sticks easily one by one.
[2] One day he called them and gave them a bundle of sticks to break.
[3] The sons understood their father's lesson well.
[4] From that day they lived in peace and unity.
[5] An old farmer had three sons who always quarrelled among themselves.
[6] The farmer said, "My sons, if you remain united like the bundle, nobody can harm you."
[7] Then the farmer untied the bundle and gave them the sticks singly.
[8] They promised not to quarrel again.
[9] Each of them tried his best, but none could break the bundle.
[10] "But if you quarrel, you will be broken one by one like the single sticks."`,
      a: `Correct order: [5] → [2] → [9] → [7] → [1] → [6] → [10] → [3] → [8] → [4]

An old farmer had three sons who always quarrelled among themselves. One day he called them and gave them a bundle of sticks to break. Each of them tried his best, but none could break the bundle. Then the farmer untied the bundle and gave them the sticks singly. This time they broke the sticks easily one by one. The farmer said, "My sons, if you remain united like the bundle, nobody can harm you. But if you quarrel, you will be broken one by one like the single sticks." The sons understood their father's lesson well. They promised not to quarrel again. From that day they lived in peace and unity.`
    },
    {
      h: "Rearrange the following sentences to make a coherent order and rewrite them in the correct order.",
      b: `[1] The other friend did not know how to climb a tree.
[2] The friend replied, "It advised me not to trust a friend who leaves me in danger."
[3] Suddenly they saw a big bear coming towards them.
[4] The bear came close and smelt his whole body.
[5] Two intimate friends were passing through a forest.
[6] He asked, "What did the bear whisper into your ear?"
[7] One of them at once climbed up a tree.
[8] He lay down on the ground and held his breath.
[9] Thinking him dead, the bear went away without harming him.
[10] Then the first friend came down from the tree.`,
      a: `Correct order: [5] → [3] → [7] → [1] → [8] → [4] → [9] → [10] → [6] → [2]

Two intimate friends were passing through a forest. Suddenly they saw a big bear coming towards them. One of them at once climbed up a tree. The other friend did not know how to climb a tree. He lay down on the ground and held his breath. The bear came close and smelt his whole body. Thinking him dead, the bear went away without harming him. Then the first friend came down from the tree. He asked, "What did the bear whisper into your ear?" The friend replied, "It advised me not to trust a friend who leaves me in danger."`
    }
  ],
  writing: {
    paragraph: [
      {
        h: "Write a paragraph on 'Climate Change'.",
        a: `Climate Change

Climate change is one of the greatest problems of the present world. It means the long-term change in the average weather patterns of the earth. The main cause of climate change is global warming, which results from the increase of greenhouse gases like carbon dioxide. Human activities such as burning fossil fuels, cutting down trees and setting up industries are responsible for it. Because of climate change, the ice of the polar regions is melting and the sea level is rising. As a result, low-lying countries like Bangladesh may lose a large part of their land. Floods, cyclones and droughts are also increasing. To face this problem, we should plant more trees, reduce the use of fossil fuels and use renewable energy. The whole world must work together to control climate change before it is too late.`
      },
      {
        h: "Write a paragraph on 'A Book Fair'.",
        a: `A Book Fair

A book fair is a fair where different kinds of books are displayed and sold. It is usually held in winter in an open place. Many publishers set up stalls and decorate them beautifully. Books of different subjects — novels, poems, stories, science, history and children's books — are available there. Book lovers of all ages visit the fair. New books are also published on this occasion, and writers meet their readers. A book fair is not only a place of buying and selling books; it also creates interest in reading among people. It helps to spread knowledge and culture. I visit a book fair every year and buy books of my choice. Really, a book fair is a festival for book lovers.`
      }
    ],
    story: [
      {
        h: "Complete the following story with a suitable title. Give a moral at the end.",
        b: `Bayazid Bostami was a great saint of Islam. He was very devoted to his mother. One night, when he was studying, his sick mother woke up and asked for a glass of water. Bayazid went to the kitchen but found no water in the pitcher...`,
        a: `Title: Bayazid Bostami's Devotion to His Mother

Bayazid Bostami was a great saint of Islam. He was very devoted to his mother. One night, when he was studying, his sick mother woke up and asked for a glass of water. Bayazid went to the kitchen but found no water in the pitcher. He went to a distant fountain and brought water for his mother. When he returned, he found that his mother had fallen asleep again. He did not disturb her sleep. He remained standing beside her bed with the glass of water in his hand. When his mother woke up in the morning, she found her son standing with the glass. She was deeply moved and prayed for him from the core of her heart. It is said that Bayazid became a great saint for this devotion and for his mother's prayers.

Moral: A mother's blessing is the key to success. / Paradise lies at the feet of the mother.`
      },
      {
        h: "Complete the following story with a suitable title. Give a moral at the end.",
        b: `Once there lived a farmer in a village. He had a wonderful goose. The goose laid a golden egg every day. The farmer sold the eggs and became rich quickly. But he was very greedy. One day he thought...`,
        a: `Title: The Greedy Farmer and the Golden Goose (Grasp All, Lose All)

Once there lived a farmer in a village. He had a wonderful goose. The goose laid a golden egg every day. The farmer sold the eggs and became rich quickly. But he was very greedy. One day he thought that the goose must have a store of gold inside its body. If he could get all the gold at once, he would become the richest man in the village. So he took a sharp knife and killed the goose. But when he opened its body, he found no gold inside. The goose was dead, and there were no more golden eggs. The greedy farmer lost everything and repented for his folly.

Moral: Grasp all, lose all. / Greed brings misfortune.`
      }
    ],
    graph: [
      {
        h: "The following graph shows the number of mobile phone subscribers in a district (in lakh) from 2019 to 2024. Describe the graph in your own words.",
        b: `Year:        2019 | 2020 | 2021 | 2022 | 2023 | 2024
Subscribers: 2.1  | 2.6  | 3.2  | 3.9  | 4.5  | 5.2   (in lakh)`,
        a: `The graph shows the number of mobile phone subscribers in a district from 2019 to 2024. It is clear from the graph that the number of subscribers increased steadily during this period. In 2019, the number of subscribers was 2.1 lakh. In 2020, it rose to 2.6 lakh, and in 2021 it reached 3.2 lakh. The increase continued in the following years: 3.9 lakh in 2022 and 4.5 lakh in 2023. Finally, in 2024, the number stood at 5.2 lakh, which is more than double the number of 2019. So, the graph shows that the mobile phone is becoming more and more popular among the people of the district day by day.`
      },
      {
        h: "The following pie chart shows how a student spends his time in a day. Describe the chart in your own words.",
        b: `Activity:  Sleeping | At school | Studying at home | Playing | Other works
Time:      8 hours  | 6 hours   | 4 hours          | 2 hours | 4 hours`,
        a: `The pie chart shows how a student spends his 24 hours in a day. According to the chart, the student spends the largest part of his day in sleeping — 8 hours. He spends 6 hours at school. After that, he studies at home for 4 hours. He spends another 4 hours on other works such as eating, bathing and helping his family. He plays for only 2 hours in the afternoon. So, the chart shows that the student passes a well-planned day: he gives proper time to sleep, study and school, and also keeps some time for play and other necessary works.`
      }
    ],
    letter: [
      {
        h: "Write an e-mail to your friend inviting him/her to attend a book fair with you.",
        a: `To: rahim.ahmed@example.com
Subject: Invitation to visit the book fair

Dear Rahim,
Hope you are well. You will be glad to know that the month-long book fair has already started at the Bangla Academy premises. I have decided to visit the fair next Friday afternoon.

I would like you to come with me. Many new books have been published this year, and we can buy some books of our choice. We can also meet some of our favourite writers there. I am sure we shall enjoy the fair very much.

Please inform me about your decision soon. Convey my regards to your parents.

Yours ever,
Tanvir`
      },
      {
        h: "Write a letter to your father informing him about your preparation for the coming HSC examination.",
        a: `15 May 2026
College Hostel, Rajshahi

My dear Father,
I received your letter yesterday. You wanted to know about my preparation for the coming HSC examination. Now I am writing about it.

You will be glad to know that I have already completed my syllabus. Now I am revising all the subjects carefully. I have made a routine and I am following it strictly. I am doing well in English and Bangla, but I am working harder on Mathematics. My teachers are helping me a lot. I hope I shall do well in the examination by the grace of Allah.

I am well. Please pray for me. Convey my salam to Mother.

Your loving son,
Arif`
      }
    ]
  }
},

/* ---------------- SSC English 2nd Paper ---------------- */
"ssc:english2": {
  grammar: [
    { marks: 5, pool: [{
      h: "Fill in the blanks with suitable words from the box below. You may need to change the forms of some words. You can use one word more than once.",
      b: `Box: in · of · to · for · with · from · on · by · at · about

Rahim is a student (1) —— class ten. He goes (2) —— school regularly. He is attentive (3) —— his studies. He gets up early (4) —— the morning and reads (5) —— two hours. His teachers are pleased (6) —— him. He is good (7) —— English and mathematics. He helps his friends (8) —— their lessons. Everybody likes him (9) —— his honesty. He is proud (10) —— his school.`,
      a: `(1) of  (2) to  (3) to  (4) in  (5) for  (6) with  (7) at  (8) with  (9) for  (10) of`
    }]},
    { marks: 5, pool: [{
      h: "Fill in the blanks with suitable words. Use only one word for each gap.",
      b: `Bangladesh is (1) —— land of rivers. It is (2) —— small country with (3) —— large population. Most of (4) —— people live in villages. They are simple (5) —— honest. Agriculture is (6) —— main occupation of our people. The Padma is (7) —— biggest river of our country. Our land is fertile and (8) —— kinds of crops grow here easily. We are proud (9) —— our motherland. We love (10) —— very much.`,
      a: `(1) a  (2) a  (3) a  (4) the  (5) and  (6) the  (7) the  (8) all  (9) of  (10) her`
    }]},
    { marks: 5, pool: [{
      h: "Make five meaningful sentences using the parts of sentences given in the following substitution table.",
      b: `Subject          | Verb | Ending
Dhaka            | is   | the capital of Bangladesh.
The Padma        | is   | the biggest river of our country.
Honesty          | is   | the best policy.
Trees            | give | us oxygen and shade.
Reading books    | is   | a noble habit.`,
      a: `(1) Dhaka is the capital of Bangladesh.
(2) The Padma is the biggest river of our country.
(3) Honesty is the best policy.
(4) Trees give us oxygen and shade.
(5) Reading books is a noble habit.`
    }]},
    { marks: 5, pool: [{
      h: "Fill in the blanks with the right form of verbs given in the brackets.",
      b: `Yesterday I (1) —— (go) to my village home. My uncle (2) —— (receive) me warmly. He (3) —— (live) there for twenty years. In the afternoon, we (4) —— (walk) along the river. Some boys (5) —— (swim) in the river at that time. My uncle (6) —— (tell) me many stories of his childhood. At night, we (7) —— (eat) delicious food cooked by my aunt. I (8) —— (sleep) soundly that night. The next morning, I (9) —— (return) home. I shall never (10) —— (forget) the day.`,
      a: `(1) went  (2) received  (3) has been living  (4) walked  (5) were swimming  (6) told  (7) ate  (8) slept  (9) returned  (10) forget`
    }]},
    { marks: 5, pool: [{
      h: "Change the following sentences into indirect speech.",
      b: `(1) He said to me, "I am busy today."
(2) She said, "I have finished my work."
(3) The teacher said to the students, "Open your books."
(4) Rina said to me, "Will you help me?"
(5) Father said, "Honesty is the best policy."`,
      a: `(1) He told me that he was busy that day.
(2) She said that she had finished her work.
(3) The teacher ordered (asked) the students to open their books.
(4) Rina asked me if I would help her.
(5) Father said that honesty is the best policy. (সার্বজনীন সত্য বলে tense বদলায় না)`
    }]},
    { marks: 5, pool: [{
      h: "Transform the following sentences as directed in the brackets.",
      b: `(1) He is a good boy. (Make it negative)
(2) The man is too weak to walk. (Make it complex)
(3) She wrote a letter. (Make it passive)
(4) Dhaka is the biggest city in Bangladesh. (Make it comparative)
(5) If you do not work hard, you will fail. (Make it compound)`,
      a: `(1) He is not a bad boy.
(2) The man is so weak that he cannot walk.
(3) A letter was written by her.
(4) Dhaka is bigger than any other city in Bangladesh.
(5) Work hard or you will fail.`
    }]},
    { marks: 5, pool: [{
      h: "Make tag questions of the following statements.",
      b: `(1) He is a student, ——?
(2) They did not go there, ——?
(3) Let us go for a walk, ——?
(4) I am late, ——?
(5) Open the door, ——?`,
      a: `(1) isn't he  (2) did they  (3) shall we  (4) aren't I  (5) will you`
    }]},
    { marks: 5, pool: [{
      h: "Fill in the blanks with suitable suffixes or prefixes to the words given in the brackets.",
      b: `Trees are (1) —— (use) to us in many ways. They are our best (2) —— (friend). But many people cut them (3) —— (careless). This is very (4) —— (fortunate) for our environment. We should be (5) —— (care) about trees. It is a (6) —— (nation) duty to plant trees. Plantation makes our country (7) —— (beauty). The government should take steps against (8) —— (forest). Every student should take part in tree (9) —— (plant) programmes. Public awareness is badly (10) —— (need) for this.`,
      a: `(1) useful  (2) friends  (3) carelessly  (4) unfortunate  (5) careful  (6) national  (7) beautiful  (8) deforestation  (9) plantation  (10) needed`
    }]},
    { marks: 5, pool: [{
      h: "Fill in the blanks with suitable sentence connectors.",
      b: `Bangladesh is a land of rivers. (1) ——, these rivers often cause floods in the rainy season. (2) ——, they make our land fertile. We should plant more trees (3) —— trees prevent soil erosion. A student should read regularly (4) —— he can do well in the examination. Smoking is injurious to health. (5) ——, many people smoke.`,
      a: `(1) Sometimes  (2) However  (3) because  (4) so that  (5) Yet`
    }]},
    { marks: 5, pool: [{
      h: "Rewrite the following passage using capital letters and punctuation marks where necessary.",
      b: `my friend said to me have you visited the book fair i replied no but i will go tomorrow he said let us go together it will be a great joy`,
      a: `My friend said to me, "Have you visited the book fair?" I replied, "No, but I will go tomorrow." He said, "Let us go together. It will be a great joy."`
    }]},
    { marks: 5, pool: [{
      h: "Complete the following sentences.",
      b: `(1) If I had a lot of money, ——.
(2) He is too poor ——.
(3) Unless you study regularly, ——.
(4) It is high time we ——.
(5) She acted as if ——.`,
      a: `(1) If I had a lot of money, I would help the poor.
(2) He is too poor to buy a new book.
(3) Unless you study regularly, you will fail in the examination.
(4) It is high time we planted more trees. / It is high time we stopped cutting down trees.
(5) She acted as if she had known everything. (উত্তর নমুনা — অর্থপূর্ণ অন্য উত্তরও সঠিক হতে পারে)`
    }]},
    { marks: 5, pool: [{
      h: "Make meaningful sentences with the following phrases.",
      b: `(1) as soon as
(2) was born
(3) would rather
(4) let alone
(5) had better`,
      a: `(1) As soon as the bell rang, the students went out of the classroom.
(2) Kazi Nazrul Islam was born in 1899 at Churulia.
(3) I would rather walk than take a rickshaw.
(4) He cannot write a paragraph, let alone an essay.
(5) You had better take an umbrella before going out. (উত্তর নমুনা — অর্থপূর্ণ অন্য বাক্যও সঠিক)`
    }]}
  ],
  composition: {
    letter: [
      {
        h: "Write an application to the Headmaster of your school praying for leave of absence.",
        a: `20 April 2026
The Headmaster
Uttara High School, Dhaka

Subject: Prayer for leave of absence.

Sir,
With due respect, I beg to state that I could not attend school from 16 April to 19 April 2026 because I had been suffering from fever. The doctor advised me to take complete rest during that time. Now I have recovered and joined school today.

I, therefore, pray and hope that you would be kind enough to grant me leave of absence for those days and oblige thereby.

Yours obediently,
Md. Tanvir Hasan
Class: Ten, Roll No: 05`
      },
      {
        h: "Write an application to the Headmaster of your school praying for setting up a computer club.",
        a: `25 May 2026
The Headmaster
Uttara High School, Dhaka

Subject: Prayer for setting up a computer club in the school.

Sir,
With due respect, we, the students of your school, beg to state that ours is a well-known school, but there is no computer club here. In the present age of science and technology, computer knowledge is essential for every student. A computer club will help us learn computing, programming and the safe use of the internet.

We, therefore, pray and hope that you would be kind enough to permit us to set up a computer club in our school and patronise it.

Yours obediently,
The students of Uttara High School`
      }
    ],
    paragraph: [
      {
        h: "Write a paragraph on 'A Rainy Day'.",
        a: `A Rainy Day

A rainy day is a day when it rains all day long. The sky is covered with dark clouds and the sun is not seen. Sometimes there is thunder and lightning. The roads become muddy and slippery. People cannot go out without an umbrella or a raincoat. Poor people suffer much on a rainy day because they cannot go to work. Rickshaw-pullers, day labourers and street hawkers are the worst sufferers. But a rainy day is a day of joy for students if the school is closed. Children float paper boats in the rainwater. The farmers become happy because rain is good for their crops. After the rain, nature looks fresh and green. A rainy day has both joys and sufferings.`
      },
      {
        h: "Write a paragraph on 'A Village Fair'.",
        a: `A Village Fair

A village fair is a kind of annual gathering held in a village on some special occasion. It usually sits in an open field or on the bank of a river. Shopkeepers come from distant places and set up stalls in rows. They sell various things — toys, dolls, sweets, clothes, utensils, fruits and fancy goods. Children are the happiest visitors of the fair. They buy toys, balloons and sweets and enjoy rides. Circus parties and merry-go-rounds are special attractions of the fair. A village fair is not only a place of buying and selling; it is also a place of meeting and enjoyment for the village people. It removes the dullness of their simple life for some time.`
      }
    ],
    composition: [
      {
        h: "Write a composition on 'Your Aim in Life'.",
        a: `Your Aim in Life

Every man should have an aim in life. A man without an aim is like a ship without a rudder. He cannot reach any destination. So from my boyhood I have fixed my aim in life. My aim is to become a doctor.

There are many reasons behind my choice. Most of the people of our country live in villages. They suffer from many diseases but they do not get proper treatment because there are very few doctors in the villages. Many poor people die without treatment every year. I want to serve these helpless people. I also want to make my parents happy by becoming a worthy man.

To fulfil my aim, I am studying hard from now. After passing the HSC examination, I shall try to get admitted into a medical college. After becoming a doctor, I shall work in my village and treat the poor patients free of cost.

An aim gives direction to life. I shall try my best to reach my goal, and I hope Allah will help me to be successful.`
      },
      {
        h: "Write a composition on 'The Importance of Reading Newspapers'.",
        a: `The Importance of Reading Newspapers

A newspaper is a storehouse of knowledge. It carries news and views of the whole world. Reading newspapers is very important for all of us, especially for students.

A newspaper gives us the news of home and abroad. We can know about politics, economy, sports, education and culture from it. It increases our general knowledge and improves our language skill. Students can learn many things from newspapers which help them in their studies and in competitive examinations. Businessmen know the condition of the market, and farmers know the prices of their crops from newspapers. Newspapers also make people aware of their rights and duties.

Newspapers play a great role in forming public opinion. They are called the mirror of the world. So everybody should read newspapers regularly. Students, in particular, should make it a daily habit.`
      }
    ]
  }
},

/* ---------------- HSC English 2nd Paper ---------------- */
"hsc:english2": {
  grammar: [
    { marks: 5, pool: [{
      h: "Fill in the blanks with suitable prepositions.",
      b: `Success in life depends largely (1) —— hard work. A man who is afraid (2) —— labour can never shine (3) —— life. We should not rely (4) —— others for everything. A student must be attentive (5) —— his studies. He should abide (6) —— the rules of discipline. Time once lost is lost forever, so we must not waste time (7) —— vain. A good student prepares his lessons (8) —— time and goes (9) —— college regularly. He is always conscious (10) —— his duties.`,
      a: `(1) on  (2) of  (3) in  (4) on  (5) to  (6) by  (7) in  (8) in  (9) to  (10) of`
    }]},
    { marks: 5, pool: [{
      h: "Complete the following sentences with suitable phrases from the box.",
      b: `Box: was born · would rather · as if · let alone · had better · as soon as · what if · there · it · would you mind

(1) Rabindranath Tagore —— in 1861 at Jorasanko, Kolkata.
(2) I —— die than beg.
(3) He talks —— he knew everything.
(4) He cannot walk, —— run.
(5) You —— consult a doctor for your illness.
(6) —— is no use crying over spilt milk.
(7) —— stands a village on the bank of the river.
(8) —— I reached the station, the train left.
(9) —— the baby falls from the bed?
(10) —— opening the window?`,
      a: `(1) was born  (2) would rather  (3) as if  (4) let alone  (5) had better  (6) It  (7) There  (8) As soon as  (9) What if  (10) Would you mind`
    }]},
    { marks: 5, pool: [{
      h: "Fill in the blanks with the right form of verbs given in the brackets.",
      b: `Self-confidence (1) —— (be) a great quality of man. A man who (2) —— (lose) his confidence can do nothing in life. Confidence (3) —— (come) from knowledge and experience. If a student (4) —— (prepare) his lessons well, he (5) —— (fear) no examination. But many students (6) —— (suffer) from fear because they (7) —— (neglect) their studies all the year round. They should (8) —— (study) regularly. It is high time they (9) —— (change) their habit. Otherwise, they (10) —— (fail) to reach their goal.`,
      a: `(1) is  (2) loses  (3) comes  (4) prepares  (5) fears  (6) suffer  (7) neglect  (8) study  (9) changed  (10) will fail`
    }]},
    { marks: 5, pool: [{
      h: "Rewrite the following passage in indirect speech.",
      b: `"Have you prepared your lessons?" the teacher said to the students. "No, sir," said one of them. "We could not prepare them because there was no electricity last night." "Then complete them today and show me tomorrow," said the teacher.`,
      a: `The teacher asked the students if they had prepared their lessons. One of them respectfully replied in the negative and said that they could not prepare them because there had been no electricity the previous night. Then the teacher ordered them to complete them that day and show him the next day.`
    }]},
    { marks: 5, pool: [{
      h: "Identify the unclear pronoun references in the following passage and rewrite the passage correctly.",
      b: `Karim and Rahim are two friends. He is a student of class twelve. He reads in a college in Dhaka. His father is a teacher. He is very kind to him. Everybody loves him for his honesty.`,
      a: `Corrected passage: Karim and Rahim are two friends. Karim is a student of class twelve. He reads in a college in Dhaka. His father is a teacher. His father is very kind to him. Everybody loves Karim for his honesty.

(মূল passage-এ 'he/his/him' দিয়ে কাকে বোঝানো হয়েছে তা অস্পষ্ট ছিল — Karim-এর নাম বসিয়ে স্পষ্ট করা হয়েছে।)`
    }]},
    { marks: 5, pool: [{
      h: "Fill in the blanks with suitable modifiers as directed in the brackets.",
      b: `(1) He is a —— (pre-modify the noun) student.
(2) The —— (pre-modify the noun) sun gives us light and heat.
(3) She speaks English —— (post-modify the verb).
(4) I saw a bird —— (post-modify the noun with a participle phrase).
(5) —— (pre-modify the verb with an infinitive phrase), the boy entered the room.
(6) The man, —— (post-modify the noun with an appositive), was my uncle.
(7) He works —— (post-modify the verb with an adverb) to pass the examination.
(8) This is the pen —— (post-modify the noun with a relative clause).
(9) —— (use a noun-adjective to pre-modify the noun) school is very old.
(10) She is a —— (use an intensifier to pre-modify the adjective) beautiful girl.`,
      a: `(1) brilliant  (2) rising  (3) fluently  (4) flying in the sky  (5) To meet his friend  (6) a retired school teacher  (7) hard  (8) which I bought yesterday  (9) The village  (10) very
(উত্তর নমুনা — একই নিয়মের অন্য modifier-ও সঠিক হতে পারে)`
    }]},
    { marks: 5, pool: [{
      h: "Fill in the blanks with suitable sentence connectors.",
      b: `Bangladesh is our motherland. (1) —— it is a small country, it has a large population. (2) ——, the people of our country are hardworking and hospitable. Agriculture is the main occupation of our people. (3) ——, industry is also developing day by day. Our people are facing many problems. (4) ——, they are not losing hope. Education is spreading widely (5) —— the rate of literacy is increasing. (6) —— we have many problems, we are trying hard to overcome them. We should work hard (7) —— we can build a prosperous country. Unity is strength. (8) ——, we must remain united. (9) ——, a united nation can face any problem easily. (10) ——, let us work together for our beloved country.`,
      a: `(1) Although  (2) However  (3) Besides / Moreover  (4) But  (5) and  (6) Even though  (7) so that  (8) Therefore  (9) In fact  (10) So`
    }]},
    { marks: 5, pool: [{
      h: "Read the following passage and write the synonyms or antonyms of the words as directed.",
      b: `Dhaka is a famous and ancient city. Long ago, many brave rulers ruled this land. Some of them were cruel to their subjects. The people fought bravely and at last gained victory and freedom. They began to live happily under their honest and strong leaders.

(a) famous (synonym)  (b) ancient (antonym)  (c) brave (synonym)  (d) cruel (antonym)  (e) victory (antonym)  (f) begin (synonym)  (g) strong (antonym)  (h) happy (synonym)  (i) freedom (antonym)  (j) honest (antonym)`,
      a: `(a) renowned / well-known  (b) modern  (c) courageous  (d) kind  (e) defeat  (f) start  (g) weak  (h) glad  (i) slavery  (j) dishonest`
    }]},
    { marks: 5, pool: [{
      h: "Rewrite the following passage using capital letters and punctuation marks where necessary.",
      b: `the teacher said to the boy why are you late the boy replied sir my mother is ill i had to take her to the hospital the teacher said i see you may go to your seat`,
      a: `The teacher said to the boy, "Why are you late?" The boy replied, "Sir, my mother is ill. I had to take her to the hospital." The teacher said, "I see. You may go to your seat."`
    }]},
    { marks: 5, pool: [{
      h: "Transform the following sentences as directed in the brackets.",
      b: `(1) He was so weak that he could not walk. (Make it simple)
(2) Only Allah can help us. (Make it negative)
(3) The man is known to all. (Make it active)
(4) No other city in Bangladesh is as big as Dhaka. (Make it superlative)
(5) Study hard and you will succeed. (Make it complex)`,
      a: `(1) He was too weak to walk.
(2) None but Allah can help us.
(3) All know the man.
(4) Dhaka is the biggest city in Bangladesh.
(5) If you study hard, you will succeed.`
    }]},
    { marks: 5, pool: [{
      h: "Complete the following sentences.",
      b: `(1) He behaves as if ——.
(2) Had I been a king, ——.
(3) The old man walks slowly lest ——.
(4) No sooner had he reached the station ——.
(5) She speaks English fluently as though ——.`,
      a: `(1) He behaves as if he were a king.
(2) Had I been a king, I would have helped the poor.
(3) The old man walks slowly lest he should fall down.
(4) No sooner had he reached the station than the train left.
(5) She speaks English fluently as though she were a native speaker. (উত্তর নমুনা)`
    }]},
    { marks: 5, pool: [{
      h: "Fill in the blanks with suitable articles. Put a cross (×) where no article is necessary.",
      b: `(1) —— honest man is respected everywhere. Mr. Karim is (2) —— very honest man in our village. He is (3) —— M.A. in English. He teaches in (4) —— college. Every morning he reads (5) —— Daily Ittefaq. He is (6) —— kind-hearted man. He always helps (7) —— poor and the helpless. Last week he bought (8) —— umbrella for (9) —— old man. We should all follow (10) —— path of honesty like him.`,
      a: `(1) An  (2) a  (3) an  (4) a  (5) the  (6) a  (7) the  (8) an  (9) an  (10) the`
    }]}
  ],
  composition: {
    letter: [
      {
        h: "Write an application to the Principal of your college for permission to arrange a study tour.",
        a: `28 April 2026
The Principal
Uttara College, Dhaka

Subject: Prayer for permission to arrange a study tour.

Sir,
With due respect, we, the students of class twelve of your college, beg to state that we want to arrange a study tour to Cox's Bazar during the coming vacation. Such a tour will widen our knowledge and give us practical experience beyond our textbooks. Two of our teachers have kindly agreed to guide us during the tour. About forty students are willing to join it.

We, therefore, pray and hope that you would be kind enough to permit us to arrange the study tour and help us with necessary arrangements.

Yours obediently,
Md. Ariful Islam
On behalf of the students of class twelve`
      },
      {
        h: "Write a letter to the Editor of a newspaper about the high prices of daily necessities.",
        a: `20 May 2026
The Editor
The Daily Star
Dhaka

Sir,
I shall be highly obliged if you kindly publish the following letter in your esteemed daily.

Price Hike of Daily Necessities

The prices of daily necessities are rising by leaps and bounds. Rice, oil, vegetables, fish and other essential goods have gone beyond the buying capacity of the common people. The people of fixed income are the worst sufferers. Dishonest businessmen and hoarders are largely responsible for this abnormal price hike. The government should take strict steps to control the prices and ensure fair supply in the market.

I hope the authorities concerned will look into the matter and take necessary action at once.

Yours faithfully,
A Sufferer
Uttara, Dhaka`
      }
    ],
    paragraph: [
      {
        h: "Write a paragraph on 'Global Warming'.",
        a: `Global Warming

Global warming is the gradual increase of the temperature of the earth's atmosphere. It is caused mainly by the increase of greenhouse gases like carbon dioxide, methane and chlorofluorocarbons. Human activities such as burning fossil fuels, industrial smoke and deforestation are increasing these gases day by day. Because of global warming, the polar ice is melting and the sea level is rising. Many low-lying countries, including Bangladesh, may lose a large part of their land under the sea. Floods, droughts, cyclones and other natural disasters are also increasing. Global warming is a threat to all life on earth. To control it, we should plant more trees, reduce the use of fossil fuels and create public awareness. All the countries of the world must act together to solve this problem.`
      },
      {
        h: "Write a paragraph on 'Deforestation'.",
        a: `Deforestation

Deforestation means cutting down trees indiscriminately. It is one of the most serious environmental problems of the present world. People cut down trees for fuel, furniture, housing and cultivation. Forests are also destroyed for setting up industries and towns. The effects of deforestation are terrible. It increases carbon dioxide in the air and causes global warming. Animals and birds lose their shelter, the soil loses its fertility, and floods and droughts become frequent. The ecological balance of nature is badly disturbed. To stop deforestation, we should plant more trees and protect the existing forests. Strict laws should be made and enforced against illegal cutting of trees. Public awareness is also essential in this regard.`
      }
    ],
    composition: [
      {
        h: "Write a composition on 'The Value of Time'.",
        a: `The Value of Time

Time is the most valuable thing in human life. Money lost can be regained, but time once lost can never be brought back. So time is more valuable than wealth.

Our life is very short, but we have many things to do. Success in life depends on the proper use of time. Those who make the best use of their time succeed in life. On the other hand, those who waste time in idleness suffer in the long run. A student who reads regularly and follows a routine can easily do well in the examination. A farmer who sows seeds in season gets a good harvest.

Great men of the world valued time highly. They did not waste a single moment. That is why they could do so much for mankind within their short lives.

We should remember that time and tide wait for none. So we must not put off today's work for tomorrow. If we use every moment properly, we shall surely succeed in life.`
      },
      {
        h: "Write a composition on 'Rivers of Bangladesh'.",
        a: `Rivers of Bangladesh

Bangladesh is a land of rivers. About seven hundred rivers, including their branches and tributaries, flow through this country. The Padma, the Meghna, the Jamuna, the Brahmaputra and the Karnaphuli are the main rivers of Bangladesh.

Rivers play a vital role in our life and economy. They make our land fertile by bringing alluvial soil. They are the source of fish, which is a major part of our food. Rivers are also the cheapest means of transport in our country. Boats, launches and steamers carry people and goods from one place to another. Besides, river water is used for irrigation, which helps our agriculture greatly.

But rivers also cause harm sometimes. In the rainy season, they cause floods and destroy crops, houses and lives. River erosion makes many people homeless every year.

In spite of some harms, rivers are a great blessing for Bangladesh. We should protect our rivers from pollution and keep them navigable for our own welfare.`
      }
    ]
  }
}
};
