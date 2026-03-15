const mongoose = require('mongoose');
const Chapter = require('./models/Chapter');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/typing-tutor';
const chapters = [
  {
    "language": "english",
    "chapterNumber": 1,
    "chapterTitle": "Home Row Left Hand",
    "description": "Master the left home row keys: a s d f",
    "targetKeys": [
      "a",
      "s",
      "d",
      "f"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "Key Recognition",
        "lessonType": "intro",
        "content": "aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss ddd fff aaa sss",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Key Combinations",
        "lessonType": "random-words",
        "content": "as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf sad fad add das fas adf sda dfs as sad add fad das saf ads daf",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Simple Words",
        "lessonType": "meaningful-words",
        "content": "add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad dad fad add add sad fad dad ads dads fads adds dads fads sad",
        "targetKeys": []
      }
    ],
    "order": 1
  },
  {
    "language": "english",
    "chapterNumber": 2,
    "chapterTitle": "Home Row Right Hand",
    "description": "Master the right home row keys: j k l ;",
    "targetKeys": [
      "j",
      "k",
      "l",
      ";"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "Key Recognition",
        "lessonType": "intro",
        "content": "jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk lll ;;; jjj kkk",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Key Combinations",
        "lessonType": "random-words",
        "content": "jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk jkl lkj kjl ljk klj jkl lkj kjl ljk klj jlk jk kl lj jl kj lk",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Home Row Right",
        "lessonType": "meaningful-words",
        "content": "jell kill lull jell kill lull jell kill lull jell kill jell kill lull jell kill lull jell kill lull jell kill lull jell kill jell kill lull jell kill lull jell kill lull jell kill lull jell kill jell kill lull jell kill lull jell kill lull jell kill lull jell kill jell kill lull jell kill lull jell kill lull jell kill lull jell kill jell kill lull jell kill lull jell kill lull jell kill lull jell kill jell kill lull jell kill lull jell kill lull jell kill lull jell kill jell kill lull jell kill lull jell kill lull jell kill lull jell kill jell kill lull jell kill lull jell kill lull jell kill",
        "targetKeys": []
      }
    ],
    "order": 2
  },
  {
    "language": "english",
    "chapterNumber": 3,
    "chapterTitle": "Full Home Row",
    "description": "Combine both hands on the home row: a s d f j k l ;",
    "targetKeys": [
      "a",
      "s",
      "d",
      "f",
      "j",
      "k",
      "l",
      ";"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "Alternating Hands",
        "lessonType": "intro",
        "content": "asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl; asdf jkl; asdf jkl; fdsa ;lkj asdf jkl; fdsa ;lkj asdf jkl;",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Home Row Words",
        "lessonType": "random-words",
        "content": "ask flask glad lads fall jask fald skal fads jell fall dads asks glad ask flask glad lads fall jask fald skal fads jell fall dads asks glad ask flask glad lads fall jask fald skal fads jell fall dads asks glad ask flask glad lads fall jask fald skal fads jell fall dads asks glad ask flask glad lads fall jask fald skal fads jell fall dads asks glad ask flask glad lads fall jask fald skal fads jell fall dads asks glad ask flask glad lads fall jask fald skal fads jell fall dads asks glad ask flask glad lads fall jask fald skal fads jell fall dads asks glad ask flask glad lads fall jask fald skal",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Home Row Sentences",
        "lessonType": "sentences",
        "content": "A sad lad adds a flask. She asks a lass for a slab. A flask falls as jads ask. Dads and lads add a slab. All falls and lads add flasks. A lass asks a lad to add. Sad falls and glad lads jask. A lad falls and adds a slab. She asks all lads to add. Dads add a glad flask. A sad lad adds a flask. She asks a lass for a slab. A flask falls as jads ask. Dads and lads add a slab. All falls and lads add flasks. A lass asks a lad to add. Sad falls and glad lads jask. A lad falls and adds a slab. She asks all lads to add. Dads add a glad flask. A sad lad adds a flask. She asks a lass for a slab. A flask falls as jads ask.",
        "targetKeys": []
      }
    ],
    "order": 3
  },
  {
    "language": "english",
    "chapterNumber": 4,
    "chapterTitle": "First Vowels: E and I",
    "description": "Add the most common vowels e and i",
    "targetKeys": [
      "e",
      "i"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "E and I Keys",
        "lessonType": "intro",
        "content": "eee iii eee iii dei dei sei sei fie fie eid eid die die ide ide eid eee iii eee iii dei dei sei sei fie fie eid eid die die ide ide eid eee iii eee iii dei dei sei sei fie fie eid eid die die ide ide eid eee iii eee iii dei dei sei sei fie fie eid eid die die ide ide eid eee iii eee iii dei dei sei sei fie fie eid eid die die ide ide eid eee iii eee iii dei dei sei sei fie fie eid eid die die ide ide eid eee iii eee iii dei dei sei sei fie fie eid eid die die ide ide eid eee iii eee iii dei dei sei sei fie fie eid eid die die ide ide eid eee iii eee iii dei dei sei sei fie fie eid eid die die",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Words with E and I",
        "lessonType": "random-words",
        "content": "side idea else file ride like life size side idle else fide ride like life side idea else file ride like life size side idle else fide ride like life side idea else file ride like life size side idle else fide ride like life side idea else file ride like life size side idle else fide ride like life side idea else file ride like life size side idle else fide ride like life side idea else file ride like life size side idle else fide ride like life side idea else file ride like life size side idle else fide ride like life side idea else file ride like life size side idle else fide ride like life",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Sentences",
        "lessonType": "sentences",
        "content": "She likes a side dish. I like ideas and files. A kid rides aside the lake. Elle finds ideas inside. She is a skilled skier. I did like a side ride. He filed aside the desk. A like idea is ideal. Side files are all ideal. She likes a filed idea. She likes a side dish. I like ideas and files. A kid rides aside the lake. Elle finds ideas inside. She is a skilled skier. I did like a side ride. He filed aside the desk. A like idea is ideal. Side files are all ideal. She likes a filed idea. She likes a side dish. I like ideas and files. A kid rides aside the lake. Elle finds ideas inside. She is a skilled skier.",
        "targetKeys": []
      }
    ],
    "order": 4
  },
  {
    "language": "english",
    "chapterNumber": 5,
    "chapterTitle": "R and U Keys",
    "description": "Extend your reach to r and u with your index fingers",
    "targetKeys": [
      "r",
      "u"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "R and U Keys",
        "lessonType": "intro",
        "content": "rrr uuu rrr uuu fur fur fur ruf ruf rur rur uru uru rru rru urr urr fur rrr uuu rrr uuu fur fur fur ruf ruf rur rur uru uru rru rru urr urr fur rrr uuu rrr uuu fur fur fur ruf ruf rur rur uru uru rru rru urr urr fur rrr uuu rrr uuu fur fur fur ruf ruf rur rur uru uru rru rru urr urr fur rrr uuu rrr uuu fur fur fur ruf ruf rur rur uru uru rru rru urr urr fur rrr uuu rrr uuu fur fur fur ruf ruf rur rur uru uru rru rru urr urr fur rrr uuu rrr uuu fur fur fur ruf ruf rur rur uru uru rru rru urr urr fur rrr uuu rrr uuu fur fur fur ruf ruf rur rur uru uru rru rru urr urr fur rrr uuu rrr uuu fur fur",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Words with R and U",
        "lessonType": "random-words",
        "content": "rule ruse sure fire hire lure rude surf ride used rule ruse sure fire hire rule ruse sure fire hire lure rude surf ride used rule ruse sure fire hire rule ruse sure fire hire lure rude surf ride used rule ruse sure fire hire rule ruse sure fire hire lure rude surf ride used rule ruse sure fire hire rule ruse sure fire hire lure rude surf ride used rule ruse sure fire hire rule ruse sure fire hire lure rude surf ride used rule ruse sure fire hire rule ruse sure fire hire lure rude surf ride used rule ruse sure fire hire rule ruse sure fire hire lure rude surf ride used rule ruse sure fire hire",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Sentences",
        "lessonType": "sentences",
        "content": "She rules a sure fire ride. I used a rude lure for fish. Rude surfers ride huge rules. A fired ruler is used here. Sure fires are real rules. I ride a sure used rule. Rude lures rule the surf. A sure fired ride is used. She lures a rude fish. Rules are sure fire ideals. She rules a sure fire ride. I used a rude lure for fish. Rude surfers ride huge rules. A fired ruler is used here. Sure fires are real rules. I ride a sure used rule. Rude lures rule the surf. A sure fired ride is used. She lures a rude fish. Rules are sure fire ideals. She rules a sure fire ride. I used a rude lure for fish.",
        "targetKeys": []
      }
    ],
    "order": 5
  },
  {
    "language": "english",
    "chapterNumber": 6,
    "chapterTitle": "T and Y Keys",
    "description": "Learn t and y for common words and patterns",
    "targetKeys": [
      "t",
      "y"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "T and Y Keys",
        "lessonType": "intro",
        "content": "ttt yyy ttt yyy try try yet yet tye tye tyt tyt yty yty try yet tye tyt yty ttt yyy ttt yyy try try yet yet tye tye tyt tyt yty yty try yet tye tyt yty ttt yyy ttt yyy try try yet yet tye tye tyt tyt yty yty try yet tye tyt yty ttt yyy ttt yyy try try yet yet tye tye tyt tyt yty yty try yet tye tyt yty ttt yyy ttt yyy try try yet yet tye tye tyt tyt yty yty try yet tye tyt yty ttt yyy ttt yyy try try yet yet tye tye tyt tyt yty yty try yet tye tyt yty ttt yyy ttt yyy try try yet yet tye tye tyt tyt yty yty try yet tye tyt yty ttt yyy ttt yyy try try yet yet tye tye tyt tyt yty yty try yet tye",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Words with T and Y",
        "lessonType": "random-words",
        "content": "try type style title study dirty tasty sixty rusty dusty fifty thirty forty try type style title study dirty tasty sixty rusty dusty fifty thirty forty try type style title study dirty tasty sixty rusty dusty fifty thirty forty try type style title study dirty tasty sixty rusty dusty fifty thirty forty try type style title study dirty tasty sixty rusty dusty fifty thirty forty try type style title study dirty tasty sixty rusty dusty fifty thirty forty try type style title study dirty tasty sixty rusty dusty fifty thirty forty try type style title study dirty tasty sixty rusty dusty fifty",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Sentences",
        "lessonType": "sentences",
        "content": "Try a dirty dusty style. She studies forty sixty rules. A tasty dirty fruit is ripe. Try sixty rusty type styles. A dusty title is thirty years. Study a tasty dirty style. Type sixty rusty rules fast. A dirty study takes forty days. Try a tasty style first. She studies dirty rusty titles. Try a dirty dusty style. She studies forty sixty rules. A tasty dirty fruit is ripe. Try sixty rusty type styles. A dusty title is thirty years. Study a tasty dirty style. Type sixty rusty rules fast. A dirty study takes forty days. Try a tasty style first. She studies dirty rusty titles. Try a dirty dusty style.",
        "targetKeys": []
      }
    ],
    "order": 6
  },
  {
    "language": "english",
    "chapterNumber": 7,
    "chapterTitle": "O and W Keys",
    "description": "Add o and w to build more complete words",
    "targetKeys": [
      "o",
      "w"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "O and W Keys",
        "lessonType": "intro",
        "content": "ooo www ooo www wow wow ow ow wo wo owl owl low low own own now now row row ooo www ooo www wow wow ow ow wo wo owl owl low low own own now now row row ooo www ooo www wow wow ow ow wo wo owl owl low low own own now now row row ooo www ooo www wow wow ow ow wo wo owl owl low low own own now now row row ooo www ooo www wow wow ow ow wo wo owl owl low low own own now now row row ooo www ooo www wow wow ow ow wo wo owl owl low low own own now now row row ooo www ooo www wow wow ow ow wo wo owl owl low low own own now now row row ooo www ooo www wow wow ow ow wo wo owl owl low low own own now now",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Words with O and W",
        "lessonType": "random-words",
        "content": "work word world worry wrote sorrow follow lower tower flower crowd owner worry work word world worry wrote sorrow follow lower tower flower crowd owner worry work word world worry wrote sorrow follow lower tower flower crowd owner worry work word world worry wrote sorrow follow lower tower flower crowd owner worry work word world worry wrote sorrow follow lower tower flower crowd owner worry work word world worry wrote sorrow follow lower tower flower crowd owner worry work word world worry wrote sorrow follow lower tower flower crowd owner worry work word world worry wrote sorrow follow",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Sentences",
        "lessonType": "sentences",
        "content": "Work follows worry and sorrow. A lower tower grows wider slowly. She wrote words of wonder. I follow the flower crowd. World leaders worry over towers. A crowd follows lower roads. Work slowly and worry less. Words flow from wonder. Follow sorrow with a flower. She wrote world stories daily. Work follows worry and sorrow. A lower tower grows wider slowly. She wrote words of wonder. I follow the flower crowd. World leaders worry over towers. A crowd follows lower roads. Work slowly and worry less. Words flow from wonder. Follow sorrow with a flower. She wrote world stories daily. Work follows worry and sorrow.",
        "targetKeys": []
      }
    ],
    "order": 7
  },
  {
    "language": "english",
    "chapterNumber": 8,
    "chapterTitle": "N and H Keys",
    "description": "Learn n and h to form hundreds of new words",
    "targetKeys": [
      "n",
      "h"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "N and H Keys",
        "lessonType": "intro",
        "content": "nnn hhh nnn hhh hen hen nun nun nah nah hun hun hin hin nuh nuh nh hn nhn nnn hhh nnn hhh hen hen nun nun nah nah hun hun hin hin nuh nuh nh hn nhn nnn hhh nnn hhh hen hen nun nun nah nah hun hun hin hin nuh nuh nh hn nhn nnn hhh nnn hhh hen hen nun nun nah nah hun hun hin hin nuh nuh nh hn nhn nnn hhh nnn hhh hen hen nun nun nah nah hun hun hin hin nuh nuh nh hn nhn nnn hhh nnn hhh hen hen nun nun nah nah hun hun hin hin nuh nuh nh hn nhn nnn hhh nnn hhh hen hen nun nun nah nah hun hun hin hin nuh nuh nh hn nhn nnn hhh nnn hhh hen hen nun nun nah nah hun hun hin hin nuh nuh nh hn nhn nnn hhh",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Words with N and H",
        "lessonType": "random-words",
        "content": "north south when then than hand horn hunt hint north south hand horn hunt then north south when then than hand horn hunt hint north south hand horn hunt then north south when then than hand horn hunt hint north south hand horn hunt then north south when then than hand horn hunt hint north south hand horn hunt then north south when then than hand horn hunt hint north south hand horn hunt then north south when then than hand horn hunt hint north south hand horn hunt then north south when then than hand horn hunt hint north south hand horn hunt then north south when then than hand horn hunt hint",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Sentences",
        "lessonType": "sentences",
        "content": "She hunts north when it rains. His hands hunt for the horn. A north wind hits the hen. Then she honed her hunting skills. When hands work they find north. The horn sounded then they hunted. He holds his hunt in the north. Then winds hint of south rains. North hens hunt at dawn. She then honed the north horn. She hunts north when it rains. His hands hunt for the horn. A north wind hits the hen. Then she honed her hunting skills. When hands work they find north. The horn sounded then they hunted. He holds his hunt in the north. Then winds hint of south rains. North hens hunt at dawn. She then honed the north horn.",
        "targetKeys": []
      }
    ],
    "order": 8
  },
  {
    "language": "english",
    "chapterNumber": 9,
    "chapterTitle": "C, M and B Keys",
    "description": "Learn the common bottom row keys c, m and b",
    "targetKeys": [
      "c",
      "m",
      "b"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "C M B Keys",
        "lessonType": "intro",
        "content": "ccc mmm bbb ccc mmm bbb cob cob mob mob mic mic bam bam cab cab mac mac ccc mmm bbb ccc mmm bbb cob cob mob mob mic mic bam bam cab cab mac mac ccc mmm bbb ccc mmm bbb cob cob mob mob mic mic bam bam cab cab mac mac ccc mmm bbb ccc mmm bbb cob cob mob mob mic mic bam bam cab cab mac mac ccc mmm bbb ccc mmm bbb cob cob mob mob mic mic bam bam cab cab mac mac ccc mmm bbb ccc mmm bbb cob cob mob mob mic mic bam bam cab cab mac mac ccc mmm bbb ccc mmm bbb cob cob mob mob mic mic bam bam cab cab mac mac ccc mmm bbb ccc mmm bbb cob cob mob mob mic mic bam bam cab cab mac mac ccc mmm bbb ccc mmm bbb",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Words with C M B",
        "lessonType": "random-words",
        "content": "come from climb both much such become climb form much both some climb become come from climb both much such become climb form much both some climb become come from climb both much such become climb form much both some climb become come from climb both much such become climb form much both some climb become come from climb both much such become climb form much both some climb become come from climb both much such become climb form much both some climb become come from climb both much such become climb form much both some climb become come from climb both much such become climb form much both",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Sentences",
        "lessonType": "sentences",
        "content": "Come climb both mountains slowly. Much becomes clear from study. She came from both cities below. Climb much higher to become better. Both came from cold mountain homes. Much of science comes from books. Become much better by climbing. She came both here and there. Much climbing builds both muscles. Come both closer to become friends. Come climb both mountains slowly. Much becomes clear from study. She came from both cities below. Climb much higher to become better. Both came from cold mountain homes. Much of science comes from books. Become much better by climbing. She came both here and there.",
        "targetKeys": []
      }
    ],
    "order": 9
  },
  {
    "language": "english",
    "chapterNumber": 10,
    "chapterTitle": "G, P and V Keys",
    "description": "Extend your reach to g, p and v",
    "targetKeys": [
      "g",
      "p",
      "v"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "G P V Keys",
        "lessonType": "intro",
        "content": "ggg ppp vvv ggg ppp vvv gap gap vat vat pig pig gov gov veg veg pug pug gig ggg ppp vvv ggg ppp vvv gap gap vat vat pig pig gov gov veg veg pug pug gig ggg ppp vvv ggg ppp vvv gap gap vat vat pig pig gov gov veg veg pug pug gig ggg ppp vvv ggg ppp vvv gap gap vat vat pig pig gov gov veg veg pug pug gig ggg ppp vvv ggg ppp vvv gap gap vat vat pig pig gov gov veg veg pug pug gig ggg ppp vvv ggg ppp vvv gap gap vat vat pig pig gov gov veg veg pug pug gig ggg ppp vvv ggg ppp vvv gap gap vat vat pig pig gov gov veg veg pug pug gig ggg ppp vvv ggg ppp vvv gap gap vat vat pig pig gov gov veg veg pug",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Words with G P V",
        "lessonType": "random-words",
        "content": "give page prove grape pivot given prove grape pivot given give page prove grape give page prove grape pivot given prove grape pivot given give page prove grape give page prove grape pivot given prove grape pivot given give page prove grape give page prove grape pivot given prove grape pivot given give page prove grape give page prove grape pivot given prove grape pivot given give page prove grape give page prove grape pivot given prove grape pivot given give page prove grape give page prove grape pivot given prove grape pivot given give page prove grape give page prove grape pivot given prove",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Sentences",
        "lessonType": "sentences",
        "content": "Give her a grape and prove it. Page seven proves the pivot point. She gave a vivid grape review. Prove your pivot on given pages. A grave pivot gives her power. Seven grapes prove the given page. Give pivot power to prove growth. Vivid pages give grave results. She proved her pivot was given. Page gives power to prove graves. Give her a grape and prove it. Page seven proves the pivot point. She gave a vivid grape review. Prove your pivot on given pages. A grave pivot gives her power. Seven grapes prove the given page. Give pivot power to prove growth. Vivid pages give grave results.",
        "targetKeys": []
      }
    ],
    "order": 10
  },
  {
    "language": "english",
    "chapterNumber": 11,
    "chapterTitle": "Q, X and Z Keys",
    "description": "Learn the rare but important q, x and z keys",
    "targetKeys": [
      "q",
      "x",
      "z"
    ],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "Q X Z Keys",
        "lessonType": "intro",
        "content": "qqq xxx zzz qqq xxx zzz qix qix zap zap fox fox quiz ox ox axe axe zip zip qqq xxx zzz qqq xxx zzz qix qix zap zap fox fox quiz ox ox axe axe zip zip qqq xxx zzz qqq xxx zzz qix qix zap zap fox fox quiz ox ox axe axe zip zip qqq xxx zzz qqq xxx zzz qix qix zap zap fox fox quiz ox ox axe axe zip zip qqq xxx zzz qqq xxx zzz qix qix zap zap fox fox quiz ox ox axe axe zip zip qqq xxx zzz qqq xxx zzz qix qix zap zap fox fox quiz ox ox axe axe zip zip qqq xxx zzz qqq xxx zzz qix qix zap zap fox fox quiz ox ox axe axe zip zip qqq xxx zzz qqq xxx zzz qix qix zap zap fox fox quiz ox ox axe axe zip zip",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Words with Q X Z",
        "lessonType": "random-words",
        "content": "quiz next zero extra quite fuzzy exact quiet nexus quota extra quiet zero quiz quiz next zero extra quite fuzzy exact quiet nexus quota extra quiet zero quiz quiz next zero extra quite fuzzy exact quiet nexus quota extra quiet zero quiz quiz next zero extra quite fuzzy exact quiet nexus quota extra quiet zero quiz quiz next zero extra quite fuzzy exact quiet nexus quota extra quiet zero quiz quiz next zero extra quite fuzzy exact quiet nexus quota extra quiet zero quiz quiz next zero extra quite fuzzy exact quiet nexus quota extra quiet zero quiz quiz next zero extra quite fuzzy exact quiet",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Sentences",
        "lessonType": "sentences",
        "content": "Quiz the next expert on zero. Extra quiet zones exist nearby. Quite exactly six zones apply. Fuzzy logic exits next quarter. A quiet quiz fixes extra work. Zero experts quite exactly quit. Next quiz extras zone the south. Exactly six quiet zones exist. Fuzzy extras quite exit now. Quiz zero experts quite exactly. Quiz the next expert on zero. Extra quiet zones exist nearby. Quite exactly six zones apply. Fuzzy logic exits next quarter. A quiet quiz fixes extra work. Zero experts quite exactly quit. Next quiz extras zone the south. Exactly six quiet zones exist. Fuzzy extras quite exit now.",
        "targetKeys": []
      }
    ],
    "order": 11
  },
  {
    "language": "english",
    "chapterNumber": 12,
    "chapterTitle": "Common Words Speed",
    "description": "Build speed with the 100 most common English words",
    "targetKeys": [],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "High Frequency Words",
        "lessonType": "random-words",
        "content": "the of and to in is it that was for on are with as at be by from have or one had but word what some we can out there her all would make their time which way about many then them write would like so these her long make thing see him two has look more day could come did number sound the of and to in is it that was for on are with as at be by from have or one had but word what some we can out there her all would make their time which way about many then them write would like so these her long make thing see him two has look more day could come did number sound the of and to in is it that was for",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Word Patterns",
        "lessonType": "meaningful-words",
        "content": "zone zero size prize freeze organize realize puzzle amazing freeze breeze snooze utilize energize finalize maximize optimize surprise exercise paradise recognize authorize emphasize zone zero size prize freeze organize realize puzzle amazing freeze breeze snooze utilize energize finalize maximize optimize surprise exercise paradise recognize authorize emphasize zone zero size prize freeze organize realize puzzle amazing freeze breeze snooze utilize energize finalize maximize optimize surprise exercise paradise recognize authorize emphasize zone zero size prize freeze organize realize puzzle",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Speed Sentences",
        "lessonType": "sentences",
        "content": "The quick brown fox jumps over the lazy dog. She sells sea shells by the sea shore. How much wood would a woodchuck chuck if a woodchuck could chuck wood. Peter Piper picked a peck of pickled peppers. The rain in Spain stays mainly in the plain. A big black bear sat on a big black rug. Fresh French bread from the French bakery smells fresh. How can a clam cram in a clean cream can. The quick brown fox jumps over the lazy dog. She sells sea shells by the sea shore. How much wood would a woodchuck chuck if a woodchuck could chuck wood. Peter Piper picked a peck of pickled peppers.",
        "targetKeys": []
      }
    ],
    "order": 12
  },
  {
    "language": "english",
    "chapterNumber": 13,
    "chapterTitle": "Full Keyboard Fluency",
    "description": "Master all keys with real-world text and full keyboard usage",
    "targetKeys": [],
    "lessons": [
      {
        "lessonNumber": 1,
        "lessonTitle": "Mixed Vocabulary",
        "lessonType": "meaningful-words",
        "content": "beautiful knowledge technology powerful comfortable information development environment government opportunity university international communication entertainment professional responsibility immediately approximately unfortunately extraordinarily consequently independently beautiful knowledge technology powerful comfortable information development environment government opportunity university international communication entertainment professional responsibility immediately approximately unfortunately extraordinarily consequently independently beautiful knowledge technology powerful",
        "targetKeys": []
      },
      {
        "lessonNumber": 2,
        "lessonTitle": "Complex Sentences",
        "lessonType": "sentences",
        "content": "Knowledge is the foundation of all great achievements in life. Technology continues to transform the world at an extraordinary pace. Professional development requires consistent practice and dedication. Environmental challenges demand international cooperation and innovation. Communication skills are essential for success in every field. Beautiful landscapes inspire creativity and wonder in thoughtful minds. Government policies significantly affect the daily lives of citizens. University education opens doors to countless opportunities worldwide. Knowledge is the foundation of all great achievements in life.",
        "targetKeys": []
      },
      {
        "lessonNumber": 3,
        "lessonTitle": "Full Paragraph",
        "lessonType": "paragraph",
        "content": "The development of touch typing skills requires consistent practice and dedication over time. When you begin your journey, focus on accuracy rather than speed. Your fingers will gradually learn the positions of each key through muscle memory. Practice every day for at least twenty minutes to see real improvement. As you become more comfortable with the home row keys, slowly introduce new keys into your practice sessions. Remember that speed will naturally increase as accuracy improves. Many professional typists can type over one hundred words per minute after years of dedicated practice. The most important thing is to never look at your keyboard. Trust your fingers and let muscle memory guide them to the correct positions. With patience and persistence, you will achieve fluent and fast typing skills that will serve you throughout your entire life and career.",
        "targetKeys": []
      }
    ],
    "order": 13
  }
];
async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected');
  await Chapter.deleteMany({ language: 'english' });
  await Chapter.insertMany(chapters);
  console.log('Done: English', chapters.length, 'chapters');
  await mongoose.disconnect();
}
seed().catch(console.error);
